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

export const objFunctionBlockCell = defineObject({
  apiName: "FunctionBlockCell",
  displayName: "Function Block Cell",
  pluralDisplayName: "Function Block Cells",
  description: "A WASM-compiled IEC 61499 function block cell (e.g., pid-limited, soc-kalman, mppt-perturb-observe) that runs as a Pregel node inside the orchestrator.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    displayName: str(),
    wasmTarget: str(),
    manifestPath: str(),
    sourcePath: str(),
    isSafetyRated: bool(),
    lastBuildTimestamp: ts(),
    profileId: str(),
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

export const objOrchestratorGraph = defineObject({
  apiName: "OrchestratorGraph",
  displayName: "Orchestrator Graph",
  pluralDisplayName: "Orchestrator Graphs",
  description: "A LangGraph or Pregel orchestration graph that wires multiple FunctionBlockCells into a control loop (e.g., microgrid_bess_langgraph, microgrid_islanding_blackstart_langgraph).",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    displayName: str(),
    orchestratorType: str(),
    entryPoint: str(),
    superStepIntervalMs: int(),
    isActive: bool(),
    lastDeployedTimestamp: ts(),
    cellId: str(),
    moduleId: str(),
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

export const objMicrogridAsset = defineObject({
  apiName: "MicrogridAsset",
  displayName: "Microgrid Asset",
  pluralDisplayName: "Microgrid Assets",
  description: "A physical or logical asset within a microgrid controlled by open-ot orchestrator graphs (e.g., PV array, BESS, grid-tie inverter, load bank).",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    assetType: str(),
    ratedCapacityKw: dbl(),
    ratedVoltageV: dbl(),
    isIslandingCapable: bool(),
    commissionedTimestamp: ts(),
    operationalStatus: str(),
    graphId: str(),
    specId: str(),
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

export const objControlLoopProfile = defineObject({
  apiName: "ControlLoopProfile",
  displayName: "Control Loop Profile",
  pluralDisplayName: "Control Loop Profiles",
  description: "A tuning and configuration profile that binds FunctionBlockCells to MicrogridAssets for a specific control objective (e.g., droop P-F, MPPT perturb-observe, anti-islanding ROCOF).",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    controlObjective: str(),
    kp: dbl(),
    ki: dbl(),
    kd: dbl(),
    sampleTimeMs: int(),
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

export const objCadSpec = defineObject({
  apiName: "CadSpec",
  displayName: "CAD Specification",
  pluralDisplayName: "CAD Specifications",
  description: "A CAD specification document (giemon-atama, giemon-mimi, giemon-te) defining physical layout and wiring for a microgrid or control panel.",
  primaryKeyPropertyApiName: "specId",
  titlePropertyApiName: "specId",
  implementsInterfaces: interfaceMapping,
  properties: {
    specId: str(),
    displayName: str(),
    specPath: str(),
    revision: str(),
    isApproved: bool(),
    lastReviewedTimestamp: ts(),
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

export const objNixosModule = defineObject({
  apiName: "NixosModule",
  displayName: "NixOS Module",
  pluralDisplayName: "NixOS Modules",
  description: "A NixOS module within the atama configuration that provisions a runtime service (e.g., zenohd, wasmtime-sidecar, opcua-fx-bridge, langgraph-service).",
  primaryKeyPropertyApiName: "moduleId",
  titlePropertyApiName: "moduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    moduleId: str(),
    displayName: str(),
    modulePath: str(),
    serviceType: str(),
    isEnabled: bool(),
    lastModifiedTimestamp: ts(),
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

export const linkCellAssignedToGraph = defineLink({
  apiName: "cellAssignedToGraph",
  one: {
    object: objFunctionBlockCell,
    metadata: {
      apiName: "assignedCells",
      displayName: "assignedCells",
      pluralDisplayName: "assignedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrchestratorGraph,
    metadata: {
      apiName: "assignedGraphs",
      displayName: "assignedGraphs",
      pluralDisplayName: "assignedGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkGraphControlsAsset = defineLink({
  apiName: "graphControlsAsset",
  one: {
    object: objOrchestratorGraph,
    metadata: {
      apiName: "controlledAssets",
      displayName: "controlledAssets",
      pluralDisplayName: "controlledAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridAsset,
    metadata: {
      apiName: "controllingGraphs",
      displayName: "controllingGraphs",
      pluralDisplayName: "controllingGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkProfileTunesCell = defineLink({
  apiName: "profileTunesCell",
  one: {
    object: objControlLoopProfile,
    metadata: {
      apiName: "tunedCells",
      displayName: "tunedCells",
      pluralDisplayName: "tunedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunctionBlockCell,
    metadata: {
      apiName: "tuningProfiles",
      displayName: "tuningProfiles",
      pluralDisplayName: "tuningProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkSpecCoversAsset = defineLink({
  apiName: "specCoversAsset",
  one: {
    object: objCadSpec,
    metadata: {
      apiName: "coveredAssets",
      displayName: "coveredAssets",
      pluralDisplayName: "coveredAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridAsset,
    metadata: {
      apiName: "coveringSpecs",
      displayName: "coveringSpecs",
      pluralDisplayName: "coveringSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const linkModuleDeploysGraph = defineLink({
  apiName: "moduleDeploysGraph",
  one: {
    object: objNixosModule,
    metadata: {
      apiName: "deployedGraphs",
      displayName: "deployedGraphs",
      pluralDisplayName: "deployedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrchestratorGraph,
    metadata: {
      apiName: "deployingModules",
      displayName: "deployingModules",
      pluralDisplayName: "deployingModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "moduleId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openOtWasmPlcToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openOtWasmPlcGovernedRecords",
      displayName: "openOtWasmPlcGovernedRecords",
      pluralDisplayName: "openOtWasmPlcGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunctionBlockCell,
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
  apiName: "openOtWasmPlcToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openOtWasmPlcDomainItems",
      displayName: "openOtWasmPlcDomainItems",
      pluralDisplayName: "openOtWasmPlcDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunctionBlockCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFunctionBlockCell = defineCreateObjectAction({
  objectType: objFunctionBlockCell,
  apiName: "register-function-block-cell",
  displayName: "Register Function Block Cell",
  description: "Register a new WASM-compiled function block cell into the ontology with its manifest, source path, and cycle time constraints.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    displayName: reqStr(),
    wasmTarget: reqStr(),
    manifestPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployOrchestratorGraph = defineCreateObjectAction({
  objectType: objOrchestratorGraph,
  apiName: "deploy-orchestrator-graph",
  displayName: "Deploy Orchestrator Graph",
  description: "Deploy a LangGraph or Pregel orchestration graph, wiring its constituent cells and setting the super-step interval.",
  status: "active",
  parameterConfiguration: {
    graphId: reqStr(),
    displayName: reqStr(),
    orchestratorType: reqStr(),
    entryPoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionMicrogridAsset = defineCreateObjectAction({
  objectType: objMicrogridAsset,
  apiName: "commission-microgrid-asset",
  displayName: "Commission Microgrid Asset",
  description: "Commission a new microgrid asset with rated capacity, voltage, and islanding capability, setting operational status to online.",
  status: "active",
  parameterConfiguration: {
    assetId: reqStr(),
    assetType: reqStr(),
    ratedCapacityKw: reqDbl(),
    ratedVoltageV: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTuneControlLoopProfile = defineCreateObjectAction({
  objectType: objControlLoopProfile,
  apiName: "tune-control-loop-profile",
  displayName: "Tune Control Loop Profile",
  description: "Update PID gains, sample time, and validation digest for a control loop profile, enforcing egress posture checks.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    controlObjective: reqStr(),
    kp: reqDbl(),
    ki: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCadSpecification = defineCreateObjectAction({
  objectType: objCadSpec,
  apiName: "approve-cad-specification",
  displayName: "Approve CAD Specification",
  description: "Mark a CAD specification as approved after review, recording the review timestamp.",
  status: "active",
  parameterConfiguration: {
    specId: reqStr(),
    displayName: reqStr(),
    specPath: reqStr(),
    revision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableNixosModule = defineCreateObjectAction({
  objectType: objNixosModule,
  apiName: "enable-nixos-module",
  displayName: "Enable NixOS Module",
  description: "Enable or disable a NixOS runtime service module within the atama configuration.",
  status: "active",
  parameterConfiguration: {
    moduleId: reqStr(),
    displayName: reqStr(),
    modulePath: reqStr(),
    serviceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
