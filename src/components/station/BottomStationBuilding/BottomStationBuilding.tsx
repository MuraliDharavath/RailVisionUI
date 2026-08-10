import classes from "./BottomStationBuilding.module.css";

import WaitingHall from "./WaitingHall";
import TicketCounterHall from "./TicketCounterHall";
import ExitGate from "./ExitGate";

const BottomStationBuilding = () => {

    return (

        <div className={classes.wrapper}>

            <div className={classes.building}>

                <WaitingHall />

                <TicketCounterHall />

                <ExitGate />

            </div>

        </div>

    );

};

export default BottomStationBuilding;