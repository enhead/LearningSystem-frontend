import { getHuebCaptchaUsingGet } from '@/api/xueshengduan';
import AdminController from '@/services/admin';
import { base64ToSvg } from '@/utils/format';
import {
  BarcodeOutlined,
  CopyrightOutlined,
  LockOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Button, Col, Form, Input, message, Row } from 'antd';
import { useEffect, useState } from 'react';
import ReactCanvasNest from 'react-canvas-nest/src';
import styles from './index.module.css';

function Index() {
  const [captcha, setCaptcha] = useState(null);
  const [loginInfo, setLoginInfo] = useState({
    accountId: '',
    password: '',
    captcha: '',
  });

  useEffect(() => {
    getCaptcha();
  }, []);

  /**
   * 获取验证码并将其转换为 svg 格式
   * @returns {Promise<void>}
   */
  const getCaptcha = async () => {
    // const result = await AdminController.getCaptcha();
    const result = await getHuebCaptchaUsingGet();
    console.log('=>(index.tsx:34) result', result);
    const svgCaptcha = base64ToSvg(result.data.captcha);
    setCaptcha(svgCaptcha);
  };

  /**
   * 提交表单，进行登录操作
   */
  async function onFinish() {
    const result = await AdminController.login(loginInfo);
    console.log(result);
    if (result.data) {
      // 说明账号密码正确
      // 存储 token
      localStorage.setItem('loginToken', result.data.huebCookie);
      // 跳转到后台管理系统首页
      location.href = '/';
    } else {
      // 显示服务器返回的错误信息
      message.warning(result.msg);
      captchaClickHandle();
    }
  }

  /**
   * 获取新的验证码
   */
  async function captchaClickHandle() {
    getCaptcha();
  }

  /**
   * 用户填写内容时更新表单控件内容
   * @param newInfo
   * @param key
   */
  function updateInfo(newInfo, key) {
    const newLoginInfo = { ...loginInfo };
    if (typeof newInfo === 'string') {
      newLoginInfo[key] = newInfo.trim();
    } else {
      newLoginInfo[key] = newInfo;
    }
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
            name="accountId"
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
              value={loginInfo.accountId}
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
              value={loginInfo.password}
              onChange={(e) => updateInfo(e.target.value, 'password')}
            />
          </Form.Item>

          {/* 验证码 */}
          <Form.Item
            name="captcha"
            rules={[
              {
                required: true,
                message: '请输入验证码',
              },
            ]}
          >
            <Row align="middle">
              <Col span={18}>
                <Input
                  prefix={<BarcodeOutlined className="site-form-item-icon" />}
                  placeholder="请输入验证码"
                  value={loginInfo.captcha}
                  onChange={(e) => updateInfo(e.target.value, 'captcha')}
                />
              </Col>
              <Col span={4}>
                <div
                  className={styles.captchaImg}
                  onClick={captchaClickHandle}
                  dangerouslySetInnerHTML={{ __html: captcha }}
                ></div>
              </Col>
            </Row>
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

export default Index;
