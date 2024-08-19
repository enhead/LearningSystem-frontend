import avatar from '@/assets/images/avatar.png';
import Base from '@/pages/Home/components/Base';
import { PageContainer } from '@ant-design/pro-components';
import { SettingDrawer } from '@ant-design/pro-layout';
import { Avatar, Badge, Button, Tag } from 'antd';
import { useState } from 'react';
import DemoBar from './Charts/DemoBar';
import DemoColumn from './Charts/DemoColumn';
import DemoLine from './Charts/DemoLine';
import DemoPie from './Charts/DemoPie';
import Calender from './components/Calender';
import Timeline from './components/Timeline';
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
            tab: '详细信息',
            key: 'info',
          },
          {
            tab: '计划安排',
            key: 'plan',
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
          <Button key="rest">重置</Button>,
          <Button key="submit" type="primary">
            提交
          </Button>,
        ]}
      >
        {tabKey === 'info' && (
          <div className={styles.container}>
            {/* 第一行 */}
            <div className={styles.wrapper}>
              <div className={styles}>
                <DemoPie />
              </div>
              <div className={styles}>
                <DemoPie />
              </div>
              <div className={styles}>
                <DemoPie />
              </div>
            </div>
            {/* 第二行 */}
            <div className={styles.wrapper}>
              <DemoLine />
            </div>
            {/* 第三行 */}
            <div className={styles.wrapper}>
              <div className={styles}>
                <DemoBar />
              </div>
              <div className={styles}>
                <DemoColumn />
              </div>
            </div>
          </div>
        )}
        {tabKey === 'base' && <Base />}
        {tabKey === 'plan' && (
          <div style={{ display: 'flex' }}>
            <div
              style={{
                width: '30%',
              }}
            >
              <Calender />
            </div>

            <div>
              {' '}
              <Timeline />
            </div>
          </div>
        )}
      </PageContainer>
      <SettingDrawer enableDarkTheme={true}></SettingDrawer>
    </>
  );
}

export default HomePage;
