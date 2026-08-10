import { Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { IconTrain } from "@tabler/icons-react";
import classes from "./Navbar.module.css";

const Logo = () => {
  return (
    <Group
      className={classes.logoContainer}
      gap="sm"
      wrap="nowrap"
    >
      {/* Railway Icon */}
      <ThemeIcon
        radius="xl"
        variant="gradient"
        gradient={{
          from: "blue",
          to: "cyan",
          deg: 135,
        }}
        className={classes.logoIcon}
      >
        <IconTrain />
      </ThemeIcon>

      {/* Logo Text */}
      <Stack
        gap={0}
        className={classes.logoText}
      >
        <Text
          fw={700}
          className={classes.logoTitle}
        >
          Railway Surveillance
        </Text>

        <Text
          c="dimmed"
          tt="uppercase"
          fw={600}
          className={classes.logoSubtitle}
        >
          AI Monitoring System
        </Text>
      </Stack>
    </Group>
  );
};

export default Logo;   



