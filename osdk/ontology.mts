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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4225 under ADR-2608130100 and ADR-0093.",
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

export const objInquiryProposal = defineObject({
  apiName: "InquiryProposal",
  displayName: "Inquiry Proposal",
  pluralDisplayName: "Inquiry Proposals",
  description: "A submitted request for information retrieval from the registered knowledge base, subject to well-formedness and vocabulary checks.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    submittedAt: ts(),
    requestText: str(),
    isWellFormed: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecord = defineObject({
  apiName: "AdvisoryRecord",
  displayName: "Advisory Record",
  pluralDisplayName: "Advisory Records",
  description: "An advisory output produced by the InquiryAdvisor for a given proposal, containing recommended actions or refusals.",
  primaryKeyPropertyApiName: "advisoryId",
  titlePropertyApiName: "advisoryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisoryId: str(),
    generatedAt: ts(),
    recommendation: str(),
    refusalGroup: str(),
    isApproved: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governance ruling from the InquiryClerksGovernor on whether to commit or hold an advisory record.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decidedAt: ts(),
    outcome: str(),
    governorVersion: str(),
    requiresHumanApproval: bool(),
    advisoryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable audit-ledger entry recording a committed or held action in the inquiry pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    recordedAt: ts(),
    actionType: str(),
    actorId: str(),
    sequenceNumber: int(),
    decisionId: str(),
    probeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVocabularyTerm = defineObject({
  apiName: "VocabularyTerm",
  displayName: "Vocabulary Term",
  pluralDisplayName: "Vocabulary Terms",
  description: "A registered term in the desk's controlled vocabulary, used to validate operation names against supported and reserved sets.",
  primaryKeyPropertyApiName: "termId",
  titlePropertyApiName: "termId",
  implementsInterfaces: interfaceMapping,
  properties: {
    termId: str(),
    termName: str(),
    isSupported: bool(),
    isReserved: bool(),
    registeredAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsProbe = defineObject({
  apiName: "PhysicsProbe",
  displayName: "Physics Probe",
  pluralDisplayName: "Physics Probes",
  description: "A measurement probe from the kotoba.robotics process-physics solvers, used to validate physical-AI bot behavior against physics.edn specifications.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    measuredAt: ts(),
    probeValue: dbl(),
    isWithinTolerance: bool(),
    specId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalAdvisory = defineLink({
  apiName: "proposalAdvisory",
  one: {
    object: objInquiryProposal,
    metadata: {
      apiName: "advisoryRecords",
      displayName: "advisoryRecords",
      pluralDisplayName: "advisoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkAdvisoryGovernance = defineLink({
  apiName: "advisoryGovernance",
  one: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "advisoryRecord",
      displayName: "advisoryRecord",
      pluralDisplayName: "advisoryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisoryId",
});

export const linkDecisionLedger = defineLink({
  apiName: "decisionLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkProposalVocabulary = defineLink({
  apiName: "proposalVocabulary",
  one: {
    object: objInquiryProposal,
    metadata: {
      apiName: "vocabularyTerms",
      displayName: "vocabularyTerms",
      pluralDisplayName: "vocabularyTerms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVocabularyTerm,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProbePhysics = defineLink({
  apiName: "probePhysics",
  one: {
    object: objPhysicsProbe,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "physicsProbe",
      displayName: "physicsProbe",
      pluralDisplayName: "physicsProbe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "probeId",
});

export const actionSubmitInquiryProposal = defineCreateObjectAction({
  objectType: objInquiryProposal,
  apiName: "submit-inquiry-proposal",
  displayName: "Submit Inquiry Proposal",
  description: "Creates a new InquiryProposal from submitted request text, triggering well-formedness validation.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    submittedAt: reqTs(),
    requestText: reqStr(),
    isWellFormed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisory = defineCreateObjectAction({
  objectType: objAdvisoryRecord,
  apiName: "generate-advisory",
  displayName: "Generate Advisory",
  description: "Produces an AdvisoryRecord for a given InquiryProposal, applying vocabulary and well-formedness checks.",
  status: "active",
  parameterConfiguration: {
    advisoryId: reqStr(),
    generatedAt: reqTs(),
    recommendation: reqStr(),
    refusalGroup: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-decision",
  displayName: "Govern Decision",
  description: "Issues a commit or hold GovernanceDecision on an AdvisoryRecord, with optional human-approval interrupt.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decidedAt: reqTs(),
    outcome: reqStr(),
    governorVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "commit-ledger-entry",
  displayName: "Commit Ledger Entry",
  description: "Appends an immutable audit entry to the ledger recording a committed or held action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    recordedAt: reqTs(),
    actionType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterVocabularyTerm = defineCreateObjectAction({
  objectType: objVocabularyTerm,
  apiName: "register-vocabulary-term",
  displayName: "Register Vocabulary Term",
  description: "Registers a new term in the controlled vocabulary, classifying it as supported or reserved.",
  status: "active",
  parameterConfiguration: {
    termId: reqStr(),
    termName: reqStr(),
    isSupported: reqBool(),
    isReserved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsProbe = defineCreateObjectAction({
  objectType: objPhysicsProbe,
  apiName: "run-physics-probe",
  displayName: "Run Physics Probe",
  description: "Executes a measurement probe against a physics specification and records the result.",
  status: "active",
  parameterConfiguration: {
    probeId: reqStr(),
    measuredAt: reqTs(),
    probeValue: reqDbl(),
    isWithinTolerance: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
