window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "MK",
    firstName: "Mamoon",
    lastName: "Khan",
    fullName: "Mamoon Khan",
    role: "Portfolio",
    tagline:
      "Specializing in automated cloud infrastructure provisioning, declarative GitOps continuous delivery, container orchestration, and end-to-end CI/CD pipeline engineering across AWS and Google Cloud Platform (GCP).",
    location: "Srinagar, Jammu & Kashmir, India",
    availability: "Open to Cloud & DevOps Engineer Roles",
    email: "mamoonrashid5656@gmail.com",
    workAuth: "B.Sc. IT (2026) · Remote & Relocation Ready",
    coreFocus: "Terraform IaC · AWS EKS & Argo CD · Multi-Cloud CI/CD",
    links: {
      github: "https://github.com/Mamoonkhan11",
      linkedin: "https://www.linkedin.com/in/mamoonrashid11"
    },
    images: {
      about: "images/workspace-studio.jpg",
      experience: "images/workspace-studio.jpg",
      education: "images/quote-banner.jpg",
      quoteBg: "images/quote-banner.jpg",
      contact: "images/workspace-studio.jpg"
    }
  },

  heroStats: [
    { value: "AWS & GCP", label: "Multi-Cloud Platforms" },
    { value: "3-Repo", label: "Enterprise GitOps Stack" },
    { value: "4 Projects", label: "Cloud, CI/CD & Containers" },
    { value: "5-Tier", label: "Containerized Web Stacks" }
  ],

  about: {
    eyebrow: "Professional Profile",
    title: "Automated cloud infrastructure & declarative GitOps delivery",
    subtitle: "Infrastructure-as-Code, Kubernetes orchestration & quality-gated pipelines",
    paragraphs: [
      "I am a Cloud and DevOps Engineer focused on Infrastructure-as-Code (Terraform), Kubernetes orchestration on AWS EKS, Helm chart packaging, Argo CD reconciliation, and automated quality-gated software delivery across AWS and Google Cloud Platform (GCP).",
      "From modular multi-AZ VPC and EKS provisioning with encrypted S3 remote state to multi-stage container builds, SonarQube quality gates, and automated Helm tag promotion, I build reproducible infrastructure that eliminates configuration drift and manual deployment risk."
    ],
    highlights: [
      "Three-repository enterprise GitOps architecture (Infra, App CI, Helm CD)",
      "Private-subnet network isolation & auto-scaling MIGs on AWS and GCP",
      "Quality-gated CI/CD with SonarQube, Checkstyle, Maven, and immutable ECR tags"
    ]
  },

  skills: {
    title: "DevOps Tooling Stack",
    subtitle: "AWS · GCP · Terraform · Kubernetes · Argo CD · Helm",
    bars: [
      {
        name: "Cloud Platforms (AWS & GCP)",
        level: 92,
        detail: "EKS, EC2, VPC, ALB, ECR, S3, IRSA, GCP MIGs, Cloud SQL, Memorystore"
      },
      {
        name: "Containers & Kubernetes",
        level: 90,
        detail: "AWS EKS, Docker, Docker Compose, HPA, PDB, InitContainers, NetworkPolicies"
      },
      {
        name: "GitOps, IaC & Packaging",
        level: 90,
        detail: "Terraform (S3 Remote State, Drift Detection), Argo CD, Helm, Ansible"
      },
      {
        name: "CI/CD, Security & Observability",
        level: 86,
        detail: "GitHub Actions, Jenkins, AWS CodePipeline, SonarQube, Prometheus, Grafana"
      }
    ],
    tags: [
      "AWS EKS",
      "GCP",
      "Terraform",
      "Argo CD",
      "Helm",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "AWS CodePipeline",
      "AWS CodeBuild",
      "Jenkins",
      "GitLab CI",
      "Ansible",
      "SonarQube",
      "Prometheus",
      "Grafana",
      "cert-manager",
      "Apache Maven",
      "Tomcat 10",
      "Nginx",
      "MySQL",
      "Memcached",
      "RabbitMQ",
      "Linux / Git Bash"
    ]
  },

  capabilities: [
    {
      theme: "amber",
      icon: "layers",
      title: "Infrastructure as Code",
      description:
        "Modular VPC & AWS EKS provisioning with Terraform, encrypted S3 remote state backends, drift detection, and Ansible automation."
    },
    {
      theme: "terracotta",
      icon: "shield",
      title: "GitOps & Kubernetes",
      description:
        "Declarative Argo CD AppProjects with automated pruning & self-healing, JSON-schema-validated Helm charts, HPA, PDB, and AWS ALB Ingress."
    },
    {
      theme: "dark",
      icon: "zap",
      title: "Quality-Gated CI/CD",
      description:
        "Approval-gated GitHub Actions, AWS CodePipeline, Jenkins, SonarQube Quality Gates, Checkstyle, and automated yq manifest promotion."
    },
    {
      theme: "light",
      icon: "cpu",
      title: "Multi-Cloud & Containers",
      description:
        "Multi-stage Docker builds, five-tier Compose stacks, GCP Managed Instance Groups, Cloud SQL, Memorystore, and private subnet isolation."
    }
  ],

  projects: [
    {
      id: "gitops-eks-platform",
      category: "GitOps & Kubernetes",
      year: "Featured",
      featured: true,
      accent: "#E9724C",
      title: "End-to-End GitOps Platform for Multi-Tier Java App on AWS EKS",
      subtitle: "Three-Repository Enterprise GitOps Architecture (GitOps-Vinfra, GitOps-Vapp, GitOps-Vhelm)",
      summary:
        "Provisioned multi-AZ AWS VPC and EKS infrastructure via Terraform, quality-gated Maven & SonarQube CI, immutable ECR image promotion, and declarative Argo CD + Helm delivery.",
      metrics: ["3-Repo GitOps", "AWS EKS + ALB", "SonarQube Gated"],
      stack: [
        "AWS EKS",
        "Terraform",
        "GitHub Actions",
        "Argo CD",
        "Helm",
        "Docker",
        "Amazon ECR",
        "SonarQube",
        "Maven",
        "AWS ALB Controller",
        "EBS CSI",
        "Slack"
      ],
      repoUrl: "https://github.com/Mamoonkhan11",
      repoLabel: "GitHub Portfolio",
      caseStudy: {
        problem:
          "Enterprise multi-tier Java deployments require strict separation between infrastructure provisioning, quality-gated application builds, and declarative cluster state to prevent configuration drift and unvetted production changes.",
        architecture:
          "Architected a three-repository GitOps workflow: GitOps-Vinfra provisions a cost-optimized 2-AZ AWS VPC, IRSA roles, and EKS cluster with encrypted S3 remote state and PR/approval-gated GitHub Actions; GitOps-Vapp runs Maven, Checkstyle, and SonarQube Quality Gates, pushes immutable commit-SHA Tomcat 10 images to Amazon ECR, and opens yq-driven PRs; GitOps-Vhelm packages Tomcat (HPA & PDB), MySQL (5Gi gp2 EBS PVC), Memcached, and RabbitMQ into a JSON-schema-validated Helm chart reconciled by Argo CD.",
        impact: [
          "Infrastructure-as-Code (GitOps-Vinfra): Automated Terraform plan on PR, manual reviewer gates for apply/destroy, and real-time Slack alerts.",
          "Quality-Gated CI & Image Promotion (GitOps-Vapp): Enforced unit tests, Checkstyle, and self-hosted SonarQube scans before immutable ECR push and automated Helm tag PR creation.",
          "Declarative Continuous Delivery (GitOps-Vhelm + Argo CD): Enabled automated pruning, self-healing reconciliation, persistent EBS storage, and AWS ALB Ingress routing."
        ]
      }
    },
    {
      id: "gcp-multi-tier",
      category: "Cloud Architecture",
      year: "GCP",
      featured: true,
      accent: "#E3AE57",
      title: "Multi-Tier Cloud Architecture Deployment on Google Cloud Platform",
      subtitle: "Highly Available Auto-Scaling Production Web Stack with Private Backend Isolation",
      summary:
        "Architected a custom GCP VPC with strict private-subnet isolation, auto-scaling Compute Engine Managed Instance Groups behind HTTP/HTTPS Load Balancers, Cloud SQL, and Memorystore.",
      metrics: ["Private Subnet Isolation", "Auto-Scaling MIGs", "Cloud SQL + Memcached"],
      stack: [
        "Google Cloud Platform (GCP)",
        "VPC Private Subnets",
        "Compute Engine MIGs",
        "Cloud SQL",
        "Cloud Memorystore (Memcached)",
        "HTTP/HTTPS Load Balancers",
        "URL Maps"
      ],
      repoUrl: "https://github.com/Mamoonkhan11",
      repoLabel: "GitHub Portfolio",
      caseStudy: {
        problem:
          "Multi-tier production web workloads need elastic compute scaling at the edge while keeping relational databases and caching layers completely unreachable from public networks.",
        architecture:
          "Designed a custom GCP VPC separating public ingress from isolated private backend subnets. Deployed Apache Tomcat application servers inside Managed Instance Groups (MIGs) behind global HTTP/HTTPS Load Balancers with URL maps and target proxies, connected to Cloud SQL and Cloud Memorystore.",
        impact: [
          "Network & Security Isolation: Enforced strict firewall rules so database and caching tiers accept traffic solely from the application tier.",
          "Auto-Scaling & Load Balancing: Configured MIGs behind global HTTP/HTTPS Load Balancers and URL maps for resilient traffic distribution.",
          "Managed Data & Caching Services: Integrated Cloud SQL for relational persistence and Cloud Memorystore (Memcached) for low-latency session and object caching."
        ]
      }
    },
    {
      id: "aws-cicd-pipeline",
      category: "CI/CD & Containers",
      year: "AWS",
      featured: false,
      accent: "#14171A",
      title: "Automated End-to-End AWS CI/CD Delivery Pipeline",
      subtitle: "Continuous Build, Artifact Management & Zero-Touch Elastic Beanstalk Deployment",
      summary:
        "Connected Bitbucket repositories to AWS CodePipeline and AWS CodeBuild to automatically compile, test, and package Java WAR artifacts into encrypted S3 storage for Elastic Beanstalk rollout.",
      metrics: ["Zero-Touch Deploy", "Encrypted S3 Artifacts", "Maven Automated"],
      stack: [
        "AWS CodePipeline",
        "AWS CodeBuild",
        "Amazon S3",
        "AWS Elastic Beanstalk",
        "Bitbucket",
        "Apache Maven"
      ],
      repoUrl: "https://github.com/Mamoonkhan11",
      repoLabel: "GitHub Portfolio",
      caseStudy: {
        problem:
          "Manual WAR compilation, artifact transfers, and server uploads slow down release cadence and introduce human error across environments.",
        architecture:
          "Integrated Bitbucket source triggers with AWS CodePipeline and AWS CodeBuild using Apache Maven buildspecs, archiving versioned WAR artifacts in encrypted Amazon S3 buckets and deploying directly to AWS Elastic Beanstalk.",
        impact: [
          "Source-to-Build Automation: Automatically compiled, tested, and packaged Java WAR artifacts on every code commit.",
          "Artifact Versioning & Managed Deployment: Stored versioned build artifacts in encrypted Amazon S3 buckets and orchestrated zero-touch deployments to AWS Elastic Beanstalk."
        ]
      }
    },
    {
      id: "docker-multi-service",
      category: "CI/CD & Containers",
      year: "Docker",
      featured: false,
      accent: "#E9724C",
      title: "Containerized Multi-Service Application Stack with Docker Compose",
      subtitle: "Portable Microservice Environment & Custom Registry Publishing",
      summary:
        "Containerized a five-tier stack—Nginx, Apache Tomcat, MySQL, RabbitMQ, and Memcached—using custom Dockerfiles, multi-container Compose orchestration, and Docker Hub image publishing.",
      metrics: ["5-Tier Stack", "Custom Dockerfiles", "Docker Hub Published"],
      stack: [
        "Docker",
        "Docker Compose",
        "Docker Hub (professor8778/vprofile-web)",
        "Apache Tomcat",
        "Nginx",
        "MySQL",
        "RabbitMQ",
        "Memcached"
      ],
      repoUrl: "https://github.com/Mamoonkhan11",
      repoLabel: "GitHub Portfolio",
      liveUrl: "https://hub.docker.com/r/professor8778/vprofile-web",
      liveLabel: "Docker Hub",
      caseStudy: {
        problem:
          "Multi-service Java stacks combining reverse proxies, app servers, databases, caches, and message brokers are error-prone to configure consistently across developer machines and cloud hosts.",
        architecture:
          "Authored custom Dockerfiles for application tiers and wired Nginx reverse proxy, Tomcat application server, MySQL database, RabbitMQ broker, and Memcached together via Docker Compose networking and volumes, publishing images to Docker Hub.",
        impact: [
          "Service Containerization: Packaged the complete five-tier architecture into reproducible containers orchestrated with Docker Compose.",
          "Container Registry Managed Deployment: Built, tagged, and published custom production web application images to Docker Hub (professor8778/vprofile-web) for portable deployment across environments."
        ]
      }
    }
  ],

  experiences: [
    {
      role: "Enterprise GitOps & Kubernetes Architecture",
      company: "AWS EKS · Terraform · Argo CD · Helm",
      period: "3-Repo Architecture",
      location: "GitOps-Vinfra / Vapp / Vhelm",
      summary:
        "Designed and implemented an end-to-end declarative delivery platform for a multi-tier Java workload on AWS EKS.",
      bullets: [
        "Provisioned 2-AZ AWS VPC, public subnets, IRSA roles, and EKS cluster via Terraform with encrypted S3 state and gated GitHub Actions approvals.",
        "Enforced Maven unit tests, Checkstyle, and self-hosted SonarQube Quality Gates prior to immutable commit-SHA ECR pushes and yq Helm tag PRs.",
        "Packaged Tomcat (HPA & PDB), 5Gi gp2 MySQL PVC, Memcached, and RabbitMQ into a JSON-schema-validated Helm chart synced by Argo CD."
      ]
    },
    {
      role: "Multi-Cloud & Automated CI/CD Engineering",
      company: "GCP · AWS CodePipeline · Docker Compose",
      period: "Production Stacks",
      location: "AWS & Google Cloud Platform",
      summary:
        "Built isolated multi-tier cloud topologies, automated AWS delivery pipelines, and portable containerized microservice environments.",
      bullets: [
        "Engineered a GCP VPC with private-subnet isolation, Compute Engine Managed Instance Groups behind global HTTP/HTTPS Load Balancers, Cloud SQL, and Memorystore.",
        "Automated Bitbucket-to-Elastic Beanstalk deployments via AWS CodePipeline, CodeBuild, Maven, and encrypted S3 artifact versioning.",
        "Containerized a five-tier Nginx, Tomcat, MySQL, RabbitMQ, and Memcached stack and published images to Docker Hub (professor8778/vprofile-web)."
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
      institution: "Islamia College of Science and Commerce, Srinagar",
      period: "Graduation: 2026",
      detail:
        "Building strong foundations in computer systems, networking, software engineering, cloud infrastructure provisioning, and DevOps automation."
    }
  ],

  certifications: [
    "Decoding DevOps – From Basics to Advanced Projects with AI — Udemy (Cloud, DevOps & AI Automation)",
    "DevOps Professional Certificate — PagerDuty & LinkedIn (DevOps Practices & Incident Ops)",
    "Software Engineering Course — Udemy (Software Engineering Foundations)"
  ],

  endorsement: {
    quote:
      "Solid execution on the automation workflow. Proactive exception handling for idempotent runs—handling duplicate SGs and key pairs—along with dynamic AMI resolution via SSM shows real operational maturity.",
    author: "Tyler Robinson",
    authorUrl: "https://www.linkedin.com/in/tylerrob1/",
    title: "Senior Techincal Product Manager | Lumen Technologies"
  }
};
