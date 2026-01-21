import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import VideoCard from "./VideoCard";

const GOOGLE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const searchQuery = searchParams.get("q");
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  useEffect(() => {
    if (searchQuery) {
      searchVideos();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const searchVideos = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&type=video&key=${GOOGLE_API_KEY}&q=${searchQuery}`
      );
      const data = await response.json();

      if (data.items) {
        // Get video IDs to fetch statistics
        const videoIds = data.items.map((item) => item.id.videoId).join(",");
        const statsResponse = await fetch(
          `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoIds}&key=${GOOGLE_API_KEY}`
        );
        const statsData = await statsResponse.json();
        setVideos(statsData.items || []);
      }
    } catch (error) {
      console.error("Search failed:", error);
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
          <p className="mt-4 text-gray-600">Searching for "{searchQuery}"...</p>
        </div>
      </div>
    );
  }

  if (!videos.length) {
    return (
      <div className="p-8">
        <p className="text-gray-600">No results found for "{searchQuery}"</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white overflow-y-auto h-screen">
      <div className="px-6 py-6">
        <h2 className="text-lg font-medium mb-6 text-gray-800">
          Search results for "{searchQuery}"
        </h2>
        <div className={`grid gap-x-4 gap-y-8 transition-all duration-300 ${
          isMenuOpen 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3' 
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }`}>
          {videos.map((video) => (
            <Link key={video.id} to={"/watch?v=" + video.id}>
              <VideoCard info={video} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
