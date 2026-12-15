import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPhysicsProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isWithinTolerance: {
      displayName: 'IsWithinTolerance';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    probeId: {
      displayName: 'ProbeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probeValue: {
      displayName: 'ProbeValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    specId: {
      displayName: 'SpecId';
      multiplicity: false;
      nullable: true;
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
   * Executes a measurement probe against a physics specification and records the result.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinTolerance: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly probeId: ActionParam.PrimitiveType<'string'>;

    readonly probeValue: ActionParam.PrimitiveType<'double'>;

    readonly specId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a measurement probe against a physics specification and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPhysicsProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPhysicsProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a measurement probe against a physics specification and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isWithinTolerance
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"string">} probeId
 * @param {ActionParam.PrimitiveType<"double">} probeValue
 * @param {ActionParam.PrimitiveType<"string">} [specId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPhysicsProbe extends ActionDefinition<runPhysicsProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPhysicsProbe';
    description: 'Executes a measurement probe against a physics specification and records the result.';
    displayName: 'Run Physics Probe';
    modifiedEntities: {
      PhysicsProbe: {
        created: true;
        modified: false;
      };
    };
    parameters: runPhysicsProbe.ParamsDefinition;
    rid: 'ri.action.run-physics-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-physics-probe';

    signatures: runPhysicsProbe.Signatures;
  };
  apiName: 'runPhysicsProbe';
  type: 'action';
  unsanitizedApiName: 'run-physics-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPhysicsProbe: runPhysicsProbe = {
  apiName: 'runPhysicsProbe',
  type: 'action',
  unsanitizedApiName: 'run-physics-probe',
  osdkMetadata: $osdkMetadata,
};
