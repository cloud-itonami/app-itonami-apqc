import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncProcessCategory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    categoryCode: {
      displayName: 'CategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    categoryName: {
      displayName: 'CategoryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Synchronizes a process category record with the authoritative PCF v7.4 catalog, updating maturity level and canonical name if changed.
   */
  export interface Params {
    readonly categoryCode: ActionParam.PrimitiveType<'string'>;

    readonly categoryName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maturityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes a process category record with the authoritative PCF v7.4 catalog, updating maturity level and canonical name if changed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncProcessCategory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncProcessCategory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes a process category record with the authoritative PCF v7.4 catalog, updating maturity level and canonical name if changed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} categoryCode
 * @param {ActionParam.PrimitiveType<"string">} categoryName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicRev5Code]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"integer">} maturityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncProcessCategory extends ActionDefinition<syncProcessCategory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncProcessCategory';
    description: 'Synchronizes a process category record with the authoritative PCF v7.4 catalog, updating maturity level and canonical name if changed.';
    displayName: 'Sync Process Category';
    modifiedEntities: {
      ProcessCategory: {
        created: true;
        modified: false;
      };
    };
    parameters: syncProcessCategory.ParamsDefinition;
    rid: 'ri.action.sync-process-category';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-process-category';

    signatures: syncProcessCategory.Signatures;
  };
  apiName: 'syncProcessCategory';
  type: 'action';
  unsanitizedApiName: 'sync-process-category';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncProcessCategory: syncProcessCategory = {
  apiName: 'syncProcessCategory',
  type: 'action',
  unsanitizedApiName: 'sync-process-category',
  osdkMetadata: $osdkMetadata,
};
