# Smart Online Notice Board

A web-based platform designed to digitally display college announcements, notices, and audio broadcasts in real-time.

## Project Structure
- **/backend**: Node.js/Express API with MongoDB for data persistence (Authentication, Notices).
- **/frontend**: React SPA (using Vite), dynamic styling with Vanilla CSS, user roles, real-time UI.

## Getting Started

Because this project uses complete backend infrastructure, you will need **Node.js** installed on your system to run it.

### Prerequisites
1. Download and install Node.js from https://nodejs.org/
2. Ensure you have an active MongoDB connection (or use local mongodb://127.0.0.1:27017)

### Running the Backend
1. Open terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (defaults to port 5000):
   ```bash
   npm start
   ```

### Running the Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the URL shown in the terminal (usually `http://localhost:5173`).

---

**Note on Simulation Mode**: If you start the frontend without the backend server running, the frontend is designed to automatically inject mock data and bypass fetch errors to simulate the UI prototype perfectly. You can experience the layout and user flows even without a database.
