import { Outlet, Link } from 'react-router-dom';

export default function ViewerLayout() {
  return (
    <div className="viewer-layout">
      <nav>
        <Link to="/viewer">Market</Link>
        <Link to="/viewer/charts">Charts</Link>
        <Link to="/viewer/history">History</Link>
      </nav>
      <main><Outlet /></main>
    </div>
  );
}
