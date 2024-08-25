import mapJson from '@/assets/screen/MapData/china.json';
import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

function MapChart(props) {
  const data = {
    mapData: {
      categoryData: {
        2020: [
          { name: '北京', value: 42 },
          { name: '天津', value: 24 },
          { name: '上海', value: 53 },
          { name: '重庆', value: 64 },
          { name: '河北', value: 87 },
          { name: '河南', value: 52 },
          { name: '云南', value: 14 },
          { name: '辽宁', value: 35 },
          { name: '黑龙江', value: 85 },
          { name: '湖南', value: 95 },
          { name: '安徽', value: 41 },
          { name: '山东', value: 45 },
          { name: '新疆', value: 56 },
          { name: '江苏', value: 43 },
          { name: '浙江', value: 56 },
          { name: '江西', value: 63 },
          { name: '湖北', value: 41 },
          { name: '广西', value: 23 },
          { name: '甘肃', value: 56 },
          { name: '山西', value: 62 },
          { name: '内蒙古', value: 64 },
          { name: '陕西', value: 54 },
          { name: '吉林', value: 34 },
          { name: '福建', value: 16 },
          { name: '贵州', value: 71 },
          { name: '广东', value: 32 },
          { name: '青海', value: 56 },
          { name: '西藏', value: 52 },
          { name: '四川', value: 63 },
          { name: '宁夏', value: 74 },
          { name: '海南', value: 51 },
        ],
        2021: [
          { name: '北京', value: 42 },
          { name: '天津', value: 24 },
          { name: '上海', value: 53 },
          { name: '重庆', value: 64 },
          { name: '河北', value: 87 },
          { name: '河南', value: 52 },
          { name: '云南', value: 14 },
          { name: '辽宁', value: 35 },
          { name: '黑龙江', value: 85 },
          { name: '湖南', value: 95 },
          { name: '安徽', value: 41 },
          { name: '山东', value: 45 },
          { name: '新疆', value: 56 },
          { name: '江苏', value: 43 },
          { name: '浙江', value: 56 },
          { name: '江西', value: 63 },
          { name: '湖北', value: 41 },
          { name: '广西', value: 23 },
          { name: '甘肃', value: 56 },
          { name: '山西', value: 62 },
          { name: '内蒙古', value: 64 },
          { name: '陕西', value: 54 },
          { name: '吉林', value: 34 },
          { name: '福建', value: 16 },
          { name: '贵州', value: 71 },
          { name: '广东', value: 32 },
          { name: '青海', value: 56 },
          { name: '西藏', value: 52 },
          { name: '四川', value: 63 },
          { name: '宁夏', value: 74 },
          { name: '海南', value: 51 },
        ],
        2022: [
          { name: '北京', value: 42 },
          { name: '天津', value: 24 },
          { name: '上海', value: 53 },
          { name: '重庆', value: 64 },
          { name: '河北', value: 87 },
          { name: '河南', value: 52 },
          { name: '云南', value: 14 },
          { name: '辽宁', value: 35 },
          { name: '黑龙江', value: 85 },
          { name: '湖南', value: 95 },
          { name: '安徽', value: 41 },
          { name: '山东', value: 45 },
          { name: '新疆', value: 56 },
          { name: '江苏', value: 43 },
          { name: '浙江', value: 56 },
          { name: '江西', value: 63 },
          { name: '湖北', value: 41 },
          { name: '广西', value: 23 },
          { name: '甘肃', value: 56 },
          { name: '山西', value: 62 },
          { name: '内蒙古', value: 64 },
          { name: '陕西', value: 54 },
          { name: '吉林', value: 34 },
          { name: '福建', value: 16 },
          { name: '贵州', value: 71 },
          { name: '广东', value: 32 },
          { name: '青海', value: 56 },
          { name: '西藏', value: 52 },
          { name: '四川', value: 63 },
          { name: '宁夏', value: 74 },
          { name: '海南', value: 51 },
        ],
        2023: [
          { name: '北京', value: 42 },
          { name: '天津', value: 24 },
          { name: '上海', value: 53 },
          { name: '重庆', value: 64 },
          { name: '河北', value: 87 },
          { name: '河南', value: 52 },
          { name: '云南', value: 14 },
          { name: '辽宁', value: 35 },
          { name: '黑龙江', value: 85 },
          { name: '湖南', value: 95 },
          { name: '安徽', value: 41 },
          { name: '山东', value: 45 },
          { name: '新疆', value: 56 },
          { name: '江苏', value: 43 },
          { name: '浙江', value: 56 },
          { name: '江西', value: 63 },
          { name: '湖北', value: 41 },
          { name: '广西', value: 23 },
          { name: '甘肃', value: 56 },
          { name: '山西', value: 62 },
          { name: '内蒙古', value: 64 },
          { name: '陕西', value: 54 },
          { name: '吉林', value: 34 },
          { name: '福建', value: 16 },
          { name: '贵州', value: 71 },
          { name: '广东', value: 32 },
          { name: '青海', value: 56 },
          { name: '西藏', value: 52 },
          { name: '四川', value: 63 },
          { name: '宁夏', value: 74 },
          { name: '海南', value: 51 },
        ],
        2024: [
          { name: '北京', value: 42 },
          { name: '天津', value: 24 },
          { name: '上海', value: 53 },
          { name: '重庆', value: 64 },
          { name: '河北', value: 87 },
          { name: '河南', value: 52 },
          { name: '云南', value: 14 },
          { name: '辽宁', value: 35 },
          { name: '黑龙江', value: 85 },
          { name: '湖南', value: 95 },
          { name: '安徽', value: 41 },
          { name: '山东', value: 45 },
          { name: '新疆', value: 56 },
          { name: '江苏', value: 43 },
          { name: '浙江', value: 56 },
          { name: '江西', value: 63 },
          { name: '湖北', value: 41 },
          { name: '广西', value: 23 },
          { name: '甘肃', value: 56 },
          { name: '山西', value: 62 },
          { name: '内蒙古', value: 64 },
          { name: '陕西', value: 54 },
          { name: '吉林', value: 34 },
          { name: '福建', value: 16 },
          { name: '贵州', value: 71 },
          { name: '广东', value: 32 },
          { name: '青海', value: 56 },
          { name: '西藏', value: 52 },
          { name: '四川', value: 63 },
          { name: '宁夏', value: 74 },
          { name: '海南', value: 51 },
        ],
      },
      colors: [
        '#1DE9B6',
        '#F46E36',
        '#04B9FF',
        '#5DBd32',
        '#FFC809',
        '#FB05D5',
        '#BDA29A',
        '#6E7074',
        '#546570',
        '#C4CCD3',
      ],
      topData: {
        2020: [
          {
            name: '天津',
            value: [117.4219, 39.4189, 84.1],
          },
          {
            name: '河北',
            value: [114.4995, 38.1006, 85.8],
          },
          {
            name: '河南',
            value: [113.4668, 34.6234, 83.6],
          },
          {
            name: '北京',
            value: [116.4551, 40.2539, 83.2],
          },
          {
            name: '山东',
            value: [117.1582, 36.8701, 82.5],
          },
          {
            name: '安徽',
            value: [117.29, 32.0581, 81.7],
          },
          {
            name: '湖北',
            value: [114.3896, 30.6628, 81.4],
          },
          {
            name: '江苏',
            value: [118.8062, 31.9208, 81.1],
          },
          {
            name: '新疆',
            value: [87.9236, 43.5883, 80.4],
          },
          {
            name: '湖南',
            value: [113.0823, 28.2568, 80.1],
          },
        ],
        2021: [
          {
            name: '天津',
            value: [117.4219, 39.4189, 84.1],
          },
          {
            name: '河北',
            value: [114.4995, 38.1006, 85.8],
          },
          {
            name: '河南',
            value: [113.4668, 34.6234, 83.6],
          },
          {
            name: '北京',
            value: [116.4551, 40.2539, 83.2],
          },
          {
            name: '山东',
            value: [117.1582, 36.8701, 82.5],
          },
          {
            name: '安徽',
            value: [117.29, 32.0581, 81.7],
          },
          {
            name: '湖北',
            value: [114.3896, 30.6628, 81.4],
          },
          {
            name: '江苏',
            value: [118.8062, 31.9208, 81.1],
          },
          {
            name: '新疆',
            value: [87.9236, 43.5883, 80.4],
          },
          {
            name: '湖南',
            value: [113.0823, 28.2568, 80.1],
          },
        ],
        2022: [
          {
            name: '天津',
            value: [117.4219, 39.4189, 84.1],
          },
          {
            name: '河北',
            value: [114.4995, 38.1006, 85.8],
          },
          {
            name: '河南',
            value: [113.4668, 34.6234, 83.6],
          },
          {
            name: '北京',
            value: [116.4551, 40.2539, 83.2],
          },
          {
            name: '山东',
            value: [117.1582, 36.8701, 82.5],
          },
          {
            name: '安徽',
            value: [117.29, 32.0581, 81.7],
          },
          {
            name: '湖北',
            value: [114.3896, 30.6628, 81.4],
          },
          {
            name: '江苏',
            value: [118.8062, 31.9208, 81.1],
          },
          {
            name: '新疆',
            value: [87.9236, 43.5883, 80.4],
          },
          {
            name: '湖南',
            value: [113.0823, 28.2568, 80.1],
          },
        ],
        2023: [
          {
            name: '天津',
            value: [117.4219, 39.4189, 84.1],
          },
          {
            name: '河北',
            value: [114.4995, 38.1006, 85.8],
          },
          {
            name: '河南',
            value: [113.4668, 34.6234, 83.6],
          },
          {
            name: '北京',
            value: [116.4551, 40.2539, 83.2],
          },
          {
            name: '山东',
            value: [117.1582, 36.8701, 82.5],
          },
          {
            name: '安徽',
            value: [117.29, 32.0581, 81.7],
          },
          {
            name: '湖北',
            value: [114.3896, 30.6628, 81.4],
          },
          {
            name: '江苏',
            value: [118.8062, 31.9208, 81.1],
          },
          {
            name: '新疆',
            value: [87.9236, 43.5883, 80.4],
          },
          {
            name: '湖南',
            value: [113.0823, 28.2568, 80.1],
          },
        ],
        2024: [
          {
            name: '天津',
            value: [117.4219, 39.4189, 84.1],
          },
          {
            name: '河北',
            value: [114.4995, 38.1006, 85.8],
          },
          {
            name: '河南',
            value: [113.4668, 34.6234, 83.6],
          },
          {
            name: '北京',
            value: [116.4551, 40.2539, 83.2],
          },
          {
            name: '山东',
            value: [117.1582, 36.8701, 82.5],
          },
          {
            name: '安徽',
            value: [117.29, 32.0581, 81.7],
          },
          {
            name: '湖北',
            value: [114.3896, 30.6628, 81.4],
          },
          {
            name: '江苏',
            value: [118.8062, 31.9208, 81.1],
          },
          {
            name: '新疆',
            value: [87.9236, 43.5883, 80.4],
          },
          {
            name: '湖南',
            value: [113.0823, 28.2568, 80.1],
          },
        ],
      },
      voltageLevel: ['2020', '2021', '2022', '2023', '2024'],
    },
  };
  const target = useRef(null);
  let myChart = null;

  useEffect(() => {
    myChart = echarts.init(target.current);
    renderChart();
  }, []);
  const renderChart = () => {
    // echarts 渲染
    echarts.registerMap('china', mapJson);

    let options = {
      // 时间线，提供了在多个 ECharts option 间进行切换
      timeline: {
        // 数据
        data: data.mapData.voltageLevel,
        // 类目轴
        axisType: 'category',
        // 自动切换
        autoPlay: true,
        // 间隔时间
        playInterval: 3000,
        // 位置
        left: '10%',
        right: '10%',
        bottom: '0%',
        width: '80%',
        // 轴的文本标签
        label: {
          // 默认状态
          normal: {
            textStyle: {
              color: '#ddd',
            },
          },
          // 高亮状态
          emphasis: {
            textStyle: {
              color: '#fff',
            },
          },
        },
        // 文字大小
        symbolSize: 10,
        // 线的样式
        lineStyle: {
          color: '#555',
        },
        // 选中点的样式
        checkpointStyle: {
          borderColor: '#888',
          borderWidth: 2,
        },
        // 控件样式
        controlStyle: {
          // 上一步按钮
          showNextBtn: true,
          // 下一步按钮
          showPrevBtn: true,
          // 默认样式
          normal: {
            color: '#666',
            borderColor: '#666',
          },
          // 高亮样式
          emphasis: {
            color: '#aaa',
            borderColor: '#aaa',
          },
        },
      },
      // 柱形图右侧展示
      baseOption: {
        grid: {
          right: '2%',
          top: '15%',
          bottom: '10%',
          width: '20%',
        },

        // 中国地图
        geo: {
          // 展示
          show: true,
          // 中国地图
          map: 'china',
          // 开启缩放
          roam: true,
          // 初始缩放
          zoom: 0.8,
          // 中心点
          center: [113.83531246, 34.0267395887],
          // 默认状态的省份样式
          itemStyle: {
            normal: {
              // 边框色值
              borderColor: 'rgba(147, 235, 248, 1)',
              // 边框宽度
              borderWidth: 1,
              // 区域颜色
              areaColor: {
                // 经向色值
                type: 'radial',
                x: 0.5,
                y: 0.5,
                r: 0.5,
                colorStops: [
                  // 0% 处的颜色
                  {
                    offset: 0,
                    color: 'rgba(147, 235, 248, 0)',
                  },
                  // 100% 处的颜色
                  {
                    offset: 1,
                    color: 'rgba(147, 235, 248, .2)',
                  },
                ],
                // 缺省为 false
                globalCoord: false,
              },
            },
            // 鼠标移入的色值
            emphasis: {
              areaColor: '#389BB7',
              borderWidth: 0,
            },
          },
        },
      },
      // 绑定时间轴的多个图表
      options: [],
    };

    // 为每一年度的图表添加数据
    data.mapData.voltageLevel.forEach((item, index) => {
      options.options.push({
        // 背景色
        backgroundColor: '#142037',
        title: [
          // 主标题，对应地图
          {
            text: '2020-2024 年度使用人数统计',
            left: '0%',
            top: '0',
            textStyle: {
              color: '#ccc',
              fontSize: 30,
            },
          },
          // 副标题，对应柱形图
          {
            id: 'statistic',
            text: item + '年数据统计情况',
            right: '0%',
            top: '4%',
            textStyle: {
              color: '#ccc',
              fontSize: 20,
            },
          },
        ],
        // X 轴配置
        xAxis: {
          // 数据轴
          type: 'value',
          // 脱离 0 值比例
          scale: true,
          // 位置
          position: 'top',
          // 不显示分割线
          splitLine: {
            show: false,
          },
          // 不显示轴线
          axisLine: {
            show: false,
          },
          // 不显示刻度尺
          axisTick: {
            show: false,
          },
          // 类别文字
          axisLabel: {
            margin: 2,
            textStyle: {
              color: '#aaa',
            },
          },
        },
        // Y 轴
        yAxis: {
          // 选项轴
          type: 'category',
          // 轴线
          axisLine: {
            show: true,
            lineStyle: {
              color: '#ddd',
            },
          },
          // 轴刻度
          axisTick: {
            show: false,
            lineStyle: {
              color: '#ddd',
            },
          },
          // 轴标签
          axisLabel: {
            interval: 0,
            textStyle: {
              color: '#ddd',
            },
          },
          // 根据年份，获取对应数据
          data: data.mapData.categoryData[item].map((item) => item.name),
        },
        // 核心配置
        series: [
          // 柱形图
          {
            zlevel: 1.5,
            // 柱形图
            type: 'bar',
            // 每个柱子的色值
            itemStyle: {
              normal: {
                color: data.mapData.colors[index],
              },
            },
            // 根据年份，获取对应数据
            data: data.mapData.categoryData[item].map((item) => item.value),
          },
          // 散点图
          {
            // 散点（气泡）图
            type: 'effectScatter',
            // 使用地理坐标系
            coordinateSystem: 'geo',
            // 数据
            data: data.mapData.topData[item],
            // 标记大小
            symbolSize: function (val) {
              return val[2] / 4;
            },
            // 绘制完成后显示特效
            showEffectOn: 'render',
            // 展示涟漪特效
            rippleEffect: {
              brushType: 'stroke',
            },
            // 文字
            label: {
              normal: {
                formatter: '{b}',
                position: 'right',
                show: true,
              },
            },
            // 每一项的配置
            itemStyle: {
              normal: {
                color: data.mapData.colors[index],
                // 阴影配置
                shadowBlur: 5,
                shadowColor: data.mapData.colors[index],
              },
            },
            zlevel: 1,
          },
        ],
      });
    });

    myChart.setOption(options);
  };
  return <div ref={target} className={props.classNmae}></div>;
}

export default MapChart;
