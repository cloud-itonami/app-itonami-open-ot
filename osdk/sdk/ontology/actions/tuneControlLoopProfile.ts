import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace tuneControlLoopProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    controlObjective: {
      displayName: 'ControlObjective';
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
    kd: {
      displayName: 'Kd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ki: {
      displayName: 'Ki';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    kp: {
      displayName: 'Kp';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleTimeMs: {
      displayName: 'SampleTimeMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Update PID gains, sample time, and validation digest for a control loop profile, enforcing egress posture checks.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly controlObjective: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kd?: ActionParam.PrimitiveType<'double'> | null;

    readonly ki: ActionParam.PrimitiveType<'double'>;

    readonly kp: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleTimeMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update PID gains, sample time, and validation digest for a control loop profile, enforcing egress posture checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: tuneControlLoopProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<tuneControlLoopProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update PID gains, sample time, and validation digest for a control loop profile, enforcing egress posture checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} controlObjective
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [kd]
 * @param {ActionParam.PrimitiveType<"double">} ki
 * @param {ActionParam.PrimitiveType<"double">} kp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [sampleTimeMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface tuneControlLoopProfile extends ActionDefinition<tuneControlLoopProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'tuneControlLoopProfile';
    description: 'Update PID gains, sample time, and validation digest for a control loop profile, enforcing egress posture checks.';
    displayName: 'Tune Control Loop Profile';
    modifiedEntities: {
      ControlLoopProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: tuneControlLoopProfile.ParamsDefinition;
    rid: 'ri.action.tune-control-loop-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'tune-control-loop-profile';

    signatures: tuneControlLoopProfile.Signatures;
  };
  apiName: 'tuneControlLoopProfile';
  type: 'action';
  unsanitizedApiName: 'tune-control-loop-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const tuneControlLoopProfile: tuneControlLoopProfile = {
  apiName: 'tuneControlLoopProfile',
  type: 'action',
  unsanitizedApiName: 'tune-control-loop-profile',
  osdkMetadata: $osdkMetadata,
};
