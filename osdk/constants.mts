export const REPO_FULL_NAME = "cloud-itonami/app-itonami-apqc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-apqc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apqcpcfcoordinator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiApqc" as const;
export const ONTOLOGY_DISPLAY_NAME = "APQC PCF Coordinator Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the APQC Process Classification Framework (PCF v7.4) coordinator actor that manages process category lookup, subprocess materialization, coverage tracking, and DID-based actor identity wi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/apqc-pcf-coordinator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessCategory": "entityId",
  "SubprocessDefinition": "entityId",
  "CoverageSnapshot": "entityId",
  "ActorIdentity": "entityId",
  "LexiconContract": "entityId",
  "RepositoryContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "materialize-subprocess-did": {
    "objectType": "SubprocessDefinition",
    "primaryKey": "entityId"
  },
  "capture-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "entityId"
  },
  "register-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "validate-lexicon-contract": {
    "objectType": "LexiconContract",
    "primaryKey": "entityId"
  },
  "verify-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  },
  "sync-process-category": {
    "objectType": "ProcessCategory",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
