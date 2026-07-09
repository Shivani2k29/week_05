import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import SongCard from '../components/SongCard';
import { fetchSongs } from '../redux/songsSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { songsData, genreListData, loading, error } = useSelector((state) => state.songs);
  const [selectedGenre, setSelectedGenre] = useState('All');

  useEffect(() => {
    dispatch(fetchSongs());
  }, [dispatch]);

  const filteredSongs =
    selectedGenre === 'All'
      ? songsData
      : songsData.filter((song) => song.genre === selectedGenre);

  return (
    <div>
      <h1>Discover</h1>

      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
        style={{ padding: '8px', marginBottom: '20px' }}
      >
        <option value="All">All</option>
        {genreListData.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>

      {loading && <p>Loading songs...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <div>
          {filteredSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;