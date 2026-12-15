import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernancePhase } from './GovernancePhase.js';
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

export namespace LobbyingRegistration {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublicRecord'
    | 'registrantName'
    | 'registrationDate'
    | 'registrationId'
    | 'reportingPeriod'
    | 'spendAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly phaseRecord: GovernancePhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsPublicRecord'
     */
    readonly isPublicRecord: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrantName'
     */
    readonly registrantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReportingPeriod'
     */
    readonly reportingPeriod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpendAmount'
     */
    readonly spendAmount: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LobbyingRegistration, LobbyingRegistration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LobbyingRegistration.Props = keyof LobbyingRegistration.Props,
  > = $Osdk.Instance<LobbyingRegistration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LobbyingRegistration.Props = keyof LobbyingRegistration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LobbyingRegistration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LobbyingRegistration';
  primaryKeyApiName: 'registrationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LobbyingRegistration.ObjectSet;
    props: LobbyingRegistration.Props;
    linksType: LobbyingRegistration.Links;
    strictProps: LobbyingRegistration.StrictProps;
    requiredProps: 'registrationId';
    apiName: 'LobbyingRegistration';
    description: 'A registration or filing record for lobbying activities conducted by or on behalf of the membership organization.';
    displayName: 'Lobbying Registration Record';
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
      phaseRecord: $ObjectMetadata.Link<GovernancePhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registrationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsPublicRecord'
       */
      isPublicRecord: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrantName'
       */
      registrantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportingPeriod'
       */
      reportingPeriod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpendAmount'
       */
      spendAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.LobbyingRegistration';
    status: 'ACTIVE';
    titleProperty: 'registrationId';
    type: 'object';
    visibility: undefined;
  };
}

export const LobbyingRegistration = {
  type: 'object',
  apiName: 'LobbyingRegistration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registrationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LobbyingRegistration',
  },
} satisfies LobbyingRegistration & { internalDoNotUseMetadata: { rid: string } } as LobbyingRegistration;
