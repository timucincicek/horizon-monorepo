import { environmentBase } from "./environment.base";

export const environment = {
  ...environmentBase,
  Production: true,
  apiUrl:'https://apim-uat.horizon.lely.cloud/v2/farm/',
  modellingApiUrl: 'https://apim-uat.horizon.lely.cloud/modelling/v1/',
};
