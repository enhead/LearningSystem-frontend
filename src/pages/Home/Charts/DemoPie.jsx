import { Pie } from '@ant-design/plots';

const DemoPie = () => {
  const data = [
    {
      type: '软件工程',
      value: 27,
    },
    {
      type: '计算机科学与技术',
      value: 25,
    },
    {
      type: '数据科学与大数据技术',
      value: 18,
    },
    {
      type: '网络工程',
      value: 15,
    },
    {
      type: '其他',
      value: 15,
    },
  ];
  const config = {
    forceFit: true,
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.9,
    width: 700,
    height: 300,
    label: {
      visible: true,
      type: 'inner',
    },
  };
  return (
    <>
      <h3 style={{ paddingLeft: '10px' }}>专业分布</h3>
      <div></div>
      <Pie {...config} />
    </>
  );
};

export default DemoPie;
