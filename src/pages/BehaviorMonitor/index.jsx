import lookingDown from '@/assets/images/lookingDown.png';
import raiseHand from '@/assets/images/raiseHand.png';
import readBook from '@/assets/images/readBook.png';
import sleeping from '@/assets/images/sleeping.png';
import {
  FrownOutlined,
  LikeOutlined,
  MehOutlined,
  SettingOutlined,
  SmileOutlined,
} from '@ant-design/icons';
import { Button, Card, Image, Menu, Result } from 'antd';
import { useRef, useState } from 'react';

const items = [
  {
    key: 'sub1',
    label: '案例一：举手',
    icon: <LikeOutlined />,
  },
  {
    key: 'sub2',
    label: '案例二：看书',
    icon: <SmileOutlined />,
  },
  {
    key: 'sub3',
    label: '案例三：低头',
    icon: <MehOutlined />,
  },
  {
    key: 'sub4',
    label: '案例四：睡觉',
    icon: <FrownOutlined />,
  },
  {
    key: 'sub5',
    label: '实时监测',
    icon: <SettingOutlined />,
  },
];
const MonitorMenu = (props) => {
  const [current, setCurrent] = useState('sub1');
  const currentRef = useRef(current);
  const onClick = (e) => {
    console.log('click ', e);
    currentRef.current = e.key;
    setCurrent(currentRef.current);
    props.getCurrent(currentRef.current);
  };
  return (
    <>
      <Menu
        onClick={onClick}
        style={{
          width: 256,
        }}
        defaultOpenKeys={['sub1']}
        selectedKeys={[current]}
        mode="inline"
        items={items}
      />
    </>
  );
};

function Index() {
  const [current, setCurrent] = useState('sub1');
  const renderChildren = () => {
    switch (current) {
      case 'sub1':
        return <Image src={raiseHand}></Image>;
      case 'sub2':
        return <Image src={readBook}></Image>;
      case 'sub3':
        return <Image src={lookingDown}></Image>;
      case 'sub4':
        return <Image src={sleeping}></Image>;
      case 'sub5':
        return (
          <>
            <div>
              <Result
                icon={<SmileOutlined />}
                title="看到以上所有案例，您是否想要开启一个在线的实时监测呢？快来点击下方按钮试试吧！(提醒：该功能需要您的设备具有摄像头)"
                extra={<Button type="primary">开启实时监测</Button>}
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };
  const getCurrent = (current) => {
    setCurrent(current);
  };

  return (
    <div>
      <Card title="行为监控" style={{ width: '100%', height: '90vh' }}>
        <div
          style={{
            width: '100%',
            height: '85vh',
          }}
        >
          <div
            style={{
              display: 'flex',
            }}
          >
            <div
              style={{
                width: '300px',
              }}
            >
              <MonitorMenu getCurrent={getCurrent}></MonitorMenu>
            </div>
            <div
              style={{
                margin: '20px',
                width: '70%',
                height: '100%',
              }}
            >
              {renderChildren()}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Index;
