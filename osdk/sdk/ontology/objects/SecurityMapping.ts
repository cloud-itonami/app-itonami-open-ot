import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FunctionBlockCell } from './FunctionBlockCell.js';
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

export namespace SecurityMapping {
  export type PropertyKeys =
    | 'coveredCellCount'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompliant'
    | 'lastAuditTimestamp'
    | 'mappingId'
    | 'securityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredCells: FunctionBlockCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoveredCellCount'
     */
    readonly coveredCellCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAuditTimestamp'
     */
    readonly lastAuditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MappingId'
     */
    readonly mappingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SecurityLevel'
     */
    readonly securityLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SecurityMapping, SecurityMapping.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SecurityMapping.Props = keyof SecurityMapping.Props,
  > = $Osdk.Instance<SecurityMapping, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SecurityMapping.Props = keyof SecurityMapping.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SecurityMapping extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SecurityMapping';
  primaryKeyApiName: 'mappingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SecurityMapping.ObjectSet;
    props: SecurityMapping.Props;
    linksType: SecurityMapping.Links;
    strictProps: SecurityMapping.StrictProps;
    requiredProps: 'mappingId';
    apiName: 'SecurityMapping';
    description: 'An IEC 62443-3-3 Security Level 2 mapping document linking control cells and orchestrator graphs to security requirements.';
    displayName: 'Security Mapping';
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
      coveredCells: $ObjectMetadata.Link<FunctionBlockCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'mappingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoveredCellCount'
       */
      coveredCellCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAuditTimestamp'
       */
      lastAuditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MappingId'
       */
      mappingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SecurityLevel'
       */
      securityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SecurityMapping';
    status: 'ACTIVE';
    titleProperty: 'mappingId';
    type: 'object';
    visibility: undefined;
  };
}

export const SecurityMapping = {
  type: 'object',
  apiName: 'SecurityMapping',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'mappingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SecurityMapping',
  },
} satisfies SecurityMapping & { internalDoNotUseMetadata: { rid: string } } as SecurityMapping;
