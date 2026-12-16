<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-data-center-ops — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-data-center-ops-v1`
- **Display Name**: Data Center Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dataCenterOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dataCenterOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Facility` (PK: `entityId`) — A physical data center facility containing racks, power zones, and network infrastructure.
- `PowerZone` (PK: `entityId`) — A logical power distribution zone within a facility that groups racks by electrical supply path.
- `Rack` (PK: `entityId`) — A physical rack unit within a facility power zone housing compute, storage, or network equipment.
- `SlaAgreement` (PK: `entityId`) — A service level agreement governing availability, performance, and compliance targets for infrastructure services.
- `DependencyNode` (PK: `entityId`) — A node in the global infrastructure dependency graph representing a service, component, or resource.
- `CoverageReport` (PK: `entityId`) — A generated report summarizing infrastructure coverage, dependency completeness, and SLA compliance status.
