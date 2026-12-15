export const REPO_FULL_NAME = "cloud-itonami/app-itonami-data-center-ops" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-data-center-ops-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.datacenterops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDataCenterOps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Data Center Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing data center infrastructure, rack topology, power zones, SLA compliance, and dependency graph operations across the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/data-center-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Facility": "entityId",
  "Rack": "entityId",
  "PowerZone": "entityId",
  "DependencyNode": "entityId",
  "SlaAgreement": "entityId",
  "CoverageReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seed-baseline-dependency": {
    "objectType": "DependencyNode",
    "primaryKey": "entityId"
  },
  "collect-global-topology": {
    "objectType": "DependencyNode",
    "primaryKey": "entityId"
  },
  "update-facility-status": {
    "objectType": "Facility",
    "primaryKey": "entityId"
  },
  "evaluate-sla-compliance": {
    "objectType": "SlaAgreement",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
