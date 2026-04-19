import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.match.deleteMany();
  await prisma.swipe.deleteMany();
  await prisma.jobSeekerProfile.deleteMany();
  await prisma.recruiterProfile.deleteMany();
  await prisma.user.deleteMany();

  // Job Seekers
  const seekers = [
    {
      name: "Alice Chen",
      email: "alice@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "React, TypeScript, Node.js, GraphQL",
        bio: "Full-stack developer with a passion for building delightful user experiences. Previously at a YC startup where I built the entire frontend from scratch.",
        yearsOfExp: 5,
        desiredRole: "Senior Frontend Engineer",
      },
    },
    {
      name: "Marcus Johnson",
      email: "marcus@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "Python, Machine Learning, TensorFlow, SQL",
        bio: "ML engineer who loves turning data into actionable insights. Published researcher in NLP with experience deploying models at scale.",
        yearsOfExp: 7,
        desiredRole: "Staff ML Engineer",
      },
    },
    {
      name: "Priya Patel",
      email: "priya@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "Java, Spring Boot, Kubernetes, AWS",
        bio: "Backend engineer specializing in distributed systems. I thrive in high-scale environments and love solving complex infrastructure challenges.",
        yearsOfExp: 8,
        desiredRole: "Principal Backend Engineer",
      },
    },
    {
      name: "Jordan Rivera",
      email: "jordan@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "Figma, CSS, React, Accessibility",
        bio: "Design engineer bridging the gap between design and code. I believe great products come from seamless collaboration between designers and developers.",
        yearsOfExp: 4,
        desiredRole: "Design Engineer",
      },
    },
    {
      name: "Sam Okafor",
      email: "sam@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "Go, Rust, PostgreSQL, Docker",
        bio: "Systems programmer with a focus on performance. Built low-latency trading systems and real-time data pipelines.",
        yearsOfExp: 6,
        desiredRole: "Senior Systems Engineer",
      },
    },
    {
      name: "Elena Kowalski",
      email: "elena@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "React Native, iOS, Swift, TypeScript",
        bio: "Mobile developer who has shipped apps with millions of downloads. I care deeply about performance and pixel-perfect implementations.",
        yearsOfExp: 5,
        desiredRole: "Senior Mobile Engineer",
      },
    },
    {
      name: "David Kim",
      email: "david@example.com",
      role: "JOB_SEEKER",
      profile: {
        skills: "AWS, Terraform, CI/CD, Python",
        bio: "DevOps engineer passionate about developer productivity. I automate everything and build infrastructure that scales.",
        yearsOfExp: 6,
        desiredRole: "Senior DevOps Engineer",
      },
    },
  ];

  // Recruiters
  const recruiters = [
    {
      name: "Sarah Mitchell",
      email: "sarah@techcorp.com",
      role: "RECRUITER",
      profile: {
        companyName: "TechCorp",
        jobTitle: "Senior Frontend Engineer",
        requiredSkills: "React, TypeScript, CSS",
        jobDescription:
          "Join our product team to build the next generation of our SaaS platform. You'll work closely with designers and backend engineers to deliver features that delight our 50K+ users.",
      },
    },
    {
      name: "James Wright",
      email: "james@aiventures.io",
      role: "RECRUITER",
      profile: {
        companyName: "AI Ventures",
        jobTitle: "ML Engineer",
        requiredSkills: "Python, Machine Learning, TensorFlow",
        jobDescription:
          "We're building the future of AI-powered content creation. Looking for an ML engineer to join our research team and help ship cutting-edge models to production.",
      },
    },
    {
      name: "Maria Garcia",
      email: "maria@cloudscale.co",
      role: "RECRUITER",
      profile: {
        companyName: "CloudScale",
        jobTitle: "Backend Engineer",
        requiredSkills: "Java, Kubernetes, AWS",
        jobDescription:
          "Help us build infrastructure that powers millions of API requests per second. Our platform serves Fortune 500 companies and we need engineers who think at scale.",
      },
    },
    {
      name: "Ryan Thompson",
      email: "ryan@designstudio.com",
      role: "RECRUITER",
      profile: {
        companyName: "DesignStudio",
        jobTitle: "Design Engineer",
        requiredSkills: "React, CSS, Figma, Accessibility",
        jobDescription:
          "We're a design-forward agency looking for someone who can bring designs to life with clean, accessible code. You'll work on projects for top brands.",
      },
    },
    {
      name: "Lisa Park",
      email: "lisa@fintech.io",
      role: "RECRUITER",
      profile: {
        companyName: "FinTech Solutions",
        jobTitle: "Systems Engineer",
        requiredSkills: "Go, Rust, PostgreSQL",
        jobDescription:
          "Build low-latency financial systems that process billions of dollars daily. We need engineers obsessed with performance and reliability.",
      },
    },
    {
      name: "Tom Anderson",
      email: "tom@mobileapps.dev",
      role: "RECRUITER",
      profile: {
        companyName: "MobileApps Inc",
        jobTitle: "Senior Mobile Developer",
        requiredSkills: "React Native, TypeScript, iOS",
        jobDescription:
          "Our app has 2M+ daily active users and we need a mobile expert to help us ship new features faster while maintaining our 4.8 star rating.",
      },
    },
    {
      name: "Nina Roberts",
      email: "nina@devtools.co",
      role: "RECRUITER",
      profile: {
        companyName: "DevTools Co",
        jobTitle: "DevOps Engineer",
        requiredSkills: "AWS, Terraform, CI/CD",
        jobDescription:
          "We build developer tools used by thousands of engineering teams. Help us scale our infrastructure and improve our deployment pipeline.",
      },
    },
  ];

  for (const seeker of seekers) {
    await prisma.user.create({
      data: {
        name: seeker.name,
        email: seeker.email,
        role: seeker.role,
        jobSeekerProfile: {
          create: seeker.profile,
        },
      },
    });
  }

  for (const recruiter of recruiters) {
    await prisma.user.create({
      data: {
        name: recruiter.name,
        email: recruiter.email,
        role: recruiter.role,
        recruiterProfile: {
          create: recruiter.profile,
        },
      },
    });
  }

  console.log("Seeded 7 job seekers and 7 recruiters");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
