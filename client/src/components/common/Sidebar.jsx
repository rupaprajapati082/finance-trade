import { NavLink } from 'react-router-dom';

export default function Sidebar({ items }) {
  return (
    <aside className="sidebar">
      {items.map(({ path, label, icon }) => (
        <NavLink key={path} to={path} className={({ isActive }) => (isActive ? 'active' : '')}>
          {icon && <span className="icon">{icon}</span>}
          {label}
        </NavLink>
      ))}
    </aside>
  );
}
