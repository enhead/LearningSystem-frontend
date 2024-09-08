//@ts-ignore
const { generateService } = require('@umijs/openapi');

generateService({
  requestLibPath: "import { request } from '@umijs/max'",
  schemaPath: 'https://9wlby0224127.vicp.fun/v2/api-docs',
  serversPath: './src',
});
