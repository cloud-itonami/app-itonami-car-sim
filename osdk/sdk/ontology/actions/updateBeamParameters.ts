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
    beamLabel: {
      displayName: 'BeamLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    dampingRatio: {
      displayName: 'DampingRatio';
      multiplicity: false;
      nullable: false;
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
    isBreakable: {
      displayName: 'IsBreakable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxForceN: {
      displayName: 'MaxForceN';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stiffnessNmPerM: {
      displayName: 'StiffnessNmPerM';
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
   * Updates stiffness, damping ratio, and max force on an existing beam connection.
   */
  export interface Params {
    readonly beamLabel: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dampingRatio: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBreakable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxForceN?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stiffnessNmPerM: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates stiffness, damping ratio, and max force on an existing beam connection.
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
 * Updates stiffness, damping ratio, and max force on an existing beam connection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beamLabel
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dampingRatio
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBreakable]
 * @param {ActionParam.PrimitiveType<"double">} [maxForceN]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} stiffnessNmPerM
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateBeamParameters extends ActionDefinition<updateBeamParameters.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBeamParameters';
    description: 'Updates stiffness, damping ratio, and max force on an existing beam connection.';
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
