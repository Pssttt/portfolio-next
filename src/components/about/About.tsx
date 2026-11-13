interface Section {
  title: string;
  color: string;
  items: string[];
}

const sections: Section[] = [
  {
    title: "Work Experience",
    color: "text-cat-green",
    items: [
      "Platform / DevOps Intern @ social.plus (Mar – Sep 2026): built a Kinesis shard autoscaler (CloudWatch, EventBridge, Python Lambda, Terraform) that runs live on staging, Grafana dashboards and alerts for 8 streams, and brought hand-built infrastructure under Terraform with zero changes to live servers. Merged 20 PRs and wrote or co-wrote 10 technical specs.",
      "Backend & Infrastructure Developer (Freelance) @ MyChatterBox (Dec 2025 – Mar 2026): owned the NestJS backend of a mentor booking platform (50 endpoints, Stripe, BullMQ jobs) and its Docker builds.",
    ],
  },
  {
    title: "Areas of Focus",
    color: "text-cat-red",
    items: [
      "Kubernetes & GitOps (Argo CD, Helm)",
      "Cloud Infrastructure & IaC (AWS, Terraform)",
      "Observability & Alerting (Prometheus, Grafana, OpenTelemetry)",
      "CI/CD with GitHub Actions",
      "Backend APIs (NestJS, Go, FastAPI)",
      "Linux & Networking",
    ],
  },
  {
    title: "Leadership Experience",
    color: "text-cat-mauve",
    items: [
      "Dev Lead & Co-Infra Lead, Smart City Integrated Project (Aug – Dec 2025): led 50+ students across 16 teams and owned the backend architecture and API design",
      "Top contributor to the shared Smart City backend: 227 commits among 40 contributors",
      "Lead developer of Unishare, an open-source notes platform used by 40–50 students",
    ],
  },
  {
    title: "Currently Building",
    color: "text-cat-yellow",
    items: [
      "My self-hosted Kubernetes platform: 30+ Argo CD applications on k3s",
      "Unishare and uniAuth, single sign-on shared by 3 apps",
      "CS Chat, a support chat for the KMUTT CS department that answers from approved documents",
    ],
  },
  {
    title: "Current Goals",
    color: "text-cat-green",
    items: [
      "A full-time or internship role in platform, DevOps or SRE",
      "Contributing to open-source projects",
    ],
  },
  {
    title: "Achievements",
    color: "text-cat-sapphire",
    items: [
      "1st Runner Up - IOT 2026 KMUTT Hackathon: Developed an NFC-based attendance tracking system with integrated IoT hardware and a full-stack management platform.",
      "2nd Runner Up - Hack Hed Dee Hackathon (2025) for Thai Sign Language Translation App",
    ],
  },
  {
    title: "Certifications",
    color: "text-cat-teal",
    items: [
      "DevOps Mastery Specialization - Coursera (In Progress)",
      "AWS Certified Cloud Practitioner (In Progress)",
    ],
  },
  {
    title: "Volunteer Experience",
    color: "text-cat-yellow",
    items: [
      "Thate Pan Hub: academic assistant volunteer, 10+ hours a week supporting children's science classes (Nov 2025 – Present)",
      "FOSSASIA Summit 2026: 8 months of outreach, then on-site technical support at the event",
      "KMUTT: mentored Burmese CS students and guided exchange students through the Buddies Program",
    ],
  },
];

function SectionBlock({ title, color, items }: Section) {
  return (
    <div className="pt-6 space-y-3">
      <h3 className={`${color} font-medium text-sm uppercase tracking-wider`}>
        {title}
      </h3>
      <ul className="text-base text-secondary space-y-2 pl-4">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-primary">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="space-y-3 text-base leading-relaxed">
        <p className="text-foreground text-lg">
          Computer Science student at KMUTT focused on platform engineering,
          DevOps and backend development.
        </p>
        <p className="text-secondary">
          <span className="text-primary">&gt;</span> Spent six months as a
          Platform / DevOps intern at{" "}
          <a
            href="https://social.plus"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cat-sky hover:text-cat-sapphire underline transition-colors"
          >
            social.plus
          </a>
          , working on AWS, Terraform, Kubernetes and Grafana. Before changing
          anything, I check what is actually running.
        </p>
        <p className="text-secondary">
          <span className="text-primary">&gt;</span> Outside work I run my own
          k3s cluster with 30+ apps deployed through Argo CD, a VPN that 10+
          people use, and Unishare, a notes platform for 40–50 students.
        </p>
        <p className="text-secondary">
          <span className="text-primary">&gt;</span> Before computer science I
          completed 5 years of petroleum engineering in Myanmar, until the 2021
          coup ended those studies.
        </p>
      </div>

      {/* Dynamic Sections */}
      {sections.map((section) => (
        <SectionBlock key={section.title} {...section} />
      ))}

      {/* Configs - Special Section */}
      <div className="pt-6 space-y-3">
        <h3 className="text-cat-blue font-medium text-sm uppercase tracking-wider">
          Configs
        </h3>
        <p className="text-base text-secondary pl-4">
          <span className="text-primary">▸</span> Check out my{" "}
          <a
            href="https://github.com/Pssttt/dotfiles"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cat-sky hover:text-cat-sapphire underline transition-colors"
          >
            dotfiles
          </a>{" "}
          for my development environment setup and configurations
        </p>
      </div>
    </div>
  );
}
