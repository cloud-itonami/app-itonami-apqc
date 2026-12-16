<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-apqc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-apqc-v1`
- **Display Name**: APQC PCF Coordinator Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `apqcPcfCoordinatorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `apqcPcfCoordinatorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProcessCategory` (PK: `entityId`) — A node in the APQC PCF v7.4 hierarchical classification tree, sourced from the authoritative L1 catalog boundary.
- `CoverageSnapshot` (PK: `entityId`) — Point-in-time measurement of PCF category coverage across the actor's materialized subprocess graph.
- `SubprocessDefinition` (PK: `entityId`) — A materialized subprocess cell compiled from kotoba-clj defgraph to WASM Component, bound to a PCF category.
- `LexiconContract` (PK: `entityId`) — A validated contract binding wire lexicons to kotoba S-form specifications, ensuring schema integrity across the mesh.
- `ActorIdentity` (PK: `entityId`) — Registered identity record for the apqc actor, binding DID, ISIC classification, and mesh placement.
- `RepositoryContract` (PK: `entityId`) — Governed contract binding repository-level invariants including dependency floors, build integrity, and test coverage.
