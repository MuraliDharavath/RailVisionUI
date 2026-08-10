import {
  Stack,
  UnstyledButton,
  Group,
  Text,
  Tooltip,
} from "@mantine/core";

import {
  FaTachometerAlt,
  FaMapMarkedAlt,
  FaVideo,
  FaChartBar,
  FaFileAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import "./Sidebar.css";

const menuItems = [
  {
    icon: <FaTachometerAlt />,
    label: "Dashboard",
    active: true,
    target: "dashboard",
  },
  {
    icon: <FaMapMarkedAlt />,
    label: "Station Map",
    target: "station-map",
  },
  {
    icon: <FaVideo />,
    label: "Live Camera",
    target: "live-cameras",
  },
  {
    icon: <FaChartBar />,
    label: "Analytics",
    target: "analytics",
  },
  {
    icon: <FaFileAlt />,
    label: "Reports",
    target: "reports",
  },
];

function Sidebar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside>

      {/* ================= SIDEBAR MENU ================= */}

      <Stack gap="sm" className="menu">

        {menuItems.map((item) => (
          <Tooltip
            key={item.label}
            label={item.label}
            position="right"
            disabled={window.innerWidth > 768}
          >
            <UnstyledButton
              className={`menu-item ${
                item.active ? "active" : ""
              }`}
              onClick={() => scrollToSection(item.target)}
            >
              <Group gap="md" wrap="nowrap">

                {/* Icon */}
                {item.icon}

                {/* Text */}
                <Text className="menu-text">
                  {item.label}
                </Text>

              </Group>
            </UnstyledButton>
          </Tooltip>
        ))}

      </Stack>

      {/* ================= LOGOUT ================= */}

      <UnstyledButton className="logout">

        <Group gap="md" wrap="nowrap">

          <FaSignOutAlt />

          <Text className="menu-text">
            Logout
          </Text>

        </Group>

      </UnstyledButton>

    </aside>
  );
}

export default Sidebar;