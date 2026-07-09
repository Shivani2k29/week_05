import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { playSong } from '../redux/songsSlice';

const SongCard = ({ song }) => {
  const dispatch = useDispatch();

  return (
    <div style={{
      width: '160px',
      padding: '10px',
      margin: '10px',
      background: '#f2f2f2',
      borderRadius: '10px',
      display: 'inline-block',
      textAlign: 'center',
    }}>
      <Link to={`/songs/${song.id}`} style={{ textDecoration: 'none', color: 'black' }}>
        <img
          src={song.image}
          alt={song.title}
          style={{ width: '140px', height: '140px', borderRadius: '8px', objectFit: 'cover' }}
        />
        <h4 style={{ margin: '10px 0 5px' }}>{song.title}</h4>
        <p style={{ margin: 0, fontSize: '13px', color: 'gray' }}>{song.artist}</p>
      </Link>
      <button
        onClick={() => dispatch(playSong(song))}
        style={{ marginTop: '8px', padding: '5px 10px', cursor: 'pointer' }}
      >
        ▶ Play
      </button>
    </div>
  );
};

export default SongCard;