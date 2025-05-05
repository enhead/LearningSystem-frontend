import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

const TimeLine = ({ monitorData = [], height = 300 }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      chartInstance.current = echarts.init(chartRef.current);

      // 处理数据
      const timeData = monitorData.map((item) => {
        const date = new Date();
        // 判断是否为异常行为（低头或分心）
        const isAbnormal =
          item.type === 2 &&
          (item.detectResult?.bow > 0 || item.detectResult?.distract > 0);
        return {
          time: date.toLocaleTimeString(),
          value: isAbnormal ? -1 : 1, // -1表示异常，1表示正常
          type: isAbnormal ? '异常' : '正常',
        };
      });

      const option = {
        tooltip: {
          trigger: 'axis',
          formatter: (params) => {
            const data = params[0].data;
            return `${data.time}<br/>状态：${data.type}`;
          },
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: timeData.map((item) => item.time),
          axisLabel: {
            interval: 2,
            rotate: 45,
          },
        },
        yAxis: {
          type: 'value',
          min: -1.5,
          max: 1.5,
          axisLabel: {
            formatter: (value) => {
              if (value === 1) return '正常';
              if (value === -1) return '异常';
              return '';
            },
          },
        },
        series: [
          {
            data: timeData.map((item) => ({
              value: item.value,
              time: item.time,
              type: item.type,
            })),
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: {
              width: 3,
            },
            itemStyle: {
              color: (params) => {
                return params.data.value === 1 ? '#52c41a' : '#f5222d';
              },
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: 'rgba(82, 196, 26, 0.3)',
                },
                {
                  offset: 1,
                  color: 'rgba(82, 196, 26, 0.1)',
                },
              ]),
            },
          },
        ],
      };

      chartInstance.current.setOption(option);

      // 响应式调整
      const handleResize = () => {
        chartInstance.current?.resize();
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        chartInstance.current?.dispose();
      };
    }
  }, [monitorData]);

  return (
    <div
      ref={chartRef}
      style={{
        width: '100%',
        height: height + 'px',
        marginTop: '10px',
      }}
    />
  );
};

export default TimeLine;
