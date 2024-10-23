import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

function VerticalBar(props) {
  const data = {
    servers: [
      { id: 1, name: '很好', value: 33 },
      { id: 2, name: '较好', value: 20 },
      { id: 3, name: '略好', value: 13 },
      { id: 4, name: '略差', value: 17 },
      { id: 5, name: '较差', value: 14 },
      { id: 6, name: '很差', value: 3 },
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
      // X 轴展示选项
      xAxis: {
        type: 'category',
        // 根据根据服务端数据筛选
        data: data.servers.map((item) => item.name),
        // 文字色值
        axisLabel: {
          color: '#9EB1C8',
        },
      },
      // Y 轴展示数据
      yAxis: {
        // 数据展示
        type: 'value',
        // 不显示轴
        show: false,
        // 最大值（防止触顶）
        max: function (value) {
          // 取整
          return parseInt(value.max * 1.2);
        },
      },
      // echarts 网格绘制的位置，对应 上、右、下、左
      grid: {
        top: 16,
        right: 0,
        bottom: 26,
        left: -26,
        // 计算边距时，包含标签
        containLabel: true,
      },
      // 柱形图核心配置
      series: [
        {
          // 柱形图
          type: 'bar',
          // 数据筛选
          data: data.servers.map((item) => ({
            name: item.name,
            value: item.value,
          })),
          // 每个轴的样式
          itemStyle: {
            color: '#479AD3', // 设置柱子的颜色
            barBorderRadius: 5, // 设置柱子的圆角
            shadowColor: 'rgba(0, 0, 0, 0.3)', // 设置柱子的阴影颜色
            shadowBlur: 5, // 设置柱子的阴影模糊大小
          },
          // 柱子宽度
          barWidth: 12,
          // 文本
          label: {
            show: true,
            // 设置标签位置为右侧
            position: 'top',
            textStyle: {
              // 设置标签文本颜色
              color: '#fff',
            },
            // 格式化展示数值
            formatter: '{c}%',
          },
        },
      ],
    };

    myChart.setOption(options);
  };
  return (
    <div className={props.className}>
      <div>听课抬头率分布占比</div>
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default VerticalBar;
