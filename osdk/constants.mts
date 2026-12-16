export const REPO_FULL_NAME = "cloud-itonami/app-itonami-car-sim" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-car-sim-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carsimsoftbodyvehicle" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCarSim" as const;
export const ONTOLOGY_DISPLAY_NAME = "Car Sim Soft-Body Vehicle Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kami-app-car-sim soft-body vehicle simulation domain layer, modelling vehicle assemblies, mass nodes, beam connections, garage configurations, ground maps, and scene compositions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "carSimSoftBodyVehicleToRepositoryAnchor",
    "fromObject": "VehicleAssembly",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "carSimSoftBodyVehicleToCanonicalParent",
    "fromObject": "VehicleAssembly",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/car-sim-soft-body-vehicle-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleAssembly": "entityId",
  "MassNode": "entityId",
  "BeamConnection": "entityId",
  "GarageConfig": "entityId",
  "GroundMap": "entityId",
  "SceneComposition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vehicle-assembly": {
    "objectType": "VehicleAssembly",
    "primaryKey": "entityId"
  },
  "update-beam-parameters": {
    "objectType": "BeamConnection",
    "primaryKey": "entityId"
  },
  "activate-garage-day-night": {
    "objectType": "GarageConfig",
    "primaryKey": "entityId"
  },
  "toggle-ground-elevation": {
    "objectType": "GroundMap",
    "primaryKey": "entityId"
  },
  "compose-new-scene": {
    "objectType": "SceneComposition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
