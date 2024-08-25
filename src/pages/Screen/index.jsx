import bgImage from '@/assets/screen/imgs/bg.jpg';
import HorizontalBar from '@/components/Screen/HorizontalBar';
import MapChart from '@/components/Screen/MapChart';
import RadarBar from '@/components/Screen/RadarBar';
import Relation from '@/components/Screen/Relation';
import RingBar from '@/components/Screen/RingBar';
import TotalData from '@/components/Screen/TotalData';
import VerticalBar from '@/components/Screen/VerticalBar';
import WordCloud from '@/components/Screen/WordCloud';

function Index(props) {
  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100vh',
        color: 'white',
        display: 'flex',
        overflow: 'hidden',
        padding: '5px',
      }}
    >
      {/*左*/}
      <div className="flex-1 mr-2 bg-opacity-50 bg-slate-800 p-3 flex flex-col">
        {/*    横向柱状图*/}
        <HorizontalBar className="h-1/3 box-border pb-4" />
        {/*    雷达图*/}
        <RadarBar className="h-1/3 box-border pb-4" />
        {/*    关系图*/}
        <Relation className="h-1/3" />
      </div>
      {/*中*/}
      <div className="w-1/2 mr-2 flex flex-col">
        {/*    数据总览图*/}
        <TotalData classNmae="bg-opacity-50 bg-slate-800 p-3 " />
        {/*    地图可视化*/}
        <MapChart classNmae="bg-opacity-50 bg-slate-800 p-3 mt-2 flex-1" />
      </div>
      {/*右*/}
      <div className="flex-1 bg-opacity-50 bg-slate-800 p-3 flex flex-col">
        {/*    竖向柱状图*/}
        <VerticalBar className="h-1/3 box-border pb-4" />
        {/*    环形图*/}
        <RingBar className="h-1/3 box-border pb-4" />
        {/*    文档云图*/}
        <WordCloud className="h-1/3 " />
      </div>
    </div>
  );
}

export default Index;
