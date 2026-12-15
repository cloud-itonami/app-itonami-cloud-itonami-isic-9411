import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAdvocacyPosition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endorsementCount: {
      displayName: 'EndorsementCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyArea: {
      displayName: 'PolicyArea';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    positionId: {
      displayName: 'PositionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    positionTitle: {
      displayName: 'PositionTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks an advocacy position as publicly published and records the publication event.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endorsementCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyArea: ActionParam.PrimitiveType<'string'>;

    readonly positionId: ActionParam.PrimitiveType<'string'>;

    readonly positionTitle: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an advocacy position as publicly published and records the publication event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAdvocacyPosition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAdvocacyPosition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an advocacy position as publicly published and records the publication event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [endorsementCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} policyArea
 * @param {ActionParam.PrimitiveType<"string">} positionId
 * @param {ActionParam.PrimitiveType<"string">} positionTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAdvocacyPosition extends ActionDefinition<publishAdvocacyPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAdvocacyPosition';
    description: 'Marks an advocacy position as publicly published and records the publication event.';
    displayName: 'Publish Advocacy Position';
    modifiedEntities: {
      AdvocacyPosition: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAdvocacyPosition.ParamsDefinition;
    rid: 'ri.action.publish-advocacy-position';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-advocacy-position';

    signatures: publishAdvocacyPosition.Signatures;
  };
  apiName: 'publishAdvocacyPosition';
  type: 'action';
  unsanitizedApiName: 'publish-advocacy-position';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAdvocacyPosition: publishAdvocacyPosition = {
  apiName: 'publishAdvocacyPosition',
  type: 'action',
  unsanitizedApiName: 'publish-advocacy-position',
  osdkMetadata: $osdkMetadata,
};
