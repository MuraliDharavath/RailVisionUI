import { Group } from "@mantine/core";
import { useCameraContext } from "../../../context/CameraProvider";
import KPICard from "../KPICard/KPICard";
import classes from "./KPISection.module.css";
import {
    FaVideo,
    FaUsers,
    FaExclamationTriangle,
    FaChartLine,
} from "react-icons/fa";

const KPISection = () => {
    const { cameras } = useCameraContext();
    const totalCameras = cameras.length;
    const onlineCameras = cameras.filter(
        camera => camera.status === "Online"
    ).length;
    const totalPeople = cameras.reduce(
        (sum, camera) => sum + camera.peopleCount,
        0
    );
    const alerts = cameras.filter(
        camera => camera.risk === "High"
    ).length;
    const high = cameras.filter(
        camera => camera.density === "High"
    ).length;
    const medium = cameras.filter(
        camera => camera.density === "Medium"
    ).length;
    let stationDensity = "Low";
    if (high >= 3) {
        stationDensity = "High";
    } else if (medium >= 5) {
        stationDensity = "Medium";
    }
    return (
          
<div  style={{ marginBottom: "14px" }}>

       <Group 
       grow
       wrap="nowrap"
       gap="md"
       className={classes.kpiSection}
  >



  <KPICard
    title="Camera Online"
    value={`${onlineCameras}/${totalCameras}`}
    icon={<FaVideo className={classes.kpiIcon} />}
    color="blue"
/>

<KPICard
    title="People Count"
    value={totalPeople}
    icon={<FaUsers className={classes.kpiIcon} />}
    color="indigo"
/>

<KPICard
    title="Crowd Density"
    value={stationDensity}
    icon={<FaChartLine className={classes.kpiIcon} />}
    color={
        stationDensity === "High"
            ? "red"
            : stationDensity === "Medium"
            ? "yellow"
            : "green"
    }
/>

<KPICard
    title="Active Alerts"
    value={alerts}
    icon={<FaExclamationTriangle className={classes.kpiIcon} />}
    color="red"
/>


</Group>
</div>  
    );
};
export default KPISection;