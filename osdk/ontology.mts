import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVehicleAssembly = defineObject({
  apiName: "VehicleAssembly",
  displayName: "Vehicle Assembly",
  pluralDisplayName: "Vehicle Assemblys",
  description: "A complete soft-body vehicle definition containing mass nodes, beams, and powertrain parameters, ported from kami-vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assemblyName: str(),
    massNodeCount: int(),
    beamCount: int(),
    totalMassKg: dbl(),
    enginePowerKw: dbl(),
    topSpeedKph: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMassNode = defineObject({
  apiName: "MassNode",
  displayName: "Mass Node",
  pluralDisplayName: "Mass Nodes",
  description: "A single point mass within a soft-body vehicle, representing a structural or body component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    massKg: dbl(),
    radiusMeters: dbl(),
    isWheel: bool(),
    tireFrictionCoefficient: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBeamConnection = defineObject({
  apiName: "BeamConnection",
  displayName: "Beam Connection",
  pluralDisplayName: "Beam Connections",
  description: "A structural beam linking two mass nodes, defining stiffness and damping properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beamLabel: str(),
    stiffnessNmPerM: dbl(),
    dampingRatio: dbl(),
    maxForceN: dbl(),
    isBreakable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGarageConfig = defineObject({
  apiName: "GarageConfig",
  displayName: "Garage Configuration",
  pluralDisplayName: "Garage Configurations",
  description: "EDN-based garage configuration defining day/night lighting, vehicle spawn points, and garage layout.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    garageName: str(),
    lightingMode: str(),
    spawnPointCount: int(),
    ambientLightIntensity: dbl(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroundMap = defineObject({
  apiName: "GroundMap",
  displayName: "Ground Map",
  pluralDisplayName: "Ground Maps",
  description: "Terrain configuration defining ground elevation, surface properties, and collision geometry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    terrainName: str(),
    elevationOffsetMeters: dbl(),
    surfaceFriction: dbl(),
    isElevationToggled: bool(),
    tileResolution: int(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneComposition = defineObject({
  apiName: "SceneComposition",
  displayName: "Scene Composition",
  pluralDisplayName: "Scene Compositions",
  description: "A composed scene linking vehicles, garage, and ground into a runnable simulation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    vehicleCount: int(),
    simulationTickRateHz: int(),
    isRunning: bool(),
    composedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "parentVehicleAssembly",
      displayName: "parentVehicleAssembly",
      pluralDisplayName: "parentVehicleAssembly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMassNodeConnectedByBeam = defineLink({
  apiName: "massNodeConnectedByBeam",
  one: {
    object: objMassNode,
    metadata: {
      apiName: "beamConnections",
      displayName: "beamConnections",
      pluralDisplayName: "beamConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBeamConnection,
    metadata: {
      apiName: "connectedMassNode",
      displayName: "connectedMassNode",
      pluralDisplayName: "connectedMassNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneIncludesVehicle = defineLink({
  apiName: "sceneIncludesVehicle",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "includedVehicles",
      displayName: "includedVehicles",
      pluralDisplayName: "includedVehicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleAssembly,
    metadata: {
      apiName: "parentSceneComposition",
      displayName: "parentSceneComposition",
      pluralDisplayName: "parentSceneComposition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneUsesGarage = defineLink({
  apiName: "sceneUsesGarage",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "usedGarages",
      displayName: "usedGarages",
      pluralDisplayName: "usedGarages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGarageConfig,
    metadata: {
      apiName: "parentSceneComposition",
      displayName: "parentSceneComposition",
      pluralDisplayName: "parentSceneComposition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneUsesGroundMap = defineLink({
  apiName: "sceneUsesGroundMap",
  one: {
    object: objSceneComposition,
    metadata: {
      apiName: "usedGroundMaps",
      displayName: "usedGroundMaps",
      pluralDisplayName: "usedGroundMaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundMap,
    metadata: {
      apiName: "parentSceneComposition",
      displayName: "parentSceneComposition",
      pluralDisplayName: "parentSceneComposition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "carSimSoftBodyVehicleToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "carSimSoftBodyVehicleGovernedRecords",
      displayName: "carSimSoftBodyVehicleGovernedRecords",
      pluralDisplayName: "carSimSoftBodyVehicleGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleAssembly,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "carSimSoftBodyVehicleToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "carSimSoftBodyVehicleDomainItems",
      displayName: "carSimSoftBodyVehicleDomainItems",
      pluralDisplayName: "carSimSoftBodyVehicleDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleAssembly,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterVehicleAssembly = defineCreateObjectAction({
  objectType: objVehicleAssembly,
  apiName: "register-vehicle-assembly",
  displayName: "Register Vehicle Assembly",
  description: "Registers a new soft-body vehicle assembly with mass node count, beam count, and powertrain parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assemblyName: reqStr(),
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
  description: "Updates stiffness, damping ratio, and max force on an existing beam connection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beamLabel: reqStr(),
    stiffnessNmPerM: reqDbl(),
    dampingRatio: reqDbl(),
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
  displayName: "Activate Garage Day/Night",
  description: "Toggles the garage lighting mode between day and night and marks it as active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    garageName: reqStr(),
    lightingMode: reqStr(),
    spawnPointCount: reqInt(),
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
  description: "Toggles the ground elevation offset on or off for the terrain map.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    terrainName: reqStr(),
    elevationOffsetMeters: reqDbl(),
    surfaceFriction: reqDbl(),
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
  description: "Creates a new scene composition linking vehicles, garage, and ground map into a runnable simulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    vehicleCount: reqInt(),
    simulationTickRateHz: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
