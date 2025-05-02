import '@/assets/screen/fonts/css/style.css';

function DataPage(props) {
  return (
    <div className="top-bar bg-gradient-to-r from-blue-500 to-purple-500 p-4 flex justify-between items-center shadow-lg">
      <div className="logo text-white text-3xl font-bold">数字孪生体</div>
      <div className="user-info text-white text-lg">
        {/* 这里可以放置用户信息或其他元素 */}
        欢迎您
      </div>
    </div>
  );
}

export default DataPage;
