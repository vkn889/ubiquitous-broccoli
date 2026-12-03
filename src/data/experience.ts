/**
 * Reverse-chronological work history.
 * TODO(Viraat): confirm exact dates, locations, and add outcome metrics.
 */

export type ExperienceEntry = {
  title: string;
  org: string;
  location: string;
  dateRange: string;
  description: string;
  tags: string[];
};

export const experience: ExperienceEntry[] = [
  {
    title: "Fundraising Coordinator & Social Media Lead",
    org: "Mega Medical Camp, Hyderabad (BJYM & Medcity Hospital)",
    location: "Remote",
    dateRange: "August 2026 to Present",
    description:
      "Manage and track all United States and Washington State funds raised for a free medical camp serving rural villages in Jangaon, India, and run the social media promotion for its United States outreach. The camp, organized by Bharatiya Janata Yuva Morcha (BJYM), Jangaon District, with the support of Medcity Hospital, Hyderabad, brings free checkups (blood sugar, blood pressure, eye screenings and more), free medicines, and help getting free surgery to the villages of Erragollapahad and Chowdaram, with over 300 patients taking part.",
    tags: ["Fundraising", "Social Media", "Rural Healthcare", "Outreach"],
  },
  {
    title: "Research Intern",
    org: "Center for Cryo-Biomedical Engineering & Artificial Organs, University of Washington",
    location: "Seattle, WA",
    dateRange: "June 2026 to Present",
    description:
      "Working under Professor Shen Ren on cryopreservation and artificial-organ research. Building data pipelines and machine-learning models to analyze experimental results and support protein and tissue-preservation work.",
    tags: ["Python", "PyTorch", "Data Analysis", "Computational Biology", "Research"],
  },
  {
    title: "Founder & Executive Director",
    org: "F*Cancer Foundation",
    location: "Remote",
    dateRange: "February 2026 to Present",
    description:
      "Founded a student-run nonprofit supporting cancer patients and families. Designed and fully developed the organization's website end to end, and run fundraising, outreach, and a volunteer team.",
    tags: ["Next.js", "Fundraising", "Operations", "Leadership"],
  },
  {
    title: "Content Manager",
    org: "Chakra Healing",
    location: "Remote",
    dateRange: "June 2026 to Present",
    description:
      "Manage content and the digital presence for Chakra Healing, a family-owned QHHT regression-therapy practice. Handle site copy, publishing, and messaging.",
    tags: ["Content Strategy", "Web", "Marketing"],
  },
  {
    title: "Coding Instructor",
    org: "Luma Coding",
    location: "Remote",
    dateRange: "October 2025 to December 2025",
    description:
      "Taught programming fundamentals, Python, and web development to middle- and high-school students. Built lesson plans and project-based curriculum, and mentored students through their first full builds.",
    tags: ["Python", "Web Development", "Teaching", "Curriculum"],
  },
];
