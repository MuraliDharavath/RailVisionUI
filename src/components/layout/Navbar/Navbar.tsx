import {
  Box,
  Group,
  Burger,
} from "@mantine/core";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Notification from "./Notification";
import Profile from "./Profile";

import classes from "./Navbar.module.css";

interface NavbarProps {
  opened: boolean;
  toggle: () => void;
}

const Navbar = ({
  opened,
  toggle,
}: NavbarProps) => {

  return (
    <Box className={classes.navbar}>

      {/* ================= LEFT ================= */}

      <Group
        className={classes.leftSection}
        gap="sm"
        wrap="nowrap"
      >

        {/* BURGER - ALL DEVICES */}

        <Burger
          opened={opened}
          onClick={toggle}
          size="sm"
          className={classes.burger}
        />

        {/* LOGO */}

        <Logo />

      </Group>


      {/* ================= SEARCH ================= */}

      <div className={classes.searchWrapper}>
        <SearchBar />
      </div>


      {/* ================= RIGHT ================= */}

      <Group
        className={classes.rightSection}
        gap="sm"
        wrap="nowrap"
      >

        <Notification />

        <Profile />

      </Group>

    </Box>
  );
};

export default Navbar;