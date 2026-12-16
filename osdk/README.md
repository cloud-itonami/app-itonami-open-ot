<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-ot — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-ot-v1`
- **Display Name**: OpenOT WASM PLC Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openOtWasmPlcToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openOtWasmPlcToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 39 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FunctionBlockCell` (PK: `cellId`) — A WASM-compiled IEC 61499 function block cell (e.g., pid-limited, soc-kalman, mppt-perturb-observe) that runs as a Pregel node inside the orchestrator.
- `OrchestratorGraph` (PK: `graphId`) — A LangGraph or Pregel orchestration graph that wires multiple FunctionBlockCells into a control loop (e.g., microgrid_bess_langgraph, microgrid_islanding_blackstart_langgraph).
- `MicrogridAsset` (PK: `assetId`) — A physical or logical asset within a microgrid controlled by open-ot orchestrator graphs (e.g., PV array, BESS, grid-tie inverter, load bank).
- `ControlLoopProfile` (PK: `profileId`) — A tuning and configuration profile that binds FunctionBlockCells to MicrogridAssets for a specific control objective (e.g., droop P-F, MPPT perturb-observe, anti-islanding ROCOF).
- `CadSpec` (PK: `specId`) — A CAD specification document (giemon-atama, giemon-mimi, giemon-te) defining physical layout and wiring for a microgrid or control panel.
- `NixosModule` (PK: `moduleId`) — A NixOS module within the atama configuration that provisions a runtime service (e.g., zenohd, wasmtime-sidecar, opcua-fx-bridge, langgraph-service).
