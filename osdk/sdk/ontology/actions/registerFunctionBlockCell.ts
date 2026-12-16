import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFunctionBlockCell {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isSafetyRated: {
      displayName: 'IsSafetyRated';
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
    manifestPath: {
      displayName: 'ManifestPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
      multiplicity: false;
      nullable: true;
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
   * Register a new WASM-compiled function block cell into the ontology with its manifest, source path, and cycle time constraints.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyRated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastBuildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestPath: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourcePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmTarget: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new WASM-compiled function block cell into the ontology with its manifest, source path, and cycle time constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFunctionBlockCell.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFunctionBlockCell.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new WASM-compiled function block cell into the ontology with its manifest, source path, and cycle time constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyRated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} manifestPath
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourcePath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmTarget
 */
export interface registerFunctionBlockCell extends ActionDefinition<registerFunctionBlockCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFunctionBlockCell';
    description: 'Register a new WASM-compiled function block cell into the ontology with its manifest, source path, and cycle time constraints.';
    displayName: 'Register Function Block Cell';
    modifiedEntities: {
      FunctionBlockCell: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFunctionBlockCell.ParamsDefinition;
    rid: 'ri.action.register-function-block-cell';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-function-block-cell';

    signatures: registerFunctionBlockCell.Signatures;
  };
  apiName: 'registerFunctionBlockCell';
  type: 'action';
  unsanitizedApiName: 'register-function-block-cell';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFunctionBlockCell: registerFunctionBlockCell = {
  apiName: 'registerFunctionBlockCell',
  type: 'action',
  unsanitizedApiName: 'register-function-block-cell',
  osdkMetadata: $osdkMetadata,
};
