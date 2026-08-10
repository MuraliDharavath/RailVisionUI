import Camera from "../Camera/Camera";
import { useCameraContext } from "../../../context/CameraProvider";
import classes from "./StationBuilding.module.css";

const WaitingHall = () => {
  const { cameras } = useCameraContext();
  return (
    <div className={classes.waitingHall}>

      <Camera
        camera={cameras[4]} // CAM-05
        className={classes.waitingCamera}
      />

      <div className={classes.waitingTitle}>
        WAITING HALL
      </div>

    </div>
  );
};

export default WaitingHall;