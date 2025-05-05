import ScanList from '@/pages/BehaviorMonitor/components/ScanList';
import TimeLine from '@/pages/BehaviorMonitor/components/TimeLine';
import { Button, Card } from 'antd';
import { useEffect, useRef, useState } from 'react';

function Index() {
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
      console.log('Received data:', data);
      if (data.type === 1) {
        setVperson(data.detectResult.Vperson); // 更新人数
      }

      // 判断是否为异常行为（低头或分心）
      let isAbnormal = false;
      if (data.type === 2) {
        const dr = data.detectResult || {};
        isAbnormal = dr.bow > 0 || dr.distract > 0;
      }

      // 更新数据到当前数据
      const updatedData = {
        ...data,
        detectResult: {
          ...data.detectResult,
          Vperson: data.type === 2 ? Vperson : data.detectResult.Vperson,
          isAbnormal, // 添加异常行为标记
        },
      };

      setMonitorData((prevData) => [...prevData, updatedData]);
      console.log('monitorData', monitorData);

      // 更新图片路径
      if (data.saveResultPath) {
        const imagePath = 'http://localhost:8081' + data.saveResultPath;
        console.log('Setting image path:', imagePath);
        bgImage.current = imagePath;
        // 强制更新视图
        const overlay = document.getElementById('overlay');
        if (overlay) {
          overlay.style.backgroundImage = `url(${imagePath})`;
        }
      }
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

  // 只保留课堂实时监控主界面
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <Card
        title={
          <span className="text-2xl font-bold text-blue-700">课堂实时监控</span>
        }
        style={{
          width: '100%',
          height: 'calc(100vh - 2rem)',
          boxShadow: '0 4px 24px #dbeafe',
        }}
        bordered={false}
        className="rounded-2xl"
        bodyStyle={{ height: 'calc(100% - 60px)', padding: '1rem' }}
      >
        <div className="flex flex-row gap-4 w-full h-full">
          {/* 左侧：监控画面和趋势分析，纵向排列，宽度更大 */}
          <div className="flex flex-col flex-[3] h-full">
            {/* 视频监控区域 - 占4/5高度 */}
            <div className="flex-[4] relative bg-gray-100 rounded-xl overflow-hidden shadow-lg mb-4">
              <div
                id="overlay"
                className="absolute inset-0"
                style={{
                  backgroundImage: bgImage.current
                    ? `url(${bgImage.current})`
                    : 'none',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#f3f4f6',
                }}
              >
                {!bgImage.current && (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    等待监控画面...
                  </div>
                )}
              </div>
              {/* 状态指示器 */}
              <div className="absolute top-4 right-4 flex items-center space-x-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-white text-sm font-medium">正常</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span className="text-white text-sm font-medium">异常</span>
                </div>
              </div>
            </div>
            {/* 趋势分析图 - 占1/4高度 */}
            <div className="flex-1 bg-white rounded-xl shadow-lg p-0 flex flex-row items-stretch">
              <div
                style={{
                  writingMode: 'vertical-rl',
                  textAlign: 'center',
                  fontWeight: 700,
                  color: '#2563eb',
                  fontSize: 16,
                  letterSpacing: 2,
                  padding: '0 8px',
                  userSelect: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '40px',
                }}
              >
                行为趋势分析
              </div>
              <div className="flex-1 flex items-center justify-center">
                <TimeLine monitorData={monitorData} height={200} />
              </div>
            </div>
          </div>
          {/* 右侧：实时数据统计和实时数据列表 */}
          <div className="flex flex-col flex-[3] h-full">
            <div className="bg-white rounded-xl shadow-lg h-full p-4 flex flex-col">
              {/* 顶部整体：标题和按钮 + 统计卡片 */}
              <div>
                {/* 标题和按钮区域 */}
                <div className="flex justify-between items-center mb-4">
                  <div className="text-lg font-semibold text-blue-600">
                    实时数据列表
                  </div>
                  {!isMonitoring ? (
                    <Button
                      type="primary"
                      size="small"
                      onClick={scanBehavior}
                      className="transition-all duration-300"
                    >
                      开启监控
                    </Button>
                  ) : (
                    <Button
                      danger
                      size="small"
                      onClick={stopScanBehavior}
                      className="transition-all duration-300"
                    >
                      停止监控
                    </Button>
                  )}
                </div>
                {/* 统计卡片区域 */}
                <div className="mb-4 flex flex-row gap-2 justify-between">
                  <Card
                    className="flex-1 bg-blue-50 shadow-none p-2 flex flex-col items-center justify-center min-w-0"
                    bodyStyle={{ padding: '12px 0' }}
                  >
                    <div className="text-xl font-bold text-blue-600">
                      {Vperson}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">当前人数</div>
                  </Card>
                  <Card
                    className="flex-1 bg-green-50 shadow-none p-2 flex flex-col items-center justify-center min-w-0"
                    bodyStyle={{ padding: '12px 0' }}
                  >
                    <div className="text-xl font-bold text-green-600">
                      {
                        monitorData.filter(
                          (item) =>
                            item.type === 1 ||
                            (item.type === 2 &&
                              !(
                                item.detectResult?.bow > 0 ||
                                item.detectResult?.distract > 0
                              )),
                        ).length
                      }
                    </div>
                    <div className="text-xs text-gray-500 mt-1">正常行为</div>
                  </Card>
                  <Card
                    className="flex-1 bg-yellow-50 shadow-none p-2 flex flex-col items-center justify-center min-w-0"
                    bodyStyle={{ padding: '12px 0' }}
                  >
                    <div className="text-xl font-bold text-yellow-600">
                      {
                        monitorData.filter(
                          (item) =>
                            item.type === 2 &&
                            (item.detectResult?.bow > 0 ||
                              item.detectResult?.distract > 0),
                        ).length
                      }
                    </div>
                    <div className="text-xs text-gray-500 mt-1">异常行为</div>
                  </Card>
                </div>
              </div>
              {/* 列表区域 - 占据剩余空间 */}
              <div className="flex-1">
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
