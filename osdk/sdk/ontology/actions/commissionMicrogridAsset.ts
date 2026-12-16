import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commissionMicrogridAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assetType: {
      displayName: 'AssetType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commissionedTimestamp: {
      displayName: 'CommissionedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isIslandingCapable: {
      displayName: 'IsIslandingCapable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ratedCapacityKw: {
      displayName: 'RatedCapacityKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ratedVoltageV: {
      displayName: 'RatedVoltageV';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    specId: {
      displayName: 'SpecId';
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
  };

  /**
   * Commission a new microgrid asset with rated capacity, voltage, and islanding capability, setting operational status to online.
   */
  export interface Params {
    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly assetType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commissionedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isIslandingCapable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly ratedCapacityKw: ActionParam.PrimitiveType<'double'>;

    readonly ratedVoltageV: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly specId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commission a new microgrid asset with rated capacity, voltage, and islanding capability, setting operational status to online.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commissionMicrogridAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commissionMicrogridAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commission a new microgrid asset with rated capacity, voltage, and islanding capability, setting operational status to online.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"string">} assetType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isIslandingCapable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"double">} ratedCapacityKw
 * @param {ActionParam.PrimitiveType<"double">} ratedVoltageV
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [specId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commissionMicrogridAsset extends ActionDefinition<commissionMicrogridAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionMicrogridAsset';
    description: 'Commission a new microgrid asset with rated capacity, voltage, and islanding capability, setting operational status to online.';
    displayName: 'Commission Microgrid Asset';
    modifiedEntities: {
      MicrogridAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: commissionMicrogridAsset.ParamsDefinition;
    rid: 'ri.action.commission-microgrid-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commission-microgrid-asset';

    signatures: commissionMicrogridAsset.Signatures;
  };
  apiName: 'commissionMicrogridAsset';
  type: 'action';
  unsanitizedApiName: 'commission-microgrid-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const commissionMicrogridAsset: commissionMicrogridAsset = {
  apiName: 'commissionMicrogridAsset',
  type: 'action',
  unsanitizedApiName: 'commission-microgrid-asset',
  osdkMetadata: $osdkMetadata,
};
