import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  // mock: false,
  mock: {}, //开启假数据
  layout: {
    title: 'smart-learning-station',
    hideInBreadcrumb: false, // 是否隐藏面包屑 需配合 PageContainer 使用
  },
  proxy: {
    '/api': {
      // target: 'http://438d27b1.r27.cpolar.top',
      target: 'http://localhost:8081',
      changeOrigin: true,
      // 'pathRewrite': { '^/api' : '' },
    },
    '/py/api/chat': {
      target: 'http://127.0.0.1:5000', // 基于知识图谱的问答端口
      changeOrigin: true,
      pathRewrite: { '^/py': '' },
    },
  },
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '首页',
      icon: 'HomeOutlined',
      path: '/home',
      component: './Home',
    },
    {
      name: '教务管理',
      path: '/TeachingManage',
      icon: 'TeamOutlined',
      routes: [
        {
          path: 'List',
          name: '教学计划',
          component: './TeachingManage',
        },
        {
          path: 'Course',
          name: '课程详情',
          component: './TeachingManage/CourseDetail',
        },
        {
          path: 'ScoreManage',
          name: '成绩管理',
          icon: 'ProfileOutlined',
          component: './ScoreManage',
        },
        {
          path: 'CourseImport',
          name: '教务导入',
          component: './TeachingManage/CourseImport',
        },
      ],
    },
    {
      name: '知识图谱',
      path: '/KnowledgeGraph',
      icon: 'PieChartOutlined',
      component: './KnowledgeGraph',
    },
    {
      name: '行为监测',
      path: '/BehaviorMonitor',
      icon: 'SafetyCertificateOutlined',
      component: './BehaviorMonitor',
    },
    {
      name: '智慧课堂',
      path: '/SmartClassroom',
      icon: 'DesktopOutlined',
      component: './SmartClassroom',
    },
    {
      path: '/', // 嵌套路由外面的组件会覆盖内部的组件
      menuRender: false,
      routes: [
        {
          path: 'login',
          component: './Login',
        },
      ],
    },
    {
      name: '智慧大屏',
      path: '/screen',
      icon: 'DesktopOutlined',
      component: './Screen',
    },
    {
      name: '智能问答',
      path: '/IntelligentQA',
      icon: 'QuestionOutlined',
      component: './IntelligentQA',
    },
    {
      name: '数字孪生',
      path: '/DigitalTwin',
      icon: 'BarChartOutlined',
      component: './DigitalTwin',
    },
  ],

  npmClient: 'npm',
  tailwindcss: {},
});
