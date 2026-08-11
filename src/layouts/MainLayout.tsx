import { AppShell } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import Navbar from "../components/layout/Navbar/Navbar";
import Sidebar from "../components/layout/Sidebar";
import StationLayout from "../components/station/StationLayout";

import { useCameraSimulation } from "../hooks/useCameraSimulation";

const MainLayout = () => {
  useCameraSimulation();

  const [opened, { toggle }] = useDisclosure(false);

  return (
    <AppShell
      header={{
        height: 70,
      }}

      navbar={{
        width: 260,

        // Required by Mantine
        breakpoint: "xs",

        // Sidebar closed by default on ALL devices
        collapsed: {
          mobile: !opened,
          desktop: !opened,
        },
      }}

      padding={0}

      styles={{
        root: {
          height: "100vh",
          overflow: "hidden",
        },

        main: {
          height: "calc(100vh - 70px)",
          minHeight: 0,

          padding: 0,

          overflowY: "auto",
          overflowX: "hidden",

          boxSizing: "border-box",
        },

        navbar: {
          height: "calc(100vh - 70px)",

          overflow: "hidden",

          zIndex: 9998,
        },
      }}
    >

      {/* ================= NAVBAR ================= */}

      <AppShell.Header
        style={{
          zIndex: 9999,
          overflow: "hidden",
        }}
      >
        <Navbar
          opened={opened}
          toggle={toggle}
        />
      </AppShell.Header>


      {/* ================= SIDEBAR ================= */}

      <AppShell.Navbar>
        <Sidebar />
      </AppShell.Navbar>


      {/* ================= MAIN CONTENT ================= */}

      <AppShell.Main>
        <StationLayout />
      </AppShell.Main>

    </AppShell>
  );
};

export default MainLayout;