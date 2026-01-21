import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { YOUTUBE_VIDEOS_API } from "../utils/contants";
import VideoCard, { AdVideoCard } from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    try {
      setLoading(true);
      console.log("Fetching from:", YOUTUBE_VIDEOS_API);
      const data = await fetch(YOUTUBE_VIDEOS_API);
      const json = await data.json();
      console.log("API Response:", json);
      
      if (json.error) {
        console.error("API Error:", json.error);
        setError(`YouTube API Error: ${json.error.message}. Please enable YouTube Data API v3 in Google Cloud Console.`);
        setVideos([]);
      } else if (json.items && json.items.length > 0) {
        setVideos(json.items);
        setError(null);
      } else {
        setError("No videos returned from API. Check your API key configuration.");
        setVideos([]);
      }
    } catch (error) {
      console.error("Failed to fetch videos:", error);
      setError("Failed to load videos. Please check: 1) API key is valid, 2) YouTube Data API v3 is enabled, 3) No API restrictions blocking localhost");
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading videos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-5 m-5 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600 font-semibold">Error: {error}</p>
        <p className="text-sm text-red-500 mt-2">Check console for details</p>
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return <div className="p-5 text-gray-600">No videos found</div>;
  }

  return (
    <div className={`grid gap-x-4 gap-y-8 transition-all duration-300 ${
      isMenuOpen 
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3' 
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
    }`}>
      {videos[0] && (
        <Link to={"/watch?v=" + videos[0].id}>
          <AdVideoCard info={videos[0]} />
        </Link>
      )}
      {videos.slice(1).map((video) => (
        <Link key={video.id} to={"/watch?v=" + video.id}>
          <VideoCard info={video} />
        </Link>
      ))}
    </div>
  );
};

export default VideoContainer;