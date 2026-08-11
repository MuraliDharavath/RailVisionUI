import classes from "./StationBuilding.module.css";

import TicketHall from "./TicketHall";
import WaitingHall from "./WaitingHall";
import StationOffice from "./StationOffice";
import Shops from "./Shops";
import PassengerConcourse from "./PassengerConcourse";

interface StationBuildingProps {
  onFullscreen: () => void;
  isFullscreen: boolean;
}

const StationBuilding = ({
  onFullscreen,
  isFullscreen,
}: StationBuildingProps) => {
  return (
    <div className={classes.wrapper}>

      {/* =================================================
          FULLSCREEN BUTTON
      ================================================= */}

      <button
        type="button"
        className={classes.fullscreenButton}
        onClick={onFullscreen}
        aria-label={
          isFullscreen
            ? "Exit fullscreen"
            : "View station in fullscreen"
        }
      >
        ⛶
      </button>


      {/* =================================================
          UPPER BUILDING
      ================================================= */}

      <div className={classes.building}>

        <TicketHall />

        <WaitingHall />

        <StationOffice />

        <Shops />

      </div>


      {/* =================================================
          PASSENGER CONCOURSE
      ================================================= */}

      <PassengerConcourse />

    </div>
  );
};

export default StationBuilding;