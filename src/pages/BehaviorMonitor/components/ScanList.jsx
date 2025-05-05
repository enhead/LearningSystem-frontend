import { List } from 'antd';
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
    // console.log('props', props);
    setMonitorData(Array.from(props.monitorData));
  }, [props.monitorData]);
  // console.log(monitorData)

  return (
    <div>
      <List
        // header={<div>Header</div>}
        // footer={<div>Footer</div>}
        // bordered
        dataSource={monitorData}
        pagination={{ pageSize: 3 }}
        renderItem={(item) => (
          <List.Item
            style={{
              background: item.type === 1 ? '#f0fdf4' : '#fef9c3',
              borderRadius: 8,
              margin: '8px 0',
              boxShadow: '0 2px 8px #e0e7ff22',
              border: 'none',
              padding: '12px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '100%',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontWeight: 600, color: '#6366f1' }}>
                [{item.time}]
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: item.type === 1 ? '#22c55e' : '#eab308',
                  background: item.type === 1 ? '#bbf7d0' : '#fef08a',
                  borderRadius: 6,
                  padding: '2px 10px',
                  marginLeft: 8,
                }}
              >
                {item.type === 1 ? '人数检测' : '课堂检测'}
              </span>
            </div>
            <div style={{ marginTop: 6, fontSize: 14, color: '#334155' }}>
              {item.type === 1 ? (
                <>
                  总人数:{' '}
                  <span style={{ fontWeight: 600, color: '#2563eb' }}>
                    {item.detectResult?.Vperson || 0}
                  </span>
                </>
              ) : (
                <>
                  低头:{' '}
                  <span style={{ color: '#f87171', fontWeight: 500 }}>
                    {item.detectResult?.bow || 0}
                  </span>
                  &nbsp;书写:{' '}
                  <span style={{ color: '#34d399', fontWeight: 500 }}>
                    {item.detectResult?.write || 0}
                  </span>
                  &nbsp;听课:{' '}
                  <span style={{ color: '#60a5fa', fontWeight: 500 }}>
                    {item.detectResult?.listen || 0}
                  </span>
                  &nbsp;分心:{' '}
                  <span style={{ color: '#fbbf24', fontWeight: 500 }}>
                    {item.detectResult?.distract || 0}
                  </span>
                  &nbsp;读书:{' '}
                  <span style={{ color: '#a78bfa', fontWeight: 500 }}>
                    {item.detectResult?.read || 0}
                  </span>
                </>
              )}
            </div>
            {/* <Divider></Divider> */}
          </List.Item>
        )}
      />
    </div>
  );
}

export default ScanList;
