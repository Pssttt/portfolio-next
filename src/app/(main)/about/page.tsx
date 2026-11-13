import type { Metadata } from "next";
import { About } from "@/components/about/About";
import { GitHubStarField } from "@/components/about/GitHubStarField";

export const metadata: Metadata = {
  title: "About - Pyae Sone Shin Thant",
  description:
    "CS student and Platform / DevOps engineer. Six-month Platform / DevOps internship at social.plus (AWS, Terraform, Kubernetes, Grafana); runs a self-hosted k3s platform with 30+ apps.",
  authors: [{ name: "Pyae Sone Shin Thant" }],
  keywords: [
    "DevOps",
    "Backend Development",
    "social.plus",
    "Computer Science",
    "Infrastructure",
    "Docker",
    "AWS",
  ],
};

export default function AboutPage() {
  return (
    <>
      <div className="text-sm sm:text-base text-foreground mb-6 sm:mb-8 font-medium font-mono">
        $ bat about.txt
      </div>
      <div className="min-h-[400px]">
        <About />
        <GitHubStarField />
      </div>
    </>
  );
}
