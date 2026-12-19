export const profile: {
  name: string;
  email?: string;
  github?: string;
  linkedin?: string;
  resume?: string;
} = {
  name: "Nikhil Khade",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  github: "https://github.com/nikhil-k0607",
  linkedin: "https://www.linkedin.com/in/nikhil-khade-030284402/",
  resume: process.env.NEXT_PUBLIC_RESUME_PATH,
};

export const description =
  "I design, develop and deploy scalable data platforms, machine learning models and intelligent applications that solve real-world problems.";
export const origin = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
);
