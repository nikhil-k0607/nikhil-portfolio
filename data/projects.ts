import { Layers3, ShieldCheck, Bot, type LucideIcon } from "lucide-react";

export type Project = {
  slug: string;
  title: string;
  category: string;
  icon: LucideIcon;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  decisions: string;
  implementation: string;
  github?: string;
  media?: {
    kind: "image" | "video" | "youtube" | "diagram";
    src: string;
    description: string;
  }[];
  demo?: string;
  metrics?: { label: string; evidence: string }[];
};

export const projects: Project[] = [
  {
    slug: "datanexus-bd",
    title: "DataNexus BD",
    icon: Layers3,
    category: "Data Engineering",
    summary:
      "An end-to-end data platform for semiconductor markets, renewable energy and ESG analytics.",
    problem:
      "Market prices, energy production and ESG indicators can differ in reporting frequency and units. Analysts need a consistent basis for comparing trends.",
    solution:
      "Bring ingestion, distributed processing and reporting into one pipeline. Organize the results by sector so analysts can explore changes over time.",
    features: ["Stream ingestion", "Distributed processing", "BI reporting"],
    stack: [
      "Python",
      "Apache Kafka",
      "Apache Spark",
      "Delta Lake",
      "Databricks",
      "MLflow",
      "Apache Airflow",
      "Hive",
      "FastAPI",
      "React",
      "Power BI",
    ],
    decisions:
      "Keep ingestion separate from analysis so a change to a dashboard does not require changes to the source feed. Preserve reporting periods and units during transformation.",
    github: "https://github.com/nikhil-k0607/DataNexus-BD-2.0",
    implementation:
      "I built batch and streaming pipelines with Kafka and PySpark. A three-layer Delta Lake lakehouse supports quality checks, stock prediction, energy forecasting and anomaly detection. FastAPI endpoints, React and Power BI dashboards expose the results. I used Docker and GitHub Actions for packaging and automated testing.",
  },
  {
    slug: "aegis-silicon",
    title: "Aegis Silicon",
    icon: ShieldCheck,
    category: "Machine Learning",
    summary:
      "A system that detects silent data corruption and supports automated recovery and AI-assisted investigation.",
    problem:
      "A pipeline can finish successfully even when its output contains damaged records. Those errors can spread to downstream reports before anyone notices.",
    solution:
      "Combine anomaly detection with integrity checks, then use the evidence to guide recovery and investigate the cause.",
    features: ["Anomaly detection", "Integrity checks", "Automated recovery"],
    stack: [
      "Python",
      "Apache Kafka",
      "Isolation Forest",
      "AWS",
      "Snowflake",
      "LangChain",
      "LangGraph",
      "RAG",
    ],
    decisions:
      "Treat an anomaly as a reason to investigate. Check integrity independently before allowing a recovery action, since unusual data can still be valid.",
    github: "https://github.com/nikhil-k0607/Aegis-Silicon",
    implementation:
      "I engineered telemetry features for an Isolation Forest model to detect silent corruption in AI compute workloads. The Kafka pipeline combines checksum validation, anomaly detection, event replay and sandbox recovery. I integrated AWS, Snowflake and a retrieval-based agent for incident analysis and recovery recommendations.",
  },
  {
    slug: "insurance-claim-support",
    title: "Insurance Claim Support AI Agent",
    icon: Bot,
    category: "Generative AI",
    summary:
      "A conversational insurance assistant for claim lookup, document retrieval and human approval workflows.",
    problem:
      "Answering a claim question can require both a specific claim record and the relevant policy terms. A reviewer needs to know which information supports the answer.",
    solution:
      "Retrieve claim information and relevant document passages, use them to ground a conversational response and involve a human for decisions requiring approval.",
    features: ["Claim retrieval", "Conversational AI", "Human approval"],
    stack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Amazon Bedrock",
      "LangChain",
      "LangGraph",
      "PostgreSQL",
      "Docker",
    ],
    decisions:
      "Separate factual claim lookup from document retrieval. Use a distinct approval step so the reviewer retains control over consequential actions.",
    github: "https://github.com/nikhil-k0607/Insurance-Claim-Support-AI-Agent",
    implementation:
      "I combined semantic retrieval with SQL claim lookup and persistent agent memory. Containerized FastAPI endpoints connect to Amazon Bedrock for inference. The application supports inquiries, policy retrieval, ticket management and response drafting with human approval.",
  },
];
