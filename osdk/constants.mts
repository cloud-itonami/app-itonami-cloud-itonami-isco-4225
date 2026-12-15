export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4225" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityinquirydesk" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4225" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Inquiry Desk Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ISCO-08 4225 Community Inquiry Desk, modeling cognitive intake, advisory, governance, and ledger operations for registered information retrieval." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-inquiry-desk-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InquiryProposal": "proposalId",
  "AdvisoryRecord": "advisoryId",
  "GovernanceDecision": "decisionId",
  "LedgerEntry": "entryId",
  "VocabularyTerm": "termId",
  "PhysicsProbe": "probeId"
} as const;
export const ACTION_BINDINGS = {
  "submit-inquiry-proposal": {
    "objectType": "InquiryProposal",
    "primaryKey": "proposalId"
  },
  "generate-advisory": {
    "objectType": "AdvisoryRecord",
    "primaryKey": "advisoryId"
  },
  "govern-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "commit-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "register-vocabulary-term": {
    "objectType": "VocabularyTerm",
    "primaryKey": "termId"
  },
  "run-physics-probe": {
    "objectType": "PhysicsProbe",
    "primaryKey": "probeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
