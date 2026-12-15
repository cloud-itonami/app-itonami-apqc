import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRepositoryContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintIsicCode: {
      displayName: 'BlueprintIsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractName: {
      displayName: 'ContractName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractStatus: {
      displayName: 'ContractStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependencyFloorSha: {
      displayName: 'DependencyFloorSha';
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
    lastCheckedAt: {
      displayName: 'LastCheckedAt';
      multiplicity: false;
      nullable: true;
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
   * Checks dependency floors, seed integrity, and blueprint ISIC alignment for the repository contract and updates verification status.
   */
  export interface Params {
    readonly blueprintIsicCode: ActionParam.PrimitiveType<'string'>;

    readonly contractName: ActionParam.PrimitiveType<'string'>;

    readonly contractStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyFloorSha: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCheckedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks dependency floors, seed integrity, and blueprint ISIC alignment for the repository contract and updates verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRepositoryContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRepositoryContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks dependency floors, seed integrity, and blueprint ISIC alignment for the repository contract and updates verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintIsicCode
 * @param {ActionParam.PrimitiveType<"string">} contractName
 * @param {ActionParam.PrimitiveType<"string">} [contractStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dependencyFloorSha
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCheckedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyRepositoryContract extends ActionDefinition<verifyRepositoryContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRepositoryContract';
    description: 'Checks dependency floors, seed integrity, and blueprint ISIC alignment for the repository contract and updates verification status.';
    displayName: 'Verify Repository Contract';
    modifiedEntities: {
      RepositoryContract: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRepositoryContract.ParamsDefinition;
    rid: 'ri.action.verify-repository-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-repository-contract';

    signatures: verifyRepositoryContract.Signatures;
  };
  apiName: 'verifyRepositoryContract';
  type: 'action';
  unsanitizedApiName: 'verify-repository-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRepositoryContract: verifyRepositoryContract = {
  apiName: 'verifyRepositoryContract',
  type: 'action',
  unsanitizedApiName: 'verify-repository-contract',
  osdkMetadata: $osdkMetadata,
};
