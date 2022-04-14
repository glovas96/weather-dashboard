import { Link, NavLink } from 'react-router-dom';

const linkClass = 'hover:underline text-blue-600';
const activeClass = 'hover:underline text-blue-700 font-semibold';

function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">
          WeatherDash
        </Link>
        <nav className="flex gap-4">
          <NavLink exact to="/" className={linkClass} activeClassName={activeClass}>
            Home
          </NavLink>
          <NavLink to="/search" className={linkClass} activeClassName={activeClass}>
            Search
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;