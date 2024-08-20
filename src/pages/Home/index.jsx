import avatar from '@/assets/images/avatar.png';
import Base from '@/pages/Home/components/Base';
import { UpCircleOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { SettingDrawer } from '@ant-design/pro-layout';
import { Avatar, Badge, Tag } from 'antd';
import { useState } from 'react';
import DemoBar from './Charts/DemoBar';
import DemoLine from './Charts/DemoLine';
import DemoPie from './Charts/DemoPie';
import styles from './index.module.css';

function HomePage() {
  const [tabKey, setTabKey] = useState('base');
  const pageContainerContent = () => {
    return (
      <div>
        欢迎使用 <Tag>smart-learning-station</Tag>
        智慧学习平台！
      </div>
    );
  };
  /**
   * 页面回到顶部
   */
  const toTop = () => {
    window.scrollTo(0, 0);
  };
  return (
    <>
      <PageContainer
        content={pageContainerContent()}
        tabList={[
          {
            tab: '基本信息',
            key: 'base',
          },
          {
            tab: '其他信息',
            key: 'info',
          },
        ]}
        onTabChange={(key) => {
          setTabKey(key);
        }}
        extra={
          <Badge count={5} size={'small'}>
            <Avatar src={avatar}></Avatar>
          </Badge>
        }
        footer={[
          // eslint-disable-next-line react/jsx-key
          <Avatar
            onClick={toTop}
            style={{
              backgroundColor: '#1677ff',
              cursor: 'pointer',
            }}
            icon={<UpCircleOutlined />}
          ></Avatar>,
        ]}
      >
        {tabKey === 'info' && (
          <div className={styles.container}>
            <div className={styles.firstLine}>
              <div>
                <DemoPie />
              </div>
              <div>
                <DemoBar />
              </div>
              <div>
                <DemoLine />
              </div>
            </div>
          </div>
        )}
        {tabKey === 'base' && <Base />}
      </PageContainer>
      <SettingDrawer enableDarkTheme={true}></SettingDrawer>
    </>
  );
}

export default HomePage;
