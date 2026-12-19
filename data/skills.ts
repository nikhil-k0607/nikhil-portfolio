import {
  Code2,
  ChartColumn,
  BrainCircuit,
  Workflow,
  Database,
  Cloud,
  PanelsTopLeft,
  Terminal,
} from "lucide-react";
export const skills = [
  [Code2, "Programming", ["Python", "SQL", "Java"]],
  [ChartColumn, "Data Analytics", ["Pandas", "NumPy", "Power BI"]],
  [
    BrainCircuit,
    "AI & Machine Learning",
    ["Scikit-learn", "LangChain", "LangGraph", "RAG", "MLflow"],
  ],
  [
    Workflow,
    "Big Data & Data Engineering",
    [
      "Apache Hadoop",
      "Apache Spark",
      "Apache Kafka",
      "Apache Airflow",
      "Apache Hive",
      "Delta Lake",
    ],
  ],
  [Database, "Databases", ["MySQL", "PostgreSQL", "ChromaDB"]],
  [
    Cloud,
    "Cloud & Data Platforms",
    ["AWS", "Microsoft Azure", "Databricks", "Snowflake"],
  ],
  [
    PanelsTopLeft,
    "Application Development",
    ["FastAPI", "Flask", "Streamlit", "React"],
  ],
  [Terminal, "Developer Tools", ["Docker", "Linux", "Git", "GitHub"]],
] as const;
