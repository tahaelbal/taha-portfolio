import logomenara from "../assets/images/logomenara.png";
import logoggconcierge from "../assets/images/ggconcierge.png";
import logomindelec from "../assets/images/logmindelec.png";
import logofrredom from "../assets/images/logofreedom.png";
import logocliniqueerrahma from "../assets/images/logoerrahma .png";
import ppeDetectionImage from "../assets/images/ppe-detection.png";
import droneInspectionImage from "../assets/images/drone-inspection.png";
import smartCommerceImage from "../assets/images/smartcommerce-dashboard.png";
export const projects = [
{
  id: "ppe-detection",
  title: "PPE Detection",
  category: "AI Safety",
  description:
    "A real-time workplace safety system that uses a trained YOLO model to identify people, helmets and vests, then classify and record safety alerts.",
  longDescription:
    "The Python detection pipeline analyzes camera frames, associates helmet and vest detections with people, stabilizes safety statuses across consecutive frames, and saves alert screenshots and logs. A FastAPI service backed by SQLite exposes employee, detection and statistics endpoints for a Next.js dashboard with safety metrics, recent detections and employee management.",
  image: ppeDetectionImage,
  alt: "PPE detection model training results for helmet, vest and head classes",
  stack: ["Python", "YOLO", "OpenCV", "FastAPI", "SQLite", "Next.js", "React", "TypeScript"],
},
{
  id: "autonomous-drone",
  title: "Autonomous Drone Inspection",
  category: "Computer Vision",
  description:
    "An autonomous inspection platform that simulates industrial drone missions and detects structural defects with computer vision.",
  longDescription:
    "Python-based drone navigation and camera processing run in a Webots industrial environment. YOLO detects cracks, leaks, corrosion, material detachment and other defects; confirmed findings are tracked and saved with annotated evidence and flight position in SQLite, where a local React gallery presents inspection captures.",
  image: droneInspectionImage,
  alt: "Autonomous inspection drone flying above industrial facilities",
  github: "https://github.com/Ettayeb03/Autonomous-Drone-Inspection",
  stack: ["Python", "YOLO", "OpenCV", "Webots", "SQLite", "React"],
},
{
  id: "smartcommerce",
  title: "SmartCommerce",
  category: "Commerce Analytics",
  description:
    "A local decision-support platform for online retail, combining sales analytics, customer insights, demand forecasts and live operations monitoring.",
  longDescription:
    "The platform processes retail data with Spark RDDs, DataFrames, Spark SQL and Structured Streaming. PySpark MLlib supports customer segmentation, recommendations and demand forecasting, while a Scala GraphX module analyzes co-purchases and PageRank. Streamlit dashboards surface sales, alerts and live monitoring, with Parquet storage and PostgreSQL or SQLite support.",
  image: smartCommerceImage,
  alt: "SmartCommerce dashboard showing retail sales, support metrics and visitor locations",
  stack: ["Python", "PySpark", "MLlib", "Structured Streaming", "Scala GraphX", "Streamlit", "PostgreSQL", "Parquet"],
},
  {
  id: "ggconcierge",
  title: "Golden Gate Concierge",
  description:
    "A luxury concierge platform connecting clients with private chauffeurs, fine dining, exclusive spas, premium car rentals and tailor-made experiences.",
  longDescription:
    "A responsive web experience developed with Next.js, Tailwind CSS and Prisma with an administration dashboard.",
  image: logoggconcierge,
  alt: "Golden Gate Concierge website screenshot",
  link: "https://ggateconcierge.com/fr",
  stack: ["Next.js", "Tailwind", "Prisma"],
},
  {
  id: "menara-mall",
  title: "Menara Mall",

  description:
    "A digital destination bringing together shopping, restaurants, cafés, entertainment and Moroccan culture.",

  longDescription:
    "A responsive web experience developed with Next.js, Tailwind CSS and Prisma with an administration dashboard.",

  image: logomenara,

  alt: "Menara Mall website screenshot",

  link: "https://www.menaramall.com/",

  stack: ["Next.js", "Tailwind", "Prisma"],
},
  // {
  //   id: "myrent",
  //   title: "MyRent",
  //   description:
  //     "Complete vehicle rental management platform for managing vehicles, customers and reservations.",
  //   longDescription:
  //     "A .NET application with administration features, rental management, payments and database integration.",
  //   alt: "MyRent vehicle rental platform screenshot",
  //   stack: [".NET", "C#", "SQL Server", "Entity Framework"],
  // },
  {
  id: "mindelec",
  title: "MINDELEC",
  category: "Solar Energy",
  description:
    "A professional digital platform presenting solar energy solutions, electrical equipment, engineering services, installation, maintenance and customized photovoltaic projects.",
  image: logomindelec,
  alt: "MINDELEC solar energy website",
  link: "https://www.mindelec.ma/",
  stack: ["HTML", "CSS", "JavaScript"],
},

{
  id: "freedom",
  title: "FREEDOM HORSERIDE",
  category: "Equestrian",
  description:
    "A modern digital platform dedicated to horse riding, presenting equestrian activities, services and experiences through an engaging online experience.",
  image: logofrredom,
  alt: "Freedom Horseride website",
  link: "https://freedom-horseride.vercel.app/",
  stack: ["HTML", "CSS", "JavaScript"],
},

{
  id: "clinique-errahma",
  title: "CLINIQUE ERRAHMA",
  category: "Healthcare",
  description:
    "A healthcare platform presenting medical specialties, hospital services, emergency care, radiology, nuclear medicine and online appointment requests.",
  image: logocliniqueerrahma,
  alt: "Clinique Errahma healthcare website",
  link: "https://errahma.vercel.app/",
  stack: ["HTML", "CSS", "JavaScript", "PHP"],
},
];