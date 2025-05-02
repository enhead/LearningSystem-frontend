import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

function PieChartComponent() {
  const chartRef = useRef(null);
  const grayColor = '#B0B0B0'; // 定义灰色变量
  useEffect(() => {
    const chartInstance = echarts.init(chartRef.current);
    const option = {
      title: {
        text: '学业情况', // 添加标题
        left: 'center', // 标题居中
        top: '5%',
        textStyle: {
          fontSize: 24, // 字体大小
          fontWeight: 'bold',
          color: '#e1d2d2', // 字体颜色
        },
      },
      tooltip: {
        trigger: 'item',
        formatter: (params) => {
          let result = `${params.seriesName} <br/>${params.name}: ${params.value}`;
          if (params.data.percentage) {
            result += ` (${params.data.percentage}% of ${params.data.innerCategory})`;
          }
          return result;
        },
      },
      legend: {
        data: [
          '任选',
          '限选',
          '必修',
          '二课',
          '任选已修',
          '任选未修',
          '限选已修',
          '限选未修',
          '必修已修',
          '必修未修',
          '二课已修',
          '二课未修',
        ],
        textStyle: {
          color: '#3ca4a4', // 分类标签字体颜色
        },
        bottom: '0%', // 类别栏移到图表下方
      },
      series: [
        {
          name: '教学执行计划',
          type: 'pie',
          selectedMode: 'single',
          radius: [0, '30%'],
          label: {
            position: 'inner',
            fontSize: 14,
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 17.0, name: '任选', itemStyle: { color: '#8fde87' } },
            { value: 22.0, name: '限选', itemStyle: { color: '#1888a9' } },
            {
              value: 121.0,
              name: '必修',
              selected: true,
              itemStyle: { color: '#ef5f05' },
            },
            { value: 10.0, name: '二课', itemStyle: { color: '#c41919' } },
          ],
        },
        {
          name: '修读情况',
          type: 'pie',
          radius: ['45%', '60%'],
          labelLine: {
            length: 5,
          },
          // label: {
          //   formatter: '{a|{a}}{abg|}\n{hr|}\n  {b|{b}：}{c}  {per|{d}%}  ',
          //   backgroundColor: '#F6F8FC',
          //   borderColor: '#8C8D8E',
          //   borderWidth: 1,
          //   borderRadius: 4,
          //   rich: {
          //     a: {
          //       color: '#6E7079',
          //       lineHeight: 22,
          //       align: 'center'
          //     },
          //     hr: {
          //       borderColor: '#8C8D8E',
          //       width: '100%',
          //       borderWidth: 1,
          //       height: 0
          //     },
          //     b: {
          //       color: '#4C5058',
          //       fontSize: 14,
          //       fontWeight: 'bold',
          //       lineHeight: 33
          //     },
          //     per: {
          //       color: '#fff',
          //       backgroundColor: '#4C5058',
          //       padding: [3, 4],
          //       borderRadius: 4
          //     }
          //   }
          // },
          data: [
            {
              value: 14.0,
              name: '任选已修',
              innerCategory: '任选',
              itemStyle: { color: '#00e72e' },
            },
            {
              value: 3.0,
              name: '任选未修',
              innerCategory: '任选',
              itemStyle: { color: grayColor },
            },
            {
              value: 8.0,
              name: '限选已修',
              innerCategory: '限选',
              itemStyle: { color: '#1E90FF' },
            },
            {
              value: 14.0,
              name: '限选未修',
              innerCategory: '限选',
              itemStyle: { color: grayColor },
            },
            {
              value: 90.5,
              name: '必修已修',
              innerCategory: '必修',
              itemStyle: { color: '#FFFF00' },
            },
            {
              value: 30.5,
              name: '必修未修',
              innerCategory: '必修',
              itemStyle: { color: grayColor },
            },
            {
              value: 5.0,
              name: '二课已修',
              innerCategory: '二课',
              itemStyle: { color: '#802828' },
            },
            {
              value: 5.0,
              name: '二课未修',
              innerCategory: '二课',
              itemStyle: { color: grayColor },
            },
          ],
        },
      ],
    };

    chartInstance.setOption(option);

    return () => {
      chartInstance.dispose();
    };
  }, []);

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }}></div>;
}

export default PieChartComponent;
