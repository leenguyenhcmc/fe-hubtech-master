import { buildBrandData } from './buildBrandData';
import { buildCollaboratorData } from './buildCollaboratorData';
import { digitalCooperativeData } from './digitalCooperativeData';
import { digitalWardData } from './digitalWardData';
import { manageOperation } from './manageOperation';
import { managePlanData } from './managePlanData';
import { manageSale } from './manageSale';
import { messengerData } from './messengerData';
import { seekOriginData } from './seekOriginData';

const featuresData = [
  seekOriginData,
  buildCollaboratorData,
  manageSale,
  managePlanData,
  manageOperation,
  buildBrandData,
  messengerData,
  digitalCooperativeData,
  digitalWardData,
];

export default featuresData;
