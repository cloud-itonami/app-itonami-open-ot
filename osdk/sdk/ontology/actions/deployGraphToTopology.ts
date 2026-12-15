import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployGraphToTopology {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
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
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDeployedTimestamp: {
      displayName: 'LastDeployedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    moduleId: {
      displayName: 'ModuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orchestrationEngine: {
      displayName: 'OrchestrationEngine';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    superStepIntervalMs: {
      displayName: 'SuperStepIntervalMs';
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
   * Deploy the orchestrator graph onto the specified microgrid topology and record the deployment timestamp.
   */
  export interface Params {
    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDeployedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly moduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orchestrationEngine: ActionParam.PrimitiveType<'string'>;

    readonly superStepIntervalMs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploy the orchestrator graph onto the specified microgrid topology and record the deployment timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployGraphToTopology.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployGraphToTopology.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploy the orchestrator graph onto the specified microgrid topology and record the deployment timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphId
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [moduleId]
 * @param {ActionParam.PrimitiveType<"string">} orchestrationEngine
 * @param {ActionParam.PrimitiveType<"integer">} superStepIntervalMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployGraphToTopology extends ActionDefinition<deployGraphToTopology.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployGraphToTopology';
    description: 'Deploy the orchestrator graph onto the specified microgrid topology and record the deployment timestamp.';
    displayName: 'Deploy Graph to Topology';
    modifiedEntities: {
      OrchestratorGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: deployGraphToTopology.ParamsDefinition;
    rid: 'ri.action.deploy-graph-to-topology';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-graph-to-topology';

    signatures: deployGraphToTopology.Signatures;
  };
  apiName: 'deployGraphToTopology';
  type: 'action';
  unsanitizedApiName: 'deploy-graph-to-topology';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployGraphToTopology: deployGraphToTopology = {
  apiName: 'deployGraphToTopology',
  type: 'action',
  unsanitizedApiName: 'deploy-graph-to-topology',
  osdkMetadata: $osdkMetadata,
};
