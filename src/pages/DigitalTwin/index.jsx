import bgImage from '@/assets/screen/imgs/bg.jpg';
import ClassDetectBar3d from '@/components/DigitalTwin/ClassDetectBar3d';
import DynamicNumber from '@/components/DigitalTwin/DynamicNumber';
import PersonWordCloud from '@/components/DigitalTwin/PersonWordCloud';
import PieChartComponent from '@/components/DigitalTwin/PieChartComponent';
import TotalData from '@/components/DigitalTwin/TotalData';
import styles from './index.css';
function Index(props) {
  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '95vh',
        color: 'white',
        display: 'flex',
        overflow: 'hidden',
        padding: '5px',
      }}
    >
      {/*左*/}
      <div className="flex-1 mr-2 bg-opacity-50 bg-slate-800 p-3 flex-col">
        {/*多层次的饼状图*/}
        <div
          id="chartContainer"
          className="h-3/4 box-border pb-4"
          style={{ marginTop: 0, marginBottom: 8 }}
        >
          <PieChartComponent />
        </div>
        {/*成绩数据展示*/}
        <div
          style={{
            background: 'rgba(255,255,255,0.10)',
            borderRadius: 14,
            boxShadow: '0 2px 8px #e0e7ff22',
            padding: '10px 14px',
            margin: '8px 0 0 0',
            width: '100%',
            color: '#fff',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 18,
              color: '#6366f1',
              marginBottom: 6,
            }}
          >
            课堂成绩
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 4,
            }}
          >
            <span>GPA：</span>
            <DynamicNumber number={3.59} className="text-green-400 text-xl" />
            <span style={{ color: '#cbd5e1', fontSize: 12 }}>/4.5</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 4,
            }}
          >
            <span>均分：</span>
            <DynamicNumber number={89.65} className="text-blue-400 text-xl" />
            <span style={{ color: '#cbd5e1', fontSize: 12 }}>/100</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {/* <span>总分：</span>
            <DynamicNumber number={896.5} className="text-purple-400 text-xl" />
            <span style={{ color: '#cbd5e1', fontSize: 12 }}>/1000</span> */}
          </div>
        </div>
        {/*/!*    横向柱状图*!/*/}
        {/*<HorizontalBar className="h-1/3 box-border pb-4" />*/}
        {/*/!*    雷达图*!/*/}
        {/*<RadarBar className="h-1/3 box-border pb-4" />*/}
        {/*/!*    关系图*!/*/}
        {/*<Relation className="h-1/3" />*/}
      </div>
      {/*中*/}
      <div className="w-1/4 mr-2 flex flex-col">
        <div className={styles.container}>
          <div className={styles.movingElement}></div>
          <div className={styles.element}>
            <h1>数字孪生体</h1> {/* 根据需求修改标题 */}
          </div>
        </div>
        {/* 词云版本的人物画像 */}
        <PersonWordCloud className="bg-opacity-50 bg-slate-800 p-3 mt-2 flex-1" />
        {/*    数据总览图*/}
        <TotalData classNmae="bg-opacity-50 bg-slate-800 p-1 " />
      </div>

      {/*右*/}
      <div className="flex-1 bg-opacity-50 bg-slate-800 p-3 flex-col">
        {/*课堂监测3D柱状图*/}
        <ClassDetectBar3d className="h-3/4 box-border pb-4 scale-90" />
        {/* 动态干预 */}
        <div
          style={{
            background: 'rgba(30,41,59,0.75)',
            borderRadius: 16,
            boxShadow: '0 2px 12px #6366f122',
            padding: '14px 16px',
            marginTop: 18,
            color: '#fff',
            minWidth: 220,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontWeight: 700,
                fontSize: 20,
                color: '#fff',
                marginBottom: 4,
                letterSpacing: 1,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  marginRight: 8,
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4" />
                  <path d="M12 16h.01" />
                </svg>
              </span>
              动态干预：
            </div>
            <div
              style={{
                fontWeight: 600,
                fontSize: 17,
                color: '#4ade80',
                marginBottom: 2,
              }}
            >
              较上个月，有所懈怠
            </div>
            <div
              style={{
                fontWeight: 500,
                fontSize: 15,
                color: '#a5b4fc',
                marginBottom: 6,
              }}
            >
              总结：学习状态需关注
            </div>
            <div
              style={{
                fontSize: 15,
                color: '#60a5fa',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              是否启动干预？
            </div>
          </div>
          {/* 风险等级小圆环 */}
          <div
            style={{
              width: 54,
              height: 54,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <svg width="54" height="54">
              <circle
                cx="27"
                cy="27"
                r="23"
                stroke="#334155"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="27"
                cy="27"
                r="23"
                stroke="#facc15"
                strokeWidth="6"
                fill="none"
                strokeDasharray="144.5"
                strokeDashoffset="43.35"
                strokeLinecap="round"
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '54px',
                height: '54px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 700,
                color: '#facc15',
              }}
            >
              风险70%
            </div>
          </div>
        </div>
        {/*/!*    竖向柱状图*!/*/}
        {/*<VerticalBar className="h-1/3 box-border pb-4" />*/}
        {/*/!*    环形图*!/*/}
        {/*<RingBar className="h-1/3 box-border pb-4" />*/}
        {/*/!*    文档云图*!/*/}
        {/*<PersonWordCloud className="h-1/3 " />*/}
      </div>
    </div>
  );
}

export default Index;
