import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace seedBaselineDependency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criticality: {
      displayName: 'Criticality';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHealthCheck: {
      displayName: 'LastHealthCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeType: {
      displayName: 'NodeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceName: {
      displayName: 'ServiceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initializes the dependency graph baseline by creating or updating dependency nodes from the seedBaseline lexicon, establishing the canonical service topology.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criticality: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHealthCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeType: ActionParam.PrimitiveType<'string'>;

    readonly serviceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initializes the dependency graph baseline by creating or updating dependency nodes from the seedBaseline lexicon, establishing the canonical service topology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: seedBaselineDependency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<seedBaselineDependency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initializes the dependency graph baseline by creating or updating dependency nodes from the seedBaseline lexicon, establishing the canonical service topology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} criticality
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheck]
 * @param {ActionParam.PrimitiveType<"string">} nodeType
 * @param {ActionParam.PrimitiveType<"string">} serviceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedBaselineDependency extends ActionDefinition<seedBaselineDependency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedBaselineDependency';
    description: 'Initializes the dependency graph baseline by creating or updating dependency nodes from the seedBaseline lexicon, establishing the canonical service topology.';
    displayName: 'Seed Baseline Dependency';
    modifiedEntities: {
      DependencyNode: {
        created: true;
        modified: false;
      };
    };
    parameters: seedBaselineDependency.ParamsDefinition;
    rid: 'ri.action.seed-baseline-dependency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seed-baseline-dependency';

    signatures: seedBaselineDependency.Signatures;
  };
  apiName: 'seedBaselineDependency';
  type: 'action';
  unsanitizedApiName: 'seed-baseline-dependency';
  osdkMetadata: typeof $osdkMetadata;
}

export const seedBaselineDependency: seedBaselineDependency = {
  apiName: 'seedBaselineDependency',
  type: 'action',
  unsanitizedApiName: 'seed-baseline-dependency',
  osdkMetadata: $osdkMetadata,
};
