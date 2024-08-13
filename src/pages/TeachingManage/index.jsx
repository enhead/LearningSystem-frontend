import AdminController from '@/services/admin';
import { Table } from 'antd';
import { useEffect, useState } from 'react';

const items = [
  {
    key: '1',
    label: 'Action 1',
  },
  {
    key: '2',
    label: 'Action 2',
  },
];
const App = () => {
  const expandedRowRender = () => {
    const columns = [
      {
        title: '课程名称',
        dataIndex: 'courseName',
        key: 'courseName',
      },
      {
        title: '学分\n',
        dataIndex: 'credit',
        key: 'credit',
      },
      {
        title: '课程性质\n',
        dataIndex: 'courseNature',
        key: 'courseNature',
      },
      {
        title: '课程标记',
        dataIndex: 'courseType',
        key: 'courseType',
      },
      {
        title: '课程类别名称\n',
        dataIndex: 'courseCategoryName',
        key: 'courseCategoryName',
      },
      {
        title: '实验总学时',
        dataIndex: 'totalLabHours',
        key: 'totalLabHours',
      },
      {
        title: '理论总学时',
        dataIndex: 'totalTheoryHours',
        key: 'totalTheoryHours',
      },
      {
        title: '建议修读学年\n',
        dataIndex: 'suggestedYear',
        key: 'suggestedYear',
      },
      {
        title: '建议修读学期\n',
        dataIndex: 'suggestedTerm',
        key: 'suggestedTerm',
      },
    ];
    const data = teachingPlanInfo.teachingPlanCourseInfoVO;
    return <Table columns={columns} dataSource={data} pagination={false} />;
  };
  const columns = [
    {
      title: '教学执行计划信息ID',
      dataIndex: 'teachingPlanInfoId',
      key: 'teachingPlanInfoId',
    },
    {
      title: '专业名',
      dataIndex: 'majorName',
      key: 'majorName',
    },
    {
      title: '年级',
      dataIndex: 'yearOfEntry',
      key: 'yearOfEntry',
    },
    {
      title: '课程数',
      dataIndex: 'courseCount',
      key: 'courseCount',
    },
    {
      title: '学制',
      dataIndex: 'educationSystem',
      key: 'educationSystem',
    },
    {
      title: '最低学分',
      dataIndex: 'minimumCredits',
      key: 'minimumCredits',
    },
  ];
  const data = [
    {
      teachingPlanInfoId: '20224551',
      majorName: '软件工程',
      yearOfEntry: '2022',
      courseCount: 69,
      educationSystem: 4,
      minimumCredits: 160,
    },
  ];
  const [teachingPlanInfo, setTeachingPlanInfo] = useState({
    teachingPlanInfoId: '20224551',
    majorName: '软件工程',
    yearOfEntry: '2022',
    courseCount: 69,
    educationSystem: 4,
    minimumCredits: 160,
    teachingPlanCourseInfoVO: [],
  });
  /**
   * 获取教学计划信息
   * @returns {Promise<void>}
   */
  const getTeachingPlan = async () => {
    const result = await AdminController.getMajorTeachingPlanInfo();
    const newTeachingPlanInfo = result?.data;
    console.log('=>(index.jsx:150) newTeachingPlanInfo', newTeachingPlanInfo);
    setTeachingPlanInfo(newTeachingPlanInfo);
  };
  useEffect(() => {
    getTeachingPlan();
  }, []);
  return (
    <>
      <Table
        columns={columns}
        expandable={{
          expandedRowRender, // 额外的展开行
          defaultExpandAllRows: true, // 默认展开所有行
        }}
        dataSource={data}
        size="middle"
      />
    </>
  );
};
export default App;
