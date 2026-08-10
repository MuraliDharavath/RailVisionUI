import {
  Paper,
  Group,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";

import classes from "./KPICard.module.css";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

const KPICard = ({
  title,
  value,
  icon,
  color,
}: KPICardProps) => {
  return (
    <Paper
      radius="lg"
      shadow="md"
      className={classes.card}
    >
      <Group justify="space-between">

        <Stack gap={2}>

          <Text
            className={classes.title}
            c="dimmed"
            fw={600}
          >
            {title}
          </Text>

          <Text
            fw={700}
            className={classes.value}
          >
            {value}
          </Text>

        </Stack>

       <ThemeIcon
  radius="xl"
  color={color}
  className={classes.iconWrapper}
>
  {icon}
</ThemeIcon>

      </Group>
    </Paper>
  );
};

export default KPICard;