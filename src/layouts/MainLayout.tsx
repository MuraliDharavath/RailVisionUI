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
        breakpoint: "xs",

        collapsed: {
          mobile: !opened,
          desktop: !opened,
        },
      }}

      padding={0}
    >

      {/* ================= NAVBAR ================= */}

      <AppShell.Header
        style={{
          zIndex: 9999,
        }}
      >
        <Navbar
          opened={opened}
          toggle={toggle}
        />
      </AppShell.Header>


      {/* ================= SIDEBAR ================= */}

      <AppShell.Navbar
        style={{
          zIndex: 9998,
        }}
      >
        <Sidebar />
      </AppShell.Navbar>


      {/* ================= MAIN ================= */}

      <AppShell.Main
        style={{
          minHeight: "100vh",
          padding: 0,
          overflowX: "hidden",
        }}
      >
        <StationLayout />
      </AppShell.Main>

    </AppShell>
  );
};

export default MainLayout;