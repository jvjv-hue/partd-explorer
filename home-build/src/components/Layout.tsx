import { NavLink, Outlet } from "react-router-dom";
import { data } from "../data";

const links = [
  ["/", "Command"],
  ["/site", "The lot"],
  ["/hammonton", "Hammonton"],
  ["/schedule", "Schedule"],
  ["/budget", "Budget"],
  ["/trades", "Trades"],
  ["/permits", "Permits"],
  ["/log", "Site log"],
  ["/playbook", "Playbook"],
] as const;

export function Layout() {
  const { project } = data;
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-kicker">{project.productName}</div>
          <h1>{project.name}</h1>
          <p>
            {project.land.address}
            <br />
            {project.land.parcel}
          </p>
        </div>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main">
        <Outlet />
      </main>
      <nav className="mobile-bar">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"}>
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
