const Experience = [
  {
    id: 1,
    title: "Web Developer",
    company: "Toshconsult Technologies Inc.",
    url: null,
    startDate: "April 2023",
    endDate: "October 2023",
    tasks: [
      {
        id: 1,
        details:
          "Developed responsive web applications using React, HTML5, CSS3, and JavaScript",
      },
      {
        id: 2,
        details:
          "Standardised UI components using Bootstrap and Tailwind CSS",
      },
      {
        id: 3,
        details:
          "Collaborated with designers and backend developers on web application delivery",
      },
      {
        id: 4,
        details:
          "Implemented version control best practices using Git and GitHub for seamless code management",
      },
    ],
    contract: "Full-time",
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "MSME Ecosystem Ltd",
    url: "https://msmes.io/",
    startDate: "July 2023",
    endDate: "July 2024",
    tasks: [
      {
        id: 1,
        details:
          "Developed a company documentation website using Next.js and Tailwind CSS",
      },
      {
        id: 2,
        details:
          "Built a reusable component library for consistent interface development",
      },
      {
        id: 3,
        details:
          "Integrated RESTful APIs in collaboration with the backend team",
      },
      {
        id: 4,
        details:
          "Worked on website performance through code splitting and caching",
      },
      {
        id: 5,
        details:
          "Contributed to testing and code reviews",
      },
    ],
    contract: "Full-time",
  },
  {
    id: 3,
    title: "Chief Engineer",
    company: "AiNameIt",
    url: null,
    startDate: "May 2024",
    endDate: "January 2025",
    tasks: [
      {
        id: 1,
        details:
          "Architected AI-powered SaaS platform using Next.js, React, TypeScript, and OpenAI API",
      },
      {
        id: 2,
        details:
          "Integrated AI capabilities into the product using the OpenAI API",
      },
      {
        id: 3,
        details:
          "Implemented responsive interfaces with Tailwind CSS",
      },
      {
        id: 4,
        details:
          "Contributed to digital marketing strategy and product discovery",
      },
      {
        id: 5,
        details:
          "Drove product roadmap and technical architecture decisions for scalable growth",
      },
      {
        id: 6,
        details:
          "Led development sprints and coordinated with design team for feature implementation",
      },
    ],
    contract: "Full-time",
  },
];

export default Experience;

Experience.unshift({id:6,title:'Freelance Frontend Engineer',company:'Freelancing',url:null,startDate:'2024',endDate:'Present',tasks:[{id:1,details:'Build premium React, Next.js and TypeScript products for founders, agencies and product teams'},{id:2,details:'Ship SaaS and fintech dashboards, AI product interfaces, marketing sites and documentation experiences'},{id:3,details:'Improve performance, SEO, accessibility and conversion through frontend architecture and reusable component systems'}],contract:'Freelance'});
