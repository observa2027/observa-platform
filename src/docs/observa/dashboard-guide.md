
# Dashboard Guide

This guide explains how to work with the Observa Dashboard.

## Access the Dashboard

Open your Spring Boot application's configured Observa dashboard path.

For the default example:

```text
http://localhost:8080/observa
```

![Dashboard Overview](./assets/images/dashboard-overview.png)

## Metric Explorer

The Metric Explorer helps you explore the metrics available from your application.

You can use it to:

- Discover available metrics.
- Inspect metric measurements.
- Explore metric tags.
- Identify metrics suitable for dashboard panels.

![Metric Explorer](./assets/images/metric-explorer.png)

## Create a Dashboard Panel

Use the Add Panel option to create a new visualisation.

Typical workflow:

1. Open the dashboard.
2. Select Add Panel.
3. Choose a metric.
4. Select the panel type.
5. Configure the panel.
6. Save your changes.

![Add Dashboard Panel](./assets/images/add-panel.png)

## Supported Panel Types

### Value

Displays a metric value.

### Table

Displays metric information in a tabular format.

### Line

Displays metric trends over time.

### Bar

Displays metric comparisons using a bar chart.

## Configure Refresh

Select the required refresh interval for a panel.

Available options:

- Off
- 5 seconds
- 10 seconds
- 30 seconds
- 1 minute
- 5 minutes

## Edit a Panel

Use Edit Panel to update an existing panel's configuration.

Depending on the panel configuration, you can update the selected metric, visualisation type and refresh interval.

## Export Dashboard Configuration

Use the JSON export option to export dashboard configuration.

This is useful for keeping a copy of your dashboard setup.

## Product Walkthrough


Watch the following demonstration to see the Observa Dashboard in action.

[VIDEO:product-walkthrough]
