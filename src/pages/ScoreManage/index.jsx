import {
  ProDescriptions,
  ProFormDatePicker,
  ProFormRadio,
  ProFormText,
  QueryFilter,
} from '@ant-design/pro-components';
import { request } from '@umijs/max';
import { Card, Pagination, Tag } from 'antd';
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
  const [queryData, setQueryData] = useState({
    schoolYear: '2022',
    term: '',
    courseNature: '',
    queryModel: {
      pageNum: 0,
      pageSize: 0,
      sortOrder: '',
    },
  });

  useEffect(() => {
    getScoreInfo();
  }, []);
  return (
    <>
      <QueryFilter layout="vertical">
        <ProFormDatePicker
          name="schoolYear"
          value={queryData.schoolYear}
          fieldProps={{ picker: 'year', format: 'YYYY' }}
          label="学年"
          onChange={(value) => {
            setQueryData({ ...queryData, schoolYear: value });
          }}
        />
        <ProFormText
          name="term"
          label="学期"
          value={queryData.term}
          onChange={(value) => {
            setQueryData({ ...queryData, term: value });
          }}
        />
        <ProFormRadio.Group
          name="courseNature"
          label="课程性质"
          value={queryData.courseNature}
          onChange={(value) => {
            setQueryData({ ...queryData, courseNature: value });
          }}
          options={[
            {
              value: '必修',
              label: '必修',
            },
            {
              value: '限选',
              label: '限选',
            },
            {
              value: '任选',
              label: '任选',
            },
          ]}
        />
        <ProFormRadio.Group
          name="sortOrder"
          label="排序方式"
          value={queryData.queryModel.sortOrder}
          onChange={(value) => {
            setQueryData({
              ...queryData,
              queryModel: { ...queryData.queryModel, sortOrder: value },
            });
          }}
          options={[
            {
              value: 'asc',
              label: '升序',
            },
            {
              value: 'desc',
              label: '降序',
            },
          ]}
        />
      </QueryFilter>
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
      <Pagination
        style={{ marginTop: 20 }}
        total={total}
        align="end"
        showSizeChanger
        showTotal={(total, range) => <Tag>一共 {total} 条数据</Tag>}
        defaultPageSize={queryData.queryModel.pageSize}
        defaultCurrent={queryData.queryModel.pageNum}
      />
    </>
  );
};
