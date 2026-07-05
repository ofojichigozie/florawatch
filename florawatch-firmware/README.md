# FloraWatch Firmware

ESP8266 sketch that reads soil moisture, temperature and humidity and posts each reading to the FloraWatch backend over HTTPS.

## Hardware

| Component              | ESP8266 Pin |
|-------------------------|-------------|
| Soil moisture sensor    | A0          |
| DHT11 data pin          | D4          |
| Power indicator LED     | D0          |

## Setup (Arduino CLI)

All commands below assume you're running them from inside this
`florawatch-firmware` folder, using `.` as the sketch path.

### 1. Install Arduino CLI

- **Windows (winget):** `winget install ArduinoSA.CLI`
- **macOS (Homebrew):** `brew install arduino-cli`
- **Linux:**
  ```bash
  curl -fsSL https://raw.githubusercontent.com/arduino/arduino-cli/master/install.sh | sh
  ```

Verify it's installed:

```bash
arduino-cli version
```

### 2. Initialize the CLI config (first time only)

```bash
arduino-cli config init
```

### 3. Install the ESP8266 board package

```bash
arduino-cli config add board_manager.additional_urls https://arduino.esp8266.com/stable/package_esp8266com_index.json
arduino-cli core update-index
arduino-cli core install esp8266:esp8266
```

### 4. Install the required libraries

```bash
arduino-cli lib install "DHT sensor library"
arduino-cli lib install "Adafruit Unified Sensor"
arduino-cli lib install "ArduinoJson"
```

### 5. Configure the sketch

Edit `config.h` and set your Wi-Fi credentials, backend host, device API
key, device ID, and soil moisture calibration values (see the comments
in the file).

### 6. Find your board's port

```bash
arduino-cli board list
```

Note the port (e.g. `COM3` on Windows, `/dev/ttyUSB0` on Linux/macOS).

### 7. Compile

```bash
arduino-cli compile --fqbn esp8266:esp8266:nodemcuv2 .
```

Replace `nodemcuv2` with your exact board if different, e.g.
`esp8266:esp8266:d1_mini` for a Wemos D1 Mini.

### 8. Upload

```bash
arduino-cli upload -p COM3 --fqbn esp8266:esp8266:nodemcuv2 .
```

### 9. Monitor serial output

```bash
arduino-cli monitor -p COM3 -c baudrate=9600
```

## LED status

- **Solid on:** Wi-Fi connected
- **Off:** not yet connected / connection lost
- **3 fast blinks:** reading cycle skipped, no Wi-Fi
- **2 slow blinks:** DHT11 read failure
- **5 rapid blinks:** reading captured but the API upload failed
