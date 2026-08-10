import classes from "./BottomStationBuilding.module.css";

import Camera from "../Camera/Camera";
import { useCameraContext } from "../../../context/CameraProvider";

const ExitGate = () => {
  const { cameras } = useCameraContext();

  const camera = cameras.find(
    (item) => item.id === 19
  );

  return (
    <div className={`${classes.section} ${classes.exit}`}>

      <span className={classes.sectionLabel}>
        🚪 Exit Gate
      </span>

      {camera && (
        <Camera
          camera={camera}
          className={classes.exitCamera}
          rotation={0}
        />
      )}

    </div>
  );
};

export default ExitGate;