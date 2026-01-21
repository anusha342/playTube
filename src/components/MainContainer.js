import { useSelector } from "react-redux";
import ButtonList from "./ButtonList";
import VideoContainer from "./VideoContainer";

const MainContainer = () => {
  const isDarkMode = useSelector((store) => store.theme.isDarkMode);
  
  return (
    <div className={`flex-1 overflow-y-auto h-screen transition-colors ${
      isDarkMode ? 'bg-gray-900' : 'bg-white'
    }`}>
      <div className={`sticky top-0 z-10 border-b transition-colors ${
        isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <ButtonList />
      </div>
      <div className="px-2 sm:px-4 md:px-6 py-4 sm:py-6">
        <VideoContainer />
      </div>
    </div>
  );
};

export default MainContainer;