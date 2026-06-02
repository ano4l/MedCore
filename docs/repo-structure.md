# Repository Organisation

This repository should be structured as a modular monorepo. The backend remains a Spring Boot modular monolith until Phase 4 scale requires service extraction.

## Recommended Layout

```text
MedCore/
  README.md
  docs/
    README.md
    product.md
    repo-structure.md
    architecture.md
    frontend.md
    api.md
    data-model.md
    security-compliance.md
    roadmap.md
    testing.md
    devops.md
  apps/
    api/
      pom.xml
      src/main/java/com/medcore/
      src/main/resources/
      src/test/java/com/medcore/
    web/
      package.json
      next.config.js
      src/app/
      src/components/
      src/features/
      src/lib/
      src/styles/
    mobile/
      package.json
      app/
      src/
  packages/
    api-client/
    config/
    ui/
    validators/
  infra/
    terraform/
    helm/
    argocd/
    docker/
  database/
    migrations/
    seeds/
  scripts/
    import/
    reports/
    ops/
  .github/
    workflows/
```

## Backend Package Layout

Use the package root `com.medcore`.

```text
com.medcore
  .auth
  .patient
  .emr
  .billing
  .pharmacy
  .inventory
  .payroll
  .hr
  .analytics
  .notifications
  .integration
  .hospital
  .common
```

Each module owns its controllers, services, repositories, DTOs, validators, and events. Domain objects do not cross module boundaries directly. Use application services, DTOs, or events.

## Frontend Layout

```text
apps/web/src/
  app/
    (auth)/
    (dashboard)/
    inventory/
    patients/
    appointments/
    billing/
    pharmacy/
    payroll/
    reports/
    settings/
  components/
    layout/
    navigation/
    cards/
    tables/
    forms/
    charts/
    feedback/
  features/
    dashboard/
    inventory/
    patients/
    appointments/
    billing/
    pharmacy/
    payroll/
    reports/
  lib/
    api/
    auth/
    permissions/
    query/
    formatters/
  styles/
    globals.css
```

## Naming Rules

- Backend modules use singular package names: `inventory`, `patient`, `billing`.
- API paths use plural resources: `/api/v1/stock-items`.
- Frontend route folders use lowercase kebab case where needed.
- Database tables use snake_case plural nouns.
- DTOs end in `Request`, `Response`, or `Dto`.
- Events end in `Event`, for example `StockLevelBreachedEvent`.

## Branching and Delivery

- `main` is deployable.
- Feature branches use `feature/<phase>-<short-name>`.
- Bug fixes use `fix/<short-name>`.
- Database migrations are mandatory for schema changes.
- CI must run tests, linting, build, container scan, and migration validation before merge.
