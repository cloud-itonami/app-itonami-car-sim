import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace composeNewScene {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeVehicleCount: {
      displayName: 'ActiveVehicleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdTimestamp: {
      displayName: 'CreatedTimestamp';
      multiplicity: false;
      nullable: true;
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
    isPortable: {
      displayName: 'IsPortable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    physicsTickRateHz: {
      displayName: 'PhysicsTickRateHz';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sceneName: {
      displayName: 'SceneName';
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
   * Create a new scene composition by selecting and linking vehicles, ground maps, and garage configurations.
   */
  export interface Params {
    readonly activeVehicleCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPortable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly physicsTickRateHz: ActionParam.PrimitiveType<'integer'>;

    readonly sceneName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new scene composition by selecting and linking vehicles, ground maps, and garage configurations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: composeNewScene.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<composeNewScene.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new scene composition by selecting and linking vehicles, ground maps, and garage configurations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeVehicleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [createdTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPortable]
 * @param {ActionParam.PrimitiveType<"integer">} physicsTickRateHz
 * @param {ActionParam.PrimitiveType<"string">} sceneName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface composeNewScene extends ActionDefinition<composeNewScene.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'composeNewScene';
    description: 'Create a new scene composition by selecting and linking vehicles, ground maps, and garage configurations.';
    displayName: 'Compose New Scene';
    modifiedEntities: {
      SceneComposition: {
        created: true;
        modified: false;
      };
    };
    parameters: composeNewScene.ParamsDefinition;
    rid: 'ri.action.compose-new-scene';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compose-new-scene';

    signatures: composeNewScene.Signatures;
  };
  apiName: 'composeNewScene';
  type: 'action';
  unsanitizedApiName: 'compose-new-scene';
  osdkMetadata: typeof $osdkMetadata;
}

export const composeNewScene: composeNewScene = {
  apiName: 'composeNewScene',
  type: 'action',
  unsanitizedApiName: 'compose-new-scene',
  osdkMetadata: $osdkMetadata,
};
