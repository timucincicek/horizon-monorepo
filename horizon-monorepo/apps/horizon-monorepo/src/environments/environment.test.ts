import { environmentBase } from './environment.base';

export const environment = {
  ...environmentBase,
  Production: true,
  modellingApiUrl: 'https://apim-test.horizon.lely.cloud/modelling/v1/',
};
