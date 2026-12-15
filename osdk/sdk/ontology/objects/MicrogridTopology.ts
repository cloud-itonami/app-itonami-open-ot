import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OrchestratorGraph } from './OrchestratorGraph.js';
import type { CadSpec } from './CadSpec.js';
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

export namespace MicrogridTopology {
  export type PropertyKeys =
    | 'bessCapacityKwh'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'gridTieVoltageKv'
    | 'isIslandingCapable'
    | 'pvCapacityKw'
    | 'specId'
    | 'topologyId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly definingSpec: $SingleLinkAccessor<CadSpec>;
    readonly targetTopology: $SingleLinkAccessor<OrchestratorGraph>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BessCapacityKwh'
     */
    readonly bessCapacityKwh: $PropType['double'] | undefined;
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
     *   display name: 'GraphId'
     */
    readonly graphId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GridTieVoltageKv'
     */
    readonly gridTieVoltageKv: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsIslandingCapable'
     */
    readonly isIslandingCapable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PvCapacityKw'
     */
    readonly pvCapacityKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecId'
     */
    readonly specId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopologyId'
     */
    readonly topologyId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<MicrogridTopology, MicrogridTopology.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MicrogridTopology.Props = keyof MicrogridTopology.Props,
  > = $Osdk.Instance<MicrogridTopology, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MicrogridTopology.Props = keyof MicrogridTopology.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MicrogridTopology extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MicrogridTopology';
  primaryKeyApiName: 'topologyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MicrogridTopology.ObjectSet;
    props: MicrogridTopology.Props;
    linksType: MicrogridTopology.Links;
    strictProps: MicrogridTopology.StrictProps;
    requiredProps: 'topologyId';
    apiName: 'MicrogridTopology';
    description: 'A microgrid configuration defining distributed energy resources, loads, and grid-tie/islanding modes.';
    displayName: 'Microgrid Topology';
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
      definingSpec: $ObjectMetadata.Link<CadSpec, false>;
      targetTopology: $ObjectMetadata.Link<OrchestratorGraph, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'topologyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BessCapacityKwh'
       */
      bessCapacityKwh: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GraphId'
       */
      graphId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GridTieVoltageKv'
       */
      gridTieVoltageKv: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsIslandingCapable'
       */
      isIslandingCapable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PvCapacityKw'
       */
      pvCapacityKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecId'
       */
      specId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopologyId'
       */
      topologyId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.MicrogridTopology';
    status: 'ACTIVE';
    titleProperty: 'topologyId';
    type: 'object';
    visibility: undefined;
  };
}

export const MicrogridTopology = {
  type: 'object',
  apiName: 'MicrogridTopology',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'topologyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MicrogridTopology',
  },
} satisfies MicrogridTopology & { internalDoNotUseMetadata: { rid: string } } as MicrogridTopology;
