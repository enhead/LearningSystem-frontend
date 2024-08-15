import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: 'smart-learning-station',
    hideInBreadcrumb: false, // 是否隐藏面包屑 需配合 PageContainer 使用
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
      name: '学科图谱',
      path: '/KnowledgeGraph',
      icon: 'PieChartOutlined',
      component: './KnowledgeGraph',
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
  ],
  npmClient: 'npm',
});
