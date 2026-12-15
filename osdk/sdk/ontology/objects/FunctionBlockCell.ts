import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OrchestratorGraph } from './OrchestratorGraph.js';
import type { SecurityMapping } from './SecurityMapping.js';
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

export namespace FunctionBlockCell {
  export type PropertyKeys =
    | 'cellId'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasManifest'
    | 'lastBuildTimestamp'
    | 'mappingId'
    | 'runtimeTier'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasmTarget';

  export interface Links {
    readonly composedCells: OrchestratorGraph.ObjectSet;
    readonly coveringMapping: $SingleLinkAccessor<SecurityMapping>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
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
     *   display name: 'HasManifest'
     */
    readonly hasManifest: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastBuildTimestamp'
     */
    readonly lastBuildTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MappingId'
     */
    readonly mappingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuntimeTier'
     */
    readonly runtimeTier: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WasmTarget'
     */
    readonly wasmTarget: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FunctionBlockCell, FunctionBlockCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FunctionBlockCell.Props = keyof FunctionBlockCell.Props,
  > = $Osdk.Instance<FunctionBlockCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FunctionBlockCell.Props = keyof FunctionBlockCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FunctionBlockCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FunctionBlockCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FunctionBlockCell.ObjectSet;
    props: FunctionBlockCell.Props;
    linksType: FunctionBlockCell.Links;
    strictProps: FunctionBlockCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'FunctionBlockCell';
    description: 'A WASM-compiled control loop cell implementing one IEC 61499 function block (e.g., PID, MPPT, anti-islanding).';
    displayName: 'Function Block Cell';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      composedCells: $ObjectMetadata.Link<OrchestratorGraph, true>;
      coveringMapping: $ObjectMetadata.Link<SecurityMapping, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HasManifest'
       */
      hasManifest: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastBuildTimestamp'
       */
      lastBuildTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MappingId'
       */
      mappingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuntimeTier'
       */
      runtimeTier: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WasmTarget'
       */
      wasmTarget: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FunctionBlockCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const FunctionBlockCell = {
  type: 'object',
  apiName: 'FunctionBlockCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FunctionBlockCell',
  },
} satisfies FunctionBlockCell & { internalDoNotUseMetadata: { rid: string } } as FunctionBlockCell;
