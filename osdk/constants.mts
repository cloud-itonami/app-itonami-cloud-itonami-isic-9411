export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-941-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.membershiporggovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Business & Employers Membership Organization Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9411 — activities of business and employers membership organizations, covering member enrollment, jurisdictional regulatory assessment, lobbying-registration screening, and pub" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/membership-org-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberEnrollment": "entityId",
  "RegulatoryAssessment": "assessmentId",
  "LobbyingRegistration": "registrationId",
  "AdvocacyPosition": "positionId",
  "GovernancePhase": "phaseId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-member-enrollment": {
    "objectType": "MemberEnrollment",
    "primaryKey": "entityId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "assessmentId"
  },
  "file-lobbying-registration": {
    "objectType": "LobbyingRegistration",
    "primaryKey": "registrationId"
  },
  "publish-advocacy-position": {
    "objectType": "AdvocacyPosition",
    "primaryKey": "positionId"
  },
  "advance-governance-phase": {
    "objectType": "GovernancePhase",
    "primaryKey": "phaseId"
  },
  "verify-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
