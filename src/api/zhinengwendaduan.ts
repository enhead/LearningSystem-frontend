// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** ai智能问答 POST /api/ai/chat */
export async function aiUsingPost(
  body: string,
  options?: { [key: string]: any },
) {
  return request<API.ResultString_>('/api/ai/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
