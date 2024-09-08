import { getMajorTeachingPlanInfoUsingGet } from '@/api/xueshengduan';
import { Badge, Table, Tag } from 'antd';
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
  /**
   * 根据课程性质标记展示对应的颜色
   * @param text
   */
  const courseNatureBadge = (text) => {
    if (text === '必修') {
      return 'success';
    } else if (text === '任选') {
      return 'processing';
    } else {
      return 'warning';
    }
  };
  /**
   * 根据课程类别名称标记展示对应的颜色
   * @param text
   */
  const courseCategoryNameBadge = (text) => {
    if (text === '全校基础课') {
      return 'pink';
    } else if (text === '学科基础课') {
      return 'geekblue';
    } else if (text === '公共基础课') {
      return 'orange';
    } else if (text === '其他课类') {
      return 'green';
    } else if (text === '任意选修课') {
      return 'cyan';
    } else if (text === '专业基础课') {
      return 'blue';
    } else if (text === '专业课') {
      return 'purple';
    } else {
      return 'lime';
    }
  };
  const expandedRowRender = () => {
    const columns = [
      {
        title: '课程标记',
        dataIndex: 'courseType',
        key: 'courseType',
        align: 'center',
        render: (text) => <Badge count={text} color="#d9d9d9"></Badge>,
      },
      {
        title: '课程名称',
        dataIndex: 'courseName',
        key: 'courseName',
        width: '20%',
      },
      {
        title: '课程类别名称',
        dataIndex: 'courseCategoryName',
        key: 'courseCategoryName',
        render: (text) => (
          <Badge color={courseCategoryNameBadge(text)} text={text} />
        ),
      },
      {
        title: '学分',
        dataIndex: 'credit',
        key: 'credit',
        align: 'center',
        render: (text) => <Tag color="magenta">{text}</Tag>,
      },
      {
        title: '课程性质',
        dataIndex: 'courseNature',
        key: 'courseNature',
        align: 'center',
        render: (text) => (
          <Badge status={courseNatureBadge(text)} text={text} />
        ),
      },
      {
        title: '实验总学时',
        dataIndex: 'totalLabHours',
        key: 'totalLabHours',
        render: (text) => <Tag>{text}</Tag>,
        align: 'center',
      },
      {
        title: '理论总学时',
        dataIndex: 'totalTheoryHours',
        key: 'totalTheoryHours',
        render: (text) => <Tag>{text}</Tag>,
        align: 'center',
      },
      {
        title: '建议修读学年',
        dataIndex: 'suggestedYear',
        key: 'suggestedYear',
        render: (text) => <Tag color="geekblue">{text}</Tag>,
        align: 'center',
      },
      {
        title: '建议修读学期',
        dataIndex: 'suggestedTerm',
        key: 'suggestedTerm',
        render: (text) => <Tag color="gold">{text}</Tag>,
        align: 'center',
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
    // const result = await AdminController.getMajorTeachingPlanInfo();
    const result = await getMajorTeachingPlanInfoUsingGet();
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
