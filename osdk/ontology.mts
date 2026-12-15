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
  description: "Common governed interface for cloud-itonami/app-itonami-apqc under ADR-2608130100 and ADR-0093.",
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

export const objProcessCategory = defineObject({
  apiName: "ProcessCategory",
  displayName: "PCF Process Category",
  pluralDisplayName: "PCF Process Categorys",
  description: "A top-level or sub-level process category from the APQC Process Classification Framework, sourced at a defined maturity level (L1 authoritative, L2-L4 representative).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    categoryName: str(),
    maturityLevel: int(),
    isicRev5Code: str(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubprocessDefinition = defineObject({
  apiName: "SubprocessDefinition",
  displayName: "Materialized Subprocess",
  pluralDisplayName: "Materialized Subprocesses",
  description: "A materialized subprocess derived from a process category, carrying its own DID identity and mesh placement metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subprocessDid: str(),
    parentCategoryCode: str(),
    meshTopic: str(),
    wasmComponentPath: str(),
    materializedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "A point-in-time snapshot of process category coverage across the PCF hierarchy, used to track completeness of subprocess materialization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalCategories: int(),
    coveredCategories: int(),
    coverageRatio: dbl(),
    bpmnArtifactPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor DID Identity",
  pluralDisplayName: "Actor DID Identitys",
  description: "The decentralized identity record for the APQC coordinator actor, including its DID document and mesh placement configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    meshTopic: str(),
    placementTier: str(),
    requiredCapabilities: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconContract = defineObject({
  apiName: "LexiconContract",
  displayName: "Lexicon Contract",
  pluralDisplayName: "Lexicon Contracts",
  description: "A wire-format lexicon definition that governs the shape of events emitted or consumed by the APQC actor on the mesh.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconName: str(),
    contractVersion: str(),
    wireFormat: str(),
    isContractValid: bool(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A contract record governing the integrity and sourcing rules for the APQC repository, including seed integrity and dependency floors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    dependencyFloorSha: str(),
    blueprintIsicCode: str(),
    contractStatus: str(),
    lastCheckedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCategoryContainsSubprocess = defineLink({
  apiName: "categoryContainsSubprocess",
  one: {
    object: objProcessCategory,
    metadata: {
      apiName: "subprocesses",
      displayName: "subprocesses",
      pluralDisplayName: "subprocesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubprocessDefinition,
    metadata: {
      apiName: "parentCategory",
      displayName: "parentCategory",
      pluralDisplayName: "parentCategory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversCategory = defineLink({
  apiName: "snapshotCoversCategory",
  one: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "coveredCategoriesViaSnapshotCoversCategory",
      displayName: "coveredCategoriesViaSnapshotCoversCategory",
      pluralDisplayName: "coveredCategoriesViaSnapshotCoversCategory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCategory,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorIdentityGovernsSubprocess = defineLink({
  apiName: "actorIdentityGovernsSubprocess",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "governedSubprocesses",
      displayName: "governedSubprocesses",
      pluralDisplayName: "governedSubprocesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubprocessDefinition,
    metadata: {
      apiName: "governingIdentity",
      displayName: "governingIdentity",
      pluralDisplayName: "governingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLexiconContractGovernsEvent = defineLink({
  apiName: "lexiconContractGovernsEvent",
  one: {
    object: objLexiconContract,
    metadata: {
      apiName: "governedSubprocesses",
      displayName: "governedSubprocesses",
      pluralDisplayName: "governedSubprocesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubprocessDefinition,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryContractEnforcesLexicon = defineLink({
  apiName: "repositoryContractEnforcesLexicon",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "enforcedContracts",
      displayName: "enforcedContracts",
      pluralDisplayName: "enforcedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconContract,
    metadata: {
      apiName: "enforcingRepository",
      displayName: "enforcingRepository",
      pluralDisplayName: "enforcingRepository",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionMaterializeSubprocessDid = defineCreateObjectAction({
  objectType: objSubprocessDefinition,
  apiName: "materialize-subprocess-did",
  displayName: "Materialize Subprocess DID",
  description: "Creates a new subprocess definition by materializing a DID from a given process category, assigning mesh placement and WASM component path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subprocessDid: reqStr(),
    parentCategoryCode: reqStr(),
    meshTopic: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureCoverageSnapshot = defineCreateObjectAction({
  objectType: objCoverageSnapshot,
  apiName: "capture-coverage-snapshot",
  displayName: "Capture Coverage Snapshot",
  description: "Generates a new coverage snapshot by comparing all process categories against their materialized subprocesses and computing the coverage ratio.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalCategories: reqInt(),
    coveredCategories: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers or updates the DID-based actor identity record with mesh topic, placement tier, and required capabilities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    meshTopic: reqStr(),
    placementTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateLexiconContract = defineCreateObjectAction({
  objectType: objLexiconContract,
  apiName: "validate-lexicon-contract",
  displayName: "Validate Lexicon Contract",
  description: "Runs the lexicon contract test suite against a given lexicon definition and updates the validation status and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lexiconName: reqStr(),
    contractVersion: reqStr(),
    wireFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRepositoryContract = defineCreateObjectAction({
  objectType: objRepositoryContract,
  apiName: "verify-repository-contract",
  displayName: "Verify Repository Contract",
  description: "Checks dependency floors, seed integrity, and blueprint ISIC alignment for the repository contract and updates verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    dependencyFloorSha: reqStr(),
    blueprintIsicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncProcessCategory = defineCreateObjectAction({
  objectType: objProcessCategory,
  apiName: "sync-process-category",
  displayName: "Sync Process Category",
  description: "Synchronizes a process category record with the authoritative PCF v7.4 catalog, updating maturity level and canonical name if changed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    categoryCode: reqStr(),
    categoryName: reqStr(),
    maturityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
