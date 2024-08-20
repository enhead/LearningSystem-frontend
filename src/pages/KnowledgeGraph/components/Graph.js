import GraphDrawer from '@/pages/KnowledgeGraph/components/graphDrawer';
import {
  findLinksByNodeId,
  findNodeByCategory,
} from '@/pages/KnowledgeGraph/utils/handleGraph';
import * as echarts from 'echarts';
import { useEffect, useRef, useState } from 'react';
import graphData from '../echarts.json';

function Graph(props) {
  const chartRef = useRef(null);

  const [graph, setGraph] = useState(graphData);
  const [open, setOpen] = useState(false);
  const [thisNode, setThisNode] = useState();
  const [findGraph, setFindGraph] = useState({});
  const handleOpen = (data) => {
    setOpen(data);
    // console.log("=>(Graph.js:17) data", data);
  };

  useEffect(() => {
    let myChart = echarts.init(chartRef.current);
    const option = {
      // 工具箱
      toolbox: {
        // 显示工具箱
        show: true,
        feature: {
          mark: {
            show: true,
          },
          // 还原
          restore: {
            show: true,
          },
          // 保存为图片
          saveAsImage: {
            show: true,
          },
        },
      },
      // 图例
      legend: [
        {
          data: graph.categories.map(function (a) {
            return a.name;
          }),
        },
      ],
      // 提示框
      series: [
        {
          zoom: 1.5, // 放大倍数
          // 设置图形边距
          margin: [20, 50, 50, 50],
          // 设置图形大小
          width: 800,
          height: 600,
          type: 'graph', // 类型:关系图
          layout: 'force', //图的布局，类型为力导图
          symbolSize: 40, // 调整节点的大小
          roam: true, // 是否开启鼠标缩放和平移漫游。默认不开启。如果只想要开启缩放或者平移,可以设置成 'scale' 或者 'move'。设置成 true 为都开启
          edgeSymbol: ['circle', 'arrow'],
          edgeSymbolSize: [2, 10],
          data: graph.nodes,
          links: graph.links,
          categories: graph.categories,
          // edgeLabel: {
          //     normal: {
          //         textStyle: {
          //             fontSize: 16
          //         }
          //     }
          // },
          force: {
            repulsion: 2500,
            edgeLength: [10, 50],
          },
          draggable: true,
          lineStyle: {
            normal: {
              width: 2,
              color: '#4b565b',
            },
          },
          edgeLabel: {
            normal: {
              show: true, // 是否在关系线上显示文字
              formatter: function (x) {
                return x.data.name;
              },
            },
          },
          label: {
            normal: {
              show: true, // 节点圆圈中间是否显示文字
              textStyle: {},
            },
          },
        },
      ],
    };
    myChart.setOption(option);
    myChart.off('click');
    myChart.on('click', async function (param) {
      // console.log(param)
      // message.info(param.data.name);
      setThisNode(param.data);
      const nodes = findNodeByCategory(param.data.category);
      console.log('=>(Graph.js:100) nodes', nodes);
      const links = findLinksByNodeId(param.data.id);
      console.log('=>(Graph.js:102) links', links);
      setFindGraph({
        nodes,
        links,
      });
      setOpen(true);
      // const res = await getSearchAPI({
      //     name: param.data.name
      // })
      // that.isShow = false
      // that.ShowMessage = res.data
    });
  }, []);

  return (
    <>
      <div style={{ textAlign: 'center', height: '750px' }}>
        <div ref={chartRef} style={{ height: '100%' }}></div>
      </div>
      {open && (
        <GraphDrawer
          graphData={findGraph}
          open={open}
          thisNode={thisNode}
          onOpen={handleOpen}
        />
      )}
    </>
  );
}

export default Graph;
