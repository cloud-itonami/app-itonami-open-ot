import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileCellToWasm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasManifest: {
      displayName: 'HasManifest';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastBuildTimestamp: {
      displayName: 'LastBuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mappingId: {
      displayName: 'MappingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runtimeTier: {
      displayName: 'RuntimeTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wasmTarget: {
      displayName: 'WasmTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a WASM compilation of the function block cell targeting wasm32-wasi and update the build timestamp.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasManifest?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastBuildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mappingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtimeTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmTarget: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a WASM compilation of the function block cell targeting wasm32-wasi and update the build timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileCellToWasm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileCellToWasm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a WASM compilation of the function block cell targeting wasm32-wasi and update the build timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasManifest]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [mappingId]
 * @param {ActionParam.PrimitiveType<"string">} runtimeTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmTarget
 */
export interface compileCellToWasm extends ActionDefinition<compileCellToWasm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileCellToWasm';
    description: 'Trigger a WASM compilation of the function block cell targeting wasm32-wasi and update the build timestamp.';
    displayName: 'Compile Cell to WASM';
    modifiedEntities: {
      FunctionBlockCell: {
        created: true;
        modified: false;
      };
    };
    parameters: compileCellToWasm.ParamsDefinition;
    rid: 'ri.action.compile-cell-to-wasm';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-cell-to-wasm';

    signatures: compileCellToWasm.Signatures;
  };
  apiName: 'compileCellToWasm';
  type: 'action';
  unsanitizedApiName: 'compile-cell-to-wasm';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileCellToWasm: compileCellToWasm = {
  apiName: 'compileCellToWasm',
  type: 'action',
  unsanitizedApiName: 'compile-cell-to-wasm',
  osdkMetadata: $osdkMetadata,
};
