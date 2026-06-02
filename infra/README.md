# Infrastructure

Infrastructure-as-code and deployment configuration live here.

Planned folders:

- `terraform`: cloud resources for AWS `af-south-1`.
- `helm`: Kubernetes Helm charts.
- `argocd`: GitOps application definitions.
- `docker`: Dockerfiles and local compose support.

Production deploys should be GitOps-driven through ArgoCD.
