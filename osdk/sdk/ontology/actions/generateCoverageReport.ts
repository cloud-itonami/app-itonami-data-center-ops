import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCoverageReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coveragePct: {
      displayName: 'CoveragePct';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    gapCount: {
      displayName: 'GapCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    generatedBy: {
      displayName: 'GeneratedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Produces a new coverage report by scanning all facilities and dependency nodes, computing instrumentation gaps via the coverage.get lexicon.
   */
  export interface Params {
    readonly coveragePct: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapCount: ActionParam.PrimitiveType<'integer'>;

    readonly generatedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new coverage report by scanning all facilities and dependency nodes, computing instrumentation gaps via the coverage.get lexicon.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCoverageReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCoverageReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new coverage report by scanning all facilities and dependency nodes, computing instrumentation gaps via the coverage.get lexicon.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coveragePct
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gapCount
 * @param {ActionParam.PrimitiveType<"string">} [generatedBy]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reportDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCoverageReport extends ActionDefinition<generateCoverageReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCoverageReport';
    description: 'Produces a new coverage report by scanning all facilities and dependency nodes, computing instrumentation gaps via the coverage.get lexicon.';
    displayName: 'Generate Coverage Report';
    modifiedEntities: {
      CoverageReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCoverageReport.ParamsDefinition;
    rid: 'ri.action.generate-coverage-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-coverage-report';

    signatures: generateCoverageReport.Signatures;
  };
  apiName: 'generateCoverageReport';
  type: 'action';
  unsanitizedApiName: 'generate-coverage-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCoverageReport: generateCoverageReport = {
  apiName: 'generateCoverageReport',
  type: 'action',
  unsanitizedApiName: 'generate-coverage-report',
  osdkMetadata: $osdkMetadata,
};
