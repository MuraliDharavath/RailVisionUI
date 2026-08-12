import { Box } from "@mantine/core";
import classes from "./FobStairs.module.css";

interface FobStairsProps {
  position?: string;
}

const FobStairs = ({ position = "30%" }: FobStairsProps) => {
  const steps = Array.from({ length: 9 });

  return (
    <Box
      className={classes.wrapper}
      style={{ left: position }}
    >
      {/* ================= FOB LANDING ================= */}

      <Box className={classes.topLanding}>
        <Box className={classes.landingSurface} />
      </Box>


      {/* ================= STAIRCASE ================= */}

      <Box className={classes.staircase}>

        {steps.map((_, index) => {

          /*
           * Narrow at FOB
           * Wider toward platform
           */
          const width = 28 + index * 7;

          return (
            <Box
              key={index}
              className={classes.step}
              style={{
                width: `${width}px`,
              }}
            >
              <Box className={classes.tread} />
              <Box className={classes.riser} />
            </Box>
          );
        })}

      </Box>


      {/* ================= SIDE WALLS ================= */}

      <Box className={classes.sideLeft} />

      <Box className={classes.sideRight} />


      {/* ================= BOTTOM PLATFORM LANDING ================= */}

      <Box className={classes.bottomLanding} />

    </Box>
  );
};

export default FobStairs;