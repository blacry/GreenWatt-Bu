# GreenWatt project guide

This guide explains how the pages and code fit together. Start with the browser flow, then connect each visible part to its source file.

## Purpose and scope

GreenWatt introduces three renewable electricity sources and gives visitors a way to explore two simple energy calculations. It is a static front-end project: it does not have a server, database, user accounts or external libraries.

## How a visitor uses it

1. The browser opens `index.html`, which presents the project and links to the calculator.
2. The visitor opens `calculator.html` and changes the sample form values.
3. The browser checks required fields and numeric limits declared in the HTML.
4. When a form is submitted, `script.js` reads its values, calculates estimates and updates result elements on the same page.
5. Resetting a form restores its sample values and clears the displayed result.

## Files and responsibilities

### `index.html`

The home page introduces solar, wind and hydropower, explains the project problem and objectives, and links to the calculator. Its content is written in HTML. It uses shared styles from `style.css`.

### `calculator.html`

This page contains both calculator forms and the spaces where results appear. Each input has a label. The page also explains formulas and limitations so visitors can understand that outputs are estimates.

The script is loaded in the document head with `defer`. This tells the browser to download it while parsing HTML and run it after the page has been parsed.

### `style.css`

This file controls the shared colors, spacing, typography, cards, buttons, form layout and results. The `:root` section defines reusable CSS custom properties. Flexbox and Grid arrange content. Media queries change the layout on smaller screens, and a reduced-motion rule respects a visitor's system preference.

### `script.js`

This file contains the calculator logic:

- `appliances` is an array of objects. Each object stores a sample name, wattage and energy-saving tip.
- `formatRupees()` formats money as Indian rupees using `Intl.NumberFormat`.
- `addApplianceOptions()` creates the appliance dropdown options from the array.
- `calculateSolar()` reads solar inputs, checks them, calculates estimates and updates the result fields.
- `calculateAppliance()` reads the selected appliance and usage inputs, calculates energy and cost, then updates the meter and tip.
- `showSolarError()` and `showApplianceError()` display an error message and hide stale results.
- `resetResult()` clears results when a form is reset.
- The `DOMContentLoaded` listener wires up the dropdown, submit handlers and reset handlers after the document is ready.

## How the page updates

The JavaScript uses `document.getElementById()` to find HTML elements. It reads form values, uses JavaScript arithmetic, then writes visible output through `textContent`. For example, the appliance calculator writes a formatted cost into the element whose ID is `appliance-cost`.

The `hidden` property switches placeholder and result sections on or off. CSS width updates the visual meter. Its `aria-valuenow` value is also updated so assistive technology can read the meter value.

## HTML validation and JavaScript checks

The HTML inputs provide rules such as `required`, `min`, `max` and `step`. Browsers use these rules to prevent many invalid submissions. The JavaScript also checks that values are finite and sensible before calculating, and it displays a message if a check fails.

## Accessibility basics

- Each form field has a matching `<label for="...">` and input `id`.
- Result containers use `aria-live="polite"` so assistive technology can announce updated results.
- The navigation marks the current page with `aria-current="page"`.
- Keyboard users get visible focus outlines.
- The appliance meter uses the progressbar role and exposes its current value.

## Main limitations

This is a learning model, not a professional solar quotation tool. It uses fixed sample appliance power ratings and fixed calculation assumptions. It does not model hourly weather, roof shading, panel degradation, appliance cycling, taxes, financing, maintenance or detailed utility export rules. See [formulas and assumptions](formulas-and-assumptions.md) for the exact formulas.
