<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-car-sim — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-car-sim-v1`
- **Display Name**: Car Sim Soft-Body Vehicle Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `carSimSoftBodyVehicleToRepositoryAnchor` -> `gov.RepositoryAnchor`, `carSimSoftBodyVehicleToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VehicleAssembly` (PK: `entityId`) — A complete soft-body vehicle definition containing mass nodes, beams, and powertrain parameters, ported from kami-vehicle.
- `MassNode` (PK: `entityId`) — A single point mass within a soft-body vehicle, representing a structural or body component.
- `BeamConnection` (PK: `entityId`) — A structural beam linking two mass nodes, defining stiffness and damping properties.
- `GarageConfig` (PK: `entityId`) — EDN-based garage configuration defining day/night lighting, vehicle spawn points, and garage layout.
- `GroundMap` (PK: `entityId`) — Terrain configuration defining ground elevation, surface properties, and collision geometry.
- `SceneComposition` (PK: `entityId`) — A composed scene linking vehicles, garage, and ground into a runnable simulation state.
