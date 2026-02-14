<div align="center">

# Meeting Cost Calculator

**Real-time calculator showing exactly how much money is spent in meetings based on participant count and hourly rates**

![JavaScript](https://img.shields.io/badge/JavaScript-333?style=flat-square) ![Chrome Extension API](https://img.shields.io/badge/Chrome%20Extension%20API-333?style=flat-square) ![LocalStorage](https://img.shields.io/badge/LocalStorage-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Browser%20Extension-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-11%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Meetings are invisible money pits; teams waste hours without realizing the financial burn rate of having 10 people in a 30-minute call

## Who Is This For?

Remote team managers, consultants, scrum masters


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Live cost counter that updates every second during meetings**
- **Salary preset manager for quick team configuration**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| JavaScript | Core dependency |
| Chrome Extension API | Core dependency |
| LocalStorage | Core dependency |

## Getting Started

### Prerequisites

- Google Chrome or any Chromium-based browser
- Developer mode enabled in chrome://extensions

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-meeting-cost-calculator.git
cd mvp-meeting-cost-calculator
```

2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked** and select the project folder
5. The extension icon will appear in your toolbar

## Usage Guide

### Core Workflows

**1. Live cost counter that updates every second during meetings**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Salary preset manager for quick team configuration**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ⚠️ Needs attention |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ⚠️ Needs attention |
| Has tab navigation | ⚠️ Needs attention |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 11/14**

## Project Structure

```
├── manifest.json         # Extension manifest (V3)
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── background.js         # Service worker
└── icons/                # Extension icons
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
