# AI Interview Simulator (MERN + Gemini AI)

A premium, AI-powered interview simulation platform that helps candidates prepare for technical roles by generating tailored questions and providing instant feedback.
<img width="1893" height="906" alt="image" src="https://github.com/user-attachments/assets/acbf2736-5e49-4ac9-aa4c-7bcdc555fbe2" />

<img width="1886" height="902" alt="image" src="https://github.com/user-attachments/assets/97c3b395-4363-4a4d-a8ce-df594d3ec1be" />

## 🚀 Features

- **AI-Powered Question Generation**: Tailored questions based on Job Role and Difficulty.
- **Real-time Feedback**: Instant scoring (0-10), strengths, weaknesses, and improved answers for every response.
- **Premium UI**: Glassmorphism-inspired dark mode design with smooth animations.
- **Interview History**: Track your performance across multiple sessions.
- **Fallback System**: Robust error handling that provides sample questions if the AI service is unavailable.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Axios, Lucide React, CSS Variables (Theme-based).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas (Mongoose).
- **AI Integration**: Google Gemini 2.5 Flash API.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account
- Google AI Studio API Key

### Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add the following:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_uri
   GEMINI_API_KEY=your_gemini_api_key
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📝 License
MIT License
