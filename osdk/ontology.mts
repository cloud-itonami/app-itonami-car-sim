import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-car-sim under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVehicleAssembly = defineObject({
  apiName: "VehicleAssembly",
  displayName: "Vehicle Assembly",
  pluralDisplayName: "Vehicle Assemblys",
  description: "A soft-body vehicle definition containing mass nodes, beams, and powertrain configuration, ported from kami-vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleName: str(),
    massNodeCount: int(),
    beamCount: int(),
    totalMassKg: dbl(),
    hasPowertrain: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMassNode = defineObject({
  apiName: "MassNode",
  displayName: "Mass Node",
  pluralDisplayName: "Mass Nodes",
  description: "A single point mass within the soft-body vehicle structure, representing a physical component or subassembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeIndex: int(),
    massKg: dbl(),
    positionX: dbl(),
    positionY: dbl(),
    positionZ: dbl(),
    isTireNode: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBeamConnection = defineObject({
  apiName: "BeamConnection",
  displayName: "Beam Connection",
  pluralDisplayName: "Beam Connections",
  description: "A structural beam linking two mass nodes, defining stiffness, damping, and rest length for the soft-body solver.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beamIndex: int(),
    restLengthMm: dbl(),
    stiffnessNperMm: dbl(),
    dampingRatio: dbl(),
    isStructural: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGarageConfig = defineObject({
  apiName: "GarageConfig",
  displayName: "Garage Configuration",
  pluralDisplayName: "Garage Configurations",
  description: "A garage scene configuration defining vehicle spawn points, environment lighting, and available vehicle set, ported from kami-vehicle-scene.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    garageName: str(),
    spawnPointCount: int(),
    ambientLightIntensity: dbl(),
    hasDayNightCycle: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroundMap = defineObject({
  apiName: "GroundMap",
  displayName: "Ground Map",
  pluralDisplayName: "Ground Maps",
  description: "A terrain or ground surface definition for the simulation environment, including collision geometry and surface properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mapName: str(),
    surfaceFriction: dbl(),
    terrainComplexity: int(),
    hasElevationData: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneComposition = defineObject({
  apiName: "SceneComposition",
  displayName: "Scene Composition",
  pluralDisplayName: "Scene Compositions",
  description: "A top-level scene assembly that composes vehicles, ground maps, and garage configurations into a runnable simulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    activeVehicleCount: int(),
    physicsTickRateHz: int(),
    isPortable: bool(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleContainsMassNode = defineLink({
  apiName: "vehicleContainsMassNode",
  one: {
    object: objVehicleAssembly,
    metadata: {
      apiName: "massNodes",
      displayName: "massNodes",
      pluralDisplayName: "massNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMassNode,
    metadata: {
      apiName: "parentVehicle",
      displayName: "parentVehicle",
      pluralDisplayName: "parentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleContainsBeam = defineLink({
  apiName: "vehicleContainsBeam",
  one: {
    object: objVehicleAssembly,
    metadata: {
      apiName: "beams",
      displayName: "beams",
      pluralDisplayName: "beams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBeamConnection,
    metadata: {
      apiName: "parentVehicle",
      displayName: "parentVehicle",
      pluralDisplayName: "parentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneReferencesGarage = defineLink({
  apiName: "sceneReferencesGarage",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "garages",
      displayName: "garages",
      pluralDisplayName: "garages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGarageConfig,
    metadata: {
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneReferencesGroundMap = defineLink({
  apiName: "sceneReferencesGroundMap",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "groundMaps",
      displayName: "groundMaps",
      pluralDisplayName: "groundMaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundMap,
    metadata: {
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGarageDefinesVehicleSet = defineLink({
  apiName: "garageDefinesVehicleSet",
  one: {
    object: objGarageConfig,
    metadata: {
      apiName: "availableVehicles",
      displayName: "availableVehicles",
      pluralDisplayName: "availableVehicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleAssembly,
    metadata: {
      apiName: "definingGarage",
      displayName: "definingGarage",
      pluralDisplayName: "definingGarage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVehicleAssembly = defineCreateObjectAction({
  objectType: objVehicleAssembly,
  apiName: "register-vehicle-assembly",
  displayName: "Register Vehicle Assembly",
  description: "Register a new soft-body vehicle assembly definition into the ontology, specifying mass node count, beam count, and powertrain configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleName: reqStr(),
    massNodeCount: reqInt(),
    beamCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateBeamParameters = defineCreateObjectAction({
  objectType: objBeamConnection,
  apiName: "update-beam-parameters",
  displayName: "Update Beam Parameters",
  description: "Modify stiffness, damping, or rest length parameters on an existing beam connection for physics tuning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beamIndex: reqInt(),
    restLengthMm: reqDbl(),
    stiffnessNperMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComposeNewScene = defineCreateObjectAction({
  objectType: objSceneComposition,
  apiName: "compose-new-scene",
  displayName: "Compose New Scene",
  description: "Create a new scene composition by selecting and linking vehicles, ground maps, and garage configurations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    activeVehicleCount: reqInt(),
    physicsTickRateHz: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleGroundElevation = defineCreateObjectAction({
  objectType: objGroundMap,
  apiName: "toggle-ground-elevation",
  displayName: "Toggle Ground Elevation",
  description: "Enable or disable elevation data on a ground map to switch between flat and terrain-based simulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mapName: reqStr(),
    surfaceFriction: reqDbl(),
    terrainComplexity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGarageDayNight = defineCreateObjectAction({
  objectType: objGarageConfig,
  apiName: "activate-garage-day-night",
  displayName: "Activate Garage Day-Night Cycle",
  description: "Enable or disable the day-night cycle on a garage configuration for dynamic lighting changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    garageName: reqStr(),
    spawnPointCount: reqInt(),
    ambientLightIntensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
