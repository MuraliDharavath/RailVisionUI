import {
  Group,
  Title,
  TextInput,
  ActionIcon,
  Avatar,
  Menu,
  Text,
  Box,
} from "@mantine/core";

import {
  IconSearch,
  IconBell,
  IconSettings,
  IconUserCircle,
  IconLogout,
  IconTrain,
} from "@tabler/icons-react";

import classes from "./Header.module.css";

const Header = () => {
  return (
    <Box className={classes.header}>
      <Group justify="space-between">

        {/* Left */}
        <Group>

          <IconTrain size={34} color="#4dabf7" />

          <div>
            <Title order={4}>
              Railway AI Monitor
            </Title>

            <Text size="xs" c="dimmed">
              Secunderabad Station
            </Text>

          </div>

        </Group>

        {/* Right */}

        <Group>

          <TextInput
            placeholder="Search cameras..."
            leftSection={<IconSearch size={16} />}
            w={260}
          />

          <ActionIcon
            variant="light"
            size="lg"
          >
            <IconBell size={18} />
          </ActionIcon>

          <ActionIcon
            variant="light"
            size="lg"
          >
            <IconSettings size={18} />
          </ActionIcon>

          <Menu shadow="md" width={180}>
            <Menu.Target>

              <Avatar
                color="blue"
                radius="xl"
              >
                M
              </Avatar>

            </Menu.Target>

            <Menu.Dropdown>

              <Menu.Label>
                Profile
              </Menu.Label>

              <Menu.Item
                leftSection={<IconUserCircle size={16} />}
              >
                Murali
              </Menu.Item>

              <Menu.Item
                color="red"
                leftSection={<IconLogout size={16} />}
              >
                Logout
              </Menu.Item>

            </Menu.Dropdown>

          </Menu>

        </Group>

      </Group>
    </Box>
  );
};

export default Header;