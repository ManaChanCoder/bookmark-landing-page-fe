import { useState } from "react";

// images
import WebLogo from "../images/logo-bookmark.svg";
import MenuIcon from "../images/icon-hamburger.svg";
import CloseIcon from "../images/icon-close.svg";

const Navbar = () => {
  const navLink: [string, string, string, string] = [
    "Features",
    "Pricing",
    "Contact",
    "Login",
  ];

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  return (
    <div className="flex justify-between py-5 max-sm:items-center max-sm:px-10 px-20">
      <img src={WebLogo} alt="website logo" />

      <ul className="flex gap-2 list-none max-sm:hidden">
        {navLink.map((item, i) => (
          <ul
            key={i}
            className={`hover:text-red-400 py-2 px-5 uppercase tracking-wider cursor-pointer ${
              i === 3
                ? "bg-red-400 border border-red-400 rounded-sm hover:border hover:border-red-400 hover:bg-white hover:text-red-400 duration-75"
                : ""
            }`}
          >
            {item}
          </ul>
        ))}
      </ul>

      <img
        src={MenuIcon}
        alt="menu icon"
        className="max-sm:block hidden cursor-pointer"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      />

      {isMenuOpen && (
        <div className="max-sm:fixed sm:hidden inset-0 z-55 backdrop-blur-sm text-white bg-blue-500/50 py-5 px-10">
          <div className="flex justify-between items-center mb-20">
            <img src={WebLogo} alt="mobile size logo" />

            <img
              src={CloseIcon}
              alt="mobile size close icon"
              className="max-sm:block hidden cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
          </div>

          <div className="flex flex-col items-center gap-3 list-none">
            {navLink.map((item, i) => (
              <div className="w-full" key={i}>
                <hr className={`mb-3 opacity-50`} />
                <li
                  className={`uppercase w-full text-center text-2xl cursor-pointer duration-75 ${
                    i === 3
                      ? "border-2 border-white text-white rounded-sm py-2 mt-7 hover:bg-red-400 hover:border-red-400"
                      : "hover:text-red-400"
                  }`}
                >
                  {item}
                </li>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
