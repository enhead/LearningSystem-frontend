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

function getMajorTeachingPlanInfo() {
  return request('/api/student/getMajorTeachingPlanInfo', {
    method: 'GET',
  });
}

function getCourseDetailInfo() {
  return request('/api/student/getCourseScheduleOfStudent', {
    method: 'GET',
  });
}

function getScoreInfoAPI(data) {
  return request('/api/student/getCourseGrade', {
    method: 'GET',
    params: data,
  });
}

export default {
  getCaptcha,
  preLogin,
  login,
  getMajorTeachingPlanInfo,
  getCourseDetailInfo,
  getScoreInfoAPI,
};
