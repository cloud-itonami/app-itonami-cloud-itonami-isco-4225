import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InquiryProposal } from './InquiryProposal.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AdvisoryRecord {
  export type PropertyKeys =
    | 'advisoryId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isApproved'
    | 'proposalId'
    | 'recommendation'
    | 'refusalGroup'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly proposal: $SingleLinkAccessor<InquiryProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryId'
     */
    readonly advisoryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Recommendation'
     */
    readonly recommendation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefusalGroup'
     */
    readonly refusalGroup: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AdvisoryRecord, AdvisoryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisoryRecord.Props = keyof AdvisoryRecord.Props,
  > = $Osdk.Instance<AdvisoryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisoryRecord.Props = keyof AdvisoryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdvisoryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdvisoryRecord';
  primaryKeyApiName: 'advisoryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdvisoryRecord.ObjectSet;
    props: AdvisoryRecord.Props;
    linksType: AdvisoryRecord.Links;
    strictProps: AdvisoryRecord.StrictProps;
    requiredProps: 'advisoryId';
    apiName: 'AdvisoryRecord';
    description: 'An advisory output produced by the InquiryAdvisor for a given proposal, containing recommended actions or refusals.';
    displayName: 'Advisory Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      proposal: $ObjectMetadata.Link<InquiryProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisoryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryId'
       */
      advisoryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Recommendation'
       */
      recommendation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefusalGroup'
       */
      refusalGroup: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AdvisoryRecord';
    status: 'ACTIVE';
    titleProperty: 'advisoryId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdvisoryRecord = {
  type: 'object',
  apiName: 'AdvisoryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisoryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdvisoryRecord',
  },
} satisfies AdvisoryRecord & { internalDoNotUseMetadata: { rid: string } } as AdvisoryRecord;
