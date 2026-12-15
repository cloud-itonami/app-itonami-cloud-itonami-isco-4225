import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVocabularyTerm {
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
    isReserved: {
      displayName: 'IsReserved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isSupported: {
      displayName: 'IsSupported';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    termId: {
      displayName: 'TermId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termName: {
      displayName: 'TermName';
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
   * Registers a new term in the controlled vocabulary, classifying it as supported or reserved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReserved: ActionParam.PrimitiveType<'boolean'>;

    readonly isSupported: ActionParam.PrimitiveType<'boolean'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly termId: ActionParam.PrimitiveType<'string'>;

    readonly termName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new term in the controlled vocabulary, classifying it as supported or reserved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVocabularyTerm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVocabularyTerm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new term in the controlled vocabulary, classifying it as supported or reserved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReserved
 * @param {ActionParam.PrimitiveType<"boolean">} isSupported
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} termId
 * @param {ActionParam.PrimitiveType<"string">} termName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerVocabularyTerm extends ActionDefinition<registerVocabularyTerm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVocabularyTerm';
    description: 'Registers a new term in the controlled vocabulary, classifying it as supported or reserved.';
    displayName: 'Register Vocabulary Term';
    modifiedEntities: {
      VocabularyTerm: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVocabularyTerm.ParamsDefinition;
    rid: 'ri.action.register-vocabulary-term';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vocabulary-term';

    signatures: registerVocabularyTerm.Signatures;
  };
  apiName: 'registerVocabularyTerm';
  type: 'action';
  unsanitizedApiName: 'register-vocabulary-term';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVocabularyTerm: registerVocabularyTerm = {
  apiName: 'registerVocabularyTerm',
  type: 'action',
  unsanitizedApiName: 'register-vocabulary-term',
  osdkMetadata: $osdkMetadata,
};
