export const REPO_FULL_NAME = "cloud-itonami/app-itonami-car-sim" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-car-sim-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carsimsoftbodyvehicle" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCarSim" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Car-Sim Soft-Body Vehicle Domain" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the soft-body vehicle simulation domain layer covering vehicle assemblies, mass nodes, beams, garage configurations, ground maps, and scene compositions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "compose-new-scene": {
    "objectType": "SceneComposition",
    "primaryKey": "entityId"
  },
  "toggle-ground-elevation": {
    "objectType": "GroundMap",
    "primaryKey": "entityId"
  },
  "activate-garage-day-night": {
    "objectType": "GarageConfig",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
