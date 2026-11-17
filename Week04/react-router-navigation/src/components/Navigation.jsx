// 1. Import NavLink from react-router-dom library[cite: 6]
import { NavLink } from "react-router-dom";

// 3. Define the Navigation component function
function Navigation() {
  // 4. Return JSX to render on screen
  return (
    // 5. Navigation wrapper tag
    <nav>
      {/* 6. Unordered list wrapper */}
      <ul>
        {/* 7. First list item */}
        <li>
          {/* 8. Link to Home page (/) with active highlighting */}
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {/* 9. Text displayed on screen */}
            Home
            {/* 10. Close NavLink component */}
          </NavLink>
          {/* 11. Close list item */}
        </li>

        {/* 12. Second list item */}
        <li>
          {/* 13. Link to About page (/about) with active highlighting */}
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {/* 14. Text displayed on screen */}
            About
            {/* 15. Close NavLink component */}
          </NavLink>
          {/* 16. Close list item */}
        </li>

        {/* 17. Third list item */}
        <li>
          {/* 18. Link to Contact page (/contact) with active highlighting */}
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {/* 19. Text displayed on screen */}
            Contact
            {/* 20. Close NavLink component */}
          </NavLink>
          {/* 21. Close list item */}
        </li>

        {/* 22. Close unordered list */}
      </ul>
      {/* 23. Close nav wrapper */}
    </nav>
  );
  // 25. Close Navigation function
}

// 27. Export Navigation component so App.jsx can use it
export default Navigation;
