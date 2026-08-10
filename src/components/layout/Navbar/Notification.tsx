import { ActionIcon, Indicator, Menu, Text } from "@mantine/core";
import { IconBell } from "@tabler/icons-react";
import classes from "./Navbar.module.css";

const Notification = () => {
  return (
    <Menu shadow="lg" width={280} position="bottom-end" withArrow>
      <Menu.Target>
        <Indicator
          inline
          processing
          color="red"
          label="3"
          size={18}
          offset={6}
        >
          <ActionIcon
            size={46}
            radius="xl"
            variant="subtle"
            className={classes.navIcon}
          >
            <IconBell size={22} />
          </ActionIcon>
        </Indicator>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Notifications</Menu.Label>

        <Menu.Item>
          <Text size="sm">
            🚨 Camera 12 detected high crowd density.
          </Text>
        </Menu.Item>

        <Menu.Item>
          <Text size="sm">
            👮 Ground staff reached Platform 3.
          </Text>
        </Menu.Item>

        <Menu.Item>
          <Text size="sm">
            📷 Camera 7 is offline.
          </Text>
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default Notification;