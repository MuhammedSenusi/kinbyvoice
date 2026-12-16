// All copy below comes from the Kin by Voice Concept & Vision document.

export const pillars = [
  {
    slug: "financial-reality",
    title: "Financial Reality",
    body: "Paycheck-to-paycheck living, budgeting, debt, credit, investing, financial mistakes and cost of living.",
  },
  {
    slug: "beyond-the-9-5",
    title: "Beyond the 9–5",
    body: "Balancing employment with entrepreneurship, side businesses, time management and responsible transitions.",
  },
  {
    slug: "next-generation",
    title: "The Next Generation",
    body: "Financial education, career choices, independence and business opportunities for Black youth.",
  },
  {
    slug: "generational-wealth",
    title: "Generational Wealth",
    body: "Breaking cycles of hardship, building assets, ownership, inheritance and future opportunities.",
  },
  {
    slug: "untold-journey",
    title: "The Untold Journey",
    body: "Stories of failures, sacrifices and achievements from entrepreneurs, employees, immigrants and professionals.",
  },
  {
    slug: "weight-of-ambition",
    title: "The Weight of Ambition",
    body: "Financial anxiety, family expectations, burnout, self-doubt and societal pressure.",
  },
] as const;

export type PillarSlug = (typeof pillars)[number]["slug"];

export const audience = [
  { title: "Black youth (13–17)", body: "Early financial education and career exposure." },
  { title: "Young adults (18–25)", body: "Financial independence and career direction." },
  { title: "Working adults (25–45)", body: "Balancing employment and entrepreneurship." },
  { title: "Aspiring entrepreneurs", body: "Business knowledge and practical guidance." },
  { title: "Immigrants", body: "Navigating financial and professional barriers." },
  { title: "Professionals & parents", body: "Mentoring others and raising financially knowledgeable children." },
];

export const segments = [
  { title: "After Five", body: "Building a future outside regular working hours." },
  { title: "The Unspoken Ledger", body: "Financial struggles people are uncomfortable discussing." },
  { title: "Before the Success", body: "Successful guests discuss their lives before achieving success." },
  { title: "Lessons We Inherited", body: "Generational beliefs about money and success." },
  { title: "The Kin Table", body: "Roundtable discussions across different backgrounds." },
  { title: "Borrowed Wisdom", body: "Experienced professionals share practical knowledge." },
  { title: "Still Becoming", body: "Interviews with people currently building their futures." },
  { title: "Dear Younger Me", body: "Advice guests wish they had received earlier." },
  { title: "The Price of Progress", body: "Sacrifices behind personal and financial growth." },
  { title: "Pass It Forward", body: "Each guest leaves a lesson for the next generation." },
];

export const season = {
  number: 1,
  title: "The Cost of Becoming",
};

// `pillar` is an editorial grouping used for filtering on the Episodes page.
// `url` is the episode link once published; leave empty while it is upcoming.
export const episodes: { n: number; title: string; pillar: PillarSlug; url: string }[] = [
  { n: 1, title: "Why We Started Kin by Voice", pillar: "untold-journey", url: "" },
  { n: 2, title: "Working Full-Time but Still Financially Struggling", pillar: "financial-reality", url: "" },
  { n: 3, title: "The Things Our Parents Never Taught Us About Money", pillar: "generational-wealth", url: "" },
  { n: 4, title: "Building a Business While Working a 9–5", pillar: "beyond-the-9-5", url: "" },
  { n: 5, title: "Growing Up Black and Learning About Wealth", pillar: "generational-wealth", url: "" },
  { n: 6, title: "Is a Salary Enough to Build Wealth?", pillar: "financial-reality", url: "" },
  { n: 7, title: "The Financial Pressure of Being an Immigrant", pillar: "weight-of-ambition", url: "" },
  { n: 8, title: "Entrepreneurship Without Financial Privilege", pillar: "beyond-the-9-5", url: "" },
  { n: 9, title: "Looking Successful but Struggling Financially", pillar: "weight-of-ambition", url: "" },
  { n: 10, title: "The First $10,000: Where Do You Begin?", pillar: "financial-reality", url: "" },
  { n: 11, title: "When Should You Quit Your 9–5?", pillar: "beyond-the-9-5", url: "" },
  { n: 12, title: "What Successful People Wish They Knew at 20", pillar: "next-generation", url: "" },
  { n: 13, title: "The Hidden Cost of Supporting Your Family", pillar: "weight-of-ambition", url: "" },
  { n: 14, title: "Why Some Businesses Fail", pillar: "untold-journey", url: "" },
  { n: 15, title: "Breaking the Cycle for the Next Generation", pillar: "next-generation", url: "" },
];

export const interviewQuestions = [
  "What did growing up teach you about money?",
  "What was your greatest financial mistake?",
  "What part of your journey does nobody see?",
  "What did success cost you?",
  "How did you build something while surviving financially?",
  "What opportunities do you wish you had growing up?",
  "What would you do differently if you were starting from zero?",
  "What knowledge would you pass on to the next generation?",
];

export const closingQuestion = "What wisdom would you leave behind for someone who is still becoming?";

export const guestTypes = [
  "Small business owners",
  "Financial planners",
  "Accountants",
  "Tradespeople",
  "Students",
  "Working parents",
  "Immigrants",
  "Educators",
  "Real estate professionals",
  "Entrepreneurs who have experienced failure",
];

export const roadmap = [
  { n: "01", title: "Kin by Voice", body: "The podcast. Establish the brand, share stories and build an audience.", status: "Now" },
  { n: "02", title: "Kin Community", body: "Networking for working professionals, youth and entrepreneurs.", status: "Next" },
  { n: "03", title: "Kin Academy", body: "Financial literacy workshops, resources and youth development programs.", status: "Future" },
  { n: "04", title: "Kin Connect", body: "Mentorship, professional networking and entrepreneurial connections.", status: "Future" },
  { n: "05", title: "Kin Summit", body: "An annual conference on financial education, entrepreneurship and generational progress.", status: "Future" },
  { n: "06", title: "Kin Foundation", body: "Supporting underserved youth through financial education, mentorship and scholarships.", status: "Future" },
];

export const values = [
  { title: "Authenticity & transparency", body: "Speak openly about money, failure and struggle; avoid fabricated success." },
  { title: "Accessibility & community", body: "Share knowledge across financial backgrounds and create opportunities for others." },
  { title: "Empowerment & accountability", body: "Provide applicable knowledge and encourage responsible decisions." },
  { title: "Legacy", body: "Build something that benefits future generations." },
];

export const promise = [
  { title: "A new perspective", body: "Help you understand a challenge differently." },
  { title: "A practical lesson", body: "Knowledge you can apply to everyday life." },
  { title: "An actionable next step", body: "A realistic way to move forward." },
];

export const realities = [
  "The person working two jobs to fund a business.",
  "The young adult who has never been taught about credit.",
  "The entrepreneur struggling to pay rent.",
  "The employee who wants to build something without risking their family’s financial security.",
  "The successful individual willing to explain the mistakes behind their achievements.",
];

export const taglines = [
  "Different journeys. Shared struggles. Collective growth.",
  "Where voices build futures.",
  "Connected by voice. Empowered by knowledge.",
  "The conversations we wish we grew up hearing.",
  "From surviving to building.",
  "Where ambition meets reality.",
  "Turning experience into inheritance.",
  "We speak so others can rise.",
];
