type Link = { label: string; href: string };

export type Project = {
  number: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  contribution: string;
  tags: readonly string[];
  notes: string;
  status?: string;
  sources?: readonly Link[];
  diagram?: {
    title: string;
    steps: readonly [string, string, string];
    annotation: string;
  };
};

const email = {
  label: "Email me",
  href: "mailto:ayushkr1322@gmail.com",
} satisfies Link;
const github = {
  label: "GitHub",
  href: "https://github.com/Ayushkr15",
} satisfies Link;
const linkedin = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/ayushkr15/",
} satisfies Link;

const nameFirstLine = "Ayush Kumar";
const nameLastLine = "Sinha";

export const site = {
  name: `${nameFirstLine} ${nameLastLine}`,
  shortName: "Ayush",
  url: "https://sinhaayush.dev",
  pitch:
    "Full-stack developer at YourDOST. I build with React, Flutter, Java, Spring Boot, and MySQL.",
  emailAddress: "ayushkr1322@gmail.com",
  links: { email, github, linkedin },
  navigation: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ] satisfies Link[],
  hero: {
    nameFirstLine,
    nameLastLine,
    kicker: "Software engineer",
    indexLabel: "Working with",
    index: [
      { label: "Web", value: "React" },
      { label: "Mobile", value: "Flutter" },
      { label: "Backend", value: "Spring Boot" },
      { label: "Database", value: "MySQL" },
    ],
  },
  role: {
    label: "Current role",
    title: "Software Engineer @ YourDOST",
    location: "Bengaluru, India",
    clockLabel: "Local time in Bengaluru",
    timezone: "IST",
    contact: "Contact me",
  },
  work: {
    kicker: "Project index",
    title: "Selected work",
    figureLabel: "Fig.",
    detail: {
      back: "Selected work",
      contribution: "My role",
      technicalNote: "Technical note",
      sources: "Project links",
      tags: "Stack",
    },
    projects: [
      {
        number: "01",
        slug: "lazysenpai",
        name: "lazysenpai",
        category: "Self-hosted homelab",
        summary:
          "A mini PC running about 20 Docker services, from photo storage to search and monitoring.",
        contribution: "I manage the deployments, backups, and alerts.",
        tags: ["Docker", "Linux", "Tailscale", "Python"],
        notes:
          "I built a watchdog that sends me a Telegram alert when a container goes down. I also traced a storage failure to a stale device bind: the host could read the disk, but the containers could not.",
        diagram: {
          title: "Service map",
          steps: ["Mini PC", "Docker Compose", "Services"],
          annotation: "Watchdog sends alerts to Telegram",
        },
      },
      {
        number: "02",
        slug: "real-time-news-analysis",
        name: "Real-Time News Analysis",
        category: "Frontend and streaming data",
        summary:
          "A dashboard for tracking news stories and topics across countries and categories.",
        contribution:
          "I worked on the React dashboard and its connection to the news pipeline.",
        tags: ["React", "TypeScript", "Streaming", "APIs"],
        notes:
          "The dashboard combines news aggregation with topic modeling and trend charts. Readers can narrow the feed by category or country.",
        sources: [
          {
            label: "GitHub repository",
            href: "https://github.com/Ayushkr15/Real-Time-News-Analysis",
          },
        ],
      },
      {
        number: "03",
        slug: "drugsentix",
        name: "DrugSentix",
        category: "Research and text analysis",
        summary:
          "An analysis of sentiment and engagement across drug-related Reddit communities.",
        contribution:
          "I analyzed posts with Python and built a Power BI dashboard for the related trends project.",
        tags: ["Python", "pandas", "NLP", "Jupyter", "Power BI"],
        notes:
          "I used VADER to group post sentiment and compared activity across communities. The related dashboard visualizes measures such as post scores, upvote ratios, and engagement over time.",
        sources: [
          {
            label: "DrugSentix repository",
            href: "https://github.com/Ayushkr15/DrugSentix--Analyzing-Drug-Related-Posts-Discussions-of-Reddit",
          },
          {
            label: "Related Reddit analysis",
            href: "https://github.com/Ayushkr15/Reddit-Data-Analysis",
          },
        ],
      },
      {
        number: "04",
        slug: "spotify-data-pipeline",
        name: "Spotify Data Pipeline",
        category: "Batch data engineering",
        summary:
          "Two ETL pipelines that turn Spotify playlist data into tables for analysis.",
        contribution:
          "I built a Python pipeline and a separate PySpark version.",
        tags: ["Python", "PySpark", "AWS Glue", "Snowflake"],
        notes:
          "The Python version uses AWS Lambda and makes its output queryable in Athena. The Spark version uses AWS Glue for transforms and loads the results into Snowflake. Both organize tracks, albums, and artists into separate tables.",
        sources: [
          {
            label: "PySpark pipeline",
            href: "https://github.com/Ayushkr15/Spotify-Data-Pipeline-with-Spark",
          },
          {
            label: "Python ETL pipeline",
            href: "https://github.com/Ayushkr15/spotify-etl-pipeline",
          },
        ],
      },
      {
        number: "05",
        slug: "nifi-snowpipe",
        name: "NiFi → S3 → Snowpipe",
        category: "Streaming data engineering",
        summary:
          "A pipeline that moves records from Apache NiFi through S3 into Snowflake.",
        contribution:
          "I built the ingestion flow and automated updates with Snowflake Streams and Tasks.",
        tags: ["Apache NiFi", "AWS S3", "Snowflake", "SQL"],
        notes:
          "I implemented two ways to handle changes to synthetic customer records. SCD Type 1 overwrites existing values; Type 2 preserves previous versions so you can query their history.",
        sources: [
          {
            label: "GitHub repository",
            href: "https://github.com/Ayushkr15/Real-Time-Data-Streaming-using-Apache-Nifi-AWS-Snowpipe-Stream-Task",
          },
        ],
      },
      {
        number: "06",
        slug: "brightbasket-lakehouse",
        name: "BrightBasket Lakehouse",
        category: "Databricks capstone",
        status: "In progress",
        summary:
          "A lakehouse capstone that will take raw retail data through to reporting tables.",
        contribution:
          "I’m building the pipeline on Azure Databricks with Unity Catalog and ADLS Gen2.",
        tags: ["Databricks", "Delta Lake", "PySpark", "Power BI"],
        notes:
          "The design calls for Bronze ingestion, Silver transforms and upserts, and Gold tables for Power BI. The plan includes Lakeflow jobs and change data capture. The write-up describes the design rather than a finished dashboard.",
      },
    ] satisfies readonly Project[],
    more: {
      title: "More work",
      projects: [
        {
          name: "Flat Hunt",
          summary:
            "A student housing search app with filters for location, budget, and amenities.",
          tags: ["React", "Node.js", "Firebase"],
          href: "https://github.com/Ayushkr15/Flat-Hunt",
        },
        {
          name: "Weather Forecast Pipeline",
          summary:
            "AWS Lambda processes forecast data. A React frontend displays the results from API Gateway.",
          tags: ["Python", "AWS Lambda", "React"],
          href: "https://github.com/Ayushkr15/weather-etl-pipeline",
        },
        {
          name: "Rescue Buddy",
          summary:
            "A computer vision prototype that tracks eye closure and plays a drowsiness alert.",
          tags: ["Python", "TensorFlow", "OpenCV"],
          href: "https://github.com/Ayushkr15/Rescue-Buddy",
        },
      ],
    },
  },
  research: {
    title: "Publications",
    papers: [
      {
        title: "Traffic Road Accident Prevention Using Machine Learning",
        authors: [
          "Ayush Kumar Sinha",
          "Mainak Bhattacharjee",
          "Swati Sharma",
          "Manisha Panjeta",
        ],
        citation: "SSRN preprint · 2023",
        summary:
          "Explores how machine learning could help detect driver drowsiness and alcohol impairment.",
        href: "https://doi.org/10.2139/ssrn.4387789",
      },
    ],
  },
  background: {
    title: "About me",
    intro:
      "I build web, mobile, and backend features at YourDOST that help people reach mental-health support. Outside work, I run a small homelab and build data projects.",
    experience: {
      label: "Experience",
      title: "Software Engineer, YourDOST",
      highlights: [
        "Built a counselor magic-link sign-in that lets counselors log in without a password.",
        "Built new user onboarding with intro screens, two-factor login, and extra sign-in options.",
        "Shipped stronger signup with password rules and a new expert-app signup flow.",
        "Made the navigation menu consistent across the web app’s main screens.",
        "Built file attachments for users and smart time-slot selection for counselors.",
      ],
    },
    education: {
      label: "Education",
      school: "Chandigarh University",
      degree: "Computer Science and Engineering, 2025",
      coursework:
        "Coursework in databases, data structures, object-oriented programming, and software engineering.",
      certification: {
        label: "IBM Data Analyst certificate",
        href: "https://www.coursera.org/account/accomplishments/professional-cert/OHY2IROBJY1N",
      },
    },
    skills: {
      label: "Skills",
      groups: [
        {
          label: "Web & mobile",
          items: ["React", "TypeScript", "Next.js", "Flutter", "Dart"],
        },
        {
          label: "Backend",
          items: ["Java", "Spring Boot", "MySQL"],
        },
        {
          label: "Data",
          items: ["Python", "SQL", "PySpark", "Snowflake", "Power BI"],
        },
        {
          label: "Infrastructure",
          items: ["Linux", "Docker", "GitHub Actions", "AWS"],
        },
      ],
    },
  },
  notFound: {
    title: "Page not found",
    description: "This page may have moved or the address may be wrong.",
    home: "Home",
    work: "Selected work",
  },
  footer: { title: "Contact" },
  ui: {
    skipToContent: "Skip to content",
    navLabel: "Main navigation",
    lightMode: "Light mode",
  },
} as const;
