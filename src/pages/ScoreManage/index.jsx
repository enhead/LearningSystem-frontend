import { getCourseGradeUsingPost } from '@/api/xueshengduan';
import {
  ProDescriptions,
  ProFormDatePicker,
  ProFormRadio,
  ProFormText,
  QueryFilter,
} from '@ant-design/pro-components';
import { Card, Pagination, Tag } from 'antd';
import { useEffect, useState } from 'react';

export default () => {
  const [total, setTotal] = useState(0);
  const [scoreList, setScoreList] = useState([]);
  const [queryData, setQueryData] = useState({
    schoolYear: '2022',
    term: '1',
    courseNature: '必修',
    queryModel: {
      pageNum: 1,
      pageSize: 5,
      sortOrder: '',
    },
  });

  const getScoreInfo = async () => {
    console.log(queryData);
    // const result = await AdminController.getScoreInfoAPI(queryData);
    const result = await getCourseGradeUsingPost(queryData);
    console.log('=>(index.jsx:11) result', result);
    // 如果有排序条件
    if (queryData.queryModel.sortOrder) {
      const newSortList = result.data.records.sort((query1, query2) => {
        if (queryData.queryModel.sortOrder === 'asc') {
          return query1.grade - query2.grade;
        } else {
          return query2.grade - query1.grade;
        }
      });
      setScoreList(newSortList);
    }
    setScoreList(result.data.records);
    setTotal(result.data.total);
  };

  useEffect(() => {
    getScoreInfo();
  }, [queryData]);
  return (
    <>
      <QueryFilter layout="vertical">
        <ProFormDatePicker
          name="schoolYear"
          value={queryData.schoolYear}
          fieldProps={{ picker: 'year', format: 'YYYY' }}
          label="学年"
          onChange={(data, dataString) => {
            // data 是日期原始值对象，dataString 是格式化后的字符串
            setQueryData({ ...queryData, schoolYear: dataString });
          }}
        />
        <ProFormText
          name="term"
          label="学期"
          value={queryData.term}
          onChange={(e) => {
            setQueryData({ ...queryData, term: e.target.value });
          }}
        />
        <ProFormRadio.Group
          name="courseNature"
          label="课程性质"
          value={queryData.courseNature}
          onChange={(e) => {
            setQueryData({ ...queryData, courseNature: e.target.value });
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
          onChange={(e) => {
            setQueryData({
              ...queryData,
              queryModel: {
                ...queryData.queryModel,
                sortOrder: e.target.value,
              },
            });
          }}
          options={[
            {
              value: 'asc',
              label: '成绩升序',
            },
            {
              value: 'desc',
              label: '成绩降序',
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
        onChange={(page, pageSize) => {
          setQueryData({
            ...queryData,
            queryModel: {
              ...queryData.queryModel,
              pageNum: page,
              pageSize: pageSize,
            },
          });
        }}
      />
    </>
  );
};
