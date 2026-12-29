import ChatApp from "./assets/projects/ChatApp.png";
import DevHub from "./assets/projects/DevHub.png";
import RoadMapr from "./assets/projects/RoadMapr.png";
import ECommerce from "./assets/projects/E-Commerce.png";
import LMS from "./assets/projects/LMS.png";

import IBM_DEVOPS from "./assets/certificates/IBM_DEVOPS.pdf";
import IBM_CLOUD_COMPUTING from "./assets/certificates/IBM_CLOUD_COMPUTING.pdf";
import NPTEL_COMPETITIVE_PROGRAMMING from "./assets/certificates/NPTEL_COMPETITIVE_PROGRAMMING.pdf";
import NPTEL_LLM from "./assets/certificates/NPTEL_LLM.pdf";
import JDBC from "./assets/certificates/JDBC.pdf";
import GERMAN_LANGUAGE from "./assets/certificates/GERMAN_LANGUAGE.pdf";

export const HERO_CONTENT = `I enjoy exploring how software works under the hood, keeping up with the latest in tech, and getting hands-on with new tools and ideas that spark's me up.`;
export const EDUCATION = {
  institution: "Shiv Nadar University",
  location: "Chennai, India",
  degree: "B.Tech Computer Science and Engineering (IoT)",
  duration: "2023 – 2027",
};

export const ABOUT_PARAGRAPH = [
  `I'm a CSE undergraduate at Shiv Nadar University, Chennai, with a strong interest in backend engineering, distributed systems, and applied AI.`,

  `Across my projects, I work on backend engineering, distributed systems, and applied AI, building everything from event-driven platforms and distributed storage to RAG pipelines, AI-powered development tools, and full-stack web applications.`,

  `Looking forward to experiment with new technologies and open to collaborate with others to build meaningful products and tackle challenging engineering problems.`

];

export const EXPERIENCE = [
  {
    company: "Hypertangent Technologies",
    location: "Chennai, India",
    role: "Machine Learning Intern",
    duration: "June 2026 – September 2026",
    technologies: ["Python", "ROS 2", "Gazebo", "Gymnasium", "PPO", "Stable-Baselines3"],
    highlights: [
      "Addressed autonomous rover navigation by developing RL environments using Python, ROS 2, Gazebo, and Gymnasium for simulated navigation and alignment tasks.",
      "Designed observation, control, and reward interfaces for PPO training across navigation and alignment scenarios, including sensor processing, state representation, and task-specific reward design.",
      "Built and evaluated PPO policies with Stable-Baselines3 for rover navigation and alignment in simulation.",
    ],
  },
];

export const RESEARCH = [
  {
    title: "PUF-KeySNN – Federated Intrusion Detection for Connected Vehicles",
    institution: "Shiv Nadar University, Chennai",
    status: "Ongoing Research",
    technologies: [
      "Federated Learning",
      "CNN/SNN",
      "Flower",
      "Spring Boot",
      "Python",
      "Cryptography",
      "Differential Privacy",
    ],
    github: "https://github.com/Vedant-Pophali/capstone-2027",
    highlights: [
        "The project explores a combination of CNNs and SNNs to detect malicious activity in vehicle networks, with federated learning allowing vehicles to improve a shared model without sharing their raw CAN data.",
        "A key part of my work is securing communication between vehicles and the cloud, using PUF-based key generation, AES-256-GCM, and other cryptographic techniques to protect model updates.",
        "I'm also working on protecting shared model updates through differential privacy and Top-K sparsification, while using Flower SecAgg+ to keep individual vehicle contributions private during aggregation.",
        "On the cloud side, the system uses Spring Boot and Python-based Flower services to coordinate training across vehicles, manage federated jobs, and keep track of model versions and artifacts."
    ],
  },
];

export const PROJECTS = [
  {
    title: "Polaris – Edge Device Orchestration Platform",
    featured: true,
    category: "Distributed Systems",
    description:
      "A multi-tenant, event-driven control plane for telemetry, digital twins, and durable task orchestration across 1,000 concurrent devices.",
    highlights: [
      "Addressed route planning over 690K+ OSM nodes and 1.44M directed edges using A* and KD-tree lookup.",
      "Optimized fleet-scale location discovery with H3 and STR R-trees, achieving 2.5K+ queries/sec across 5K devices and 2.1× higher throughput than linear scan.",
      "Ensured reliable replay and ordering via at-least-once delivery, idempotent consumers, and outbox pattern.",
    ],
    technologies: ["Go", "Kafka", "Redis", "PostgreSQL", "WebSockets", "Docker"],
    github: "https://github.com/Akashpg-M/Polaris",
  },
  {
    title: "Fault-Tolerant Distributed Key-Value Store",
    featured: true,
    category: "Distributed Systems",
    description:
      "A Go-based distributed systems framework with gRPC-based Raft consensus for fault-tolerant coordination across nodes.",
    highlights: [
      "Implemented a Go-based distributed systems framework with gRPC-based Raft consensus for fault-tolerant coordination across nodes.",
      "Developed an adapter-based Write-Ahead Log (WAL) for persistent state management and recovery.",
      "Built a strongly consistent distributed key-value store with distributed locking and asynchronous Chandy-Lamport global snapshots.",
    ],
    technologies: ["Go", "gRPC", "Raft", "WAL", "Distributed Locking"],
    github: "https://github.com/Akashpg-M/Distributed_Systems"
  },
  {
    title: "ArchSync – Architecture to Code Platform",
    featured: true,
    category: "AI Engineering",
    description:
      "An architecture-to-code compiler and bidirectional sync platform that turns visual designs into Go, Node.js, and Python microservices.",
    highlights: [
      "Built an Architecture-to-Code Compiler with automated compiler-error fixes across 3 attempts.",
      "Developed an AI Code Generation Pipeline using Gemini, Jina AI RAG, and Prisma for context-aware code generation.",
      "Implemented Bidirectional Architecture Sync using Go AST, fsnotify, and WebSockets to sync code and design.",
      "Built a Git-Based AI Review Workflow with isolated branches, Monaco diffs, and dependency impact analysis.",
    ],
    technologies: ["Go", "React", "Gemini", "Jina AI", "PostgreSQL"],
    github: "https://github.com/Akashpg-M/ArchSync",
  },
  {
    title: "Multi-Index RAG Platform",
    featured: true,
    category: "AI Engineering",
    description:
      "A hybrid retrieval-augmented generation platform combining dense vector, BM25, and knowledge-graph retrieval for citation-backed answers.",
    highlights: [
      "Combined dense vector, BM25, and knowledge-graph retrieval with RRF fusion and cross-encoder reranking, filtered by the active publication snapshot.",
      "Built LLM query processing with rewriting, HyDE, and knowledge-graph extraction for citation-backed answers.",
      "Implemented AWS document ingestion with S3 → SQS, idempotency, leases, retries, and DLQs.",
    ],
    technologies: ["Python", "FastAPI", "Qdrant", "PostgreSQL", "Redis", "AWS"],
    github: "https://github.com/Akashpg-M/RAG-System",
  },
  {
    title: "Developer Hub",
    image: DevHub,
    description:
      "A community-driven platform for developers to form groups, collaborate on projects, and manage tasks.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Zustand"],
    github: "https://github.com/Akashpg-M/Developer_Hub",
    link: "https://developerhub-app.onrender.com",
  },
  {
    title: "roadmapr",
    image: RoadMapr,
    description:
      "An AI-powered project planning tool that helps users create personalized roadmaps based on tasks, deadlines, and productivity pace.",
    technologies: ["Next.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/Akashpg-M/RoadMapr",
  },
  {
    title: "University LMS",
    image: LMS,
    description:
      "A Learning Management System supporting course creation, assignment management, student tracking, and role-based dashboards for students, instructors, and admins.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    github: "https://github.com/Akashpg-M/University_Management_System-LMS-",
    link: "",
  },
  {
    title: "Real-Time Chat App",
    image: ChatApp,
    description:
      "A real-time chat application built with the MERN stack and Socket.io for instant messaging, user authentication, chat rooms, and Zustand state management.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Zustand"],
    github: "https://github.com/Akashpg-M/Real_Time_Chat_Application",
    link: "https://chat-app-a79m.onrender.com",
  },
  {
    title: "E-Commerce Platform",
    image: ECommerce,
    description:
      "A full-stack e-commerce platform with product catalog, shopping cart, user authentication, and payment processing.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Zustand"],
    github: "https://github.com/Akashpg-M/E-Commerce",
    link: "https://e-commerce-app-s82w.onrender.com",
  },
];

export const Certificates = [
  {
    title: "Stanford – Supervised & Unsupervised Learning ML",
    provider: "Stanford / Coursera (Andrew Ng)",
    description:
      "Regression, classification, feature engineering, regularization, clustering, anomaly detection, recommender systems, and reinforcement learning.",
    links: [
      {
        label: "Supervised Learning",
        href: "https://github.com/Akashpg-M/Certificates/blob/main/AI_ML_DL/AndreyNG_Course/SupervisedLearning%20linear%20reg.pdf",
      },
      {
        label: "Unsupervised Learning",
        href: "https://github.com/Akashpg-M/Certificates/blob/main/AI_ML_DL/AndreyNG_Course/Coursera%20ML-2.pdf",
      },
    ],
  },
  {
    title: "AI Engineering",
    provider: "Certification",
    description:
      "Covers LLMs, Vector DBs, RAG, Fine-tuning, AI Agents, Function Calling, and Model Evaluation.",
    certificateLink:
      "https://github.com/Akashpg-M/Certificates/blob/main/AI_ML_DL/AI%20Engineering.pdf",
  },
  {
    title: "NPTEL Introduction to Large Language Models (LLMs)",
    provider: "NPTEL",
    description:
      "Covers NLP, statistical models, embeddings, RNNs, attention, transformers, BERT, prompt engineering, RLHF, and RAG.",
    certificateLink: NPTEL_LLM,
  },
  {
    title: "NPTEL Java (98/100)",
    provider: "NPTEL",
    description:
      "Completed NPTEL Programming in Java certification with a score of 98/100.",
    certificateLink:
      "https://github.com/Akashpg-M/Certificates/blob/main/java_certificate.pdf",
  },
  {
    title: "NPTEL Ethical Hacking (84/100)",
    provider: "NPTEL",
    description:
      "Completed NPTEL Ethical Hacking certification with a score of 84/100.",
    certificateLink:
      "https://github.com/Akashpg-M/Certificates/blob/main/Ethical_Hacking_Certificate.pdf",
  },
  {
    title: "NPTEL Getting Started with Competitive Programming",
    provider: "NPTEL",
    description:
      "Advanced problem-solving techniques, algorithmic strategies, and performance optimization for coding contests.",
    certificateLink: NPTEL_COMPETITIVE_PROGRAMMING,
  },
  {
    title: "IBM Introduction to DevOps",
    provider: "IBM / Coursera",
    description:
      "Covers SDLC, Agile-Scrum, CI/CD, microservices, Infrastructure as Code (IaC), and cloud-native practices.",
    certificateLink: IBM_DEVOPS,
  },
  {
    title: "IBM Cloud Computing",
    provider: "IBM / Coursera",
    description:
      "Covers IaaS, serverless, cloud-native practices, cloud security, microservices, and Infrastructure as Code (IaC).",
    certificateLink: IBM_CLOUD_COMPUTING,
  },
  {
    title: "Database Management with Java",
    provider: "Amazon",
    description:
      "Completed the Database Management with Java course, focusing on relational databases, SQL, and Java integration.",
    certificateLink: JDBC,
  },
  {
    title: "AI/ML/Deep Learning Certifications",
    provider: "Infosys Springboard",
    description:
      "A collection of certifications in Introduction to Artificial Intelligence, Machine Learning, and Deep Learning.",
    certificateLink: "https://github.com/Akashpg-M/Certificates/tree/main/AI_ML_DL",
  },
  {
    title: "German Language Certificate - A1",
    provider: "German Institution",
    description: "Earned a certification in German Language – A1 Level.",
    certificateLink: GERMAN_LANGUAGE,
  },
];

export const CONTACT = {
  address: "Chennai, Tamil Nadu, India",
  email: "akash.mur.rr@gmail.com",
  phoneNo: "+91 9841988847",
  phoneHref: "tel:+919841988847",
  linkedin: "https://www.linkedin.com/in/akash-m-50951828a/",
  github: "https://github.com/Akashpg-M",
  leetcode: "https://leetcode.com/u/MAkash_2023/",
  portfolio: "https://akashpg-m.github.io/Portfolio/",
};
