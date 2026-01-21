const GOOGLE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;
const REGION_CODE = process.env.REACT_APP_REGION_CODE || "IN";

export const LIVE_CHAT_COUNT = 25;

export const YOUTUBE_VIDEOS_API =
  `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=${REGION_CODE}&key=${GOOGLE_API_KEY}`;

export const YOUTUBE_SEARCH_API =
  `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&type=video&key=${GOOGLE_API_KEY}&q=`;

// Live Chat >>>> Infinite Scroll >>>>>> Pagination