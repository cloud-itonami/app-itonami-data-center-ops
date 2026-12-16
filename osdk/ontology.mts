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

export const objFacility = defineObject({
  apiName: "Facility",
  displayName: "Data Center Facility",
  pluralDisplayName: "Data Center Facilitys",
  description: "A physical data center facility containing racks, power zones, and network infrastructure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    facilityName: str(),
    region: str(),
    operationalStatus: str(),
    totalCapacityKw: dbl(),
    currentUtilizationPct: dbl(),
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

export const objPowerZone = defineObject({
  apiName: "PowerZone",
  displayName: "Power Zone",
  pluralDisplayName: "Power Zones",
  description: "A logical power distribution zone within a facility that groups racks by electrical supply path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneName: str(),
    capacityKw: dbl(),
    currentLoadKw: dbl(),
    redundancyTier: int(),
    isCritical: bool(),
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

export const objRack = defineObject({
  apiName: "Rack",
  displayName: "Server Rack",
  pluralDisplayName: "Server Racks",
  description: "A physical rack unit within a facility power zone housing compute, storage, or network equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rackCode: str(),
    rackLabel: str(),
    rackUnitCount: int(),
    maxPowerKw: dbl(),
    currentPowerKw: dbl(),
    temperatureCelsius: dbl(),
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

export const objSlaAgreement = defineObject({
  apiName: "SlaAgreement",
  displayName: "SLA Agreement",
  pluralDisplayName: "SLA Agreements",
  description: "A service level agreement governing availability, performance, and compliance targets for infrastructure services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slaCode: str(),
    slaName: str(),
    availabilityTargetPct: dbl(),
    currentAvailabilityPct: dbl(),
    complianceStatus: str(),
    evaluationWindowDays: int(),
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

export const objDependencyNode = defineObject({
  apiName: "DependencyNode",
  displayName: "Dependency Node",
  pluralDisplayName: "Dependency Nodes",
  description: "A node in the global infrastructure dependency graph representing a service, component, or resource.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeType: str(),
    nodeName: str(),
    criticalityLevel: int(),
    isBaseline: bool(),
    lastTopologyUpdate: ts(),
    reverseTopoDepth: int(),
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

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated report summarizing infrastructure coverage, dependency completeness, and SLA compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportCode: str(),
    generatedAt: ts(),
    facilityCoveragePct: dbl(),
    slaCompliancePct: dbl(),
    dependencyCompletenessPct: dbl(),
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

export const linkFacilityContainsPowerZone = defineLink({
  apiName: "facilityContainsPowerZone",
  one: {
    object: objFacility,
    metadata: {
      apiName: "powerZones",
      displayName: "powerZones",
      pluralDisplayName: "powerZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPowerZone,
    metadata: {
      apiName: "parentFacility",
      displayName: "parentFacility",
      pluralDisplayName: "parentFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPowerZoneHousesRack = defineLink({
  apiName: "powerZoneHousesRack",
  one: {
    object: objPowerZone,
    metadata: {
      apiName: "racks",
      displayName: "racks",
      pluralDisplayName: "racks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRack,
    metadata: {
      apiName: "parentPowerZone",
      displayName: "parentPowerZone",
      pluralDisplayName: "parentPowerZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityGovernsSla = defineLink({
  apiName: "facilityGovernsSla",
  one: {
    object: objFacility,
    metadata: {
      apiName: "slaAgreements",
      displayName: "slaAgreements",
      pluralDisplayName: "slaAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlaAgreement,
    metadata: {
      apiName: "governingFacility",
      displayName: "governingFacility",
      pluralDisplayName: "governingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportCoversFacility = defineLink({
  apiName: "coverageReportCoversFacility",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredFacilities",
      displayName: "coveredFacilities",
      pluralDisplayName: "coveredFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacility,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dataCenterOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dataCenterOpsGovernedRecords",
      displayName: "dataCenterOpsGovernedRecords",
      pluralDisplayName: "dataCenterOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacility,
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
  apiName: "dataCenterOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dataCenterOpsDomainItems",
      displayName: "dataCenterOpsDomainItems",
      pluralDisplayName: "dataCenterOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacility,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionUpdateFacilityStatus = defineCreateObjectAction({
  objectType: objFacility,
  apiName: "update-facility-status",
  displayName: "Update Facility Status",
  description: "Updates the operational status of a data center facility and records the transition timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityCode: reqStr(),
    facilityName: reqStr(),
    region: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateSlaCompliance = defineCreateObjectAction({
  objectType: objSlaAgreement,
  apiName: "evaluate-sla-compliance",
  displayName: "Evaluate SLA Compliance",
  description: "Runs a compliance evaluation against the current availability metrics and updates the compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slaCode: reqStr(),
    slaName: reqStr(),
    availabilityTargetPct: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCollectGlobalTopology = defineCreateObjectAction({
  objectType: objDependencyNode,
  apiName: "collect-global-topology",
  displayName: "Collect Global Topology",
  description: "Traverses the dependency graph to refresh topology data and update lastTopologyUpdate timestamps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeType: reqStr(),
    nodeName: reqStr(),
    criticalityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSeedBaselineDependency = defineCreateObjectAction({
  objectType: objDependencyNode,
  apiName: "seed-baseline-dependency",
  displayName: "Seed Baseline Dependency",
  description: "Creates or updates a baseline dependency node marking it as part of the foundational dependency set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeType: reqStr(),
    nodeName: reqStr(),
    criticalityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Aggregates facility coverage, SLA compliance, and dependency completeness into a new coverage report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportCode: reqStr(),
    generatedAt: reqTs(),
    facilityCoveragePct: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
