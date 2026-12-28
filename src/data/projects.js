import logomenara from "../assets/images/logomenara.png";
import logoggconcierge from "../assets/images/ggconcierge.png";
import logomindelec from "../assets/images/logmindelec.png";
import logofrredom from "../assets/images/logofreedom.png";
import logocliniqueerrahma from "../assets/images/logoerrahma .png";
export const projects = [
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