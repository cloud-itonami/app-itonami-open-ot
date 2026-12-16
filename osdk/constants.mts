export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-ot" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-ot-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openotwasmplc" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenOt" as const;
export const ONTOLOGY_DISPLAY_NAME = "OpenOT WASM PLC Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for WASM-native industrial PLC and distributed logic controller cells, orchestrator graphs, and microgrid control loops within the open-ot reference implementation." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "openOtWasmPlcToRepositoryAnchor",
    "fromObject": "FunctionBlockCell",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "openOtWasmPlcToCanonicalParent",
    "fromObject": "FunctionBlockCell",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 39 as const;
export const SDK_PACKAGE_NAME = "@itonami/open-ot-wasm-plc-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FunctionBlockCell": "cellId",
  "OrchestratorGraph": "graphId",
  "MicrogridAsset": "assetId",
  "ControlLoopProfile": "profileId",
  "CadSpec": "specId",
  "NixosModule": "moduleId"
} as const;
export const ACTION_BINDINGS = {
  "register-function-block-cell": {
    "objectType": "FunctionBlockCell",
    "primaryKey": "cellId"
  },
  "deploy-orchestrator-graph": {
    "objectType": "OrchestratorGraph",
    "primaryKey": "graphId"
  },
  "commission-microgrid-asset": {
    "objectType": "MicrogridAsset",
    "primaryKey": "assetId"
  },
  "tune-control-loop-profile": {
    "objectType": "ControlLoopProfile",
    "primaryKey": "profileId"
  },
  "approve-cad-specification": {
    "objectType": "CadSpec",
    "primaryKey": "specId"
  },
  "enable-nixos-module": {
    "objectType": "NixosModule",
    "primaryKey": "moduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
