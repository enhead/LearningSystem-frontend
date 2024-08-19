import { Bar } from '@ant-design/plots';

const DemoBar = () => {
  const data = [
    {
      number: '23',
      type: '全校基础课',
    },
    {
      number: '16',
      type: '公共基础课',
    },
    {
      number: '41',
      type: '学科基础课',
    },
    {
      number: '23',
      type: '专业基础课',
    },
    {
      number: '32',
      type: '专业课',
    },
    {
      number: '43',
      type: '专业选修课',
    },
    {
      number: '28',
      type: '任意选修课',
    },
    {
      number: '65',
      type: '其他类课',
    },
  ];
  const config = {
    height: 300,
    width: 600,
    data,
    xField: 'type',
    yField: 'number',
    conversionTag: {
      visible: true,
    },
  };
  return (
    <>
      <div style={{ paddingLeft: '10px' }}>
        <h3>课程类型</h3>
        <Bar {...config} />
      </div>
    </>
  );
};
export default DemoBar;
