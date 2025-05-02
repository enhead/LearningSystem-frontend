import '@/assets/screen/fonts/css/style.css';
import { CountUp } from 'countup.js';
import { useEffect, useRef } from 'react';

function TotalData(props) {
  const data = {
    totalData: {
      db: '65446',
      hb: '87788',
      hd: '76456',
      total: '400',
      intervene: '10',
      warning: '20',
      remind: '100',
      xb: '75753',
      xn: '74564',
      zn: '42135',
    },
  };
  const totalCountTarget = useRef(null);
  const interveneCount = useRef(null);
  const warningCount = useRef(null);
  const remindCount = useRef(null);
  const city4 = useRef(null);
  const city5 = useRef(null);
  const city6 = useRef(null);

  useEffect(() => {
    new CountUp(totalCountTarget.current, data.totalData.total).start();
    new CountUp(interveneCount.current, data.totalData.intervene).start();
    new CountUp(warningCount.current, data.totalData.warning).start();
    new CountUp(remindCount.current, data.totalData.remind).start();
    new CountUp(city4.current, data.totalData.zn).start();
    new CountUp(city5.current, data.totalData.xn).start();
    new CountUp(city6.current, data.totalData.xb).start();
  }, []);

  return (
    <div className={props.className}>
      <div className="p-6">
        <div className="text-slate-300 text-center">
          监控天数：
          <span
            ref={totalCountTarget}
            className="text-7xl ml-2 mr-2 font-bold font-[Electronic] text-gradient"
          >
            679,473,929
          </span>
          天
        </div>
        <div className="mt-3 flex flex-wrap">
          <div className="w-1/3 text-center text-slate-400 text-sm">
            干预次数：
            <span
              ref={interveneCount}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              3
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            预警次数
            <span
              ref={warningCount}
              className="text-[#5DC5EF] text-3xl font-[Electronic]"
            >
              20
            </span>
          </div>
          <div className="w-1/3 text-center text-slate-400 text-sm">
            提醒次数
            <span
              ref={remindCount}
              className="text-[#5DCS5EF] text-3xl font-[Electronic]"
            >
              50
            </span>
          </div>
          {/*<div className="w-1/3 text-center text-slate-400 text-sm">*/}
          {/*  低头：*/}
          {/*  <span*/}
          {/*    ref={city4}*/}
          {/*    className="text-[#5DC5EF] text-3xl font-[Electronic]"*/}
          {/*  >*/}
          {/*    8,778,988*/}
          {/*  </span>*/}
          {/*</div>*/}
          {/*<div className="w-1/3 text-center text-slate-400 text-sm">*/}
          {/*  站立：*/}
          {/*  <span*/}
          {/*    ref={city5}*/}
          {/*    className="text-[#5DC5EF] text-3xl font-[Electronic]"*/}
          {/*  >*/}
          {/*    8,778,988*/}
          {/*  </span>*/}
          {/*</div>*/}
          {/*<div className="w-1/3 text-center text-slate-400 text-sm">*/}
          {/*  坐直：*/}
          {/*  <span*/}
          {/*    ref={city6}*/}
          {/*    className="text-[#5DC5EF] text-3xl font-[Electronic]"*/}
          {/*  >*/}
          {/*    8,778,988*/}
          {/*  </span>*/}
          {/*</div>*/}
        </div>
      </div>
    </div>
  );
}

export default TotalData;
