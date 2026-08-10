export interface CameraData {
  id: number;
  name: string;
  platform: string;
  peopleCount: number;
  density: "Low" | "Medium" | "High";
  motion: "Static" | "Moving";
  risk: "Low" | "Medium" | "High";
  status: "Online" | "Offline";

  x: string;
  y: string;
}

export const cameras: CameraData[] = [

  {
    id:1,   
    name:"CAM-01",
    platform:"Ticket Counter",
    peopleCount:44,
    density:"Medium",
    motion:"Moving",
    risk:"Low",
    status:"Online",
    x:"82%",
    y:"4%"
  }, 
  {
    id:2,
    name:"CAM-02",
    platform:"Waiting Area",
    peopleCount:72,
    density:"High",
    motion:"Moving",
    risk:"High",
    status:"Online",
    x:"10%",
    y:"17%"
  }, 
  {
    id:3,
    name:"CAM-03",
    platform:"Office",
    peopleCount:18,
    density:"Low",
    motion:"Static",
    risk:"Low",
    status:"Online",
    x:"55%",
    y:"4%"
  },
  {
    id:4,
    name:"CAM-04",
    platform:"Shops Area",
    peopleCount:25,
    density:"Low",
    motion:"Static",
    risk:"Low",
    status:"Online",
    x:"85%",
    y:"17%"
  },
  {
    id:5,
    name:"CAM-05",
    platform:"Platform 1",
    peopleCount:40,
    density:"Medium",
    motion:"Moving",
    risk:"Medium",
    status:"Online",
    x:"10%",
    y:"31%"
  }, 
  {
    id:6,
    name:"CAM-06",
    platform:"FOB - 1",
    peopleCount:21,
    density:"Low",
    motion:"Static",
    risk:"Low",
    status:"Online",
    x:"85%",
    y:"31%"
  }, 
  {
    id:7,
    name:"CAM-07",
    platform:"Platform 2 & 3",
    peopleCount:62,
    density:"High",
    motion:"Moving",
    risk:"High",
    status:"Online",
    x:"10%",
    y:"45%"
  }, 
  {
    id:8,
    name:"CAM-08",
    platform:"Platform 2 & 3",
    peopleCount:38,
    density:"Medium",
    motion:"Moving",
    risk:"Medium",
    status:"Online",
    x:"85%",
    y:"45%"
  },
  {
    id:9,
    name:"CAM-09",
    platform:"FOB - 2",
    peopleCount:58,
    density:"Medium",
    motion:"Moving",
    risk:"Medium",
    status:"Online",
    x:"10%",
    y:"60%"
  },
  {
    id:10,
    name:"CAM-10",
    platform:"Platform 4 & 5",
    peopleCount:29,
    density:"Low",
    motion:"Static",
    risk:"Low",
    status:"Online",
    x:"85%",
    y:"60%"
  }, 
  {
    id:11,
    name:"CAM-11",
    platform:"Platform 6 & 7",
    peopleCount:46,
    density:"Medium",
    motion:"Moving",
    risk:"Medium",
    status:"Online",
    x:"10%",
    y:"74%"
  },  
  {
    id:12,
    name:"CAM-12",
    platform:"Platform 6 & 7",
    peopleCount:17,
    density:"Low",
    motion:"Static",
    risk:"Low",
    status:"Online",
    x:"85%",
    y:"74%"
   },   
  {
    id:13,
    name:"CAM-13",
    platform:"Platform 8 & 9",
    peopleCount:35,
    density:"Medium",
    motion:"Moving",
    risk:"Medium",
    status:"Online",
    x:"25%",
    y:"89%"
  },  
  {
    id:14,
    name:"CAM-14",
    platform:"Platform 8 & 9 ",
    peopleCount:28,
    density:"Low",
    motion:"Static",
    risk:"Low",
    status:"Online",
    x:"70%",
    y:"89%"
  }, 
  {
    id:15,
    name:"CAM-15",
    platform:"FOB - 3",
    peopleCount:12,
    density:"Low",
    motion:"Moving",
    risk:"Low",
    status:"Online",
    x:"29%",
    y:"40%"
  },
  {
    id:16,
    name:"CAM-16",
    platform:"Platform 10",
    peopleCount:24,
    density:"Medium",
    motion:"Moving",
    risk:"Medium",
    status:"Online",
    x:"54%",
    y:"40%"
  },  
  {
  id: 17,
  name: "CAM-17",
  platform: "Waiting Hall 2",
  peopleCount: 35,
  density: "Medium",
  motion: "Moving",
  risk: "Low",
  status: "Online",
  x: "20%",
  y: "20%",
},
{
  id: 18,
  name: "CAM-18",
  platform: "Ticket Counter 2",
  peopleCount: 28,
  density: "Low",
  motion: "Moving",
  risk: "Low",
  status: "Online",
  x: "50%",
  y: "20%",
},
{
  id: 19,
  name: "CAM-19",
  platform: "Exit Gate 1",
  peopleCount: 42,
  density: "Medium",
  motion: "Moving",
  risk: "Medium",
  status: "Online",
  x: "80%",
  y: "20%",
}
];

