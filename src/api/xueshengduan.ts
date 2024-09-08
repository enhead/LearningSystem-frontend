// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** 查询学生成绩 POST /api/student/getCourseGrade */
export async function getCourseGradeUsingPost(
  body: API.StudentGetCourseGradeDTO,
  options?: { [key: string]: any },
) {
  return request<API.ResultPageResult_>('/api/student/getCourseGrade', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取到当前学年当前学期学生个人的课表 GET /api/student/getCourseScheduleOfStudent */
export async function getCourseScheduleOfStudentUsingGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResultStudentGetCourseScheduleOfStudentVO_>(
    '/api/student/getCourseScheduleOfStudent',
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}

/** 获取到河北经贸大学的验证码 GET /api/student/getHuebCaptcha */
export async function getHuebCaptchaUsingGet(options?: { [key: string]: any }) {
  return request<API.ResultStudenGetHuebCaptchaVO_>(
    '/api/student/getHuebCaptcha',
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}

/** 查询专业教学执行计划 GET /api/student/getMajorTeachingPlanInfo */
export async function getMajorTeachingPlanInfoUsingGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResultMajorTeachingPlanInfoVO_>(
    '/api/student/getMajorTeachingPlanInfo',
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}

/** 导入河北经贸大学教务系统的数据 POST /api/student/huebImport */
export async function huebImportUsingPost(
  body: API.StudentHuebImportDTO,
  options?: { [key: string]: any },
) {
  return request<API.ResultStudentHuebImportVO_>('/api/student/huebImport', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
