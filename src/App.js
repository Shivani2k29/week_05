import { Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import Home from './pages/Home';
import SongDetails from './pages/SongDetails';

const App = () => {
  const mode = useSelector((state) => state.theme.mode);
  const isDark = mode === 'dark';

  return (
    <div style={{
      display: 'flex',
      background: isDark ? '#121212' : 'white',
      color: isDark ? 'white' : 'black',
      minHeight: '100vh',
    }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '20px', paddingBottom: '90px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/songs/:songid" element={<SongDetails />} />
        </Routes>
      </div>
      <Player />
    </div>
  );
};

export default App;