
# Troubleshooting

This guide covers common issues when integrating and using Observa.

## Application Does Not Start

Check the following:

- Java version matches the current build requirements.
- Spring Boot dependencies are compatible.
- Maven dependencies resolve successfully.
- Observa configuration properties are valid.

Review the application startup logs for the underlying exception.

## Dashboard Is Not Accessible

Verify:

1. Observa is enabled.
2. The configured dashboard path is correct.
3. The application is running.
4. The dashboard endpoint is registered.
5. No application security or servlet configuration is blocking access.

Example configuration:

```yaml
observa:
  enabled: true
  dashboard-path: /observa
```

## No Metrics Are Displayed

Check:

- Spring Boot Actuator and the required metrics infrastructure are available.
- The application is exposing the expected metrics.
- The metric name is valid.
- The metric has measurements available.
- The required metric tags are present.

## Metric Explorer Does Not Show Expected Metrics

Verify that the relevant metrics are registered in the application.

Some metrics are only available after the corresponding application activity occurs.

For example, HTTP request metrics may not appear until requests have been processed.

## Dashboard Panel Has No Data

Check:

- The selected metric exists.
- The metric has data.
- The selected panel type is appropriate.
- The metric tags and measurements are valid.

## Changes Are Not Reflected

Try:

1. Refreshing the dashboard.
2. Checking the selected refresh interval.
3. Reviewing browser developer console errors.
4. Checking the application logs.

## Security Considerations

Development-oriented metric exploration can expose application and infrastructure information.

Restrict access to the dashboard and disable or protect development-only exploration capabilities in production.

## Still Need Help?

Report issues through the Observa GitHub repository:

https://github.com/observa2027/observa-dashboard

Include the following information when reporting an issue:

- Java version.
- Spring Boot version.
- Observa version.
- Relevant configuration.
- Error message or application logs.
- Steps to reproduce the issue.
