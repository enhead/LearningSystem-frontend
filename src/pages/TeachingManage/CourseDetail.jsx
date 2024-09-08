import { getCourseScheduleOfStudentUsingGet } from '@/api/xueshengduan';
import { ProTable } from '@ant-design/pro-components';
import { useEffect, useState } from 'react';

const columns = [
  {
    title: '课程名称',
    width: 100,
    dataIndex: 'courseName',
    key: 'courseName',
    fixed: 'left',
  },
  {
    title: '教师姓名',
    width: 100,
    dataIndex: 'teacherName',
    key: 'teacherName',
  },
  {
    title: '教学班组成',
    dataIndex: 'teachingClassComposition',
    key: 'teachingClassComposition',
    width: 200,
  },
  {
    title: '课程性质',
    dataIndex: 'courseNature',
    key: 'courseNature',
    width: 150,
  },
  {
    title: '周次',
    dataIndex: 'weekRange',
    key: 'weekRange',
    width: 150,
  },
  {
    title: '节次',
    dataIndex: 'classTime',
    key: 'classTime',
    width: 150,
  },
  {
    title: '场地',
    dataIndex: 'venueName',
    key: 'venueName',
    width: 150,
  },
  {
    title: '星期',
    dataIndex: 'dayOfWeek',
    key: 'dayOfWeek',
    width: 150,
  },
  {
    title: '学时标记',
    dataIndex: 'classHourMark',
    key: 'classHourMark',
    width: 150,
  },
  {
    title: '学分',
    dataIndex: 'credit',
    key: 'credit',
  },
];
const data = [];
for (let i = 0; i < 100; i++) {
  data.push({
    key: i,
    name: `Edward ${i}`,
    age: 32,
    address: `London Park no. ${i}`,
  });
}

const App = () => {
  const [fixedTop, setFixedTop] = useState(false);
  const [courseDetailInfo, setCourseDetailInfo] = useState({
    studentId: '202222450342',
    courseSchedule: {
      huebCourseScheduleJsonConverter: [
        {
          teachingClassId: '07D186AAC59CFF8BE0639FDA1EDE04E2',
          rebuildMark: 0,
          teacherName: '李海君',
          teachingClassComposition:
            '大数据22_1;计22_1;计22_2;软工22_1;软工22_2;网络22_1;网络22_2',
          teachingClassName: '形势与政策4-0010',
          courseNature: '必修',
          weekRange: '5-8周',
          classTime: '1-2节',
          venueName: '北三教C122投影',
          courseName: '形势与政策4',
          dayOfWeek: '1',
          teacherId: '199611273',
          classHourMark: '理论',
          credit: 0.25,
          courseId: '80101713',
        },
      ],
    },
  });
  const getCourseDetailInfo = async () => {
    // const result = await AdminController.getCourseDetailInfo();
    const result = await getCourseScheduleOfStudentUsingGet();
    console.log('=>(CourseDetail.jsx:85) result', result);
    setCourseDetailInfo(result?.data);
  };
  useEffect(() => {
    getCourseDetailInfo();
  }, []);
  return (
    <ProTable
      columns={columns}
      dataSource={
        courseDetailInfo.courseSchedule.huebCourseScheduleJsonConverter
      }
      // 不进行分页
      // pagination={false}
      virtual
      scroll={{
        x: 1400,
        y: 600,
      }}
      sticky={{
        offsetHeader: 44,
      }}
    />
  );
};
export default App;
