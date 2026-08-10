import classes from "./StationBuilding.module.css";

import TicketHall from "./TicketHall";
import WaitingHall from "./WaitingHall";
import StationOffice from "./StationOffice";
import Shops from "./Shops";
import PassengerConcourse from "./PassengerConcourse";

const StationBuilding = () => {
  return (
    <div  className={classes.wrapper}  >

      {/* Upper Building */}
      <div className={classes.building}>

        <TicketHall />

        <WaitingHall />

        <StationOffice />

        <Shops />

      </div>

      {/* Passenger Concourse */}
      <PassengerConcourse />

    </div>
  );
};

export default StationBuilding;

