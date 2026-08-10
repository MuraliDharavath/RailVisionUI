import { AppShell } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import Navbar from "../components/layout/Navbar/Navbar";
import Sidebar from "../components/layout/Sidebar";
import StationLayout from "../components/station/StationLayout";

import { useCameraSimulation } from "../hooks/useCameraSimulation";

const MainLayout = () => {
  // Camera data simulation
  useCameraSimulation();

  // Sidebar state for tablet/mobile
  const [opened, { toggle }] = useDisclosure(false);

  return (
    <AppShell
      /* =====================================================
         NAVBAR
      ===================================================== */

      header={{
        height: 70,
      }}

      /* =====================================================
         SIDEBAR
      ===================================================== */

      navbar={{
        width: 260,

        // Desktop: sidebar visible
        // Below lg: sidebar becomes collapsible
        breakpoint: "lg",

        collapsed: {
          mobile: !opened,
          desktop: false,
        },
      }}

      padding={0}

      styles={{
        root: {
          height: "100vh",
          overflow: "hidden",
        },

        /* ================= MAIN ================= */

        main: {
          height: "calc(100vh - 70px)",
          minHeight: 0,

          padding: 0,

          overflowY: "auto",
          overflowX: "hidden",

          boxSizing: "border-box",
        },

        /* ================= SIDEBAR ================= */

        navbar: {
          height: "calc(100vh - 70px)",

          overflow: "hidden",

          zIndex: 9998,
        },
      }}
    >

      {/* =====================================================
          HEADER / NAVBAR
      ===================================================== */}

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


      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <AppShell.Navbar>
        <Sidebar />
      </AppShell.Navbar>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <AppShell.Main>
        <StationLayout />
      </AppShell.Main>

    </AppShell>
  );
};

export default MainLayout;