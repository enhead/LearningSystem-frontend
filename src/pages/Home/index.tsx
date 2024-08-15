import { SettingDrawer } from '@ant-design/pro-layout';
import DemoBar from './Charts/DemoBar';
import DemoColumn from './Charts/DemoColumn';
import DemoLine from './Charts/DemoLine';
import DemoPie from './Charts/DemoPie';
import styles from './index.module.css';

function HomePage() {
  return (
    <>
      <div className={styles.container}>
        {/* 第一行 */}
        <div className={styles.wrapper}>
          <div className={styles}>
            <DemoPie />
          </div>
          <div className={styles}>
            <DemoPie />
          </div>
          <div className={styles}>
            <DemoPie />
          </div>
        </div>
        {/* 第二行 */}
        <div className={styles.wrapper}>
          <DemoLine />
        </div>
        {/* 第三行 */}
        <div className={styles.wrapper}>
          <div className={styles}>
            <DemoBar />
          </div>
          <div className={styles}>
            <DemoColumn />
          </div>
        </div>
      </div>
      <SettingDrawer enableDarkTheme={true}></SettingDrawer>
    </>
  );
}

export default HomePage;
