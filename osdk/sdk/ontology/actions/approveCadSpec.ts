import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCadSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentCount: {
      displayName: 'ComponentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastReviewedTimestamp: {
      displayName: 'LastReviewedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specId: {
      displayName: 'SpecId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specVersion: {
      displayName: 'SpecVersion';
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
  };

  /**
   * Mark the CAD specification as approved after review and record the review timestamp.
   */
  export interface Params {
    readonly componentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly lastReviewedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specId: ActionParam.PrimitiveType<'string'>;

    readonly specVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark the CAD specification as approved after review and record the review timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCadSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCadSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark the CAD specification as approved after review and record the review timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [componentCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} specId
 * @param {ActionParam.PrimitiveType<"string">} specVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCadSpec extends ActionDefinition<approveCadSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCadSpec';
    description: 'Mark the CAD specification as approved after review and record the review timestamp.';
    displayName: 'Approve CAD Specification';
    modifiedEntities: {
      CadSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCadSpec.ParamsDefinition;
    rid: 'ri.action.approve-cad-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-cad-spec';

    signatures: approveCadSpec.Signatures;
  };
  apiName: 'approveCadSpec';
  type: 'action';
  unsanitizedApiName: 'approve-cad-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCadSpec: approveCadSpec = {
  apiName: 'approveCadSpec',
  type: 'action',
  unsanitizedApiName: 'approve-cad-spec',
  osdkMetadata: $osdkMetadata,
};
