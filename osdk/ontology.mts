import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcessCategory = defineObject({
  apiName: "ProcessCategory",
  displayName: "Process Category",
  pluralDisplayName: "Process Categorys",
  description: "A node in the APQC PCF v7.4 hierarchical classification tree, sourced from the authoritative L1 catalog boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pcfLevel: int(),
    categoryName: str(),
    sourceTier: str(),
    isicRev5Code: str(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "Point-in-time measurement of PCF category coverage across the actor's materialized subprocess graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    totalCategories: int(),
    coveredCategories: int(),
    coverageRatio: dbl(),
    bpmnRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubprocessDefinition = defineObject({
  apiName: "SubprocessDefinition",
  displayName: "Subprocess Definition",
  pluralDisplayName: "Subprocess Definitions",
  description: "A materialized subprocess cell compiled from kotoba-clj defgraph to WASM Component, bound to a PCF category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subprocessName: str(),
    didMaterialized: bool(),
    wasmComponentRef: str(),
    compiledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconContract = defineObject({
  apiName: "LexiconContract",
  displayName: "Lexicon Contract",
  pluralDisplayName: "Lexicon Contracts",
  description: "A validated contract binding wire lexicons to kotoba S-form specifications, ensuring schema integrity across the mesh.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractDigest: str(),
    lexiconPath: str(),
    validationPassed: bool(),
    validatedAt: ts(),
    contractVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "Registered identity record for the apqc actor, binding DID, ISIC classification, and mesh placement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    isicRev5Code: str(),
    meshPlacement: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "Governed contract binding repository-level invariants including dependency floors, build integrity, and test coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    contractDigest: str(),
    verificationPassed: bool(),
    verifiedAt: ts(),
    dependencyFloorMet: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessCategoryHasSubprocess = defineLink({
  apiName: "processCategoryHasSubprocess",
  one: {
    object: objProcessCategory,
    metadata: {
      apiName: "subprocessDefinitions",
      displayName: "subprocessDefinitions",
      pluralDisplayName: "subprocessDefinitions",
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

export const linkCoverageSnapshotCoversCategory = defineLink({
  apiName: "coverageSnapshotCoversCategory",
  one: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "coveredCategoriesViaCoverageSnapshotCoversCategory",
      displayName: "coveredCategoriesViaCoverageSnapshotCoversCategory",
      pluralDisplayName: "coveredCategoriesViaCoverageSnapshotCoversCategory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCategory,
    metadata: {
      apiName: "snapshotRecord",
      displayName: "snapshotRecord",
      pluralDisplayName: "snapshotRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLexiconContractBindsSubprocess = defineLink({
  apiName: "lexiconContractBindsSubprocess",
  one: {
    object: objLexiconContract,
    metadata: {
      apiName: "boundSubprocesses",
      displayName: "boundSubprocesses",
      pluralDisplayName: "boundSubprocesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubprocessDefinition,
    metadata: {
      apiName: "contractRecord",
      displayName: "contractRecord",
      pluralDisplayName: "contractRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorIdentityGovernsRepository = defineLink({
  apiName: "actorIdentityGovernsRepository",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "governedContracts",
      displayName: "governedContracts",
      pluralDisplayName: "governedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryContract,
    metadata: {
      apiName: "governingIdentity",
      displayName: "governingIdentity",
      pluralDisplayName: "governingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryContractValidatesLexicon = defineLink({
  apiName: "repositoryContractValidatesLexicon",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "validatedLexicons",
      displayName: "validatedLexicons",
      pluralDisplayName: "validatedLexicons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconContract,
    metadata: {
      apiName: "contractRecord",
      displayName: "contractRecord",
      pluralDisplayName: "contractRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "apqcPcfCoordinatorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "apqcPcfCoordinatorGovernedRecords",
      displayName: "apqcPcfCoordinatorGovernedRecords",
      pluralDisplayName: "apqcPcfCoordinatorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCategory,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "apqcPcfCoordinatorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "apqcPcfCoordinatorDomainItems",
      displayName: "apqcPcfCoordinatorDomainItems",
      pluralDisplayName: "apqcPcfCoordinatorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCategory,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSyncProcessCategory = defineCreateObjectAction({
  objectType: objProcessCategory,
  apiName: "sync-process-category",
  displayName: "Sync Process Category",
  description: "Synchronize a PCF category node from the org-apqc-pcf authoritative catalog, updating source tier and ISIC mapping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pcfLevel: reqInt(),
    categoryName: reqStr(),
    sourceTier: reqStr(),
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
  description: "Materialize a point-in-time coverage measurement across all PCF categories and their linked subprocesses.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    totalCategories: reqInt(),
    coveredCategories: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMaterializeSubprocessDid = defineCreateObjectAction({
  objectType: objSubprocessDefinition,
  apiName: "materialize-subprocess-did",
  displayName: "Materialize Subprocess DID",
  description: "Generate and bind a DID to a subprocess definition, enabling decentralized identity resolution in the kqe mesh.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subprocessName: reqStr(),
    didMaterialized: reqBool(),
    wasmComponentRef: reqStr(),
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
  description: "Run schema validation against the wire lexicon JSON and bind the resulting digest to the contract record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractDigest: reqStr(),
    lexiconPath: reqStr(),
    validationPassed: reqBool(),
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
  description: "Register or update the actor's DID, ISIC classification, and mesh placement in the identity registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    isicRev5Code: reqStr(),
    meshPlacement: reqStr(),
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
  description: "Execute full repository contract verification including dependency floor checks, build integrity, and test coverage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoSlug: reqStr(),
    contractDigest: reqStr(),
    verificationPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
