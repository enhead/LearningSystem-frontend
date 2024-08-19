import avatar from '@/assets/images/avatar.png';
import { Avatar, Card, Descriptions, Divider, List, Space } from 'antd';
import styles from './base.module.css';

function Base(props) {
  const items = [
    {
      key: '1',
      label: '姓名',
      children: '秀秀',
    },
    {
      key: '2',
      label: '手机号',
      children: '13932316955',
    },
    {
      key: '3',
      label: '家庭住址',
      children: '张家口, 河北',
    },
    {
      key: '4',
      label: '详细地址',
      children:
        'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China',
    },
  ];
  /**
   * 动态列表数据
   * @type {[{title: string},{title: string},{title: string},{title: string}]}
   */
  const data = [
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
    {
      title: '快开学了，大创做不完可怎么办啊啊啊啊啊',
      description:
        '这是一段具体描述，他主要用来增长这个句子的长度，描述的具体信息就是上述的描述',
    },
  ];
  return (
    <div className={styles.baseContainer}>
      <Space size={512}>
        <Space>
          <Space direction="horizontal" align={'center'} size={16}>
            <Avatar size={64} src={avatar} />
            <Space direction="vertical" size={8}>
              <h3>你好，秀秀，祝你开心每一天！</h3>
              <div>前端糕手😝 | 河北经贸大学 - 大二 - 软件工程</div>
            </Space>
          </Space>
        </Space>
        <Space
          direction="horizontal"
          size={16}
          split={<Divider type="vertical" />}
        >
          <Space direction={'vertical'} align={'center'}>
            <h4>今日任务</h4>
            <div>已完成 3/5</div>
          </Space>
          <Space direction={'vertical'} align={'center'}>
            <h4>班级排名</h4>
            <div> 8 / 42</div>
          </Space>
          <Space direction={'vertical'} align={'center'}>
            <h4>问答活跃度</h4>
            <div>8848</div>
          </Space>
        </Space>
      </Space>
      <div className={styles.baseContent}>
        <Card>
          <Descriptions
            title="用户基本信息"
            layout="vertical"
            column={4}
            items={items}
          />
        </Card>
        <Card title="近期动态" style={{ marginTop: '20px' }}>
          <List
            itemLayout="horizontal"
            dataSource={data}
            renderItem={(item, index) => (
              <List.Item>
                <List.Item.Meta
                  avatar={
                    <Avatar
                      src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${
                        index + 4
                      }`}
                    />
                  }
                  title={<a href="#">{item.title}</a>}
                  description={item.description}
                />
              </List.Item>
            )}
          />
        </Card>
      </div>
    </div>
  );
}

export default Base;
