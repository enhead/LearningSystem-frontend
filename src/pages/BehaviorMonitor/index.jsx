import lookingDown from '@/assets/images/lookingDown.png';
import raiseHand from '@/assets/images/raiseHand.png';
import readBook from '@/assets/images/readBook.png';
import sleeping from '@/assets/images/sleeping.png';
import ScanList from '@/pages/BehaviorMonitor/components/ScanList';
import TimeLine from '@/pages/BehaviorMonitor/components/TimeLine';
import {
  FrownOutlined,
  LikeOutlined,
  MehOutlined,
  SettingOutlined,
  SmileOutlined,
} from '@ant-design/icons';
import { Button, Card, Divider, Image, Menu, Result } from 'antd';
import { useEffect, useRef, useState } from 'react';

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
  const [socket, setSocket] = useState(null); // 管理 WebSocket 实例
  const [isMonitoring, setIsMonitoring] = useState(false);
  const isMonitoringRef = useRef(isMonitoring);
  const [monitorData, setMonitorData] = useState([]);
  const bgImage = useRef('');
  const [Vperson, setVperson] = useState(0); // 新增状态来保存人数
  function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: true }).then((streamData) => {
      const videoElement = document.getElementById('cameraFeed');
      videoElement.srcObject = streamData;
      videoElement.play();
    });
  }

  /**
   * 开始扫描行为
   */
  const scanBehavior = () => {
    // socket = new WebSocket('ws://localhost:8081/ws');//TODO 更改实时监测请求地址
    const socket = new WebSocket('ws://localhost:8081/ws');
    setSocket(socket); // 保存新的 WebSocket 实例
    // startCamera();
    socket.onopen = () => {
      setIsMonitoring(true);
      isMonitoringRef.current = true;
      console.log('WebSocket opened');
      // sendFakeFrames();
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Received fake detections:', data);
      if (data.type === 1) {
        setVperson(data.detectResult.Vperson); // 更新人数
      }
      // 更新Vpersons到当前数据
      const updatedData = {
        ...data,
        detectResult: {
          ...data.detectResult,
          Vperson: data.type === 2 ? Vperson : data.detectResult.Vperson, // 根据类型决定使用哪个人数
        },
      };

      setMonitorData((prevData) => [...prevData, updatedData]); // 更新监测数据
      console.log('monitorData', monitorData);
      // setMonitorData((prevData) => [...prevData, JSON.parse(event.data)]);
      bgImage.current =
        // 'http://438d27b1.r27.cpolar.top' +  //TODO 更改图片路径
        'http://localhost:8081' + JSON.parse(event.data)?.saveResultPath;

      // 监测框
      // const detections = JSON.parse(event.data)[0].data.detections;

      // const overlay = document.getElementById('overlay');
      // const video = document.getElementById('cameraFeed');
      // overlay.width = video.width;
      // overlay.height = video.height;

      // const context = overlay.getContext('2d');
      // context.clearRect(0, 0, overlay.width, overlay.height);

      // detections.forEach((detection) => {
      //   const { _x, _y, _width, _height } = detection;
      //   context.strokeStyle = 'red';
      //   context.lineWidth = 2;
      //   context.strokeRect(_x, _y, _width, _height);
      // });
    };

    socket.onclose = () => {
      setIsMonitoring(false);
      console.log('WebSocket closed');
    };
    const stopScanBehavior = () => {
      if (socket) {
        socket.close(); // 关闭 WebSocket
        setSocket(null); // 清空 WebSocket 实例
      }
      // 其他停止逻辑...
    };
  };

  // function sendFakeFrames() {
  //   console.log('isMonitoringRef:', isMonitoringRef);
  //   if (!isMonitoringRef) return;
  //   console.log('Sending fake frame...');

  // 模拟发送视频帧
  // setTimeout(() => {
  //   socket.send('fakeFrame'); // 发送伪造帧
  //   sendFakeFrames(); // 继续发送
  //   // 发送真实视频帧
  //   const videoElement = document.getElementById('cameraFeed');
  //   const canvas = document.createElement('canvas');
  //   canvas.width = videoElement.videoWidth;
  //   canvas.height = videoElement.videoHeight;
  //   const context = canvas.getContext('2d');
  //   context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
  //   const imageData = canvas.toDataURL('image/jpeg');
  //   socket.send(imageData);
  //   // }, 1000 / 30); // 模拟30 FPS
  // }, 5000); // 模拟30 FPS
  // }

  // 组件卸载时触发
  useEffect(() => {
    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, []);
  /**
   * 停止扫描行为
   */
  const stopScanBehavior = () => {
    console.log('Current socket state:', socket);
    if (socket) {
      console.log('是否进入');
      socket.close();
      // socket = null;
    }

    const videoElement = document.getElementById('cameraFeed');
    if (videoElement && videoElement.srcObject) {
      const tracks = videoElement.srcObject.getTracks();
      tracks.forEach((track) => track.stop());
      videoElement.srcObject = null;
    }

    setIsMonitoring(false);
    isMonitoringRef.current = false;
    console.log('Monitoring stopped');
    // socket.close();//这里我自己改的
  };

  /**
   * 根据左侧菜单渲染的内容区
   * @returns {JSX.Element|null}
   */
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
                extra={
                  <Button type="primary" onClick={scanBehavior}>
                    开启实时监测
                  </Button>
                }
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };
  /**
   * 获取当前选中的菜单
   * @param current
   */
  const getCurrent = (current) => {
    setCurrent(current);
  };

  return (
    <div>
      <Card
        title="行为监控"
        style={{ width: '100%', height: '90vh', minHeight: '90vh' }}
      >
        <div
          style={{
            width: '100%',
            height: '90vh',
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
                display: isMonitoring ? 'none' : 'block',
              }}
            >
              {renderChildren()}
            </div>
            <div
              style={{
                width: '80%',
                height: '100%',
                display: isMonitoring ? 'flex' : 'none',
              }}
            >
              <div
                style={{
                  width: '60%',
                }}
              >
                {/*<image id="cameraFeed"></image>*/}
                <div
                  id="overlay"
                  style={{
                    position: 'absolute',
                    width: '40%',
                    backgroundRepeat: 'no-repeat',
                    backgroundImage: `url('${bgImage.current}')`,
                    // 同比例缩放背景图片
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '50%',
                    overflow: 'hidden',
                  }}
                ></div>
                {/*<div*/}
                {/*  style={{*/}
                {/*    backgroundImage: `url(${bgImage})`,*/}
                {/*    backgroundSize: 'cover',*/}
                {/*    backgroundRepeat: 'no-repeat',*/}
                {/*    width: '100%',*/}
                {/*    height: '100%',*/}
                {/*  }}*/}
                {/*></div>*/}

                <div
                  style={{
                    position: 'absolute',
                    width: '80%',
                    bottom: '10%',
                    left: '40%',
                    transform: 'translateX(-50%)',
                  }}
                >
                  <Divider></Divider>
                  <Button style={{ left: '70%' }} onClick={stopScanBehavior}>
                    停止监测
                  </Button>
                  <TimeLine />
                </div>
              </div>
              <div
                style={{
                  width: '45%',
                  height: '100%',
                  maxHeight: '76vh',
                  overflow: 'auto',
                }}
              >
                <ScanList monitorData={monitorData} />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Index;
