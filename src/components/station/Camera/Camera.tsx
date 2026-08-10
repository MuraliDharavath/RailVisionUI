import {
  HoverCard,
  Paper,
  Group,
  Stack,
  Text,
  Badge,
  ThemeIcon,
} from "@mantine/core";

import { IconVideo } from "@tabler/icons-react";

import type { CameraData } from "../../../data/cameras";

import classes from "./Camera.module.css";

interface CameraProps {
  camera: CameraData;
  className?: string;
  rotation?: number;
}

const Camera = ({
  camera,
  className,
  rotation = 0,
}: CameraProps) => {
  return (
    <HoverCard
      shadow="lg"
      width={260}
      openDelay={100}
      closeDelay={100}
      position="top"
      zIndex={9999}
    >
      <HoverCard.Target>


       <ThemeIcon
  radius="xl"
  size={26}
  color={
    camera.risk === "High"
      ? "red"
      : camera.risk === "Medium"
      ? "yellow"
      : "green"
  }
  className={`${classes.camera} ${className ?? ""}`}
>


          <IconVideo
            size={15}
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: "0.3s",
            }}
          />
        </ThemeIcon>

      </HoverCard.Target>

      <HoverCard.Dropdown>

        <Paper p="xs" radius="md">

          <Stack gap={8}>

            <Group justify="space-between">

              <Text fw={700}>
                {camera.name}
              </Text>

              <Badge
                color={
                  camera.status === "Online"
                    ? "green"
                    : "red"
                }
              >
                {camera.status}
              </Badge>

            </Group>

            <Text size="sm">
              📍 {camera.platform}
            </Text>

            <Group justify="space-between">
              <Text size="sm">People Count</Text>
              <Badge>{camera.peopleCount}</Badge>
            </Group>

            <Group justify="space-between">
              <Text size="sm">Density</Text>

              <Badge
                color={
                  camera.density === "High"
                    ? "red"
                    : camera.density === "Medium"
                    ? "yellow"
                    : "green"
                }
              >
                {camera.density}
              </Badge>

            </Group>

            <Group justify="space-between">
              <Text size="sm">Motion</Text>

              <Badge color="blue">
                {camera.motion}
              </Badge>

            </Group>

            <Group justify="space-between">
              <Text size="sm">Risk</Text>

              <Badge
                color={
                  camera.risk === "High"
                    ? "red"
                    : camera.risk === "Medium"
                    ? "yellow"
                    : "green"
                }
              >
                {camera.risk}
              </Badge>

            </Group>

          </Stack>

        </Paper>

      </HoverCard.Dropdown>

    </HoverCard>
  );
};

export default Camera;  

