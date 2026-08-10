import { Box, Group, Burger } from "@mantine/core";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Notification from "./Notification";
import Profile from "./Profile";

import classes from "./Navbar.module.css";

interface NavbarProps {
  opened: boolean;
  toggle: () => void;
}

const Navbar = ({ opened, toggle }: NavbarProps) => {
  return (
    <Box className={classes.navbar}>

      {/* Left Section */}
      <Group className={classes.leftSection} gap="sm">

        <Burger
          opened={opened}
          onClick={toggle}
          hiddenFrom="lg"
          size="sm"
          className={classes.burger}
        />

        <Logo />

      </Group>

      {/* Search */}
      <div className={classes.searchWrapper}>
        <SearchBar />
      </div>

      {/* Right */}
      <Group className={classes.rightSection} gap="sm">
        <Notification />
        <Profile />
      </Group>

    </Box>
  );
};

export default Navbar;