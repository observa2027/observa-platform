
# Features

Observa provides dashboard capabilities to explore and visualise application metrics.

## Integrated Dashboard

Access the Observa dashboard through your Spring Boot application.

![Observa Dashboard](./assets/images/dashboard-overview.png)

## Metric Explorer

Explore available metrics and inspect their measurements and tags.

![Metric Explorer](./assets/images/metric-explorer.png)

## Dashboard Panels

Create panels to organise and display application metrics.

Observa currently supports the following panel types:

| Panel type | Purpose |
|---|---|
| VALUE | Display a metric value |
| TABLE | Display metric data in tabular form |
| LINE | Visualise metric trends |
| BAR | Compare metric values |

![Dashboard Panels](./assets/images/dashboard-overview.png)

## Configurable Refresh Intervals

Configure how frequently dashboard panels refresh.

Available options in the current UI:

- Off
- 5 seconds
- 10 seconds
- 30 seconds
- 1 minute
- 5 minutes

## Dashboard Management

Organise monitoring information using dashboards and panels.

The current UI supports:

- Creating and editing panels.
- Selecting metrics.
- Configuring panel visualisation.
- Configuring refresh intervals.
- Exporting dashboard configuration as JSON.

## Technology Foundation

Observa is built around the Spring Boot ecosystem and uses application metrics exposed through the Actuator metrics infrastructure.

The dashboard UI uses React and visualisation components to present metric information.

> Feature availability depends on the metrics exposed by the integrated application and the current Observa implementation.
