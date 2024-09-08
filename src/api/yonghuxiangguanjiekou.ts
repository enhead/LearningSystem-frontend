// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** 登录 POST /api/user/login */
export async function loginUsingPost(
  body: API.UserLoginDTO,
  options?: { [key: string]: any },
) {
  return request<API.ResultUserLoginVO_>('/api/user/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 员工退出 POST /api/user/logout */
export async function logoutUsingPost(options?: { [key: string]: any }) {
  return request<API.ResultString_>('/api/user/logout', {
    method: 'POST',
    ...(options || {}),
  });
}
