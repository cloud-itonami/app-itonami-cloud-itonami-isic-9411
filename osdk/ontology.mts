import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9411 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberEnrollment = defineObject({
  apiName: "MemberEnrollment",
  displayName: "Member Enrollment Record",
  pluralDisplayName: "Member Enrollment Records",
  description: "A single enrollment application or active membership record for an entity joining a business or employers membership organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    enrollmentId: str(),
    memberName: str(),
    jurisdictionCode: str(),
    enrollmentDate: ts(),
    membershipTier: str(),
    isActive: bool(),
    assessmentId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Jurisdictional Regulatory Assessment",
  pluralDisplayName: "Jurisdictional Regulatory Assessments",
  description: "An assessment of a membership organization's compliance posture within a specific jurisdiction, including licensing, reporting, and governance requirements.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    complianceScore: dbl(),
    assessmentDate: ts(),
    findingsCount: int(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLobbyingRegistration = defineObject({
  apiName: "LobbyingRegistration",
  displayName: "Lobbying Registration Record",
  pluralDisplayName: "Lobbying Registration Records",
  description: "A registration or filing record for lobbying activities conducted by or on behalf of the membership organization.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    registrantName: str(),
    registrationDate: ts(),
    spendAmount: dbl(),
    isPublicRecord: bool(),
    reportingPeriod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvocacyPosition = defineObject({
  apiName: "AdvocacyPosition",
  displayName: "Public Advocacy Position",
  pluralDisplayName: "Public Advocacy Positions",
  description: "A published policy or advocacy position taken by the membership organization on behalf of its members.",
  primaryKeyPropertyApiName: "positionId",
  titlePropertyApiName: "positionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    positionId: str(),
    positionTitle: str(),
    publicationDate: ts(),
    policyArea: str(),
    isPublished: bool(),
    endorsementCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePhase = defineObject({
  apiName: "GovernancePhase",
  displayName: "Association Governance Phase",
  pluralDisplayName: "Association Governance Phases",
  description: "A named phase in the association-governance lifecycle, tracking progression through intake, assessment, registration, and publication stages.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isCurrent: bool(),
    sequenceOrder: int(),
    entityId: str(),
    registrationId: str(),
    positionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the association's audit ledger recording a governance-relevant event.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    payloadHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberEnrollmentInPhase = defineLink({
  apiName: "memberEnrollmentInPhase",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePhase,
    metadata: {
      apiName: "enrollmentRecords",
      displayName: "enrollmentRecords",
      pluralDisplayName: "enrollmentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryAssessmentForEnrollment = defineLink({
  apiName: "regulatoryAssessmentForEnrollment",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkLobbyingRegistrationInPhase = defineLink({
  apiName: "lobbyingRegistrationInPhase",
  one: {
    object: objLobbyingRegistration,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePhase,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkAdvocacyPositionInPhase = defineLink({
  apiName: "advocacyPositionInPhase",
  one: {
    object: objAdvocacyPosition,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePhase,
    metadata: {
      apiName: "positionRecords",
      displayName: "positionRecords",
      pluralDisplayName: "positionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "positionId",
});

export const linkAuditEntryForEnrollment = defineLink({
  apiName: "auditEntryForEnrollment",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterMemberEnrollment = defineCreateObjectAction({
  objectType: objMemberEnrollment,
  apiName: "register-member-enrollment",
  displayName: "Register Member Enrollment",
  description: "Creates a new member enrollment record and transitions the associated governance phase to intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    enrollmentId: reqStr(),
    memberName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Initiates or completes a jurisdictional regulatory assessment for a member enrollment.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceScore: reqDbl(),
    assessmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileLobbyingRegistration = defineCreateObjectAction({
  objectType: objLobbyingRegistration,
  apiName: "file-lobbying-registration",
  displayName: "File Lobbying Registration",
  description: "Submits a lobbying registration record and logs the filing event to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    registrantName: reqStr(),
    registrationDate: reqTs(),
    spendAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAdvocacyPosition = defineCreateObjectAction({
  objectType: objAdvocacyPosition,
  apiName: "publish-advocacy-position",
  displayName: "Publish Advocacy Position",
  description: "Marks an advocacy position as publicly published and records the publication event.",
  status: "active",
  parameterConfiguration: {
    positionId: reqStr(),
    positionTitle: reqStr(),
    publicationDate: reqTs(),
    policyArea: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernancePhase = defineCreateObjectAction({
  objectType: objGovernancePhase,
  apiName: "advance-governance-phase",
  displayName: "Advance Governance Phase",
  description: "Completes the current governance phase and activates the next phase in the sequence.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-entry",
  displayName: "Verify Audit Ledger Entry",
  description: "Cryptographically verifies the integrity of an audit ledger entry and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
