
# Architecture

Observa follows a modular architecture designed to integrate with Spring Boot applications.

## High-Level Architecture

The current project is organised into two Maven modules:

- `autoconfigure`
- `starter`

The dashboard UI is delivered as part of the Observa application integration.

```mermaid
flowchart TD
    A[Spring Boot Application] --> B[Observa Starter]
    B --> C[Observa Auto Configuration]
    C --> D[Spring Boot Actuator]
    D --> E[Application Metrics]
    E --> F[Observa Dashboard]
    F --> G[Metric Explorer]
    F --> H[Dashboard Panels]
    H --> I[Value / Table / Line / Bar]
```

## Maven Modules

### Autoconfigure

The `autoconfigure` module provides the Spring Boot integration and configuration required to initialise Observa.

Its responsibilities include:

- Observa configuration properties.
- Conditional activation.
- Dashboard MVC integration.
- Integration with the Spring Boot application.

### Starter

The `starter` module provides the dependency entry point for applications integrating Observa.

It brings together the required Observa integration dependencies.

## Application Metrics

Observa uses the Spring Boot Actuator metrics infrastructure to access application metrics.

Metrics can contain measurements and tags that help describe application behaviour.

The Metric Explorer provides a UI for exploring available metrics.

## Dashboard UI

The dashboard provides a visual interface for working with metrics.

Its current capabilities include:

- Dashboard and panel management.
- Metric selection.
- Multiple panel visualizations.
- Configurable refresh intervals.
- JSON dashboard export.

## Configuration-driven Activation

Observa is disabled by default and can be enabled through application configuration.

```yaml
observa:
  enabled: true
  dashboard-path: /observa
```

## Architecture Evolution

The current implementation uses Java 21 and Spring Boot 4.1.2 as its build baseline.

Future development will introduce compatibility across additional Java and Spring Boot generations through an appropriate modular release strategy.
