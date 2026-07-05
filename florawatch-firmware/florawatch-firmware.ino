/**
 * FloraWatch Firmware
 * ---------------------------------------------------------------------------
 * Reads soil moisture, temperature and humidity from an ESP8266-connected
 * plant sensor rig and posts each reading to the FloraWatch backend API.
 *
 * Hardware:
 *   - ESP8266 (NodeMCU / Wemos D1 Mini)
 *   - Capacitive/resistive soil moisture sensor -> A0
 *   - DHT11 temperature & humidity sensor       -> D4
 *   - Power indicator LED                       -> D0
 *
 * Libraries required (install via Arduino Library Manager):
 *   - DHT sensor library (Adafruit)
 *   - Adafruit Unified Sensor
 *   - ArduinoJson (>= 6.x)
 *   - ESP8266WiFi / ESP8266HTTPClient (bundled with ESP8266 board package)
 */

#include <ESP8266WiFi.h>
#include <WiFiClientSecure.h>
#include <ESP8266HTTPClient.h>
#include <ArduinoJson.h>
#include <DHT.h>

#include "config.h"

DHT dht(DHT_PIN, DHT_TYPE);

unsigned long lastReadingMillis = 0;

// ---------------------------------------------------------------------------
// Debug logging helper
// ---------------------------------------------------------------------------
void debugLog(const String &message, bool newline = true) {
  if (!DEBUG_ENABLED) return;

  Serial.print(message);
  if (newline) {
    Serial.println();
  }
}

// ---------------------------------------------------------------------------
// LED helpers - simple visual feedback for the device's current state
// ---------------------------------------------------------------------------
void ledOn() {
  digitalWrite(POWER_LED_PIN, HIGH);
}

void ledOff() {
  digitalWrite(POWER_LED_PIN, LOW);
}

void blinkLed(uint8_t times, uint16_t delayMs) {
  for (uint8_t i = 0; i < times; i++) {
    ledOn();
    delay(delayMs);
    ledOff();
    delay(delayMs);
  }
}

// ---------------------------------------------------------------------------
// Wi-Fi connection
// ---------------------------------------------------------------------------
bool connectWiFi() {
  debugLog("Connecting to Wi-Fi: " + String(WIFI_SSID));

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  unsigned long startAttempt = millis();

  while (WiFi.status() != WL_CONNECTED) {
    if (millis() - startAttempt > WIFI_CONNECT_TIMEOUT_MS) {
      debugLog(""); // close out the dots line before printing the timeout message
      debugLog("Wi-Fi connection timed out");
      return false;
    }
    delay(300);
    debugLog(".", false);
  }

  debugLog(""); // close out the dots line before printing the success message
  debugLog("Wi-Fi connected. IP address: " + WiFi.localIP().toString());
  ledOn(); // solid LED = powered + connected
  return true;
}

void ensureWiFiConnected() {
  if (WiFi.status() != WL_CONNECTED) {
    ledOff();
    connectWiFi();
  }
}

// ---------------------------------------------------------------------------
// Sensor reading
// ---------------------------------------------------------------------------

/**
 * Converts a raw analog soil moisture reading into a 0-100% value.
 * Lower raw values (from calibration) mean wetter soil, so the mapping
 * is inverted.
 */
float readSoilMoisturePercent() {
  int raw = analogRead(SOIL_MOISTURE_PIN);
  raw = constrain(raw, SOIL_WET_RAW, SOIL_DRY_RAW);

  float percent = map(raw, SOIL_DRY_RAW, SOIL_WET_RAW, 0, 100);
  return constrain(percent, 0, 100);
}

/**
 * Reads temperature (Celsius) and humidity (%) from the DHT11.
 * Returns true if both readings are valid.
 */
bool readDHTSensor(float &temperature, float &humidity) {
  humidity = dht.readHumidity();
  temperature = dht.readTemperature();

  if (isnan(humidity) || isnan(temperature)) {
    debugLog("Failed to read from DHT11 sensor");
    return false;
  }

  return true;
}

// ---------------------------------------------------------------------------
// API communication
// ---------------------------------------------------------------------------
bool sendReading(float soilMoisture, float temperature, float humidity) {
  std::unique_ptr<WiFiClientSecure> secureClient;
  WiFiClient plainClient;
  HTTPClient http;
  bool began = false;

  String url = String(API_USE_HTTPS ? "https://" : "http://") +
               API_HOST + ":" + String(API_PORT) + API_ENDPOINT;

  if (API_USE_HTTPS) {
    secureClient.reset(new WiFiClientSecure());
    // NOTE: for production, pin the backend's certificate instead of
    // skipping validation. setInsecure() keeps the sketch simple for
    // prototyping/dev environments.
    secureClient->setInsecure();
    began = http.begin(*secureClient, url);
  } else {
    began = http.begin(plainClient, url);
  }

  if (!began) {
    debugLog("Failed to initialize HTTP connection to " + url);
    return false;
  }

  http.setTimeout(HTTP_TIMEOUT_MS);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("x-api-key", DEVICE_API_KEY);

  StaticJsonDocument<256> payload;
  payload["deviceId"] = DEVICE_ID;
  payload["soilMoisture"] = soilMoisture;
  payload["temperature"] = temperature;
  payload["humidity"] = humidity;

  String body;
  serializeJson(payload, body);

  debugLog("POST " + url);
  debugLog("Payload: " + body);

  int statusCode = http.POST(body);
  bool success = statusCode >= 200 && statusCode < 300;

  if (success) {
    debugLog("Reading sent successfully (HTTP " + String(statusCode) + ")");
  } else {
    debugLog("Failed to send reading. HTTP status: " + String(statusCode));
    debugLog("Response: " + http.getString());
  }

  http.end();
  return success;
}

// ---------------------------------------------------------------------------
// Main reading + publish cycle
// ---------------------------------------------------------------------------
void runReadingCycle() {
  ensureWiFiConnected();

  if (WiFi.status() != WL_CONNECTED) {
    debugLog("Skipping reading cycle: no Wi-Fi connection");
    blinkLed(3, 150); // fast triple-blink = connection problem
    return;
  }

  float temperature, humidity;
  bool dhtOk = readDHTSensor(temperature, humidity);

  if (!dhtOk) {
    blinkLed(2, 400); // slow double-blink = sensor read failure
    return;
  }

  float soilMoisture = readSoilMoisturePercent();

  debugLog("Soil moisture: " + String(soilMoisture) + "%");
  debugLog("Temperature: " + String(temperature) + " C");
  debugLog("Humidity: " + String(humidity) + "%");

  bool sent = sendReading(soilMoisture, temperature, humidity);

  if (!sent) {
    blinkLed(5, 100); // rapid blink = upload failure
  }
}

// ---------------------------------------------------------------------------
// Arduino entry points
// ---------------------------------------------------------------------------
void setup() {
  Serial.begin(SERIAL_BAUD_RATE);
  delay(200);

  pinMode(POWER_LED_PIN, OUTPUT);
  ledOff();

  dht.begin();

  connectWiFi();

  // Take an initial reading immediately on boot rather than waiting
  // a full interval.
  runReadingCycle();
  lastReadingMillis = millis();
}

void loop() {
  if (millis() - lastReadingMillis >= READING_INTERVAL_MS) {
    runReadingCycle();
    lastReadingMillis = millis();
  }
}
