import {
  Avatar,
  Group,
  Menu,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";

import {
  IconChevronDown,
  IconLogout,
  IconMoon,
  IconSettings,
  IconUser,
} from "@tabler/icons-react";

import classes from "./Navbar.module.css";

const Profile = () => {
  return (
    <Menu
      shadow="xl"
      width={220}
      position="bottom-end"
      withArrow
      transitionProps={{
        transition: "pop-top-right",
      }}
    >
      <Menu.Target>
        <UnstyledButton className={classes.profileButton}>
          <Group gap="sm">

            <Avatar
              radius="xl"
              size={44}
              variant="gradient"
              gradient={{
                from: "blue",
                to: "cyan",
              }}
            >
              M
            </Avatar>

            <Stack gap={0}>
              <Text fw={600}>Murali</Text>

              <Text
                size="xs"
                c="dimmed"
              >
                Administrator
              </Text>
            </Stack>

            <IconChevronDown size={18} />

          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>

        <Menu.Item
          leftSection={<IconUser size={16} />}
        >
          My Profile
        </Menu.Item>

        <Menu.Item
          leftSection={<IconSettings size={16} />}
        >
          Settings
        </Menu.Item>

        <Menu.Item
          leftSection={<IconMoon size={16} />}
        >
          Appearance
        </Menu.Item>

        <Menu.Divider />

        <Menu.Item
          color="red"
          leftSection={<IconLogout size={16} />}
        >
          Logout
        </Menu.Item>

      </Menu.Dropdown>
    </Menu>
  );
};

export default Profile;