import Camera from "../Camera/Camera";
import { cameras } from "../../../data/cameras";
import { useCameraContext } from "../../../context/CameraProvider";
import classes from "./StationBuilding.module.css";

const Shops = () => {
  const { cameras } = useCameraContext();
  return (
    <div className={classes.shops}>

      <Camera
        camera={cameras[5]} // CAM-06
        className={classes.shopCamera}
        
      />

      <div className={classes.shopTitle}>
        SHOPS
      </div>

    </div>
  );
};

export default Shops;