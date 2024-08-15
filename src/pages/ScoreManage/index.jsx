import { ProDescriptions } from '@ant-design/pro-components';
import { request } from '@umijs/max';
import { Card } from 'antd';
import { useEffect, useState } from 'react';

export default () => {
  const [total, setTotal] = useState(0);
  const [scoreList, setScoreList] = useState([]);
  const getScoreInfo = async () => {
    const result = await request('/api/student/getCourseGrade');
    console.log('=>(index.jsx:11) result', result);
    setScoreList(result.data.records);
    setTotal(result.data.total);
  };

  useEffect(() => {
    getScoreInfo();
  }, []);
  return (
    <>
      {scoreList.map((item) => (
        // eslint-disable-next-line react/jsx-key
        <Card>
          <ProDescriptions title={item.courseName}>
            <ProDescriptions.Item valueType="text" label="学号">
              {item.studentId}
            </ProDescriptions.Item>
            <ProDescriptions.Item label="学年" valueType="text">
              {item.schoolYear}
            </ProDescriptions.Item>
            <ProDescriptions.Item label="学期" valueType="text">
              第 {item.term} 学期
            </ProDescriptions.Item>
            <ProDescriptions.Item label="成绩" valueType="progress">
              {item.grade}
            </ProDescriptions.Item>
            <ProDescriptions.Item
              label="学分"
              valueType="rate"
              tooltip="星星数代表学分"
            >
              {item.credit}
            </ProDescriptions.Item>
            <ProDescriptions.Item
              label="考试类型"
              tooltip="非正常考试将不会计入成绩"
              valueEnum={{
                非正常考试: {
                  text: '非正常考试',
                  status: 'Error',
                },
                正常考试: {
                  text: '正常考试',
                  status: 'Success',
                },
              }}
            >
              {item.examType}
            </ProDescriptions.Item>
            <ProDescriptions.Item valueType="text" label="课程性质">
              {item.courseNature}
            </ProDescriptions.Item>
            <ProDescriptions.Item valueType="text" label="课程标记">
              {item.courseType}
            </ProDescriptions.Item>
            <ProDescriptions.Item valueType="text" label="课程类别">
              {item.courseCategoryName}
            </ProDescriptions.Item>
          </ProDescriptions>
        </Card>
      ))}
    </>
  );
};
