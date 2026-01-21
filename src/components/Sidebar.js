import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  if (!isMenuOpen) return null;

  return (
    <div className="w-64 h-screen overflow-y-auto bg-white border-r border-gray-200 px-3 py-4 flex-shrink-0 sticky top-0">
      <div className="space-y-1 mb-4">
        <Link to="/">
          <div className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">🏠</span>
            <span className="font-medium text-sm">Home</span>
          </div>
        </Link>
        <div className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
          <span className="text-xl">🎬</span>
          <span className="font-medium text-sm">Shorts</span>
        </div>
        <div className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
          <span className="text-xl">📺</span>
          <span className="font-medium text-sm">Subscriptions</span>
        </div>
      </div>

      <hr className="my-3 border-gray-200" />

      <div className="mb-4">
        <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Explore
        </h3>
        <div className="space-y-1">
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">🎵</span>
            <span className="text-sm">Music</span>
          </div>
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">⚽</span>
            <span className="text-sm">Sports</span>
          </div>
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">🎮</span>
            <span className="text-sm">Gaming</span>
          </div>
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">🎬</span>
            <span className="text-sm">Movies</span>
          </div>
          <Link to="/demo">
            <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <span className="text-xl">🧪</span>
              <span className="text-sm">Demo</span>
            </div>
          </Link>
        </div>
      </div>

      <hr className="my-3 border-gray-200" />

      <div>
        <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Library
        </h3>
        <div className="space-y-1">
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">🕐</span>
            <span className="text-sm">History</span>
          </div>
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">⏰</span>
            <span className="text-sm">Watch Later</span>
          </div>
          <div className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <span className="text-xl">👍</span>
            <span className="text-sm">Liked Videos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;