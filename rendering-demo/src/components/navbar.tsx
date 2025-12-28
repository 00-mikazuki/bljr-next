import { NavLinks } from "./nav-link";
import { NavSearch } from "./nav-search";

export const Navbar = () => {
  console.log("Navbar rendered");

  return (
    <div>
      <NavLinks />
      <NavSearch />
    </div>
  );
};
