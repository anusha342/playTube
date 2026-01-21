import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { closeMenu } from "../utils/appSlice";
import { likeVideo, dislikeVideo, removeLike, removeDislike } from "../utils/videoSlice";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  const dispatch = useDispatch();
  const isDarkMode = useSelector((store) => store.theme.isDarkMode);
  const likedVideos = useSelector((store) => store.video.likedVideos);
  const dislikedVideos = useSelector((store) => store.video.dislikedVideos);

  const isLiked = likedVideos[videoId];
  const isDisliked = dislikedVideos[videoId];

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  const handleLike = () => {
    if (isLiked) {
      dispatch(removeLike(videoId));
    } else {
      dispatch(likeVideo(videoId));
    }
  };

  const handleDislike = () => {
    if (isDisliked) {
      dispatch(removeDislike(videoId));
    } else {
      dispatch(dislikeVideo(videoId));
    }
  };
  
  return (
    <div className={`flex flex-col w-full p-2 sm:p-5 transition-colors ${
      isDarkMode ? 'bg-gray-900' : 'bg-white'
    }`}>
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Video Player Section */}
        <div className="flex-1">
          <iframe
            className="w-full rounded-xl"
            height="300"
            style={{ height: 'clamp(300px, 56.25vw, 600px)' }}
            src={`https://www.youtube.com/embed/${videoId}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
          
          {/* Like/Dislike Buttons */}
          <div className="mt-3 sm:mt-4 flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all text-sm ${
                isLiked
                  ? isDarkMode
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : isDarkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-base sm:text-xl">{isLiked ? '👍' : '👍🏻'}</span>
              <span className="text-xs sm:text-sm font-medium">Like</span>
            </button>
            
            <button
              onClick={handleDislike}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all text-sm ${
                isDisliked
                  ? isDarkMode
                    ? 'bg-red-600 text-white'
                    : 'bg-red-500 text-white'
                  : isDarkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-base sm:text-xl">{isDisliked ? '👎' : '👎🏻'}</span>
              <span className="text-xs sm:text-sm font-medium">Dislike</span>
            </button>
          </div>
        </div>
        
        {/* Live Chat Section - Hidden on mobile */}
        <div className="hidden lg:block w-96">
          <LiveChat />
        </div>
      </div>
      
      {/* Comments Section */}
      <div className="mt-4 sm:mt-6">
        <CommentsContainer />
      </div>
    </div>
  );
};

export default WatchPage;