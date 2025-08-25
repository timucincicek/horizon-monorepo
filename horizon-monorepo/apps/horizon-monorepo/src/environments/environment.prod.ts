import { environmentBase } from "./environment.base";

export const environment = {
    ...environmentBase,
  production: true,
  apiUrl:'https://apim.horizon.lely.cloud/v2/farm/',
  modellingApiUrl: 'https://apim-uat.horizon.lely.cloud/modelling/v1/',
};
