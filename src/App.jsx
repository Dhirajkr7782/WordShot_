import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import StartGame from './pages/StartGame';
import PlayGames from './pages/PlayGames';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/start" element={<StartGame />} />
      <Route path="/play" element={<PlayGames />} />
      <Route path="/leaderboard" element={<Leaderboard />} />
    </Routes>
  );
}

export default App;