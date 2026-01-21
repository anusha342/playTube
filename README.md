# YouTube Clone

A modern and responsive YouTube Clone built using React, Redux Toolkit, and Tailwind CSS.  
This project recreates the core YouTube experience such as video browsing, searching, watching videos, and live chat simulation.

> This project is built for learning and practice purposes only.


## Features

### Video & Browsing
- Browse trending videos in a responsive grid layout
- Watch videos using the embedded YouTube player
- Dedicated watch page with comments and live chat
- Category buttons with smooth horizontal scrolling

### Search
- Real-time search suggestions
- Separate search results page
- Cached search results using Redux for better performance

### Live Chat
- Simulated live chat with auto-generated messages
- Messages appear every few seconds
- Users can send messages
- Fixed message limit (FIFO behavior)

### UI & UX
- Fully responsive design
- Collapsible sidebar navigation
- Smooth transitions and animations
- Sticky header for easy navigation


##  Tech Stack

- React – UI development  
- Redux Toolkit – State management  
- React Router DOM – Client-side routing  
- Tailwind CSS – Styling  
- YouTube Data API v3 – Video data  

## Prerequisites

Make sure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn
- YouTube Data API v3 key


## Project Structure

src/
├── components/
│   ├── Body.js
│   ├── Head.js
│   ├── Sidebar.js
│   ├── MainContainer.js
│   ├── VideoContainer.js
│   ├── VideoCard.js
│   ├── ButtonList.js
│   ├── Button.js
│   ├── WatchPage.js
│   ├── LiveChat.js
│   ├── ChatMessage.js
│   ├── SearchResults.js
│   └── CommentsContainer.js
├── utils/
│   ├── store.js
│   ├── appSlice.js
│   ├── searchSlice.js
│   ├── chatSlice.js
│   ├── constants.js
│   └── helper.js
├── App.js
├── index.js
└── index.css

## Key Pages

### Home Page
- Responsive video grid (3–4 columns)
- Category filter buttons
- Smooth layout transition on sidebar toggle

### Search Page
- Real-time suggestions
- Dedicated search results view
- Optimized using Redux caching

### Watch Page
- Embedded YouTube player
- Live chat simulation
- Comments section
- Sidebar auto-closes for better view

 If you like this project, feel free to star the repository!
