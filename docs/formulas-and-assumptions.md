# Formulas and assumptions

These are the formulas currently implemented in `script.js`. They are simplified for a classroom demonstration.

## Units to know

- **Watt (W):** a unit of power, or the rate at which a device uses energy.
- **Kilowatt (kW):** 1,000 watts.
- **Kilowatt-hour (kWh):** a unit of energy. A 1 kW device running for one hour uses 1 kWh.
- **Electricity price:** the assumed cost of one kWh, entered in rupees per kWh.

## Solar estimate

### Daily energy

```text
daily energy (kWh) = system size (kW) x sunlight hours x 0.75
```

The `0.75` factor is a simple performance allowance for system and environmental losses. It is an assumption, not a measured efficiency for a particular installation.

### Monthly energy and savings

```text
monthly energy (kWh) = daily energy x 30
monthly savings (rupees) = monthly energy x electricity price
yearly savings (rupees) = monthly savings x 12
```

The estimate assumes a 30-day month and that every generated kWh replaces electricity purchased from the grid. If some power is exported or unused, real bill savings can differ.

### Simple payback

```text
simple payback (years) = system cost / yearly savings
```

This is a basic division, not a financial forecast. It excludes maintenance, financing, changing tariffs, export credits and other costs.

### Yearly CO2 avoided

```text
yearly CO2 avoided (kg) = daily energy x 365 x 0.82
```

The `0.82 kg CO2 per kWh` factor is an illustrative value used by this project. Electricity generation mix and emissions vary by location and year, so this is not a precise emissions result.

## Appliance estimate

### Daily energy

```text
daily energy (kWh) = appliance power (W) x hours per day / 1,000
```

The appliance wattage comes from the selected example in the `appliances` array in `script.js`.

### Monthly cost

```text
monthly cost (rupees) = daily energy x 30 x electricity price
```

This assumes the listed wattage is drawn for every hour entered, every day of a 30-day month. Real power use varies. For example, a refrigerator cycles on and off rather than drawing its full rated power continuously.

## Worked examples with the default values

### Solar defaults

Inputs: 3 kW system, 5 sunlight hours per day, 8 rupees per kWh, and 180,000 rupees system cost.

```text
Daily energy   = 3 x 5 x 0.75       = 11.25 kWh
Monthly energy = 11.25 x 30         = 337.50 kWh
Monthly saving = 337.50 x 8         = 2,700 rupees
Yearly saving  = 2,700 x 12         = 32,400 rupees
Simple payback = 180,000 / 32,400   = 5.6 years (rounded)
CO2 avoided    = 11.25 x 365 x 0.82 = 3,367 kg/year (rounded)
```

### Appliance defaults

The initial appliance is a 9 W LED bulb, used 5 hours per day, at 8 rupees per kWh.

```text
Daily energy = 9 x 5 / 1,000 = 0.045 kWh
Monthly cost = 0.045 x 30 x 8 = 10.80 rupees
```

## Rounding and display

Energy values are generally displayed to two decimal places. Payback is shown to one decimal place. Yearly CO2 avoided is rounded to the nearest whole kilogram. Currency is formatted with `Intl.NumberFormat` for the `en-IN` locale and INR currency.
