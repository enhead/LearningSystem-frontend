// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** token检验 POST /api/tokenCheck */
export async function tokenCheckUsingPost(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.tokenCheckUsingPOSTParams,
  options?: { [key: string]: any },
) {
  return request<API.Result>('/api/tokenCheck', {
    method: 'POST',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
