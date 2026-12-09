import type { Post } from "@/lib/medium";

/** Fallback used when the Medium RSS feed can't be fetched at build/revalidate time. */
export const fallbackPosts: Post[] = [
  {
    title: "What Are AI Agents and How to Build Them: A Complete Beginner to Professional Guide for 2026",
    url: "https://fatimamuhammadhanif.medium.com/what-are-ai-agents-and-how-to-build-them-a-complete-beginner-to-professional-guide-for-2026-e5f72f430665",
    date: "2026-06-08T19:51:10.000Z",
    tags: ["ai-agent", "ai", "skills"],
  },
  {
    title: "How I Went from Earning Nothing Online to $6,000 a Month — and the One Decision That Changed…",
    url: "https://fatimamuhammadhanif.medium.com/how-i-went-from-earning-nothing-online-to-6-000-a-month-and-the-one-decision-that-changed-bcd395a58c21",
    date: "2026-06-08T13:50:29.000Z",
    tags: [],
  },
  {
    title: "Fatima Muhammad Hanif: From Medical Student to Building Intelligent Systems in Pakistan",
    url: "https://fatimamuhammadhanif.medium.com/fatima-muhammad-hanif-from-medical-student-to-building-intelligent-systems-in-pakistan-bb7cf2e9cce8",
    date: "2026-04-19T05:20:45.000Z",
    tags: [],
  },
  {
    title: "Is a Degree Still Worth It? Why Skills May Matter More in 2025",
    url: "https://fatimamuhammadhanif.medium.com/is-a-degree-still-worth-it-why-skills-may-matter-more-in-2025-dcf87b282d89",
    date: "2025-06-29T08:48:56.000Z",
    tags: [],
  },
  {
    title: "Best Places to Learn Short Courses in Pakistan—2025 List",
    url: "https://fatimamuhammadhanif.medium.com/best-places-to-learn-short-courses-in-pakistan-2025-list-aa04e811fa01",
    date: "2025-06-26T09:35:05.000Z",
    tags: [],
  },
];

export const storyPostUrl = fallbackPosts[2].url;
