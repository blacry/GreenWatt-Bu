# Viva preparation

Use these as practice prompts. Learn the idea and explain it in your own words rather than memorizing every sentence.

## A short project introduction

> GreenWatt is a small educational website about renewable energy and household electricity use. It has a home page introducing solar, wind and hydropower, plus a calculator page with appliance and solar estimates. I built it with HTML for structure, CSS for design and responsive layout, and JavaScript for input handling and calculations. The results are estimates with stated assumptions, not professional predictions.

## Common questions and sample answers

### 1. What problem does your project address?

It helps a learner connect electricity use with familiar appliances and see a simple example of possible solar energy and savings.

### 2. Why did you choose this topic?

Electricity use and renewable energy are relevant in everyday life. The topic also gave me a chance to combine information pages, forms, calculations and responsive design.

### 3. What technologies did you use?

HTML structures the pages and forms, CSS styles them and adapts the layout to screen size, and JavaScript reads inputs and updates the results in the browser.

### 4. What is the difference between kW and kWh?

kW measures power. kWh measures energy used over time. A 1 kW device running for one hour uses 1 kWh.

### 5. How do you calculate appliance energy?

I multiply the example appliance's wattage by hours used each day, then divide by 1,000 to convert watt-hours to kilowatt-hours.

### 6. Why divide by 1,000?

Because the input appliance rating is in watts, but the result is in kilowatts. There are 1,000 watts in one kilowatt.

### 7. How does the solar estimate work?

It multiplies system size in kW by sunlight hours and a 0.75 performance allowance. Then it estimates a 30-day month and multiplies the energy by the entered electricity price.

### 8. What does the 0.75 factor mean?

It is a simple assumption to allow for losses and real-world conditions. It is not a measured value for the user's roof or a guarantee of actual solar output.

### 9. What does payback time mean here?

It divides the entered system cost by the estimated yearly savings. It is a simple estimate and does not include maintenance, financing, tariff changes or export rules.

### 10. Why are the results estimates?

Actual energy production depends on weather, location, roof direction, shading and equipment. Appliance use also varies. The project uses fixed sample values and simplified formulas.

### 11. How does JavaScript connect to the page?

It finds elements by their IDs, listens for form submissions, reads the values, calculates results and updates the page's text and visibility. The event listeners are attached after the document loads.

### 12. What is `event.preventDefault()` used for?

Submitting a form normally navigates or reloads the page. `preventDefault()` stops that default action so JavaScript can calculate and show the result on the current page.

### 13. Why use `DOMContentLoaded`?

It ensures the HTML elements exist before the script tries to find them and attach event listeners. The script is also loaded with `defer`.

### 14. How do you handle invalid inputs?

The HTML uses rules such as `required`, `min`, `max` and `step`. JavaScript also checks that values are finite and within sensible ranges. If the check fails, it shows a message and hides stale results.

### 15. Why keep appliance data in an array of objects?

Each appliance has related properties: a name, wattage and tip. An array lets the code loop over all examples, while each object keeps one appliance's information together.

### 16. What does `Intl.NumberFormat` do?

It formats a number for a locale and currency. In this project it displays costs as Indian rupees with suitable separators and decimal places.

### 17. How is the site responsive?

The CSS uses flexible layouts and media queries. At narrower widths, the page changes to a single-column layout so content and form controls fit smaller screens.

### 18. What accessibility features did you include?

Inputs have labels, keyboard focus is visible, results use live regions, the current navigation link is marked, and the usage meter exposes its value to assistive technology.

### 19. What is one limitation you would improve?

The appliance wattages are fixed examples. I could add a custom appliance option where the user enters its own wattage. I could also add measured or location-specific data with sources.

### 20. What did you learn?

I learned how HTML forms, CSS layouts and JavaScript event handling work together, and how to turn a formula into an interactive page while explaining assumptions.

## Practice the default solar example

With the default inputs, be ready to explain why 3 kW x 5 hours x 0.75 gives 11.25 kWh per day. The page then estimates 337.5 kWh in 30 days and 2,700 rupees in monthly savings at 8 rupees per kWh.

## Before your viva

- Open both pages and try each form and reset button.
- Explain one calculation without reading the documentation.
- Point to the HTML, CSS and JavaScript file and describe each one's role.
- State at least one limitation clearly.
- If asked about exact real-world solar performance, explain that the project uses assumptions and does not have location-specific weather or utility data.
