import classes from "./BottomStationBuilding.module.css";

import Camera from "../Camera/Camera";
import { useCameraContext } from "../../../context/CameraProvider";

const TicketCounterHall = () => {
  const { cameras } = useCameraContext();

  const camera = cameras.find(
    (item) => item.id === 18
  );

  return (
    <div className={`${classes.section} ${classes.ticket}`}>

      <span className={classes.sectionLabel}>
        🎫 Ticket Counter
      </span>

      {camera && (
        <Camera
          camera={camera}
          className={classes.ticketCamera}
          rotation={0}
        />
      )}

    </div>
  );
};

export default TicketCounterHall;