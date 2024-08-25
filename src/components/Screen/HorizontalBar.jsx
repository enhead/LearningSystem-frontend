import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

function HorizontalBar(props) {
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
  // 1. 初始化 echarts 实例
  let myChart = null;
  const target = useRef(null);
  useEffect(() => {
    myChart = echarts.init(target.current);
    renderChart();
  }, []);
  // 2. 构建 options 配置对象
  const renderChart = () => {
    const options = {
      // x 轴展示数据
      xAxis: {
        // 不显示 x 轴
        show: false,
        // x 轴类型为数据进行展示
        type: 'value',
        // 设置 x 轴最大值
        max: function (value) {
          // 将 x 轴个数据中的的最大值 * 1.2 作为 x 轴的最大值
          return parseInt(value.max * 1.2);
        },
      },
      // y 轴展示数据
      yAxis: {
        // y 轴为类型数据展示
        type: 'category',
        // data 为所需展示的数据
        data: data.regions.map((item) => item.name), // 映射数据
        // 反向展示数据 默认情况从下到上展示数据
        inverse: true,
        // 不展示轴线
        axisLine: {
          show: false,
        },
        // 不展示刻度
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#9eb1c8',
        },
      },
      // 图表位置 上下左右
      grid: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        // 包含标签
        containLabel: true,
      },
      // 核心配置
      series: [
        {
          // 柱形图
          type: 'bar',
          // 展示数据
          data: data.regions.map((item) => ({
            name: item.name,
            value: item.value,
          })),
          showBackground: true,
          backgroundStyle: {
            color: 'rgba(180,180,180,0.2)',
          },
          // x 数据项样式
          itemStyle: {
            color: '#479AD3',
            barBorderRadius: 5,
            shadowColor: 'rgba(0,0,0,0.3)',
            // 阴影模糊
            shadowBlur: 5,
          },
          barWidth: 12,
          // x 上的字体标签
          label: {
            show: true,
            position: 'right',
            textStyle: {
              color: '#fff',
            },
          },
        },
      ],
    };
    // 3. 根据数据构建 options 配置对象 myCharts.setOption(options)
    myChart.setOption(options);
  };

  return (
    <div className={props.className}>
      <div>学生来源信息</div>
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default HorizontalBar;
