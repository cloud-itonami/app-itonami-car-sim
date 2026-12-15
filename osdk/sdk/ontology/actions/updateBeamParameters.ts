import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateBeamParameters {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beamIndex: {
      displayName: 'BeamIndex';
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
    dampingRatio: {
      displayName: 'DampingRatio';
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
    isStructural: {
      displayName: 'IsStructural';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    restLengthMm: {
      displayName: 'RestLengthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stiffnessNperMm: {
      displayName: 'StiffnessNperMm';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Modify stiffness, damping, or rest length parameters on an existing beam connection for physics tuning.
   */
  export interface Params {
    readonly beamIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dampingRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStructural?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly restLengthMm: ActionParam.PrimitiveType<'double'>;

    readonly stiffnessNperMm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify stiffness, damping, or rest length parameters on an existing beam connection for physics tuning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBeamParameters.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBeamParameters.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify stiffness, damping, or rest length parameters on an existing beam connection for physics tuning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} beamIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dampingRatio]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStructural]
 * @param {ActionParam.PrimitiveType<"double">} restLengthMm
 * @param {ActionParam.PrimitiveType<"double">} stiffnessNperMm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateBeamParameters extends ActionDefinition<updateBeamParameters.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBeamParameters';
    description: 'Modify stiffness, damping, or rest length parameters on an existing beam connection for physics tuning.';
    displayName: 'Update Beam Parameters';
    modifiedEntities: {
      BeamConnection: {
        created: true;
        modified: false;
      };
    };
    parameters: updateBeamParameters.ParamsDefinition;
    rid: 'ri.action.update-beam-parameters';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-beam-parameters';

    signatures: updateBeamParameters.Signatures;
  };
  apiName: 'updateBeamParameters';
  type: 'action';
  unsanitizedApiName: 'update-beam-parameters';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBeamParameters: updateBeamParameters = {
  apiName: 'updateBeamParameters',
  type: 'action',
  unsanitizedApiName: 'update-beam-parameters',
  osdkMetadata: $osdkMetadata,
};
