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
  description: "Common governed interface for cloud-itonami/app-itonami-data-center-ops under ADR-2608130100 and ADR-0093.",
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

export const objFacility = defineObject({
  apiName: "Facility",
  displayName: "Facility",
  pluralDisplayName: "Facilitys",
  description: "A physical data center facility managed by the data-center-ops actor, representing a geographic site with racks, power zones, and network connectivity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    region: str(),
    capacityKw: dbl(),
    operationalStatus: str(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRack = defineObject({
  apiName: "Rack",
  displayName: "Rack",
  pluralDisplayName: "Racks",
  description: "A physical rack unit within a facility housing compute nodes, network switches, and storage devices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rackLabel: str(),
    slotCount: int(),
    occupiedSlots: int(),
    coolingClass: str(),
    powerZoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPowerZone = defineObject({
  apiName: "PowerZone",
  displayName: "Power Zone",
  pluralDisplayName: "Power Zones",
  description: "An electrical distribution zone within a facility that supplies power to a group of racks, with redundancy and load-balancing characteristics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    redundancyTier: int(),
    currentLoadKw: dbl(),
    maxLoadKw: dbl(),
    feedSource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyNode = defineObject({
  apiName: "DependencyNode",
  displayName: "Dependency Node",
  pluralDisplayName: "Dependency Nodes",
  description: "A node in the service dependency graph representing a software service, database, or infrastructure component tracked by the dependency lexicons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceName: str(),
    nodeType: str(),
    criticality: str(),
    lastHealthCheck: ts(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSlaAgreement = defineObject({
  apiName: "SlaAgreement",
  displayName: "SLA Agreement",
  pluralDisplayName: "SLA Agreements",
  description: "A service level agreement record tracking uptime, latency, and throughput commitments for a facility or service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slaTier: str(),
    uptimeTargetPct: dbl(),
    latencyTargetMs: int(),
    currentUptimePct: dbl(),
    breachCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated report summarizing monitoring and observability coverage across facilities, racks, and dependency nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    coveragePct: dbl(),
    gapCount: int(),
    generatedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityContainsRack = defineLink({
  apiName: "facilityContainsRack",
  one: {
    object: objFacility,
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
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRackAssignedToPowerZone = defineLink({
  apiName: "rackAssignedToPowerZone",
  one: {
    object: objRack,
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
      apiName: "racks",
      displayName: "racks",
      pluralDisplayName: "racks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityCoveredBySla = defineLink({
  apiName: "facilityCoveredBySla",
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
      apiName: "facilities",
      displayName: "facilities",
      pluralDisplayName: "facilities",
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
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSeedBaselineDependency = defineCreateObjectAction({
  objectType: objDependencyNode,
  apiName: "seed-baseline-dependency",
  displayName: "Seed Baseline Dependency",
  description: "Initializes the dependency graph baseline by creating or updating dependency nodes from the seedBaseline lexicon, establishing the canonical service topology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceName: reqStr(),
    nodeType: reqStr(),
    criticality: reqStr(),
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
  description: "Aggregates dependency edges and nodes across all facilities using the collectGlobal lexicon to build a unified reverse topology view.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceName: reqStr(),
    nodeType: reqStr(),
    criticality: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFacilityStatus = defineCreateObjectAction({
  objectType: objFacility,
  apiName: "update-facility-status",
  displayName: "Update Facility Status",
  description: "Transitions a facility's operational status and records the audit timestamp, triggered by infrastructure monitoring events.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityCode: reqStr(),
    region: reqStr(),
    capacityKw: reqDbl(),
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
  description: "Recalculates current uptime and breach counts against SLA targets using the getSlaSummary lexicon, flagging any threshold violations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slaTier: reqStr(),
    uptimeTargetPct: reqDbl(),
    latencyTargetMs: reqInt(),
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
  description: "Produces a new coverage report by scanning all facilities and dependency nodes, computing instrumentation gaps via the coverage.get lexicon.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    coveragePct: reqDbl(),
    gapCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
