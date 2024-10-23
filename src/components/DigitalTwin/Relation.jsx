import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

function Relation(props) {
  const data = {
    relations: [
      {
        id: 1,
        name: '软件工程II',
        source: '软件工程II',
        speed: 66,
        target: '软件工程I',
        value: [0, 300],
      },
      {
        id: 2,
        name: '软件概述',
        source: '软件工程I',
        speed: 78,
        target: '软件概述',
        value: [100, 300],
      },
      {
        id: 3,
        name: '软件内容',
        source: '软件工程I',
        speed: 92,
        target: '软件内容',
        value: [100, 100],
      },
      {
        id: 4,
        name: '软件导论',
        source: '软件导论',
        speed: 33,
        target: '软件工程I',
        value: [0, 100],
      },
      { id: 0, name: '软件工程I', speed: 117, value: [50, 200] },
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
      // X 轴不需要展示
      xAxis: {
        show: false,
        type: 'value',
      },
      // Y 轴不需要展示
      yAxis: {
        show: false,
        type: 'value',
      },
      // 核心数据配置
      series: [
        {
          // 用于展现节点以及节点之间的关系数据
          type: 'graph',
          // 不采用任何布局
          layout: 'none',
          // 使用二维的直角坐标系
          coordinateSystem: 'cartesian2d',
          // 节点标记的大小
          symbolSize: 26,
          // z-index
          z: 3,
          // 边界标签（线条文字）
          edgeLabel: {
            normal: {
              show: true,
              color: '#fff',
              textStyle: {
                fontSize: 14,
              },
              formatter: function (params) {
                let txt = '';
                if (params.data.speed !== undefined) {
                  txt = params.data.speed;
                }
                return txt;
              },
            },
          },
          // 圆饼下文字
          label: {
            normal: {
              show: true,
              position: 'bottom',
              color: '#5e5e5e',
            },
          },
          // 边两端的标记类型
          edgeSymbol: ['none', 'arrow'],
          // 边两端的标记大小
          edgeSymbolSize: 8,
          // 圆数据
          data: data.relations.map((item) => {
            // id 为 0 ，表示数据中心，数据中心单独设置
            if (item.id !== 0) {
              return {
                name: item.name,
                category: 0,
                active: true,
                speed: `${item.speed}kb/s`,
                // 位置
                value: item.value,
              };
            } else {
              return {
                name: item.name,
                // 位置
                value: item.value,
                // 数据中心圆的大小
                symbolSize: 100,
                // 圆的样式
                itemStyle: {
                  normal: {
                    // 渐变色
                    color: {
                      colorStops: [
                        { offset: 0, color: '#157eff' },
                        { offset: 1, color: '#35c2ff' },
                      ],
                    },
                  },
                },
                // 字体
                label: { normal: { fontSize: '14' } },
              };
            }
          }),
          // 线
          links: data.relations.map((item, index) => ({
            // 方向
            source: item.source,
            target: item.target,
            // 线上的文字
            speed: `${item.speed}%`,
            // 线的样式
            lineStyle: { normal: { color: '#12b5d0', curveness: 0.2 } },
            // 文字位置
            label: {
              show: true,
              position: 'middle',
              offset: [10, 0],
            },
          })),
        },
        {
          // 用于带有起点和终点信息的线数据的绘制
          type: 'lines',
          // 使用二维的直角坐标系
          coordinateSystem: 'cartesian2d',
          // z-index
          z: 1,
          // 线特效的配置
          effect: {
            show: true,
            smooth: false,
            trailLength: 0,
            symbol: 'arrow',
            color: 'rgba(55,155,255,0.5)',
            symbolSize: 12,
          },
          // 线的样式
          lineStyle: {
            normal: {
              curveness: 0.2,
            },
          },
          // 线的数据级，前后线需要重合。数据固定
          data: [
            [{ coord: [0, 300] }, { coord: [50, 200] }],
            [{ coord: [0, 100] }, { coord: [50, 200] }],
            [{ coord: [50, 200] }, { coord: [100, 100] }],
            [{ coord: [50, 200] }, { coord: [100, 300] }],
          ],
        },
      ],
    };
    myChart.setOption(options);
  };
  return (
    <div className={props.className}>
      <div>知识溯源概念模型</div>
      <div ref={target} className="w-full h-full"></div>
    </div>
  );
}

export default Relation;
