import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const SongDetails = () => {
  const { songid } = useParams();
  const { songsData } = useSelector((state) => state.songs);

  const song = songsData.find((s) => s.id === songid);

  if (!song) {
    return (
      <div>
        <h2>Song not found</h2>
        <Link to="/">Go back</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">← Back</Link>
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <img
          src={song.image}
          alt={song.title}
          style={{ width: '250px', height: '250px', borderRadius: '12px', objectFit: 'cover' }}
        />
        <h1>{song.title}</h1>
        <h3 style={{ color: 'gray' }}>{song.artist}</h3>
        <p>Genre: {song.genre}</p>
      </div>
    </div>
  );
};

export default SongDetails;