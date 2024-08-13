/**
 * 获取验证码
 */
import { request } from '@umijs/max';

function getCaptcha() {
  return request('/api/student/getHuebCaptcha', {
    method: 'GET',
  });
}

function preLogin(loginInfo) {
  return request('/api/user/login', {
    method: 'POST',
    data: loginInfo,
  });
}

function login(loginInfo) {
  return request('/api/student/huebImport', {
    method: 'POST',
    data: loginInfo,
  });
}

export default {
  getCaptcha,
  preLogin,
  login,
};
