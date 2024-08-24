import classroom from '@/assets/video/classroom.mp4';
import { Link } from '@umijs/max';
import { Button, Card } from 'antd';

function Index(props) {
  return (
    <div>
      <Card
        style={{
          width: '100%',
          height: '90vh',
          // // 设置背景为 gif 图片
          // backgroundImage: `url(${test})`,
          // // 设置图片不重复
          // backgroundRepeat: 'no-repeat',
        }}
      >
        {/*<BarGraph></BarGraph>*/}
        <div style={{ marginBottom: '30px', display: 'inline-block' }}>
          以下使我们搭建的智慧教室演示视频：
        </div>
        <div
          style={{
            display: 'inline-block',
          }}
        >
          <div
            style={{
              right: '30px',
              top: '20px',
              position: 'absolute',
            }}
          >
            <Button type="primary">
              <Link to="/screen">开启智慧大屏</Link>
            </Button>
          </div>
        </div>
        <video style={{ width: '100%' }} autoPlay loop muted>
          <source src={classroom} type="video/mp4" />
        </video>
      </Card>
    </div>
  );
}

export default Index;
