export const contact = {
  phone: "+ 152-6485-5467",
  tel: "tel:+15264855467",
  email: "info@ensaf.com",
  mailto: "mailto:info@ensaf.com",
  address: "371 7th Ave, New York, NY 10001",
  map: "https://maps.google.com/?q=371+7th+Ave,+New+York,+NY+10001",
};

export const nav: { label: string; href: string; items?: { label: string; href: string }[] }[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  {
    label: "Pages",
    href: "#attorneys",
    items: [
      { label: "Our Attorneys", href: "#attorneys" },
      { label: "Work Process", href: "#process" },
      { label: "Pricing Plans", href: "#pricing" },
      { label: "Testimonials", href: "#testimonials" },
    ],
  },
  { label: "Practice", href: "#services" },
  { label: "Cases", href: "#cases" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const slides = [
  {
    eyebrow: "Your Legal Shield",
    title: "Experienced Lawyers, Proven Results",
    image: "/images/hero-1.jpg",
    alt: "Bronze statue of Lady Justice holding scales",
  },
  {
    eyebrow: "Standing Beside You",
    title: "Trusted Counsel In Every Court",
    image: "/images/hero-2.jpg",
    alt: "Stone columns of a courthouse seen from below",
  },
  {
    eyebrow: "Decades Of Practice",
    title: "Deep Knowledge, Clear Advice",
    image: "/images/hero-3.jpg",
    alt: "Antique law books on a wooden shelf",
  },
];

export const services = [
  {
    icon: "gavel",
    title: "Criminal Law",
    text: "Defense representation for a wide range of criminal charges. Investigations, evidence analysis and bail applications.",
    points: ["Bail and pre-trial applications", "Evidence review and investigation", "Trial defense and appeals"],
  },
  {
    icon: "briefcase",
    title: "Corporate Law",
    text: "Business contracts, mergers, acquisitions and compliance. Intellectual property protection and corporate governance.",
    points: ["Contract drafting and negotiation", "Mergers and acquisitions", "Governance and compliance"],
  },
  {
    icon: "users",
    title: "Family Law",
    text: "Divorce, child custody, child support and alimony. Prenuptial and postnuptial agreements, and domestic violence.",
    points: ["Divorce and separation", "Custody and child support", "Prenuptial and postnuptial agreements"],
  },
  {
    icon: "house",
    title: "Real Estate Law",
    text: "Property transactions, leases and zoning issues. Real estate disputes, title searches and registration.",
    points: ["Purchase, sale and lease agreements", "Zoning and land-use issues", "Title searches and disputes"],
  },
  {
    icon: "bandage",
    title: "Personal Injury Law",
    text: "Claims after accidents, workplace injuries and medical negligence. Insurance negotiation and trial representation.",
    points: ["Road and workplace accidents", "Medical negligence", "Insurance negotiation"],
  },
  {
    icon: "shield",
    title: "Health Care Policy",
    text: "Examining policies related to private and public health insurance, including Medicare, Medicaid and the Affordable Care Act.",
    points: ["Medicare and Medicaid matters", "Provider compliance", "Coverage disputes and appeals"],
  },
] as const;

export const attorneys = [
  { name: "Michel Phelops", role: "Chief Justice", image: "/images/team-1.jpg" },
  { name: "Sarah Rahman", role: "Attorney", image: "/images/team-2.jpg" },
  { name: "Smith Miller", role: "Attorney", image: "/images/team-3.jpg" },
  { name: "Samira Khan", role: "Attorney", image: "/images/team-4.jpg" },
  { name: "Daniel Cole", role: "Senior Attorney", image: "/images/team-5.jpg" },
];

export const steps = [
  {
    title: "Initial Consultation",
    text: "We prioritize understanding your concerns and aligning with your goals. Your satisfaction is our top priority.",
    image: "/images/process-1.jpg",
  },
  {
    title: "Case Evaluation",
    text: "Our experienced lawyers thoroughly analyze the facts of each case, then apply the relevant laws to give you clear advice.",
    image: "/images/process-2.jpg",
  },
  {
    title: "Legal Strategy",
    text: "We develop a customized plan to protect your rights and achieve the best possible outcome.",
    image: "/images/process-3.jpg",
  },
];

export const cases = [
  { title: "Partnership Agreement", area: "Corporate Law", image: "/images/case-1.jpg" },
  { title: "Board Governance Review", area: "Corporate Law", image: "/images/case-2.jpg" },
  { title: "Contract Negotiation", area: "Real Estate Law", image: "/images/case-3.jpg" },
  { title: "Workplace Claim", area: "Personal Injury Law", image: "/images/case-4.jpg" },
  { title: "Licensing Dispute", area: "Corporate Law", image: "/images/case-5.jpg" },
  { title: "Settlement Meeting", area: "Family Law", image: "/images/case-6.jpg" },
  { title: "Initial Consultation", area: "Family Law", image: "/images/case-7.jpg" },
  { title: "Policy Workshop", area: "Health Care Policy", image: "/images/case-8.jpg" },
];

export const testimonials = [
  {
    name: "Monica D’suza",
    role: "UI/UX Designer",
    image: "/images/client-1.jpg",
    text: "I was struggling with a family law matter for months before I found Ensaf. They not only gave me the solution I needed, they explained how to prevent the issue from happening again. I’m so grateful for their help.",
  },
  {
    name: "Monks Millar",
    role: "UI/UX Designer",
    image: "/images/client-2.jpg",
    text: "The team is incredibly knowledgeable and patient, and they always go the extra mile. Every question I had was answered in plain language, and I would recommend them to anyone.",
  },
  {
    name: "Elena Hart",
    role: "Business Owner",
    image: "/images/client-3.jpg",
    text: "They reviewed our supplier contracts and found problems we had missed for years. The advice was direct, the timeline was clear, and there were no surprises on the invoice.",
  },
  {
    name: "Robert Lane",
    role: "Property Investor",
    image: "/images/client-4.jpg",
    text: "A title dispute was holding up our sale. Ensaf took over the paperwork, dealt with the other side and kept me informed at every step until we closed.",
  },
];

const features = [
  "Criminal defense with junior lawyer",
  "Domestic violence with junior lawyer",
  "Family violence disputed case",
  "Personal injury law defense",
];

export const plans = [
  { name: "Basic Plan", price: 355, text: "Consultation with a lawyer for your personal solution with Basic plan.", features },
  { name: "Standard Plan", price: 455, text: "Consultation with a lawyer for your personal solution with Standard plan.", features, featured: true },
  { name: "Premium Plan", price: 555, text: "Consultation with a lawyer for your personal solution with Premium plan.", features },
];

export const posts = [
  {
    title: "Steps To Pursue A Career As A Legal Project Manager",
    image: "/images/blog-1.jpg",
    author: "Jonson",
    date: "26 Sep, 2024",
    comments: 3,
    body: [
      "Legal project managers keep complex matters on schedule and on budget. They sit between lawyers, clients and support teams, so clear communication matters as much as legal knowledge.",
      "Start by learning how matters move through a firm, then build formal project skills such as scoping, budgeting and risk tracking. Experience as a paralegal or in legal operations is a common way in.",
    ],
  },
  {
    title: "The Advantages Of Choosing A Public Defender",
    image: "/images/blog-2.jpg",
    author: "Jonson",
    date: "26 Sep, 2024",
    comments: 3,
    body: [
      "Public defenders spend their working lives in criminal court. They know the local judges, the prosecutors and the procedures, and that familiarity can be a real advantage.",
      "Caseloads can be heavy, so come to each meeting prepared: bring your documents, write down your questions and keep your contact details up to date.",
    ],
  },
  {
    title: "Technology Is Revolutionizing The Legal Sector",
    image: "/images/blog-3.jpg",
    author: "Jonson",
    date: "26 Sep, 2024",
    comments: 3,
    body: [
      "Document review, research and scheduling once took up much of a legal team’s week. Better software now handles more of the routine work, leaving time for judgment and advice.",
      "Clients benefit from faster answers and easier access to their files. Confidentiality still comes first, so any tool should be checked carefully before it touches case information.",
    ],
  },
  {
    title: "What To Expect On Your First Day In Court",
    image: "/images/blog-4.jpg",
    author: "Jonson",
    date: "26 Sep, 2024",
    comments: 3,
    body: [
      "Arrive early, dress neatly and allow time for security. Your lawyer will usually meet you beforehand to go over the order of events.",
      "Speak only when asked, answer the question you were given, and take a moment to think if you need one. It is fine to say you do not understand a question.",
    ],
  },
];
