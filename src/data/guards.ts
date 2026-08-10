export interface GuardData {
  id: number;
  name: string;
  guardId: string;
  platform: string;
  status: string;
  shift: string;

  start: number;
  end: number;
  speed: number;

  // New properties
  minWait: number;
  maxWait: number;
}

export const guards: GuardData[] = [
  {
    id: 1,
    name: "Ravi Kumar",
    guardId: "GRD-101",
    platform: "Platform 1",
    status: "On Patrol",
    shift: "Morning",

    start: 140,
    end: 650,
    speed: 0.6,

    minWait: 3000,
    maxWait: 7000,
  },

  {
    id: 2,
    name: "Suresh Naik",
    guardId: "GRD-102",
    platform: "Platform 2 & 3",
    status: "On Patrol",
    shift: "Morning",

    start: 60,
    end: 650,
    speed: 1,

    minWait: 4000,
    maxWait: 8000,
  },

  {
    id: 3,
    name: "Mahesh Reddy",
    guardId: "GRD-103",
    platform: "Platform 4 & 5",
    status: "Monitoring",
    shift: "Morning",

    start: 250,
    end: 650,
    speed: 1.2,

    minWait: 2500,
    maxWait: 6000,
  },

  {
    id: 4,
    name: "Kiran Singh",
    guardId: "GRD-104",
    platform: "Platform 6 & 7",
    status: "On Patrol",
    shift: "Morning",

    start: 100,
    end: 650,
    speed: 1.3,

    minWait: 3500,
    maxWait: 6500,
  },

  {
    id: 5,
    name: "Ajay Kumar",
    guardId: "GRD-105",
    platform: "Platform 8 & 9",
    status: "Monitoring",
    shift: "Morning",

    start: 180,
    end: 650,
    speed: 0.5,

    minWait: 5000,
    maxWait: 9000,
  },

  {
    id: 6,
    name: "Prakash",
    guardId: "GRD-106",
    platform: "Platform 10",
    status: "On Patrol",
    shift: "Morning",

    start: 90,
    end: 650,
    speed: 1.4,

    minWait: 3000,
    maxWait: 5500,
  },
];