// 运行时配置

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
import { message } from 'antd';
import { history } from 'umi';

/**
 * 初始化数据 + 权限管理
 * @returns {Promise<{name: string}>} 返回初始化的数据 如用户信息权限等
 */
export async function getInitialState() {
  if (location.pathname === '/login') {
    // 获取前置 token
    const preLoginToken = localStorage.getItem('preLoginToken');
    if (preLoginToken) {
      // 判断 preLoginToken 是否有效
      // const result = await AdminController.getInfo()
      // if (result.data) {
      //   // 说明不仅有 token，而且该 token 还是有效的
      //   // 那么就不允许跳转
      //   message.warning('请先退出后再登录');
      //   history.go(-1);
      // }
      message.warning('请先退出后再登录');
      history.go(-1);
    }
  }
  // else if (location.pathname === '/login') {
  //   const preLoginToken = localStorage.getItem('preLoginToken');
  //   if (!preLoginToken) {
  //     // 说明没有前置 token
  //     message.warning('请先授权再登录');
  //     history.push('/login');
  //   }
  //   const loginToken = localStorage.getItem('loginToken');
  //   if (loginToken) {
  //     // 判断 loginToken 是否有效
  //     // const result = await AdminController.getInfo()
  //     // if (result.data) {
  //     //   // 说明不仅有 token，而且该 token 还是有效的
  //     //   // 那么就不允许跳转
  //     //   message.warning('请先退出后再登录');
  //     //   history.go(-1);
  //     // }
  //     message.warning('请先退出后再登录');
  //     history.go(-1);
  //   }
  // }
  else {
    const preLoginToken = localStorage.getItem('preLoginToken');
    if (!preLoginToken) {
      message.warning('请先登录');
      history.push('/login');
    }
    const result = await AdminController.getInfo();
    if (!result.data) {
      localStorage.removeItem('preLoginToken');
      message.warning('登录已过期，请重新登录');
      history.push('/login');
    }
    return result.data;
  }
  return { nma: 'xxx' };
}

/**
 * 布局
 * @returns {{logout: logout, logo: string, menu: {locale: boolean}}}
 */
export const layout = () => {
  return {
    logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
    title: '智慧学习平台',
    menu: {
      locale: false, // 菜单是否显示国际化
    },
    logout: () => {
      localStorage.removeItem('loginToken');
      localStorage.removeItem('preLoginToken');
      location.href = '/login';
      message.success('退出成功');
    },
    layout: 'side', // 布局方式 有 side, top, mix 三种
    // splitMenus: true, // 是否分割菜单 使用了 mix 才会生效
    avatarProps: {
      src: 'https://api.dicebear.com/7.x/miniavs/svg?seed=1',
      title: '个人中心',
      size: 'large',
      style: { cursor: 'pointer', background: '#fff' },
      render: (props, dom) => dom,
      menu: {
        items: [
          {
            key: 'center',
            label: '个人中心',
            icon: 'user',
            onClick: () => history.push('/user/center'),
          },
          {
            key: 'logout',
            label: '退出登录',
            icon: 'logout',
            onClick: () => {
              localStorage.removeItem('loginToken');
              localStorage.removeItem('preLoginToken');
              location.href = '/login';
              message.success('退出成功');
            },
          },
        ],
      },
    },
    siderWidth: 180,
  };
};

/**
 * 请求
 * @type {{requestInterceptors: (function(*, *): {options: *, url: *})[], timeout: number}}
 */
export const request = {
  timeout: 30000,
  requestInterceptors: [
    function (url, options) {
      const preLoginToken = localStorage.getItem('preLoginToken');
      // 有 token 需要携带上
      if (preLoginToken) {
        options.headers['token'] = preLoginToken;
      }
      return {
        url,
        options,
      };
    },
  ],
};
