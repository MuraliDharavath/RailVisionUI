import { Kbd, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import classes from "./Navbar.module.css";

const SearchBar = () => {
  return (
    <TextInput
      className={classes.search}
      placeholder="Search cameras, platforms..."
      leftSection={<IconSearch size={18} />}
      rightSection={<Kbd></Kbd>}
    />
  );
};

export default SearchBar;