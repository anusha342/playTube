const VideoCard = ({ info }) => {
  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="cursor-pointer transition-transform duration-200 hover:scale-[1.02]">
      <img 
        className="rounded-xl w-full aspect-video object-cover shadow-sm" 
        alt="thumbnail" 
        src={thumbnails.medium.url} 
      />
      <div className="mt-3 pr-6">
        <h3 className="font-semibold text-sm line-clamp-2 text-gray-900 leading-tight mb-1">
          {title}
        </h3>
        <p className="text-xs text-gray-600 mt-2">{channelTitle}</p>
        <p className="text-xs text-gray-600 mt-1">
          {parseInt(statistics.viewCount).toLocaleString()} views
        </p>
      </div>
    </div>
  );
};

export const AdVideoCard = ({ info }) => {
  return (
    <div className="relative">
      <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded z-10">
        Ad
      </div>
      <VideoCard info={info} />
    </div>
  );
};

export default VideoCard;