import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleGroundElevation {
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
    hasElevationData: {
      displayName: 'HasElevationData';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mapName: {
      displayName: 'MapName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceFriction: {
      displayName: 'SurfaceFriction';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    terrainComplexity: {
      displayName: 'TerrainComplexity';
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
   * Enable or disable elevation data on a ground map to switch between flat and terrain-based simulation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasElevationData?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mapName: ActionParam.PrimitiveType<'string'>;

    readonly surfaceFriction: ActionParam.PrimitiveType<'double'>;

    readonly terrainComplexity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable or disable elevation data on a ground map to switch between flat and terrain-based simulation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleGroundElevation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleGroundElevation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable or disable elevation data on a ground map to switch between flat and terrain-based simulation.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [hasElevationData]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} mapName
 * @param {ActionParam.PrimitiveType<"double">} surfaceFriction
 * @param {ActionParam.PrimitiveType<"integer">} terrainComplexity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleGroundElevation extends ActionDefinition<toggleGroundElevation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleGroundElevation';
    description: 'Enable or disable elevation data on a ground map to switch between flat and terrain-based simulation.';
    displayName: 'Toggle Ground Elevation';
    modifiedEntities: {
      GroundMap: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleGroundElevation.ParamsDefinition;
    rid: 'ri.action.toggle-ground-elevation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-ground-elevation';

    signatures: toggleGroundElevation.Signatures;
  };
  apiName: 'toggleGroundElevation';
  type: 'action';
  unsanitizedApiName: 'toggle-ground-elevation';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleGroundElevation: toggleGroundElevation = {
  apiName: 'toggleGroundElevation',
  type: 'action',
  unsanitizedApiName: 'toggle-ground-elevation',
  osdkMetadata: $osdkMetadata,
};
