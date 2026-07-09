import { useSelector, useDispatch } from 'react-redux';
import { togglePlay } from '../redux/songsSlice';

const Player = () => {
  const { currentSong, isPlaying } = useSelector((state) => state.songs);
  const dispatch = useDispatch();

  if (!currentSong) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: '241px',
      right: 0,
      height: '100px',
      background: '#0d0c14',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      padding: '0 30px',
      justifyContent: 'space-between',
      borderTop: '1px solid #2a2740',
      boxShadow: '0 -4px 12px rgba(0,0,0,0.3)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src={currentSong.image}
          alt={currentSong.title}
          style={{ width: '55px', height: '55px', borderRadius: '8px', marginRight: '15px', objectFit: 'cover' }}
        />
        <div>
          <p style={{ margin: 0, fontWeight: 600 }}>{currentSong.title}</p>
          <p style={{ margin: 0, fontSize: '13px', color: '#a0a0a0' }}>{currentSong.artist}</p>
        </div>
      </div>

      <button
        onClick={() => dispatch(togglePlay())}
        style={{
          padding: '10px 26px',
          cursor: 'pointer',
          background: '#1db954',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          fontWeight: 600,
          fontSize: '14px',
        }}
      >
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>
    </div>
  );
};

export default Player;