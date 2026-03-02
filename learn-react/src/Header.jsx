import { Link, NavLink, Outlet } from "react-router";
import "./css/header.css";
function Header() {
  return (
    <>
      <div className="header">
        <div>
          <Link className="link" to="/">
            <h2>Logo</h2>
          </Link>
        </div>

        <div>
          <ul className="navUl">
            <li>
              <NavLink className="link" to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/login">
                Login
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/contact">
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/college">
                College
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/user">
                Users
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
      <Outlet />
    </>
  );
}
export default Header;
