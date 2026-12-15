import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateSlaCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    breachCount: {
      displayName: 'BreachCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentUptimePct: {
      displayName: 'CurrentUptimePct';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    latencyTargetMs: {
      displayName: 'LatencyTargetMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    slaTier: {
      displayName: 'SlaTier';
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
    uptimeTargetPct: {
      displayName: 'UptimeTargetPct';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Recalculates current uptime and breach counts against SLA targets using the getSlaSummary lexicon, flagging any threshold violations.
   */
  export interface Params {
    readonly breachCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentUptimePct?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latencyTargetMs: ActionParam.PrimitiveType<'integer'>;

    readonly slaTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimeTargetPct: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates current uptime and breach counts against SLA targets using the getSlaSummary lexicon, flagging any threshold violations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateSlaCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateSlaCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates current uptime and breach counts against SLA targets using the getSlaSummary lexicon, flagging any threshold violations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [breachCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [currentUptimePct]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} latencyTargetMs
 * @param {ActionParam.PrimitiveType<"string">} slaTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} uptimeTargetPct
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateSlaCompliance extends ActionDefinition<evaluateSlaCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateSlaCompliance';
    description: 'Recalculates current uptime and breach counts against SLA targets using the getSlaSummary lexicon, flagging any threshold violations.';
    displayName: 'Evaluate SLA Compliance';
    modifiedEntities: {
      SlaAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateSlaCompliance.ParamsDefinition;
    rid: 'ri.action.evaluate-sla-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-sla-compliance';

    signatures: evaluateSlaCompliance.Signatures;
  };
  apiName: 'evaluateSlaCompliance';
  type: 'action';
  unsanitizedApiName: 'evaluate-sla-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateSlaCompliance: evaluateSlaCompliance = {
  apiName: 'evaluateSlaCompliance',
  type: 'action',
  unsanitizedApiName: 'evaluate-sla-compliance',
  osdkMetadata: $osdkMetadata,
};
