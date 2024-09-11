import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  // mock: false,
  layout: {
    title: 'smart-learning-station',
    hideInBreadcrumb: false, // 是否隐藏面包屑 需配合 PageContainer 使用
  },
  proxy: {
    '/api': {
      target: 'https://9wlby0224127.vicp.fun',
      changeOrigin: true,
      // 'pathRewrite': { '^/api' : '' },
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
      ],
    },
    {
      name: '成绩管理',
      path: '/ScoreManage',
      icon: 'ProfileOutlined',
      component: './ScoreManage',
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
        {
          path: 'preLogin',
          component: './Login/preLogin',
        },
      ],
    },
    {
      name: '智慧大屏',
      path: '/screen',
      icon: 'DesktopOutlined',
      component: './Screen',
    },
  ],

  npmClient: 'npm',
  tailwindcss: {},
});
