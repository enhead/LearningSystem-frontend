import * as echarts from 'echarts';
import 'echarts-wordcloud';
import { useEffect, useRef } from 'react';

function WordCloud(props) {
  const data = {
    wordData: [
      { value: 24, name: '链表' },
      { value: 18, name: '队列' },
      { value: 16, name: '树' },
      { value: 12, name: 'Java' },
      { value: 10, name: 'JavaScript' },
      { value: 8, name: 'C++' },
      { value: 6, name: '设计模式' },
      { value: 45, name: '算法' },
      { value: 4, name: '数据结构' },
      { value: 2, name: '操作系统' },
      { value: 1, name: '计算机网络' },
      { value: 43, name: '前端' },
      { value: 3, name: '后端' },
      { value: 5, name: '数据库' },
      { value: 7, name: 'HTML' },
      { value: 9, name: 'CSS' },
      { value: 11, name: 'Vue' },
      { value: 13, name: 'React' },
      { value: 15, name: 'Webpack' },
      { value: 17, name: 'Node.js' },
    ],
  };
  const target = useRef(null);
  let myChart = null;
  useEffect(() => {
    myChart = echarts.init(target.current);
    renderChart();
  }, []);
  /**
   * 生成随机色值
   */
  const randomRGB = () => {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    return `rgb(${r}, ${g}, ${b})`;
  };
  const renderChart = () => {
    const options = {
      series: [
        {
          // 类型
          type: 'wordCloud',
          // 形状
          shape: 'circle',
          width: '100%',
          height: '100%',
          // 数据映射文本的大小范围
          sizeRange: [12, 52],
          // 文字旋转范围
          rotationRange: [0, 0],
          // 单词之间的间距
          gridSize: 5,
          // 渲染动画
          layoutAnimation: true,
          // 字体
          textStyle: {
            // 随机色值
            color: randomRGB,
          },
          // 高亮字体
          emphasis: {
            textStyle: {
              fontWeight: 'bold',
              color: '#000',
            },
          },
          // 数据
          data: data.wordData,
        },
      ],
    };
    myChart.setOption(options);
  };
  return (
    <div className={props.className}>
      <div>关键词条</div>
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default WordCloud;
