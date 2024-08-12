import AdminController from '@/services/admin';
import {
  CopyrightOutlined,
  LockOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Button, Form, Input, message, Select } from 'antd';
import { useEffect, useState } from 'react';

import { base64ToSvg } from '@/utils/format';
import ReactCanvasNest from 'react-canvas-nest/src';
import styles from './index.module.css';

function PreLogin() {
  const [captcha, setCaptcha] = useState(null);
  const [loginInfo, setLoginInfo] = useState({
    accountId: '',
    password: '',
    role: '1',
  });

  useEffect(() => {
    getCaptcha();
  }, []);

  /**
   * 获取验证码
   * @returns {Promise<void>}
   */
  const getCaptcha = async () => {
    const result = await AdminController.getCaptcha();
    const svgCaptcha = base64ToSvg(result.data.captcha);
    setCaptcha(svgCaptcha);
  };

  /**
   * 提交表单，进行登录操作
   */
  async function onFinish() {
    console.log(loginInfo);
    const result = await AdminController.login(loginInfo);
    console.log(result);
    if (result.data) {
      // 说明账号密码正确
      // 存储 token
      localStorage.setItem('preLoginToken', result.data.token);
      // 跳转到后台管理系统首页
      location.href = '/';
    } else {
      // 显示服务器返回的错误信息
      message.warning(result.msg);
      getCaptcha();
    }
  }

  /**
   * 用户填写内容时更新表单控件内容
   * @param newInfo
   * @param key
   */
  function updateInfo(newInfo, key) {
    console.log(newInfo, key);
    const newLoginInfo = { ...loginInfo };
    if (typeof newInfo === 'string') {
      newLoginInfo[key] = newInfo.trim();
    } else {
      newLoginInfo[key] = newInfo;
    }
    console.log('=>(index.jsx:72) newLoginInfo', newLoginInfo);
    setLoginInfo(newLoginInfo);
  }

  return (
    <div>
      <ReactCanvasNest
        config={{
          pointColor: '255, 0, 0',
          count: 66,
          follow: false,
        }}
        style={{ zIndex: 1 }}
      />
      <div className={styles.container}>
        <h1>smart learning station</h1>
        <Form
          name="normal_login"
          className="login-form"
          initialValues={{
            remember: true,
          }}
          onFinish={onFinish}
        >
          {/* 输入账号 */}
          <Form.Item
            name="username"
            rules={[
              {
                required: true,
                message: '请输入账号',
              },
            ]}
          >
            <Input
              prefix={<UserOutlined className="site-form-item-icon" />}
              placeholder="请输入账号"
              value={loginInfo.loginId}
              onChange={(e) => updateInfo(e.target.value, 'accountId')}
            />
          </Form.Item>

          {/* 输入密码 */}
          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: '请输入密码',
              },
            ]}
          >
            <Input
              prefix={<LockOutlined className="site-form-item-icon" />}
              type="password"
              placeholder="请输入密码"
              value={loginInfo.loginPwd}
              onChange={(e) => updateInfo(e.target.value, 'password')}
            />
          </Form.Item>

          {/* 角色选择 */}
          <Form.Item
            name="role"
            rules={[
              {
                required: true,
                message: '请输入角色',
              },
            ]}
          >
            <Select
              placeholder="请选择角色"
              onChange={(e) => updateInfo(e, 'role')}
              allowClear
              options={[
                {
                  label: '学生',
                  value: '1',
                },
                {
                  label: '教学管理员',
                  value: '2',
                },
              ]}
            ></Select>
          </Form.Item>

          {/*<Form.Item name="remember" className={styles.remember}>*/}
          {/*    <Checkbox*/}
          {/*        checked={loginInfo.remember}*/}
          {/*        onChange={(e) => updateInfo(e.target.checked, 'remember')}*/}
          {/*    >*/}
          {/*        7天免登录*/}
          {/*    </Checkbox>*/}
          {/*</Form.Item>*/}

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className={styles.loginBtn}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
      </div>
      {/*    底部版权声明*/}
      <div className={styles.footer}>
        <CopyrightOutlined /> 2024 © 河北经贸大学 by 软件协会
      </div>
    </div>
  );
}

export default PreLogin;
