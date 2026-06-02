# MedCore Development Documentation

MedCore SA is a South African healthcare operations platform for multi-site medical groups, pharmacies, and hospitals. This documentation set converts the approved PRD into implementation-facing guidance for engineering, QA, DevOps, product, and compliance teams.

## Documentation Map

- [product.md](product.md) - product vision, phases, users, revenue model, scope boundaries.
- [repo-structure.md](repo-structure.md) - structured repository organisation for backend, frontend, infrastructure, and shared packages.
- [architecture.md](architecture.md) - system architecture, module boundaries, backend package layout, infrastructure choices.
- [frontend.md](frontend.md) - dashboard UI specification based on the supplied reference image and aligned to MedCore workflows.
- [api.md](api.md) - REST API conventions and Phase 0 inventory endpoint contract.
- [data-model.md](data-model.md) - core entities, schema rules, audit immutability, and phase-specific models.
- [security-compliance.md](security-compliance.md) - RBAC, POPIA, HPCSA, SAPC, SARS, audit, encryption, and data residency requirements.
- [roadmap.md](roadmap.md) - phased delivery plan, sprint sequencing, milestones, and dependencies.
- [testing.md](testing.md) - definition of done, test strategy, performance targets, and go-live checks.
- [devops.md](devops.md) - environments, CI/CD, hosting, observability, backups, and load-shedding resilience.

## Build Principle

The product must be built phase-by-phase. Phase 0 ships first as an inventory MVP with no patient data. Later clinical, billing, pharmacy, payroll, patient, hospital, and AI modules must extend the same secure platform without breaking the multi-site, role-scoped foundation.
