import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileLobbyingRegistration {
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
    isPublicRecord: {
      displayName: 'IsPublicRecord';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrantName: {
      displayName: 'RegistrantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spendAmount: {
      displayName: 'SpendAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Submits a lobbying registration record and logs the filing event to the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicRecord?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrantName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriod?: ActionParam.PrimitiveType<'string'> | null;

    readonly spendAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a lobbying registration record and logs the filing event to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileLobbyingRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileLobbyingRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a lobbying registration record and logs the filing event to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicRecord]
 * @param {ActionParam.PrimitiveType<"string">} registrantName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"string">} [reportingPeriod]
 * @param {ActionParam.PrimitiveType<"double">} spendAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileLobbyingRegistration extends ActionDefinition<fileLobbyingRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileLobbyingRegistration';
    description: 'Submits a lobbying registration record and logs the filing event to the audit ledger.';
    displayName: 'File Lobbying Registration';
    modifiedEntities: {
      LobbyingRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: fileLobbyingRegistration.ParamsDefinition;
    rid: 'ri.action.file-lobbying-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-lobbying-registration';

    signatures: fileLobbyingRegistration.Signatures;
  };
  apiName: 'fileLobbyingRegistration';
  type: 'action';
  unsanitizedApiName: 'file-lobbying-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileLobbyingRegistration: fileLobbyingRegistration = {
  apiName: 'fileLobbyingRegistration',
  type: 'action',
  unsanitizedApiName: 'file-lobbying-registration',
  osdkMetadata: $osdkMetadata,
};
