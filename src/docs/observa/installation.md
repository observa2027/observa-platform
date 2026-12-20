
# Installation

This guide explains the installation approach for the current Observa development version.

## Current Release Status

Observa is currently maintained as a source project.

The Maven Central release has not yet been published.

Do not use an assumed Maven Central dependency coordinate until the official release is announced.

## Prerequisites

- Java Development Kit 21.
- Apache Maven.
- A Spring Boot application.
- Spring Boot Actuator metrics infrastructure.

## Option 1: Build Observa from Source

Clone the repository:

```bash
git clone https://github.com/observa2027/observa-dashboard.git
```

Navigate to the project:

```bash
cd observa-dashboard
```

Build the Maven project:

```bash
mvn clean install
```

This builds the parent project and its configured Maven modules.

## Option 2: Add the Starter Dependency

The starter module is intended to be the integration entry point for Spring Boot applications.

The exact Maven dependency coordinates will be documented here after confirming the starter module's `artifactId` and publishing the release.

## Verify Installation

After integrating the starter into a sample application:

1. Confirm that the application starts successfully.
2. Enable Observa using application configuration.
3. Verify the dashboard endpoint.
4. Explore available application metrics.

## Next steps

Continue with the [Configuration Guide](./configuration.md).
