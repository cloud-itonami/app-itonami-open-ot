export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-ot" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-ot-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openotwasmplc" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenOt" as const;
export const ONTOLOGY_DISPLAY_NAME = "OpenOT WASM PLC Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for WASM-native industrial PLC and distributed logic controller cells, orchestrator graphs, and microgrid control domains within the open-ot reference implementation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "MicrogridTopology": "topologyId",
  "NixosModule": "moduleId",
  "CadSpec": "specId",
  "SecurityMapping": "mappingId"
} as const;
export const ACTION_BINDINGS = {
  "compile-cell-to-wasm": {
    "objectType": "FunctionBlockCell",
    "primaryKey": "cellId"
  },
  "deploy-graph-to-topology": {
    "objectType": "OrchestratorGraph",
    "primaryKey": "graphId"
  },
  "enable-nixos-module": {
    "objectType": "NixosModule",
    "primaryKey": "moduleId"
  },
  "approve-cad-spec": {
    "objectType": "CadSpec",
    "primaryKey": "specId"
  },
  "run-security-audit": {
    "objectType": "SecurityMapping",
    "primaryKey": "mappingId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
