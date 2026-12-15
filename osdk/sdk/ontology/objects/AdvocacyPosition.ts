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

export namespace AdvocacyPosition {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'endorsementCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'policyArea'
    | 'positionId'
    | 'positionTitle'
    | 'publicationDate'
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
     *   display name: 'EndorsementCount'
     */
    readonly endorsementCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyArea'
     */
    readonly policyArea: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PositionId'
     */
    readonly positionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PositionTitle'
     */
    readonly positionTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AdvocacyPosition, AdvocacyPosition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvocacyPosition.Props = keyof AdvocacyPosition.Props,
  > = $Osdk.Instance<AdvocacyPosition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvocacyPosition.Props = keyof AdvocacyPosition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdvocacyPosition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdvocacyPosition';
  primaryKeyApiName: 'positionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdvocacyPosition.ObjectSet;
    props: AdvocacyPosition.Props;
    linksType: AdvocacyPosition.Links;
    strictProps: AdvocacyPosition.StrictProps;
    requiredProps: 'positionId';
    apiName: 'AdvocacyPosition';
    description: 'A published policy or advocacy position taken by the membership organization on behalf of its members.';
    displayName: 'Public Advocacy Position';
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
    primaryKeyApiName: 'positionId';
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
       *   display name: 'EndorsementCount'
       */
      endorsementCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyArea'
       */
      policyArea: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PositionId'
       */
      positionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PositionTitle'
       */
      positionTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.AdvocacyPosition';
    status: 'ACTIVE';
    titleProperty: 'positionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdvocacyPosition = {
  type: 'object',
  apiName: 'AdvocacyPosition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'positionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdvocacyPosition',
  },
} satisfies AdvocacyPosition & { internalDoNotUseMetadata: { rid: string } } as AdvocacyPosition;
