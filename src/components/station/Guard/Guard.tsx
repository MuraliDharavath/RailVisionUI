import { useEffect, useState } from "react";
import {
  HoverCard,
  Paper,
  Stack,
  Group,
  Text,
  Badge,
} from "@mantine/core";

import { FaUserShield } from "react-icons/fa";
import type { GuardData } from "../../../data/guards";
import classes from "./Guard.module.css";

interface GuardProps {
  guard: GuardData;
}

const Guard = ({ guard }: GuardProps) => {

  const {
    start,
    end,
    speed,
    minWait,
    maxWait,
  } = guard;

  // Random starting position
  const [x, setX] = useState(() =>
    Math.floor(Math.random() * (end - start)) + start
  );

  // Initial direction
  const [direction, setDirection] = useState(
    Math.random() > 0.5 ? 1 : -1
  );

  // Waiting state
  const [isWaiting, setIsWaiting] = useState(false);

  // Random patrol target
  const [target, setTarget] = useState(() =>
    Math.floor(Math.random() * (end - start)) + start
  );

  /* ==========================================
      WALKING
  ========================================== */

  useEffect(() => {

    if (isWaiting) return;

    const interval = setInterval(() => {

      setX((prev) => {

        let next = prev;

        if (direction === 1) {

          next += speed;

          if (next >= target) {

            next = target;

            setIsWaiting(true);

          }

        } else {

          next -= speed;

          if (next <= target) {

            next = target;

            setIsWaiting(true);

          }

        }

        return next;

      });

    }, 20);

    return () => clearInterval(interval);

  }, [
    direction,
    target,
    speed,
    isWaiting,
  ]);

  /* ==========================================
      WAITING
  ========================================== */

  useEffect(() => {

    if (!isWaiting) return;

    const waitTime =
      Math.random() * (maxWait - minWait) + minWait;

    const timeout = setTimeout(() => {

      const newTarget =
        Math.floor(
          Math.random() * (end - start)
        ) + start;

      setTarget(newTarget);

      setDirection(
        newTarget > x ? 1 : -1
      );

      setIsWaiting(false);

    }, waitTime);

    return () => clearTimeout(timeout);

  }, [
    isWaiting,
    x,
    start,
    end,
    minWait,
    maxWait,
  ]);
  
  return (

    <HoverCard
      width={270}
      shadow="xl"
      position="top"
      openDelay={100}
      closeDelay={100}
      zIndex={9999}
    >

      <HoverCard.Target>

        <div
          className={classes.guardWrapper}
          style={{
            left: `${x}px`,
            transform:
              direction === 1
                ? "scaleX(1)"
                : "scaleX(-1)",
          }}
        >

          <FaUserShield
            className={`
              ${classes.guardIcon}
              ${isWaiting ? classes.guardWaiting : ""}
              ${
                guard.status === "Responding"
                  ? classes.guardHigh
                  : classes.guardLow
              }
            `}
          />

        </div>

      </HoverCard.Target>

      <HoverCard.Dropdown>

        <Paper
          p="sm"
          radius="md"
        >

          <Stack gap={8}>

            <Group justify="space-between">

              <Text fw={700}>
                {guard.name}
              </Text>

              <Badge color="green">
                Active
              </Badge>

            </Group>

            <Group justify="space-between">

              <Text size="sm">
                Guard ID
              </Text>

              <Badge>
                {guard.guardId}
              </Badge>

            </Group>

            <Group justify="space-between">

              <Text size="sm">
                Platform
              </Text>

              <Badge color="blue">
                {guard.platform}
              </Badge>

            </Group>

            <Group justify="space-between">

              <Text size="sm">
                Status
              </Text>

              <Badge color="orange">
                {isWaiting ? "Observing" : guard.status}
              </Badge>

            </Group>

            <Group justify="space-between">

              <Text size="sm">
                Shift
              </Text>

              <Badge color="violet">
                {guard.shift}
              </Badge>

            </Group>

          </Stack>

        </Paper>

      </HoverCard.Dropdown>

    </HoverCard>

  );
};

export default Guard;