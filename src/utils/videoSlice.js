import { createSlice } from "@reduxjs/toolkit";

const videoSlice = createSlice({
  name: "video",
  initialState: {
    likedVideos: {},
    dislikedVideos: {},
  },
  reducers: {
    likeVideo: (state, action) => {
      const videoId = action.payload;
      if (state.dislikedVideos[videoId]) {
        delete state.dislikedVideos[videoId];
      }
      state.likedVideos[videoId] = true;
    },
    dislikeVideo: (state, action) => {
      const videoId = action.payload;
      if (state.likedVideos[videoId]) {
        delete state.likedVideos[videoId];
      }
      state.dislikedVideos[videoId] = true;
    },
    removeLike: (state, action) => {
      delete state.likedVideos[action.payload];
    },
    removeDislike: (state, action) => {
      delete state.dislikedVideos[action.payload];
    },
  },
});

export const { likeVideo, dislikeVideo, removeLike, removeDislike } = videoSlice.actions;
export default videoSlice.reducer;
