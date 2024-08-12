import DemoBar from './Charts/DemoBar';
import DemoColumn from './Charts/DemoColumn';
import DemoLine from './Charts/DemoLine';
import DemoPie from './Charts/DemoPie';
import styles from './index.module.css';

function HomePage() {
  return (
    <div className={styles.container}>
      {/* 第一行 */}
      <div className={styles.wrapper}>
        <div className={styles.left}>
          <DemoPie />
        </div>
        <div className={styles.middle}>
          <DemoPie />
        </div>
        <div className={styles.right}>
          <DemoPie />
        </div>
      </div>
      {/* 第二行 */}
      <div className={styles.wrapper}>
        <DemoLine />
      </div>
      {/* 第三行 */}
      <div className={styles.wrapper}>
        <div className={styles.left}>
          <DemoBar />
        </div>
        <div className={styles.right}>
          <DemoColumn />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
