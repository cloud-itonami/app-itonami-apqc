export const REPO_FULL_NAME = "cloud-itonami/app-itonami-apqc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-apqc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apqcpcfcoordinator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiApqc" as const;
export const ONTOLOGY_DISPLAY_NAME = "APQC PCF Coordinator Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the APQC Process Classification Framework (PCF v7.4) coordinator actor, governing process category materialization, coverage tracking, lexicon contract validation, and actor identity regi" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "apqcPcfCoordinatorToRepositoryAnchor",
    "fromObject": "ProcessCategory",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "apqcPcfCoordinatorToCanonicalParent",
    "fromObject": "ProcessCategory",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "CoverageSnapshot": "entityId",
  "SubprocessDefinition": "entityId",
  "LexiconContract": "entityId",
  "ActorIdentity": "entityId",
  "RepositoryContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-process-category": {
    "objectType": "ProcessCategory",
    "primaryKey": "entityId"
  },
  "capture-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "entityId"
  },
  "materialize-subprocess-did": {
    "objectType": "SubprocessDefinition",
    "primaryKey": "entityId"
  },
  "validate-lexicon-contract": {
    "objectType": "LexiconContract",
    "primaryKey": "entityId"
  },
  "register-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "verify-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
