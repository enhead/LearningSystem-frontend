import { Col, Divider, List, Row, Typography } from 'antd';
import { useEffect, useState } from 'react';

const data = [
  'Racing car sprays burning fuel into crowd.',
  'Japanese princess to wed commoner.',
  'Australian walks 100km after outback crash.',
  'Man charged over missing wedding girl.',
  'Los Angeles battles huge wildfires.',
  'Racing car sprays burning fuel into crowd.',
  'Japanese princess to wed commoner.',
  'Australian walks 100km after outback crash.',
  'Man charged over missing wedding girl.',
  'Los Angeles battles huge wildfires.',
  'Racing car sprays burning fuel into crowd.',
  'Japanese princess to wed commoner.',
  'Australian walks 100km after outback crash.',
  'Man charged over missing wedding girl.',
  'Los Angeles battles huge wildfires.',
  'Racing car sprays burning fuel into crowd.',
  'Japanese princess to wed commoner.',
  'Australian walks 100km after outback crash.',
  'Man charged over missing wedding girl.',
];

function ScanList(props) {
  const [monitorData, setMonitorData] = useState([]);

  useEffect(() => {
    console.log('props', props);
    setMonitorData(Array.from(props.monitorData));
  }, [props.monitorData]);
  // console.log(monitorData)

  return (
    <div>
      <List
        header={<div>Header</div>}
        footer={<div>Footer</div>}
        bordered
        dataSource={monitorData}
        renderItem={(item) => (
          <List.Item
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}
          >
            <Row justify={'space-between'} gutter={16}>
              <Col style={{ marginBottom: 16 }}>
                <Typography.Text mark>[{item.time}]</Typography.Text>
              </Col>
              <Col>
                总人数:{' '}
                <Typography.Text underline>
                  {item.data.numberOfPeople}{' '}
                </Typography.Text>
              </Col>
            </Row>
            <Row gutter={8}>
              <Col>
                低头:{' '}
                <Typography.Text keyboard>{item.data.bow} </Typography.Text>
              </Col>
              <Col>
                书写:{' '}
                <Typography.Text keyboard>{item.data.write} </Typography.Text>
              </Col>
              <Col>
                听课:{' '}
                <Typography.Text keyboard>{item.data.listen} </Typography.Text>
              </Col>
              <Col>
                分心:{' '}
                <Typography.Text keyboard>
                  {item.data.distract}{' '}
                </Typography.Text>
              </Col>
              <Col>
                读书:{' '}
                <Typography.Text keyboard>{item.data.read} </Typography.Text>
              </Col>
            </Row>
            <Divider></Divider>
          </List.Item>
        )}
      />
    </div>
  );
}

export default ScanList;
