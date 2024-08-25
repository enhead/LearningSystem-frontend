import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

function RadarBar(props) {
  const data = {
    regions: [
      { id: 1, name: '华北', value: 63 },
      { id: 2, name: '华南', value: 86 },
      { id: 3, name: '华东', value: 85 },
      { id: 4, name: '西南', value: 63 },
      { id: 5, name: '西北', value: 54 },
      { id: 6, name: '东北', value: 79 },
    ],
  };
  const target = useRef(null);
  let myChart = null;
  useEffect(() => {
    myChart = echarts.init(target.current);
    renderChart();
  }, []);
  const renderChart = () => {
    const options = {
      // 雷达图的坐标系位置
      radar: {
        name: {
          textStyle: {
            color: '#05D5FF',
            fontSize: 14,
          },
        },
        shape: 'polygon', // 雷达图绘制类型，支持 'polygon' 和 'circle'
        center: ['50%', '50%'],
        radius: '80%', // 雷达图半径
        startAngle: 120,
        // 轴线
        axisLine: {
          lineStyle: {
            color: 'rgba(5,213,255,.8)',
          },
        },
        // 分割线（网格线）
        splitLine: {
          show: true,
          lineStyle: {
            width: 1,
            color: 'rgba(5,213,255,.8)', // 分割线颜色
          },
        },
        // 指示器（文字指示）
        indicator: data.regions.map((item) => {
          return {
            name: item.name,
            max: 100,
          };
        }),
        splitArea: {
          show: false,
        },
      },
      // 坐标极点
      polar: {
        center: ['50%', '50%'],
        radius: '0%',
      },
      // 坐标角度
      angleAxis: {
        min: 0,
        // 分割间隔
        interval: 5,
        clockwise: false, // 刻度增长是否按照顺时针 默认顺时针
      },
      // 径向轴
      radiusAxis: {
        min: 0,
        interval: 20,
        splitLine: {
          show: true,
        },
      },
      // 核心配置 只有一个对象直接可以写对象 多个对象使用数组包裹
      series: {
        type: 'radar',
        symbol: 'circle', // 标记图形类型
        symbolSize: 10, // 标记拐角大小
        itemStyle: {
          normal: {
            color: '#05D5FF',
          },
        },
        // 填充 style
        areaStyle: {
          normal: {
            color: '#05D5FF',
            opacity: 0.5,
          },
        },
        lineStyle: {
          width: 2,
          color: '#05D5FF',
        },
        label: {
          normal: {
            show: true,
            color: '#fff',
          },
        },
        data: [
          {
            value: data.regions.map((item) => item.value),
          },
        ],
      },
    };
    myChart.setOption(options);
  };
  return (
    <div className={props.className}>
      <div>监控云端方位报警风险</div>
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default RadarBar;
