import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVehicleAssembly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beamCount: {
      displayName: 'BeamCount';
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
    hasPowertrain: {
      displayName: 'HasPowertrain';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    massNodeCount: {
      displayName: 'MassNodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalMassKg: {
      displayName: 'TotalMassKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    vehicleName: {
      displayName: 'VehicleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new soft-body vehicle assembly definition into the ontology, specifying mass node count, beam count, and powertrain configuration.
   */
  export interface Params {
    readonly beamCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasPowertrain?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly massNodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalMassKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new soft-body vehicle assembly definition into the ontology, specifying mass node count, beam count, and powertrain configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVehicleAssembly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVehicleAssembly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new soft-body vehicle assembly definition into the ontology, specifying mass node count, beam count, and powertrain configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} beamCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasPowertrain]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} massNodeCount
 * @param {ActionParam.PrimitiveType<"double">} [totalMassKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleName
 */
export interface registerVehicleAssembly extends ActionDefinition<registerVehicleAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVehicleAssembly';
    description: 'Register a new soft-body vehicle assembly definition into the ontology, specifying mass node count, beam count, and powertrain configuration.';
    displayName: 'Register Vehicle Assembly';
    modifiedEntities: {
      VehicleAssembly: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVehicleAssembly.ParamsDefinition;
    rid: 'ri.action.register-vehicle-assembly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vehicle-assembly';

    signatures: registerVehicleAssembly.Signatures;
  };
  apiName: 'registerVehicleAssembly';
  type: 'action';
  unsanitizedApiName: 'register-vehicle-assembly';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVehicleAssembly: registerVehicleAssembly = {
  apiName: 'registerVehicleAssembly',
  type: 'action',
  unsanitizedApiName: 'register-vehicle-assembly',
  osdkMetadata: $osdkMetadata,
};
