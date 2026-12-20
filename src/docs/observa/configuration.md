
# Configuration

Observa provides configuration properties to control its activation and dashboard endpoint.

## Enable Observa

Observa is disabled by default.

To enable it, add the following configuration:

```yaml
observa:
  enabled: true
```

## Dashboard Path

Configure the path used to access the dashboard.

```yaml
observa:
  dashboard-path: /observa
```

The dashboard is then available under the configured path.

For example:

```text
http://localhost:8080/observa
```

Replace the port and path according to your application configuration.

## Complete Configuration Example

```yaml
server:
  port: 8080

observa:
  enabled: true
  dashboard-path: /observa
```

## Disable Observa

To disable Observa explicitly:

```yaml
observa:
  enabled: false
```

When disabled, the Observa integration should not be activated.

## Actuator Metrics

Observa uses the Spring Boot Actuator metrics infrastructure.

Ensure your application has the appropriate Actuator and metrics dependencies and that the required metrics endpoints are available to the Observa integration.

## Environment-specific Configuration

You can enable Observa selectively using Spring profiles.

For example, in `application-local.yml`:

```yaml
observa:
  enabled: true
  dashboard-path: /observa
```

In a production environment, review access controls and restrict development-oriented metric exploration features before enabling them.

## Configuration Reference

| Property | Description | Default |
|---|---|---|
| `observa.enabled` | Enables or disables Observa | `false` |
| `observa.dashboard-path` | Dashboard endpoint path | Verify against current implementation |

Always refer to the actual application configuration and release documentation for the supported properties.
