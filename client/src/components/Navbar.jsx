import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-950 text-white px-10 py-5 flex justify-between items-center">

      <h1 className="text-3xl font-bold">
        MedZone
      </h1>

      <ul className="flex gap-8 list-none text-lg">

        <li>
          <Link to="/" className="hover:text-blue-300">
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-blue-300">
            About
          </Link>
        </li>

        <li>
          <Link to="/doctors" className="hover:text-blue-300">
            Our Doctors
          </Link>
        </li>

        <li>
          <Link to="/medicines" className="hover:text-blue-300">
            Medicines
          </Link>
        </li>

        <li>
          <Link to="/contact" className="hover:text-blue-300">
            Contact
          </Link>
        </li>

      </ul>

    </nav>
  );
};

export default Navbar;