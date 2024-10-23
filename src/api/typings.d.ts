declare namespace API {
  type Course = {
    courseCategoryName?: string;
    courseId?: string;
    courseName?: string;
    courseNature?: string;
    courseOwnershipName?: string;
    courseType?: string;
    credit?: number;
    totalLabHours?: number;
    totalPracticeHours?: number;
    totalTheoryHours?: number;
  };

  type CourseScheduleOfStudent = {
    courseSchedule?: Record<string, any>;
    studentId?: string;
  };

  type MajorTeachingPlanInfoVO = {
    /** 课程数 */
    courseCount?: number;
    /** 学制 */
    educationSystem?: number;
    /** 专业名 */
    majorName?: string;
    /** 最低学分 */
    minimumCredits?: number;
    /** 教学执行计划课程列表 */
    teachingPlanCourseInfoVO?: TeachingPlanCourseInfoVO[];
    /** 教学执行计划信息ID */
    teachingPlanInfoId?: string;
    /** 年级 */
    yearOfEntry?: string;
  };

  type PageResult = {
    records?: Record<string, any>[];
    total?: number;
  };

  type QueryModel = {
    /** 第几页，必须，不能为null */
    pageNum: number;
    /** 每页的展示个数，必须，不能为null */
    pageSize: number;
    /** 排序方式，非必须。格式为：'属性名1 升降序[,属性名2 升降序,属性名3 升降序,...]',升降序值为[asc或desc]，先按属性1升降序，相等的值再按属性2升降序... */
    sortOrder?: string;
  };

  type Result = {
    code?: number;
    data?: Record<string, any>;
    msg?: string;
  };

  type ResultMajorTeachingPlanInfoVO_ = {
    code?: number;
    data?: MajorTeachingPlanInfoVO;
    msg?: string;
  };

  type ResultPageResult_ = {
    code?: number;
    data?: PageResult;
    msg?: string;
  };

  type ResultString_ = {
    code?: number;
    data?: string;
    msg?: string;
  };

  type ResultStudenGetHuebCaptchaVO_ = {
    code?: number;
    data?: StudenGetHuebCaptchaVO;
    msg?: string;
  };

  type ResultStudentGetCourseScheduleOfStudentVO_ = {
    code?: number;
    data?: StudentGetCourseScheduleOfStudentVO;
    msg?: string;
  };

  type ResultStudentHuebImportVO_ = {
    code?: number;
    data?: StudentHuebImportVO;
    msg?: string;
  };

  type ResultUserLoginVO_ = {
    code?: number;
    data?: UserLoginVO;
    msg?: string;
  };

  type StudenGetHuebCaptchaVO = {
    /** 验证码 */
    captcha?: string;
  };

  type Student = {
    className?: string;
    majorId?: string;
    majorName?: string;
    studentId?: string;
    studentName?: string;
    yearOfEntry?: string;
  };

  type StudentGetCourseGradeDTO = {
    /** 课程性质名称：["必修"|"限选"|"任选"]，指定具体课程性质；当为null时，表示查所有课程已有成绩 */
    courseNature?: string;
    queryModel: QueryModel;
    /** 学年，指定具体学年；当为null时，表示查所有学年已有成绩 */
    schoolYear?: string;
    /** 学期，指定具体学期；当为null时，表示查所有学期已有成绩 */
    term?: string;
  };

  type StudentGetCourseScheduleOfStudentVO = {
    /** 课表 */
    courseSchedule?: Record<string, any>;
    /** 学号 */
    studentId?: string;
  };

  type StudentHuebImportDTO = {
    /** 学号 */
    accountId?: string;
    /** 当前会话验证码 */
    captcha?: string;
    /** 密码 */
    password?: string;
  };

  type StudentHuebImportVO = {
    /** 教务系统的cookie:这里目前是不太需要，主要还是担心后续会有变动，所以先以防万一一波 */
    huebCookie?: string;
  };

  type TeachingPlanCourseInfo = {
    coreCourseFlag?: boolean;
    courseId?: string;
    suggestedTerm?: string;
    suggestedYear?: string;
    teachingPlanCourseInfoId?: string;
    teachingPlanInfoId?: string;
  };

  type TeachingPlanCourseInfoVO = {
    /** 专业核心课标记 */
    coreCourseFlag?: boolean;
    /** 课程类别名称 */
    courseCategoryName?: string;
    /** 课程号ID */
    courseId?: string;
    /** 课程名称 */
    courseName?: string;
    /** 课程性质 */
    courseNature?: string;
    /** 课程标记 */
    courseType?: string;
    /** 学分 */
    credit?: number;
    /** 建议修读学期 */
    suggestedTerm?: string;
    /** 建议修读学年 */
    suggestedYear?: string;
    /** 教学执行计划课程信息ID */
    teachingPlanCourseInfoId?: string;
    /** 实验总学时 */
    totalLabHours?: number;
    /** 实践总学时 */
    totalPracticeHours?: number;
    /** 理论总学时 */
    totalTheoryHours?: number;
  };

  type TeachingPlanInfo = {
    courseCount?: number;
    educationSystem?: number;
    majorName?: string;
    minimumCredits?: number;
    teachingPlanInfoId?: string;
    yearOfEntry?: string;
  };

  type tokenCheckUsingPOSTParams = {
    /** token */
    token?: string;
  };

  type UserLoginDTO = {
    /** 账号 */
    accountId?: string;
    /** 密码 */
    password?: string;
    /** 角色id */
    role?: string;
  };

  type UserLoginVO = {
    /** 账号 */
    accountId?: string;
    /** 头像 */
    avatar?: string;
    /** 角色 */
    role?: string;
    /** jwt令牌 */
    token?: string;
    /** 用户名 */
    username?: string;
  };

  // 基于知识图谱的智能问答请求类型
  type KnowledgeGraphQARequest = {
    question: string;
  };

  // 基于知识图谱的智能问答响应类型
  type KnowledgeGraphQAResponse = {
    code: number;
    data: string;
    msg: string;
  };

  // AI 智能问答请求类型
  type AiChatQARequest = {
    question: string;
  };

  // AI 智能问答响应类型
  type AiChatQAResponse = {
    code: number;
    data: string;
    msg: string;
  };
}
