export const links = {
  contactEmail: "shafi.skmd7@gmail.com",
  sourceCode: "https://github.com/Shafiskmd",
};

export const navLinks = [
  {
    id: 1,
    name: "Home",
    href: "#",
  },
  {
    id: 2,
    name: "About",
    href: "#about",
  },
  {
    id: 3,
    name: "Work",
    href: "#work",
  },
  {
    id: 4,
    name: "Contact",
    href: "#contact",
  },
] as const;

export const clientReviews = [
  {
    id: 1,
    name: "Emily Johnson",
    position: "Marketing Director at GreenLeaf",
    img: "/assets/review1.png",
    review:
      "Working with Shafi was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
  },
  {
    id: 2,
    name: "Mark Rogers",
    position: "Founder of TechGear Shop",
    img: "/assets/review2.png",
    review:
      "Shafi's expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He's a true professional! Fantastic work.",
  },
  {
    id: 3,
    name: "John Dohsas",
    position: "Project Manager at UrbanTech ",
    img: "/assets/review3.png",
    review:
      "I can't say enough good things about Shafi. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
  },
  {
    id: 4,
    name: "Ether Smith",
    position: "CEO of BrightStar Enterprises",
    img: "/assets/review4.png",
    review:
      "Shafi was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.",
  },
] as const;

export const myProjects = [
  {
    title: "Android Text Recognition",
    desc: "An Android application that extracts text from images and PDFs using OCR techniques, enabling on-device digitization of textual content for seamless document processing.",
    subdesc:
      "Built with Java, ML Kit, Android Studio, and Firebase, the app leverages machine learning for accurate text extraction and cloud-based storage.",
    href: "https://www.example.com",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/project-logo1.png",
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      {
        id: 1,
        name: "Java",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "ML Kit",
        path: "/assets/tailwindcss.png",
      },
      {
        id: 3,
        name: "Android Studio",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "Firebase",
        path: "/assets/framer.png",
      },
    ],
  },
  {
    title: "Blood Tracker Application",
    desc: "A real-time notification system connecting hospitals with nearby blood donors, improving emergency response through automated blood group matching and instant alerts.",
    subdesc:
      "Built with Android Studio, Firebase, and Firebase Cloud Messaging (FCM), the app enables rapid donor-hospital coordination during critical situations.",
    href: "https://www.example.com",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/project-logo2.png",
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "Android Studio",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "Firebase",
        path: "/assets/tailwindcss.png",
      },
      {
        id: 3,
        name: "FCM",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "Java",
        path: "/assets/framer.png",
      },
    ],
  },
  {
    title: "TourARism - Augmented Reality Travel",
    desc: "An augmented reality Android application that enhances user interaction with tourist locations through contextual digital overlays, bringing historical and cultural information to life.",
    subdesc:
      "Built with Android Studio and AR frameworks, TourARism provides immersive location-based experiences that blend the physical and digital worlds.",
    href: "https://www.example.com",
    texture: "/textures/project/project3.mp4",
    logo: "/assets/project-logo3.png",
    logoStyle: {
      backgroundColor: "#60f5a1",
      background:
        "linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(208, 213, 221, 1)",
      boxShadow: "0px 0px 60px 0px rgba(35, 131, 96, 0.3)",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      {
        id: 1,
        name: "Android Studio",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "AR Core",
        path: "/assets/tailwindcss.png",
      },
      {
        id: 3,
        name: "Java",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "Firebase",
        path: "/assets/framer.png",
      },
    ],
  },
  {
    title: "Facial Recognition System",
    desc: "A face detection and recognition system using OpenCV and LBPH algorithms for image and live camera inputs, deployed as an automated attendance tracking system.",
    subdesc:
      "Built with Python and OpenCV, the system provides real-time facial recognition with high accuracy for streamlined attendance management.",
    href: "https://www.example.com",
    texture: "/textures/project/project4.mp4",
    logo: "/assets/project-logo4.png",
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      {
        id: 1,
        name: "Python",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "OpenCV",
        path: "/assets/tailwindcss.png",
      },
      {
        id: 3,
        name: "LBPH",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "NumPy",
        path: "/assets/framer.png",
      },
    ],
  },
  {
    title: "Online Blood Bank Management System",
    desc: "A web-based platform to manage blood bank inventories and requests, streamlining donor and recipient coordination with real-time availability tracking.",
    subdesc:
      "Built with HTML, CSS, JavaScript, and MySQL, the system provides an intuitive interface for managing blood donations, inventory, and emergency requests.",
    href: "https://www.example.com",
    texture: "/textures/project/project5.mp4",
    logo: "/assets/project-logo5.png",
    logoStyle: {
      backgroundColor: "#1C1A43",
      border: "0.2px solid #252262",
      boxShadow: "0px 0px 60px 0px #635BFF4D",
    },
    spotlight: "/assets/spotlight5.png",
    tags: [
      {
        id: 1,
        name: "JavaScript",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "HTML/CSS",
        path: "/assets/tailwindcss.png",
      },
      {
        id: 3,
        name: "MySQL",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "Node.js",
        path: "/assets/framer.png",
      },
    ],
  },
] as const;

export const workExperiences = [
  {
    id: 1,
    name: "Global Applications",
    pos: "Software Developer",
    duration: "May 2024 - Present",
    title:
      "Designed and delivered a multi-level Bill of Materials cost calculation engine in Python, JavaScript, and SQL. Built REST & GraphQL APIs, integrated with Dell Boomi and Shopify, and automated CI/CD pipelines.",
    icon: "/assets/framer.svg",
    skills: ["Python", "JavaScript", "SQL", "REST API", "GraphQL", "Dell Boomi", "Shopify", "CI/CD"],
  },
  {
    id: 2,
    name: "Redshift Innovations",
    pos: "Full Stack Developer",
    duration: "Aug 2021 - Jan 2023",
    title:
      "Led development of a Java-based data migration tool, engineered scalable ETL pipelines with Apache Spark processing 30GB+ daily data, and deployed microservices on Kubernetes with Spring Boot.",
    icon: "/assets/figma.svg",
    skills: ["Java", "ETL", "Apache Spark", "Kubernetes", "Spring Boot", "Microservices"],
  },
  {
    id: 3,
    name: "Cyrus Groups",
    pos: "Software Developer",
    duration: "Apr 2020 - Aug 2021",
    title:
      "Built distributed microservices using Spring Boot, Docker, and Kubernetes. Implemented CI/CD pipelines with Jenkins and GitHub Actions, reducing manual deployment effort by 40%.",
    icon: "/assets/notion.svg",
    skills: ["Spring Boot", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "CI/CD", "Microservices"],
  },
] as const;

export const educationData = [
  {
    id: 1,
    institution: "University at Buffalo, SUNY",
    degree: "Master of Science in Data Science",
    duration: "Aug 2023 - Dec 2024",
    icon: "/assets/education-cap.svg",
    coursework: [
      "Machine Learning",
      "Data Mining",
      "Statistical Learning",
      "Deep Learning",
      "Database Systems",
      "Algorithms",
    ],
  },
  {
    id: 2,
    institution: "Sreenidhi Institute of Science and Technology",
    degree: "Bachelor of Technology in CSE",
    duration: "Aug 2017 - May 2021",
    icon: "/assets/education-book.svg",
    coursework: [
      "Data Structures",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
      "Software Engineering",
      "OOP",
    ],
  },
] as const;

export const socialLinks = [
  {
    name: "GitHub",
    icon: "/assets/github.svg",
    url: "https://github.com/Shafiskmd",
  },
  {
    name: "LinkedIn",
    icon: "/assets/linkedin.svg",
    url: "https://www.linkedin.com/in/mohammadshafishaik/",
  },
] as const;
