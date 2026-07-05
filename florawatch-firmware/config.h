#ifndef CONFIG_H
#define CONFIG_H

// ---------------------------------------------------------------------------
// Wi-Fi credentials
// ---------------------------------------------------------------------------
#define WIFI_SSID       "Wirespot"
#define WIFI_PASSWORD   "W12345678T"

// ---------------------------------------------------------------------------
// Backend API
// ---------------------------------------------------------------------------
// Host only, no protocol/path, e.g. "florawatch-api.onrender.com" or a LAN IP
#define API_HOST        "192.168.0.170"
#define API_PORT        5000 // 443
#define API_ENDPOINT    "/api/readings"
#define API_USE_HTTPS   false

// Must match DEVICE_API_KEY in the backend .env
#define DEVICE_API_KEY  "fw_3b8e1f3c9b2d5e0f6a7c3b8d1e4f7e9f"

// Unique identifier for this device, sent with every reading
#define DEVICE_ID       "florawatch-001"

// ---------------------------------------------------------------------------
// Sensor pins
// ---------------------------------------------------------------------------
#define SOIL_MOISTURE_PIN   A0    // Analog pin (ESP8266 only has one: A0)
#define DHT_PIN             D4    // Digital pin for DHT11 data line
#define POWER_LED_PIN       D0    // Digital pin for power/status indicator LED

#define DHT_TYPE             DHT11

// ---------------------------------------------------------------------------
// Soil moisture sensor calibration
// Raw analog readings (0-1023) from your specific sensor in air (dry) and
// fully submerged in water (wet). Recalibrate for your exact sensor.
// ---------------------------------------------------------------------------
#define SOIL_DRY_RAW    780   // analogRead() value in dry air
#define SOIL_WET_RAW    320   // analogRead() value in water

// ---------------------------------------------------------------------------
// Timing
// ---------------------------------------------------------------------------
#define READING_INTERVAL_MS       15000UL   // send a reading every 15 seconds
#define WIFI_CONNECT_TIMEOUT_MS   20000UL
#define HTTP_TIMEOUT_MS           10000UL

// ---------------------------------------------------------------------------
// Debug
// ---------------------------------------------------------------------------
#define SERIAL_BAUD_RATE  9600
#define DEBUG_ENABLED     true

#endif // CONFIG_H
