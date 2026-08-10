import classes from "./BottomStationBuilding.module.css";

import Camera from "../Camera/Camera";
import { useCameraContext } from "../../../context/CameraProvider";

const WaitingHall = () => {
  const { cameras } = useCameraContext();

  const camera = cameras.find(
    (item) => item.id === 17
  );

  return (
    <div className={`${classes.section} ${classes.waiting}`}>

      <span className={classes.sectionLabel}>
        🪑 Waiting Hall
      </span>

      {camera && (
        <Camera
          camera={camera}
          className={classes.waitingCamera}
          rotation={0}
        />
      )}

    </div>
  );
};

export default WaitingHall;