

const portfolioData = {
  personal: {
    name: "Naman Sijwali",
    title: "Data Analyst",
    bio: "Passionate about transforming raw data into actionable insights. Skilled in data visualization, statistical analysis, and creating data-driven solutions.",
    email: "namansijwalisijwalinaman352@gmail.com",  
    phone: "+91 8057236120",         
    location: "India",
    github: "https://github.com/Namansijwali", 
    linkedin: "https://www.linkedin.com/in/naman-sijwali-414155285?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",  
    resume: "/resume.pdf"        
  },

  skills: [
    { name: "Python", level: 85, icon: "🐍" },
    { name: "C Programming", level: 80, icon: "⚡" },
    { name: "Excel", level: 90, icon: "📊" },
    { name: "Power BI", level: 75, icon: "📈" },
    { name: "SQL", level: 70, icon: "🗃️" },
    { name: "Web Scraping", level: 65, icon: "🕷️" },
    { name: "ETL", level: 70, icon: "🔄" },
    { name: "Data Visualization", level: 80, icon: "📊" }
  ],
  
  projects: [
     {
       id: 1,
       title: "ESON ODI CRICKET ANALYSIS (IND VS SA)",
       description: "Created a Power BI dashboard for india vs south africa total odi matches and see stats each player in fielding batting bowling ",
       tech: ["Power BI", "Excel", "WEB SCRAPING"],
    //   link: "#",
    //   image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800"
    },
     {
       id: 2,
       title: "BUS PASS MANAGEMENT SYSTEM (College Project)",
       description: "Developed a web-based application to automate the issuance and management of university bus passes",
       tech: ["Python", "JAVA SCRIPT", "HTML","CSS","DJANGO","WEASYPRINT","MYSQL"],
       //link: "#",
     //  image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800"
    }
  ],

  
  education: [
    {
      degree: "Bachelor of Computer Application",
      institution: "Graphic Era Hill University",
      year: "2022 - 2025",
      details: ["Data Structures", "Database Management", "Computer Application"]
    },
     {
    degree: "12th Standard",
    institution: "Govt Inter College",
    year: "2018",
    board: "Uk Board",
    location: "Halduchaur Haldwani"
  },
  {
    degree: "10th Standard",
    institution: "Khasty Devi Higher Secondary School",
    year: "2016",
    board: "UK Board",
    location:"Halduchaur Haldwani"
  }
  ],

  certifications: [
    {
      name: "The Ultimate Job Ready Data Science Course",
       issuer: "Code With Harry",
       year: "2025"
     }
  ]
};

export default portfolioData;