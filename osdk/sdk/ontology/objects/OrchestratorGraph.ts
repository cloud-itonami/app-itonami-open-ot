import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FunctionBlockCell } from './FunctionBlockCell.js';
import type { MicrogridAsset } from './MicrogridAsset.js';
import type { NixosModule } from './NixosModule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OrchestratorGraph {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'cellId'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'entryPoint'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'isActive'
    | 'lastDeployedTimestamp'
    | 'moduleId'
    | 'ontologyVerificationState'
    | 'orchestratorType'
    | 'repositoryAnchorId'
    | 'superStepIntervalMs'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedGraphs: $SingleLinkAccessor<FunctionBlockCell>;
    readonly controlledAssets: MicrogridAsset.ObjectSet;
    readonly deployingModules: $SingleLinkAccessor<NixosModule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryPoint'
     */
    readonly entryPoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GraphId'
     */
    readonly graphId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastDeployedTimestamp'
     */
    readonly lastDeployedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModuleId'
     */
    readonly moduleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrchestratorType'
     */
    readonly orchestratorType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuperStepIntervalMs'
     */
    readonly superStepIntervalMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OrchestratorGraph, OrchestratorGraph.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrchestratorGraph.Props = keyof OrchestratorGraph.Props,
  > = $Osdk.Instance<OrchestratorGraph, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrchestratorGraph.Props = keyof OrchestratorGraph.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OrchestratorGraph extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OrchestratorGraph';
  primaryKeyApiName: 'graphId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OrchestratorGraph.ObjectSet;
    props: OrchestratorGraph.Props;
    linksType: OrchestratorGraph.Links;
    strictProps: OrchestratorGraph.StrictProps;
    requiredProps: 'graphId';
    apiName: 'OrchestratorGraph';
    description: 'A LangGraph or Pregel orchestration graph that wires multiple FunctionBlockCells into a control loop (e.g., microgrid_bess_langgraph, microgrid_islanding_blackstart_langgraph).';
    displayName: 'Orchestrator Graph';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      assignedGraphs: $ObjectMetadata.Link<FunctionBlockCell, false>;
      controlledAssets: $ObjectMetadata.Link<MicrogridAsset, true>;
      deployingModules: $ObjectMetadata.Link<NixosModule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'graphId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryPoint'
       */
      entryPoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GraphId'
       */
      graphId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastDeployedTimestamp'
       */
      lastDeployedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModuleId'
       */
      moduleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrchestratorType'
       */
      orchestratorType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuperStepIntervalMs'
       */
      superStepIntervalMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OrchestratorGraph';
    status: 'ACTIVE';
    titleProperty: 'graphId';
    type: 'object';
    visibility: undefined;
  };
}

export const OrchestratorGraph = {
  type: 'object',
  apiName: 'OrchestratorGraph',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'graphId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OrchestratorGraph',
  },
} satisfies OrchestratorGraph & { internalDoNotUseMetadata: { rid: string } } as OrchestratorGraph;
