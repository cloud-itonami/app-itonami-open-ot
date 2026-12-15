import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enableNixosModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependsOnModules: {
      displayName: 'DependsOnModules';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedTimestamp: {
      displayName: 'LastEvaluatedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    moduleId: {
      displayName: 'ModuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceType: {
      displayName: 'ServiceType';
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
   * Enable the NixOS module in the atama configuration and trigger a Nix evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependsOnModules?: ActionParam.PrimitiveType<'string'> | null;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly moduleId: ActionParam.PrimitiveType<'string'>;

    readonly serviceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable the NixOS module in the atama configuration and trigger a Nix evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enableNixosModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enableNixosModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable the NixOS module in the atama configuration and trigger a Nix evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dependsOnModules]
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} moduleId
 * @param {ActionParam.PrimitiveType<"string">} serviceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enableNixosModule extends ActionDefinition<enableNixosModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableNixosModule';
    description: 'Enable the NixOS module in the atama configuration and trigger a Nix evaluation.';
    displayName: 'Enable NixOS Module';
    modifiedEntities: {
      NixosModule: {
        created: true;
        modified: false;
      };
    };
    parameters: enableNixosModule.ParamsDefinition;
    rid: 'ri.action.enable-nixos-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enable-nixos-module';

    signatures: enableNixosModule.Signatures;
  };
  apiName: 'enableNixosModule';
  type: 'action';
  unsanitizedApiName: 'enable-nixos-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const enableNixosModule: enableNixosModule = {
  apiName: 'enableNixosModule',
  type: 'action',
  unsanitizedApiName: 'enable-nixos-module',
  osdkMetadata: $osdkMetadata,
};
