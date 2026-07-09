import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../redux/themeSlice';

const links = [
  { name: 'Discover', to: '/' },
  { name: 'Around You', to: '/around-you' },
  { name: 'Top Artists', to: '/top-artists' },
  { name: 'Top Charts', to: '/top-charts' },
];

const Sidebar = () => {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <div style={{
      width: '200px',
      padding: '20px',
      background: '#191624',
      height: '100vh',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}>
      <div>
        <h2>Music App</h2>
        {links.map((link) => (
          <div key={link.name} style={{ margin: '15px 0' }}>
            <Link to={link.to} style={{ color: 'white', textDecoration: 'none' }}>
              {link.name}
            </Link>
          </div>
        ))}
      </div>

      <button
        onClick={() => dispatch(toggleTheme())}
        style={{
          padding: '10px',
          cursor: 'pointer',
          borderRadius: '8px',
          border: 'none',
          background: '#2a2740',
          color: 'white',
          marginBottom: '50px',
        }}
      >
        {mode === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
      </button>
    </div>
  );
};

export default Sidebar;