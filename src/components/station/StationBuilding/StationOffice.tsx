import Camera from "../Camera/Camera";
import { useCameraContext } from "../../../context/CameraProvider";
import classes from "./StationBuilding.module.css";

const StationOffice = () => {
  const { cameras } = useCameraContext();
  return (
    <div className={classes.stationOffice}>

      <Camera
        camera={cameras[2]} // CAM-03
        className={classes.officeCamera}
      />

      <div className={classes.officeTitle}>
        STATION OFFICE
      </div>

    </div>
  );
};

export default StationOffice;