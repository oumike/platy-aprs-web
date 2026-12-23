// Single source of truth for hardware targets. Used by both the Devices section
// (info display) and the Flasher (manifest selection). `env` is the PlatformIO
// env name in oumike/platy-aprs, which is also the release asset's board name.
// A board with `deb: true` is a Linux app, not firmware: it is offered as a
// direct .deb download and left out of the flasher.
import { withBase } from './basePath'

export const DEVICES = [
  {
    env: 'm9',
    buy: { seller: 'Elecrow', href: 'https://www.elecrow.com/thinknode-m9-meshcore-communication-terminal-with-full-keyboard-2-4inch-lcd-esp32-s3-lr1110-gps-2300mah.html' },
    name: 'Elecrow ThinkNode M9',
    chip: 'ESP32-S3',
    desc: 'LR1110 LoRa, 2.4″ 320×240 display, QWERTY keypad with D-pad and Messages/Map keys, GPS, microSD.',
    link: 'https://www.elecrow.com/thinknode-m9-meshcore-communication-terminal-with-full-keyboard-2-4inch-lcd-esp32-s3-lr1110-gps-2300mah.html',
    image: withBase('/devices/m9.jpg'),
  },
  {
    env: 'wio-tracker-l2',
    buy: { seller: 'Seeed Studio', href: 'https://www.seeedstudio.com/Wio-Tracker-L2-Pro-for-Meshtastic-p-0000.html' },
    name: 'Seeed Wio Tracker L2',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 320×240 touch panel, L76K GPS, SDMMC microSD. BOOT is Back; hold it for Home.',
    link: 'https://www.seeedstudio.com/Wio-Tracker-L2-Pro-for-Meshtastic-p-0000.html',
    image: withBase('/devices/wio-tracker-l2.jpg'),
  },
  {
    env: 'tdeck-plus',
    name: 'LilyGo T-Deck Plus',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 2.8″ 320×240 touch display, QWERTY keyboard, trackball, L76K GPS, microSD.',
    link: 'https://lilygo.cc/products/t-deck-plus-1',
    image: withBase('/devices/tdeck.png'),
  },
  {
    env: 'mesh-deck',
    name: 'Attaky Mesh Deck/Pager',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 2.0″ 320×240 touch display, 48-key keyboard module, D-pad, ATGM336H GPS. With a LoRa Pager or Pager 1W: microSD, buzzer and vibration.',
    link: 'https://github.com/Attaky-Module',
    image: withBase('/devices/mesh-deck.jpg'),
    // A reset straight out of download mode can hang this board.
    flashNote: 'After flashing, power-cycle the Mesh Deck to boot it; it can hang on the reset that follows the flash.',
    // Shown under the flasher when this board is picked; `id` names the modal
    // it opens (Flasher.jsx DOCS).
    docs: { lead: 'Fitting a LoRa Pager or Pager 1W?', label: 'Mesh Deck LoRa Modules', id: 'mesh-deck-modules' },
  },
  {
    env: 'crowpanel-35',
    buy: { seller: 'Muzi Works', href: 'https://muzi.works/products/elecrow-crowpanel-advance-3-5' },
    name: 'Elecrow CrowPanel Advance 3.5',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa module, 3.5″ 480×320 IPS touch panel, microSD. No battery, GPS or sound; double-tap the screen to wake it.',
    link: 'https://muzi.works/products/elecrow-crowpanel-advance-3-5',
    image: withBase('/devices/crowpanel-35.jpg'),
  },
  {
    env: 'crowpanel-50',
    buy: { seller: 'Elecrow', href: 'https://www.elecrow.com/crowpanel-advance-5-0-hmi-esp32-ai-display-800x480-ips-artificial-intelligent-touch-screen.html' },
    name: 'Elecrow CrowPanel Advance 5.0',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa module, 5″ 800×480 IPS touch panel. Set the function DIP switch to the wireless module, which takes the microSD pins. No battery, GPS, sound or microSD. For V1.2 and later boards.',
    link: 'https://www.elecrow.com/crowpanel-advance-5-0-hmi-esp32-ai-display-800x480-ips-artificial-intelligent-touch-screen.html',
    image: withBase('/devices/crowpanel-50.jpg'),
  },
  {
    env: 'tlora-pager',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-lora-pager-us-915-mhz-lora-esp32-s3-handheld-aiot-programmable-development-device-k257-01' },
    name: 'LilyGo T-LoRa Pager',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 480×222 TFT, QWERTY keyboard, scroll wheel, GPS, speaker, microSD.',
    link: 'https://lilygo.cc/',
    image: withBase('/devices/tlora-pager.png'),
  },
  {
    env: 'tdeck-pro',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-deck-pro-a7682e-4g-us-915-mhz' },
    name: 'LilyGo T-Deck Pro',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 3.1″ 240×320 e-paper with touch, QWERTY keyboard, GPS, microSD. Black-and-white UI built for e-paper.',
    link: 'https://lilygo.cc/products/t-deck-pro',
    image: withBase('/devices/tdeck-pro.jpg'),
  },
  {
    env: 'tab5',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/products/m5stack-tab5-iot-development-kit-esp32-p4' },
    name: 'M5Stack Tab5',
    chip: 'ESP32-P4',
    desc: '5″ 1280×720 touch screen that turns to match how it is held, optional Tab5 Keyboard, microSD. No LoRa radio or GPS: an APRS-IS station over Wi-Fi that reaches RF through a Bluetooth or TCP KISS TNC.',
    link: 'https://docs.m5stack.com/en/core/Tab5',
    image: withBase('/devices/tab5.jpg'),
  },
  {
    env: 'cardputer-zero',
    deb: true,
    name: 'M5Stack CardputerZero',
    chip: 'Linux · arm64',
    desc: 'Runs Platy APRS as a Linux app: the LCD app on its screen and keyboard, plus a desktop app. LoRa APRS through the Cap LoRa-1262, or APRS-IS, a Bluetooth or TCP KISS TNC. Install the .deb from the CardputerZero App Store or download it here.',
    link: 'https://github.com/oumike/platy-aprs/blob/main/docs/CARDPUTER_ZERO.md',
  },
]

// Boards the browser flasher can write.
export const FLASHABLE = DEVICES.filter(d => !d.deb)
