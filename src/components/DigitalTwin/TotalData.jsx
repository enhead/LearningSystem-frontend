// import * as echarts from 'echarts';
import '@/assets/screen/fonts/css/style.css';
import { CountUp } from 'countup.js';
import { useEffect, useRef } from 'react';

function TotalData(props) {
  const data = {
    totalData: {
      db: '65446',
      hb: '87788',
      hd: '76456',
      total: '6784739',
      xb: '75753',
      xn: '74564',
      zn: '42135',
    },
  };
  const totalCountTarget = useRef(null);
  const city1 = useRef(null);
  const city2 = useRef(null);
  const city3 = useRef(null);
  const city4 = useRef(null);
  const city5 = useRef(null);
  const city6 = useRef(null);

  useEffect(() => {
    new CountUp(totalCountTarget.current, data.totalData.total).start();
    new CountUp(city1.current, data.totalData.hb).start();
    new CountUp(city2.current, data.totalData.db).start();
    new CountUp(city3.current, data.totalData.hd).start();
    new CountUp(city4.current, data.totalData.zn).start();
    new CountUp(city5.current, data.totalData.xn).start();
    new CountUp(city6.current, data.totalData.xb).start();
  }, []);

  return (
    <div className={props.className}>
      <div className="p-6">
        <div className="text-slate-300 text-center">
          数据总量：
          <span
            ref={totalCountTarget}
            className="text-7xl ml-2 mr-2 font-bold font-[Electronic] text-gradient"
          >
            679,473,929
          </span>
          条记录
        </div>
        <div className="mt-3 flex flex-wrap">
          <div className="w-1/3 text-center text-slate-400 text-sm">
            抬头：
            <span
              ref={city1}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              8,778,988
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            睡觉：
            <span
              ref={city2}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              8,778,988
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            举手：
            <span
              ref={city3}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              8,778,988
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            低头：
            <span
              ref={city4}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              8,778,988
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            站立：
            <span
              ref={city5}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              8,778,988
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            坐直：
            <span
              ref={city6}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              8,778,988
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TotalData;
