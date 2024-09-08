// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** 测试 POST /test/abc */
export async function testUsingPost(options?: { [key: string]: any }) {
  return request<string>('/test/abc', {
    method: 'POST',
    ...(options || {}),
  });
}

/** 课程插入测试 POST /test/courseSaveTest */
export async function courseSaveTestUsingPost(
  body: API.Course,
  options?: { [key: string]: any },
) {
  return request<string>('/test/courseSaveTest', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 导入学生课程信息测试 POST /test/courseScheduleOfStudentSaveTest */
export async function courseScheduleOfStudentSaveTestUsingPost(
  body: string,
  options?: { [key: string]: any },
) {
  return request<string>('/test/courseScheduleOfStudentSaveTest', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询学生课程信息测试 GET /test/courseScheduleOfStudentSelectTest */
export async function courseScheduleOfStudentSelectTestUsingGet(options?: {
  [key: string]: any;
}) {
  return request<API.CourseScheduleOfStudent>(
    '/test/courseScheduleOfStudentSelectTest',
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}

/** 测试selenium和Proxy POST /test/seleniumAndProxy */
export async function testSeleniumAndProxyUsingPost(options?: {
  [key: string]: any;
}) {
  return request<string>('/test/seleniumAndProxy', {
    method: 'POST',
    ...(options || {}),
  });
}

/** 学生插入测试 POST /test/studentSavetest */
export async function studentSavetestUsingPost(
  body: API.Student,
  options?: { [key: string]: any },
) {
  return request<string>('/test/studentSavetest', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 教学执行计划课程信息插入测试 POST /test/teachingPlanCourseInfoSaveTest */
export async function teachingPlanCourseInfoSaveTestUsingPost(
  body: API.TeachingPlanCourseInfo,
  options?: { [key: string]: any },
) {
  return request<string>('/test/teachingPlanCourseInfoSaveTest', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 教学执行计划信息插入测试 POST /test/teachingPlanInfoSaveTest */
export async function teachingPlanInfoSaveTestUsingPost(
  body: API.TeachingPlanInfo,
  options?: { [key: string]: any },
) {
  return request<string>('/test/teachingPlanInfoSaveTest', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
