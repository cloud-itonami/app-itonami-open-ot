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
  description: "Common governed interface for cloud-itonami/app-itonami-open-ot under ADR-2608130100 and ADR-0093.",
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

export const objFunctionBlockCell = defineObject({
  apiName: "FunctionBlockCell",
  displayName: "Function Block Cell",
  pluralDisplayName: "Function Block Cells",
  description: "A WASM-compiled control loop cell implementing one IEC 61499 function block (e.g., PID, MPPT, anti-islanding).",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    displayName: str(),
    wasmTarget: str(),
    runtimeTier: str(),
    hasManifest: bool(),
    lastBuildTimestamp: ts(),
    mappingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrchestratorGraph = defineObject({
  apiName: "OrchestratorGraph",
  displayName: "Orchestrator Graph",
  pluralDisplayName: "Orchestrator Graphs",
  description: "A LangGraph or Pregel orchestration graph that composes multiple function block cells into a control workflow.",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    displayName: str(),
    orchestrationEngine: str(),
    superStepIntervalMs: int(),
    isActive: bool(),
    lastDeployedTimestamp: ts(),
    cellId: str(),
    moduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMicrogridTopology = defineObject({
  apiName: "MicrogridTopology",
  displayName: "Microgrid Topology",
  pluralDisplayName: "Microgrid Topologys",
  description: "A microgrid configuration defining distributed energy resources, loads, and grid-tie/islanding modes.",
  primaryKeyPropertyApiName: "topologyId",
  titlePropertyApiName: "topologyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    topologyId: str(),
    displayName: str(),
    pvCapacityKw: dbl(),
    bessCapacityKwh: dbl(),
    isIslandingCapable: bool(),
    gridTieVoltageKv: dbl(),
    graphId: str(),
    specId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNixosModule = defineObject({
  apiName: "NixosModule",
  displayName: "NixOS Module",
  pluralDisplayName: "NixOS Modules",
  description: "A NixOS module providing a specific service or integration for the atama edge node (e.g., OPC-UA bridge, Zenohd, Wasmtime sidecar).",
  primaryKeyPropertyApiName: "moduleId",
  titlePropertyApiName: "moduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    moduleId: str(),
    displayName: str(),
    serviceType: str(),
    isEnabled: bool(),
    dependsOnModules: str(),
    lastEvaluatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCadSpec = defineObject({
  apiName: "CadSpec",
  displayName: "CAD Specification",
  pluralDisplayName: "CAD Specifications",
  description: "A CAD specification document defining physical or logical geometry for a microgrid component (e.g., giemon-atama, giemon-mimi, giemon-te).",
  primaryKeyPropertyApiName: "specId",
  titlePropertyApiName: "specId",
  implementsInterfaces: interfaceMapping,
  properties: {
    specId: str(),
    displayName: str(),
    specVersion: str(),
    isApproved: bool(),
    componentCount: int(),
    lastReviewedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityMapping = defineObject({
  apiName: "SecurityMapping",
  displayName: "Security Mapping",
  pluralDisplayName: "Security Mappings",
  description: "An IEC 62443-3-3 Security Level 2 mapping document linking control cells and orchestrator graphs to security requirements.",
  primaryKeyPropertyApiName: "mappingId",
  titlePropertyApiName: "mappingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mappingId: str(),
    displayName: str(),
    securityLevel: int(),
    isCompliant: bool(),
    coveredCellCount: int(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellComposedInGraph = defineLink({
  apiName: "cellComposedInGraph",
  one: {
    object: objFunctionBlockCell,
    metadata: {
      apiName: "composedCells",
      displayName: "composedCells",
      pluralDisplayName: "composedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrchestratorGraph,
    metadata: {
      apiName: "containingGraph",
      displayName: "containingGraph",
      pluralDisplayName: "containingGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkGraphDeployedOnTopology = defineLink({
  apiName: "graphDeployedOnTopology",
  one: {
    object: objOrchestratorGraph,
    metadata: {
      apiName: "deployedGraphs",
      displayName: "deployedGraphs",
      pluralDisplayName: "deployedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridTopology,
    metadata: {
      apiName: "targetTopology",
      displayName: "targetTopology",
      pluralDisplayName: "targetTopology",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkModuleHostsGraph = defineLink({
  apiName: "moduleHostsGraph",
  one: {
    object: objNixosModule,
    metadata: {
      apiName: "hostedGraphs",
      displayName: "hostedGraphs",
      pluralDisplayName: "hostedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrchestratorGraph,
    metadata: {
      apiName: "hostingModule",
      displayName: "hostingModule",
      pluralDisplayName: "hostingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "moduleId",
});

export const linkSpecDefinesTopology = defineLink({
  apiName: "specDefinesTopology",
  one: {
    object: objCadSpec,
    metadata: {
      apiName: "definedTopologies",
      displayName: "definedTopologies",
      pluralDisplayName: "definedTopologies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridTopology,
    metadata: {
      apiName: "definingSpec",
      displayName: "definingSpec",
      pluralDisplayName: "definingSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const linkMappingCoversCell = defineLink({
  apiName: "mappingCoversCell",
  one: {
    object: objSecurityMapping,
    metadata: {
      apiName: "coveredCells",
      displayName: "coveredCells",
      pluralDisplayName: "coveredCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunctionBlockCell,
    metadata: {
      apiName: "coveringMapping",
      displayName: "coveringMapping",
      pluralDisplayName: "coveringMapping",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mappingId",
});

export const actionCompileCellToWasm = defineCreateObjectAction({
  objectType: objFunctionBlockCell,
  apiName: "compile-cell-to-wasm",
  displayName: "Compile Cell to WASM",
  description: "Trigger a WASM compilation of the function block cell targeting wasm32-wasi and update the build timestamp.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    displayName: reqStr(),
    wasmTarget: reqStr(),
    runtimeTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployGraphToTopology = defineCreateObjectAction({
  objectType: objOrchestratorGraph,
  apiName: "deploy-graph-to-topology",
  displayName: "Deploy Graph to Topology",
  description: "Deploy the orchestrator graph onto the specified microgrid topology and record the deployment timestamp.",
  status: "active",
  parameterConfiguration: {
    graphId: reqStr(),
    displayName: reqStr(),
    orchestrationEngine: reqStr(),
    superStepIntervalMs: reqInt(),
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
  description: "Enable the NixOS module in the atama configuration and trigger a Nix evaluation.",
  status: "active",
  parameterConfiguration: {
    moduleId: reqStr(),
    displayName: reqStr(),
    serviceType: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCadSpec = defineCreateObjectAction({
  objectType: objCadSpec,
  apiName: "approve-cad-spec",
  displayName: "Approve CAD Specification",
  description: "Mark the CAD specification as approved after review and record the review timestamp.",
  status: "active",
  parameterConfiguration: {
    specId: reqStr(),
    displayName: reqStr(),
    specVersion: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSecurityAudit = defineCreateObjectAction({
  objectType: objSecurityMapping,
  apiName: "run-security-audit",
  displayName: "Run Security Audit",
  description: "Execute an IEC 62443-3-3 SL2 security audit against the mapped cells and update compliance status.",
  status: "active",
  parameterConfiguration: {
    mappingId: reqStr(),
    displayName: reqStr(),
    securityLevel: reqInt(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
