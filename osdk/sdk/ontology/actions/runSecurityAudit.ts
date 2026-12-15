import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSecurityAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coveredCellCount: {
      displayName: 'CoveredCellCount';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mappingId: {
      displayName: 'MappingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    securityLevel: {
      displayName: 'SecurityLevel';
      multiplicity: false;
      nullable: false;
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
   * Execute an IEC 62443-3-3 SL2 security audit against the mapped cells and update compliance status.
   */
  export interface Params {
    readonly coveredCellCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mappingId: ActionParam.PrimitiveType<'string'>;

    readonly securityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute an IEC 62443-3-3 SL2 security audit against the mapped cells and update compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSecurityAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSecurityAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute an IEC 62443-3-3 SL2 security audit against the mapped cells and update compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [coveredCellCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} mappingId
 * @param {ActionParam.PrimitiveType<"integer">} securityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSecurityAudit extends ActionDefinition<runSecurityAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSecurityAudit';
    description: 'Execute an IEC 62443-3-3 SL2 security audit against the mapped cells and update compliance status.';
    displayName: 'Run Security Audit';
    modifiedEntities: {
      SecurityMapping: {
        created: true;
        modified: false;
      };
    };
    parameters: runSecurityAudit.ParamsDefinition;
    rid: 'ri.action.run-security-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-security-audit';

    signatures: runSecurityAudit.Signatures;
  };
  apiName: 'runSecurityAudit';
  type: 'action';
  unsanitizedApiName: 'run-security-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSecurityAudit: runSecurityAudit = {
  apiName: 'runSecurityAudit',
  type: 'action',
  unsanitizedApiName: 'run-security-audit',
  osdkMetadata: $osdkMetadata,
};
