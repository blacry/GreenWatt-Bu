# GreenWatt

GreenWatt is a beginner-friendly web project about renewable energy and everyday electricity use. It introduces solar, wind and hydropower, then lets visitors try two simple calculators: an appliance energy estimate and a solar savings estimate.

This project is intended for learning and classroom demonstration. The outputs are estimates based on the assumptions described on the calculator page; they are not equipment quotes or guaranteed bill savings.

## Run the project

No installation, server, account or internet connection is required.

1. Open `index.html` in a web browser.
2. Select **Energy Calculator** in the navigation or click **Try the calculator**.
3. Change the sample values and submit either calculator form.

The calculator's JavaScript is included in `script.js` and loaded with the `defer` attribute. The home page does not need JavaScript.

## Project files

```text
.
|-- index.html                  Home page and renewable energy introduction
|-- calculator.html             Calculator forms, results and assumptions
|-- style.css                   Shared layout, colors and responsive styles
|-- script.js                   Appliance data and calculator behavior
|-- README.md                   Project introduction and run instructions
`-- docs/
    |-- project-guide.md        Page structure and code walkthrough
    |-- formulas-and-assumptions.md
    `-- viva-prep.md            Review questions and sample answers
```

## What the project demonstrates

- **HTML:** semantic page sections, navigation, forms, labels, tables and lists.
- **CSS:** shared design tokens, Flexbox, CSS Grid, focus styles, breakpoints and reduced-motion support.
- **JavaScript:** arrays and objects, loops, functions, event listeners, input checks, calculations and DOM updates.
- **Accessibility basics:** labels connected to inputs, keyboard focus styles, live result areas, current-page navigation state and an accessible progress meter.

## Calculator features

### Appliance estimate

Choose a sample appliance, enter daily hours and an electricity price. The page estimates daily energy in kWh, a 30-day cost, a saving tip and a visual daily-use meter. Example appliance wattages are stored near the top of `script.js`.

### Solar estimate

Enter system size, daily sunlight hours, electricity price and system cost. The page estimates daily and monthly energy, monthly savings, simple payback time and yearly CO2 avoided.

## Learning notes

Read the docs in this order before a viva:

1. [Project guide](docs/project-guide.md)
2. [Formulas and assumptions](docs/formulas-and-assumptions.md)
3. [Viva preparation](docs/viva-prep.md)

## Possible future improvements

- Let visitors enter a custom appliance and its wattage.
- Add a chart comparing appliances or different solar system sizes.
- Store user preferences locally in the browser.
- Replace sample assumptions with clearly sourced, location-specific data.
- Add automated checks for form calculations and validation.
