import { Timeline } from 'antd';
const TimeLine = () => {
  return (
    <>
      <Timeline
        mode={'left'}
        items={[
          {
            label: '2015-09-01 09:12:11',
            children: '监测学生上课抬头情况',
          },
          {
            label: '2015-09-01 09:12:11',
            children: '监测到课人数',
          },
          {
            label: '2015-09-01 09:12:11',
            children: '发生意外，调查实时监控',
          },
          {
            label: '2015-09-01 09:12:11',
            children: '查看同学们近期学习状态',
          },
        ]}
      />
    </>
  );
};
export default TimeLine;
