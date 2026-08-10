import Camera from "../Camera/Camera";
import classes from "./StationBuilding.module.css";
import { useCameraContext } from "../../../context/CameraProvider";



const TicketHall = () => {
  const { cameras } = useCameraContext();
  return (
    <div className={classes.ticketHall}>

      {/* CCTV Camera */}
      <Camera
        camera={cameras[3]} // CAM-04 (Ticket Hall)
        className={classes.ticketCamera}
        rotation={0}
      />

      {/* Hall Title */}
      <div className={classes.ticketTitle}>
        TICKET HALL
      </div>
    </div>
  );
};

export default TicketHall;
