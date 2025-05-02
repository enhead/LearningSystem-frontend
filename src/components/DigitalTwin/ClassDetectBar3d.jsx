import 'echarts-gl';
import * as echarts from 'echarts/core';
import { useEffect, useRef } from 'react';

function ClassDetectBar3d(props) {
  // x轴活动类型
  const labels = ['听讲', '看书', '写字', '低头', '走神'];

  // y轴过去14天的日期
  const days = [];
  for (let i = 0; i < 14; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toISOString().split('T')[0]);
  }
  days.reverse(); // 日期从过去到现在

  // z轴数据，表示手动填充的活动率数据
  const data = [
    // 听讲
    [0, 0, 80],
    [0, 1, 85],
    [0, 2, 78],
    [0, 3, 90],
    [0, 4, 76],
    [0, 5, 82],
    [0, 6, 88],
    [0, 7, 85],
    [0, 8, 83],
    [0, 9, 89],
    [0, 10, 87],
    [0, 11, 91],
    [0, 12, 84],
    [0, 13, 86],

    // 看书
    [1, 0, 60],
    [1, 1, 55],
    [1, 2, 65],
    [1, 3, 58],
    [1, 4, 70],
    [1, 5, 63],
    [1, 6, 67],
    [1, 7, 62],
    [1, 8, 68],
    [1, 9, 66],
    [1, 10, 64],
    [1, 11, 61],
    [1, 12, 59],
    [1, 13, 57],

    // 写字
    [2, 0, 50],
    [2, 1, 52],
    [2, 2, 48],
    [2, 3, 54],
    [2, 4, 45],
    [2, 5, 47],
    [2, 6, 50],
    [2, 7, 53],
    [2, 8, 51],
    [2, 9, 49],
    [2, 10, 46],
    [2, 11, 55],
    [2, 12, 52],
    [2, 13, 48],

    // 低头
    [3, 0, 40],
    [3, 1, 42],
    [3, 2, 45],
    [3, 3, 38],
    [3, 4, 36],
    [3, 5, 41],
    [3, 6, 39],
    [3, 7, 37],
    [3, 8, 43],
    [3, 9, 46],
    [3, 10, 44],
    [3, 11, 40],
    [3, 12, 42],
    [3, 13, 45],

    // 走神
    [4, 0, 30],
    [4, 1, 35],
    [4, 2, 32],
    [4, 3, 28],
    [4, 4, 31],
    [4, 5, 27],
    [4, 6, 29],
    [4, 7, 34],
    [4, 8, 30],
    [4, 9, 36],
    [4, 10, 33],
    [4, 11, 32],
    [4, 12, 34],
    [4, 13, 35],
  ];

  const target = useRef(null);
  let myChart = null;

  useEffect(() => {
    myChart = echarts.init(target.current);
    renderChart();

    // 清理图表
    return () => {
      myChart.dispose();
    };
  }, []);

  const renderChart = () => {
    const option = {
      title: {
        text: '课堂监测',
        left: 'center',
        top: '10px',
        textStyle: {
          color: '#AFEEEE',
          // fontSize: 18,
        },
      },
      tooltip: {
        //点击后的提示框
        formatter: function (params) {
          return `行为类型: ${labels[params.value[0]]}<br />
              日期: ${days[params.value[1]]}<br />
              活动率: ${params.value[2]}%`;
        },
      },
      visualMap: {
        max: 100,
        inRange: {
          color: [
            '#313695',
            '#4575b4',
            '#74add1',
            '#abd9e9',
            '#e0f3f8',
            '#ffffbf',
            '#fee090',
            '#fdae61',
            '#f46d43',
            '#d73027',
            '#a50026',
          ],
        },
      },
      xAxis3D: {
        type: 'category',
        name: '活动类型',
        data: labels,
        axisLabel: {
          color: '#ffffff',
        },
        nameTextStyle: {
          color: '#ffffff',
        },
      },
      yAxis3D: {
        type: 'category',
        name: '日期',
        data: days,
        axisLabel: {
          color: '#ffffff',
        },
        nameTextStyle: {
          color: '#ffffff',
        },
      },
      zAxis3D: {
        type: 'value',
        name: '活动率(%)',
        min: 0,
        max: 100,
        axisLabel: {
          color: '#ffffff',
        },
        nameTextStyle: {
          color: '#ffffff',
        },
      },
      grid3D: {
        boxWidth: 40,
        boxDepth: 40,
        boxHeight: 40,
        light: {
          main: {
            intensity: 1.2,
          },
          ambient: {
            intensity: 0.3,
          },
        },
        viewControl: {
          alpha: 30,
          beta: 30,
          distance: 100,
        },
      },
      series: [
        {
          type: 'bar3D',
          data: data.map(function (item) {
            return {
              value: [item[0], item[1], item[2]],
            };
          }),
          shading: 'color',
          label: {
            show: false,
            fontSize: 16,
            borderWidth: 1,
          },
          itemStyle: {
            opacity: 0.7,
          },
          emphasis: {
            label: {
              fontSize: 20,
              color: '#00FF00',
            },
            itemStyle: {
              color: '#00FFFF',
            },
          },
        },
      ],
    };

    myChart.setOption(option);
  };

  return (
    <div className={props.className}>
      {/*<div>活动率分析</div>*/}
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default ClassDetectBar3d;
