import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace materializeSubprocessDid {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materializedAt: {
      displayName: 'MaterializedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    meshTopic: {
      displayName: 'MeshTopic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentCategoryCode: {
      displayName: 'ParentCategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subprocessDid: {
      displayName: 'SubprocessDid';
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
    wasmComponentPath: {
      displayName: 'WasmComponentPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Creates a new subprocess definition by materializing a DID from a given process category, assigning mesh placement and WASM component path.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materializedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly meshTopic: ActionParam.PrimitiveType<'string'>;

    readonly parentCategoryCode: ActionParam.PrimitiveType<'string'>;

    readonly subprocessDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmComponentPath?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new subprocess definition by materializing a DID from a given process category, assigning mesh placement and WASM component path.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: materializeSubprocessDid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<materializeSubprocessDid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new subprocess definition by materializing a DID from a given process category, assigning mesh placement and WASM component path.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [materializedAt]
 * @param {ActionParam.PrimitiveType<"string">} meshTopic
 * @param {ActionParam.PrimitiveType<"string">} parentCategoryCode
 * @param {ActionParam.PrimitiveType<"string">} subprocessDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [wasmComponentPath]
 */
export interface materializeSubprocessDid extends ActionDefinition<materializeSubprocessDid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'materializeSubprocessDid';
    description: 'Creates a new subprocess definition by materializing a DID from a given process category, assigning mesh placement and WASM component path.';
    displayName: 'Materialize Subprocess DID';
    modifiedEntities: {
      SubprocessDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: materializeSubprocessDid.ParamsDefinition;
    rid: 'ri.action.materialize-subprocess-did';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'materialize-subprocess-did';

    signatures: materializeSubprocessDid.Signatures;
  };
  apiName: 'materializeSubprocessDid';
  type: 'action';
  unsanitizedApiName: 'materialize-subprocess-did';
  osdkMetadata: typeof $osdkMetadata;
}

export const materializeSubprocessDid: materializeSubprocessDid = {
  apiName: 'materializeSubprocessDid',
  type: 'action',
  unsanitizedApiName: 'materialize-subprocess-did',
  osdkMetadata: $osdkMetadata,
};
