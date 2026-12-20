
# Getting Started

This guide introduces Observa and explains the initial steps for exploring its capabilities.

## Prerequisites

The current Observa source project uses the following build baseline:

| Requirement | Current baseline |
|---|---|
| Java | 21 |
| Spring Boot | 4.1.2 |
| Build tool | Maven |
| Frontend | React |
| Metrics infrastructure | Spring Boot Actuator |

These are the current project build settings, not a guarantee of compatibility with every Java or Spring Boot version.

## Step 1: Understand the Integration

Observa is designed to integrate with a Spring Boot application.

The integration consists of:

- Observa starter dependency.
- Spring Boot auto-configuration.
- Application metrics infrastructure.
- Observa dashboard.

## Step 2: Enable Observa

Configure Observa in your application's configuration file.

```yaml
observa:
  enabled: true
  dashboard-path: /observa
```

## Step 3: Start Your Application

Start your Spring Boot application using your normal development workflow.

Verify that the application starts successfully and that the Observa integration is activated.

## Step 4: Access the Dashboard

Open the dashboard using the configured dashboard path.

```text
http://localhost:8080/observa
```

Replace `8080` with your application's configured port.

## Step 5: Explore Metrics

Once the dashboard is available:

1. Open the Metric Explorer.
2. Explore the available metrics.
3. Select a metric for visualisation.
4. Create a dashboard panel.
5. Choose an appropriate panel type.
6. Configure the refresh interval.

## Next steps

- [Installation](./installation.md)
- [Configuration](./configuration.md)
- [Dashboard Guide](./dashboard-guide.md)
