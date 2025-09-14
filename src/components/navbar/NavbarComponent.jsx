import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Navbar, Button } from "flowbite-react";
import Logo from "../../assets/delightech1.png";

const NavbarComponent = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  let user = null;
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    console.error("Failed to parse user:", error);
  }

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navLinks = [
    { name: "Category", path: "/category" },
    { name: "Product", path: "/product" },
    { name: "About Us", path: "/about-us" },
  ];

  return (
    <Navbar fluid rounded className="bg-green-600 text-white shadow-lg px-4 py-2 w-full">
      {/* Logo */}
      <Navbar.Brand href="/">
        <img
          src={Logo}
          className="mr-3 h-12 w-12 object-cover rounded-full"
          alt="Logo"
        />
        <span className="self-center text-xl font-semibold font-suwannaphum text-white">
          Delightech
        </span>
      </Navbar.Brand>

      {/* Right side: Login/Logout */}
      <div className="flex md:order-2 border-2 bg-pink-500 rounded-full items-center space-x-2 font-suwannaphum">
        {!token ? (
          <Button gradientMonochrome="green" onClick={() => navigate("/login")}>
            Login
          </Button>
        ) : (
          <>
            <span className="hidden md:block text-sm font-medium">{user?.email}</span>
            <Button color="failure" onClick={handleLogout}>
              Logout
            </Button>
          </>
        )}
        <Navbar.Toggle />
      </div>

      {/* Navbar Links */}
      <Navbar.Collapse>
        {navLinks.map((link) => (
          <Button
            key={link.name}
            onClick={() => navigate(link.path)}
            color="transparent"
            className={`block px-4 py-2 rounded transition-all font-suwannaphum
              ${isActive(link.path) 
                ? "bg-white text-green-600 font-bold shadow-lg" 
                : "text-white hover:bg-green-700 hover:text-white"}`
            }
          >
            {link.name}
          </Button>
        ))}
      </Navbar.Collapse>
    </Navbar>
  );
};

export default NavbarComponent;
