import * as echarts from 'echarts';
import 'echarts-wordcloud';
import { useEffect, useRef } from 'react';
// import maskImage from './images/人-2.svg'; // 引入你想使用的自定义图像
// import maskImage from './images/陌生人,男人,男士.svg'
// import maskImage from './images/img.png'
// import maskImage from './images/business-man-147092_1280.png'
// import maskImage from './images/avatar-2027363_1280.png'
import maskImage from './images/人.png'; // 引入你想使用的自定义图像
function PersonWordCloud(props) {
  // 扩展词云数据，使其能够重复显示
  const data = {
    wordData: [
      { value: 3, name: '年龄：21' },
      { value: 5, name: '性别：男' },
      { value: 7, name: '体测成绩：及格' },
      { value: 4, name: '实验室参与度：4' },
      // { value: 10, name: 'GPA：3.59' },
      { value: 7, name: '四六级: 已过' },
      { value: 7, name: '社会实践时长（小时）：40' },
      { value: 3, name: '志愿服务时长（小时）：20' },
      { value: 2, name: '专业实习经历：1次' },
      { value: 5, name: '获得的奖学金数量：3' },
      { value: 2, name: '技术证书数量：5' },
      { value: 3, name: '社团职务数量：1' },
      { value: 1, name: '科研项目经历：1次' },
      { value: 5, name: '担任：ACM负责人' },
      { value: 8, name: '软件工程系前五' },
      { value: 5, name: '实验室：软协成员' },
      { value: 8, name: '竞赛：蓝桥杯国三，天梯赛国三' },
      { value: 8, name: '大创省级立项' },
    ],
  };

  // 为了填充更多数据，可以将相同的数据重复多次
  const repeatedData = [...data.wordData, ...data.wordData]; // 三次重复

  const target = useRef(null);
  let myChart = null;

  useEffect(() => {
    myChart = echarts.init(target.current);
    renderChart();
  }, []);

  const randomRGB = () => {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const renderChart = () => {
    const image = new Image();
    image.src = maskImage; // 使用你的自定义图像作为词云遮罩

    image.onload = function () {
      const options = {
        series: [
          {
            type: 'wordCloud',
            //形状
            // shape: 'star',
            // 使用自定义图像作为遮罩
            maskImage: image,
            // myChart: maskImage,
            width: '100%', // 占满整个容器
            height: '100%', // 占满整个容器
            sizeRange: [10, 50], // 调整文字大小范围以适应图像
            rotationRange: [-90, 90], // 增加旋转角度的变化
            gridSize: 1, // 词云的密集度，减小以允许更多词汇// 文字之间的间距
            // 步长, 在[-90, 90]范围内随机旋转，-90/-45/0/45/90
            rotationStep: 45,
            // 是否渲染超出画布的文字
            drawOutOfBound: false,
            layoutAnimation: true,
            // 自动缩放文本
            shrinkToFit: true,
            textStyle: {
              color: randomRGB,
            },
            emphasis: {
              textStyle: {
                fontWeight: 'bold',
                color: '#000',
              },
            },
            data: repeatedData, // 使用重复的词汇数据
          },
        ],
      };
      myChart.setOption(options);
    };
  };

  return (
    <div className={props.className}>
      <div>人物画像</div>
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default PersonWordCloud;
