export const site = {
  name: "Practical Psychology Consultancy Ltd",
  tagline:
    "Providing focused solutions to improve and enhance workers' well-being, performance, and productivity; as well as effective organisational functionality.",
  description:
    "Evidence-based workplace psychology, organisational consultancy, research design, and well-being support.",
  phoneDisplay: "+44 (0)7887 743295",
  phoneHref: "tel:+447887743295",
  emailUser: "info",
  emailDomain: "practicalpsychologyconsultancy.com",
  email: "info@practicalpsychologyconsultancy.com",
  address: ["Cherry Tree Court", "36 Ferensway", "Kingston-Upon-Hull", "HU2 8NH"],
  postalAddress: {
    streetAddress: "Cherry Tree Court, 36 Ferensway",
    addressLocality: "Kingston-Upon-Hull",
    postalCode: "HU2 8NH",
    addressCountry: "GB",
  },
  // Keyless Google Maps URLs for the office address above (the previous embed
  // pointed at the former Craven Park office).
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Cherry+Tree+Court%2C+36+Ferensway%2C+Kingston-Upon-Hull%2C+HU2+8NH",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Cherry+Tree+Court%2C+36+Ferensway%2C+Kingston-Upon-Hull%2C+HU2+8NH&output=embed",
  formAction: "https://formspree.io/mwpqbpgy",
  areaServed: ["United Kingdom", "International"],
  socials: [
    {
      label: "Twitter/X",
      href: "https://twitter.com/roxanelgervais",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dr-roxane-gervais/",
    },
  ],
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Resources", href: "/resources/" },
  { label: "Publications", href: "/publications/" },
  { label: "Contact", href: "/contact/" },
];

export const homeCopy = [
  "Practical Psychology Consultancy Ltd focuses on the evidence to support effective working within organisations, between and within teams, and for individuals. We advocate building a strategy that has at its core the development of your workforce, which when supported with the relevant structures, policies, practices, and interventions, will be able to realise its potential. We will achieve this for you through progressing a bespoke solution to address those safety, health and overall well-being issues, inclusive of mental health, which have arisen in your workplace.",
  "As a team of experienced and regulated psychologists, and organisational consultants, we will work with you to address your work-relevant organisational concerns.",
  "We will ensure that the solution we develop and propose adds value to your organisational practices and enhances your organisational climate, as well as your organisational culture.",
];

export const services = [
  {
    title: "Business Support",
    description:
      "We are a team of experienced and regulated psychologists. Using an evidence-based approach, we will work with you to develop a bespoke solution to address those safety, health and overall well-being issues, inclusive of mental health, which have arisen in your workplace. We will ensure that the solution adds value to your organisational practices and enhances your organisational culture.",
  },
  {
    title: "Research and Survey Design",
    description:
      "Our experience and expertise in these areas allow us to design research to meet your needs for whichever issue you wish to gain more insight. We will use research methods and techniques that will obtain the information that you wish to obtain, inclusive of developing accurate and meaningful surveys. Our expertise covers quantitative and qualitative methods and thereby allows us to use a triangulation approach in the research process to ensure a more robust practice.",
  },
  {
    title: "Addressing Work-Related Stress",
    description:
      "The sickness absence levels within organisations remain high in the United Kingdom due to mental ill health conditions, such as work-related stress, anxiety or depression. This workshop will outline an organisation's legal responsibility in managing work-related stress, which in turn can lead to work-relevant depression and anxiety. It will provide participants with evidence-based solutions that cover the triad structure within any organisation. These are the organisational level, the group or team level and the individual level. We will work with you to understand the causes of the work-related stress in your organisation, as well as knowing what works in supporting workers' well-being in the workplace and the tools to prevent, and if needed, address the mental ill health conditions that can arise within the workplace.",
  },
  {
    title: "Working through the Menopause",
    description:
      "The awareness about the menopause has increased and this benefits those who are experiencing or will experience this life change as they age. It is even more relevant for those women who are working during this change in their lives, as the workplace can be challenging at times, and the necessary support systems may not be in place. We can provide a one-day evidence-based workshop for those going through the change with the skills needed to function more effectively at home and at work, while ensuring they focus on maintaining their well-being. It allows a supportive environment to address those workplace challenges, at the same time as providing a networking opportunity to those attending.",
  },
  {
    title: "Leadership Development",
    description:
      "Leaders are the essence of an organisation. They provide strategic direction, make essential decisions to ensure that the business's functionality is effective; they solve any problems that may emerge; and they influence and support the workforce. This bespoke leadership development programme, inclusive of management training will assist the leaders in your organisation to enhance their individuals and business potential as well as improve their ability to gain the trust, respect, commitment and support of their teams.",
  },
];

// Resource guides. The `sections` text is transcribed from the PDFs in
// public/assets/articles/ so the guidance is readable as HTML, Markdown and
// llms.txt without opening the PDF. Keep it in sync if a PDF is replaced.
export const resources = [
  {
    category: "Leadership",
    items: [
      {
        slug: "5-tips-personal-leadership",
        title: "5 Essential Tips for Personal Leadership",
        url: "/assets/articles/5tips_personal_leadership.pdf",
        published: "2023",
        summary:
          "A one-page guide to five personal leadership habits: being open and available, embracing evidence-based change, encouraging worker participation, always questioning what is happening in the organisation, and getting to know your colleagues.",
        format: "list",
        sections: [
          {
            heading: "Be open and available",
            text: "You and those around you will benefit from being able to contact you to raise any issue that is of concern to them.",
          },
          {
            heading: "Embrace change",
            text: "Change is inevitable, with leaders either driving, supporting the change, or both. Change benefits when it is evidence-based and implements what works.",
          },
          {
            heading: "Encourage worker participation",
            text: "Workers who are encouraged to get involved are more likely to increase their well-being.",
          },
          {
            heading: "Always question",
            text: "What is happening in my organisation, and why is it happening?",
          },
          {
            heading: "Speak to your colleagues",
            text: "This is everyone who works in your business. Know who they are, their names, what they do, their challenges, and how you can support them at work.",
          },
        ],
      },
    ],
  },
  {
    category: "Mental Health",
    items: [
      {
        slug: "work-stressors-exploring-solutions",
        title: "Work Stressors: Exploring Solutions",
        url: "/assets/articles/work_stressors_exploring_solutions.pdf",
        published: "2023",
        summary:
          "Pairs six common work stressors (excessive demands, low control and autonomy, poor relationships, poor or no support, an undefined role, and poor change management) with a practical reaction for each.",
        format: "stressors",
        sections: [
          {
            heading: "Being given excessive demands",
            text: "Assess what is feasible and what is not; negotiate what is required and when.",
          },
          {
            heading: "Having low control and autonomy in what you do, and how you do it",
            text: "Consider what you can control. Adjust what you can, so it is more meaningful for you.",
          },
          {
            heading: "Dealing with poor relationships",
            text: "Build personal networks in and out of work; maintain a professional attitude with challenging relationships.",
          },
          {
            heading: "Experiencing poor or no support",
            text: "Request support and assistance when needed. Nurture social support inside and outside work.",
          },
          {
            heading: "Working in an undefined role",
            text: "Raise this with your line manager and work together to redefine the role.",
          },
          {
            heading: "Experiencing poor change management",
            text: "Explore those aspects of the change that support your work.",
          },
        ],
      },
    ],
  },
  {
    category: "Coaching",
    items: [
      {
        slug: "six-coaching-outcomes",
        title: "Six Coaching Outcomes",
        url: "/assets/articles/six_coaching_outcomes.pdf",
        published: "2023",
        summary:
          "Explains six benefits of coaching: it facilitates empowerment, improves well-being, supports personal and professional development, enhances work engagement, increases work performance, and increases job satisfaction.",
        format: "list",
        closing: "Coaching. Explore its benefits.",
        sections: [
          {
            heading: "Facilitates empowerment",
            text: "Coaching supports you to explore and attain your full potential. As a process, it focuses on goal setting with a specific emphasis on attaining future goals. It helps you with establishing boundaries and setting priorities to better manage your life and work, ensuring a more rewarding life.",
          },
          {
            heading: "Improves well-being",
            text: "Coaching improves well-being by assisting you in becoming skilled at goal setting, a proactive skill which reduces burnout. Another learned skill is the ability to reflect - on oneself, one's action, and to have a more effective response to work stress. Further, coaching enhances your coping skills to better support your self-confidence, your relationships at work, in processing information, and your work-life balance.",
          },
          {
            heading: "Supports personal and professional development",
            text: "Coaching provides you with assistance and guidance to achieve tangible outcomes such as improved communication skills; it aids you in becoming more confident in setting and achieving career and personal goals. Coaching increases self-awareness, which in turn enriches self-esteem and confidence.",
          },
          {
            heading: "Enhances work engagement",
            text: "Coaching assists with improving your awareness, in developing your personal strengths, as well as your individual resources. These actions in turn facilitate increased work engagement. Work engagement as one of the positive, work-related states of well-being, contributes to subjective well-being.",
          },
          {
            heading: "Increases work performance",
            text: "Coaching nurtures your performance through determining and implementing those goals that are intrinsic to your interests and your identity. It sets in place a self-regulation framework to allow you to recognise your strengths and challenges, in planning how best to address goal setting, time management, being receptive to feedback, and strategies for coping with stress and anxiety.",
          },
          {
            heading: "Increases job satisfaction",
            text: "Coaching upskills you by strengthening you to develop new work skills, and by intensifying your ability to deal effectively with those unanticipated work events that arise. These skills assist you in increasing your job satisfaction.",
          },
        ],
      },
      {
        slug: "assess-work-effectiveness",
        title: "Assess Work Effectiveness",
        url: "/assets/articles/assess_work_effectiveness.pdf",
        published: "2023",
        summary:
          "A short self-assessment, \"Working effectively. Are you?\", that asks you to rate how effective you felt at work on a 1 to 9 scale across three areas: getting things done, getting on well with others, and taking care of yourself.",
        format: "scale",
        intro:
          "When you were last at work, please indicate how generally effective you felt you were in the following areas.",
        sections: [
          {
            heading: "Getting things done",
            text: "How successful were you in completing planned activities, or responding to the cognitive demands made on you to carry out jobs and tasks?",
            scale: "1 (not very effective) to 9 (very effective)",
          },
          {
            heading: "Getting on well with others",
            text: "How successful were you in using your social and interpersonal skills in meeting the emotional needs you perceived in others?",
            scale: "1 (not at all) to 9 (very much so)",
          },
          {
            heading: "Taking care of yourself",
            text: "How successful were you in managing your own emotional needs of taking your own wishes into account?",
            scale: "1 (not at all) to 9 (very much so)",
          },
        ],
      },
    ],
  },
];

for (const group of resources) {
  for (const item of group.items) {
    item.category = group.category;
    item.markdownUrl = `/resources/${item.slug}.md`;
  }
}

export const allResources = resources.flatMap((group) => group.items);

export const publications = [
  {
    title: "The effects of strategic organisational change and practices on psychosocial risks",
    description:
      "Organisational change is a useful process within an organisation, and could lead to improved practices and procedures. However, it tends to occur to a greater extent during periods of recession or economic turmoil. Regardless as to when it occurs, it is useful to explore the impacts of these changes on occupational safety and health (OSH). This article examines the relationship between various organisational practices (such as, lean production, downsizing and resizing, globalisation, outsourcing, continuous improvement, and process reengineering), and how they affect psychosocial risks in the workplace. In addition, the implications for workers' health and wellbeing are outlined and discussed.",
    url: "https://oshwiki.osha.europa.eu/en/themes/effects-organisational-practices-psychosocial-risks",
    source: "OSHwiki (EU-OSHA)",
  },
  {
    title: "Prevention of work-related violence to staff in the education sector",
    description:
      "One of the risks to which staff in the education sector are exposed is violence. When workers are exposed to violence, it may impact adversely on their health and wellbeing. Additionally, this may affect their ability to function as educators. This article focuses mainly on third-party violence, i.e. that which is perpetrated against staff by pupils / students / parents, but provides as well some information on violence perpetrated by colleagues. It outlines the impact that work-related violence has on those who experience it, and presents good practice and prevention examples that are available for educational institutions and workers in this sector.",
    url: "https://oshwiki.osha.europa.eu/en/themes/prevention-work-related-violence-staff-education-sector",
    source: "OSHwiki (EU-OSHA)",
  },
  {
    title: "Worker participation in the United Kingdom",
    description:
      "In the United Kingdom, worker participation is promoted as an essential element of the work environment. It is accepted that workers are key sources of information about the jobs in which they are engaged and are therefore in the best position to work with management as well as safety and health personnel to develop safer work systems and practices. It is known also that effective worker participation, or the more widely used term in the United Kingdom, worker involvement, could help to reduce accidents and ill health. This article explores worker participation and representation in respect of occupational safety and health (OSH) across the sector level and the enterprise level.",
    url: "https://oshwiki.osha.europa.eu/en/themes/worker-participation-united-kingdom",
    source: "OSHwiki (EU-OSHA)",
  },
  {
    title: "Detachment and recovery after work: An overview",
    description:
      "Psychological detachment, i.e. the need to detach from work, when not at work, is becoming more vital, due to the increasing technological advances that make it easier to stay connected to the workplace, through e.g. e-mail, smart phones and teleworking. These changes have contributed to researchers progressively highlighting the importance of recovery from the work environment, especially in terms of maintaining a good balance between work and life, and thereby, enabling better health and wellbeing. This article discusses the detachment and recovery concepts; their relationship; and impact on workers' health, wellbeing and productivity.",
    url: "https://oshwiki.osha.europa.eu/en/themes/detachment-and-recovery-after-work-overview",
    source: "OSHwiki (EU-OSHA)",
  },
  {
    title: "Presenteeism: An overview",
    description:
      "Presenteeism as a concept is increasing in importance in the work environment. It occurs when workers go to work when ill and are unable to perform effectively due to their ill health. Due to this loss in productivity, it has been estimated that presenteeism costs organisations more than sickness absence, and as such should be monitored to a greater extent. It impacts on workers' health, wellbeing and resilience, as well as organisational health. These issues are discussed as are the implications for workplace policies and practices to manage presenteeism.",
    url: "https://oshwiki.osha.europa.eu/en/themes/presenteeism-overview",
    source: "OSHwiki (EU-OSHA)",
  },
  {
    title: "Workaholism and the culture of competition: OSH consequences",
    description:
      "This article defines workaholism and the culture of competition. These concepts are not usually considered from an occupational safety and health (OSH) perspective. With respect to workaholism, most of the information on this topic thus far has either been anecdotal or has used a clinical approach. However, as one of the consequences of these behaviours could be ill health, they should be viewed as a risk within the workplace. The benefits of addressing these behaviours in the work environment by implementing good practice are discussed.",
    url: "https://oshwiki.osha.europa.eu/en/themes/workaholism-and-culture-competition-osh-consequences",
    source: "OSHwiki (EU-OSHA)",
  },
];

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

for (const entry of [...services, ...publications]) {
  entry.slug ??= slugify(entry.title);
}

export const accreditations = [
  {
    name: "Chartered Psychologist",
    issuer: "British Psychological Society",
    issuerUrl: "https://www.bps.org.uk/",
    credentialCategory: "Professional chartership",
    logo: "/assets/images/chartered_psychologist_logo.webp",
    logoWidth: 318,
    logoHeight: 110,
  },
  {
    name: "Health and Care Professions Council (HCPC) Registered",
    shortName: "HCPC Registered",
    issuer: "Health and Care Professions Council",
    issuerUrl: "https://www.hcpc-uk.org/",
    credentialCategory: "Professional registration",
    logo: "/assets/images/hpc-reg-logo.webp",
    logoWidth: 144,
    logoHeight: 144,
  },
];

export const founder = {
  name: "Dr. Roxane Gervais",
  shortName: "Roxane",
  jobTitle: "Chartered Psychologist and Founder, Practical Psychology Consultancy Ltd",
  description:
    "Chartered Psychologist and HCPC-registered psychologist with expertise in research design, survey design, psychological assessment, organisational change, organisational development, psychometrics, and career development.",
  image: "/assets/images/roxy_transparent_background.png",
  portrait: "/assets/images/roxy-720.avif",
  sameAs: ["https://www.linkedin.com/in/dr-roxane-gervais/", "https://twitter.com/roxanelgervais"],
  knowsAbout: [
    "Research design",
    "Survey design",
    "Psychological assessment",
    "Organisational change",
    "Organisational development",
    "Psychometrics",
    "Career development",
    "Occupational safety and health",
    "Psychosocial risks",
  ],
};

export const aboutCopy = {
  consultancy: {
    eyebrow: "The consultancy",
    title: "Evidence-based organisational support",
    lead: "We work with organisations to develop bespoke solutions for safety, health, well-being, mental health, and effective organisational culture.",
    paragraphs: [
      "We are a team of experienced and regulated psychologists. Using an evidence-based approach, we will work with you to develop a bespoke solution to address those safety, health and overall well-being issues, inclusive of mental health, which have arisen in your workplace. We will ensure that the solution adds value to your organisational practices and enhances your organisational culture.",
    ],
  },
  founderParagraphs: [
    "Dr. Roxane Gervais is a highly goal-oriented professional with strong data analytic and interpretation experience. She is highly experienced in research design, survey design, psychological assessment, organisational change, organisational development, psychometrics, and career development.",
    "Roxane is extremely organised with the ability to manage multiple projects and meet deadlines. She has years of experience working in diverse teams and in international environments, with a strong work ethic combined with a commitment to excellence in all projects undertaken.",
  ],
};

// Metadata verified against YouTube for each video ID.
export const videos = [
  {
    id: "o9Y3M0M_axA",
    title: "Roxane Gervais, United Kingdom",
    channel: "WorldCongress2014",
    uploadDate: "2013-04-17T13:30:05-07:00",
    watchUrl: "https://www.youtube.com/watch?v=o9Y3M0M_axA",
    embedUrl: "https://www.youtube-nocookie.com/embed/o9Y3M0M_axA",
    thumbnailUrl: "https://i.ytimg.com/vi/o9Y3M0M_axA/hqdefault.jpg",
  },
  {
    id: "aYImNDUTeWU",
    title: "Employee Wellness Conference 2016: The Government's strategy on wellness",
    channel: "REBA Global",
    uploadDate: "2016-07-13T03:42:13-07:00",
    watchUrl: "https://www.youtube.com/watch?v=aYImNDUTeWU",
    embedUrl: "https://www.youtube-nocookie.com/embed/aYImNDUTeWU",
    thumbnailUrl: "https://i.ytimg.com/vi/aYImNDUTeWU/hqdefault.jpg",
  },
];

// Visible page copy shared by the Astro pages and the Markdown mirrors.
export const pageCopy = {
  home: {
    intro: {
      eyebrow: "Evidence-led support",
      title: "Focused solutions for healthier organisations",
      lead: "Support for organisations, teams, and individuals, shaped around the realities of your workplace.",
    },
    services: {
      eyebrow: "Services",
      title: "Practical help for complex workplace needs",
      lead: "Programmes and consultancy shaped around evidence, worker well-being, and organisational effectiveness.",
    },
    resources: {
      eyebrow: "Resources",
      title: "Short guides for leadership, mental health, and coaching",
    },
    accreditations: {
      eyebrow: "Professional standing",
      title: "Experienced and regulated psychologists",
      lead: "The consultancy combines psychology, organisational development, research, and evidence-based practice.",
    },
  },
  about: {
    hero: {
      eyebrow: "About",
      title: "Supporting every aspect of your work",
      subtitle:
        "Practical Psychology Consultancy Ltd works to support all aspects of your work to ensure your desired outcome.",
    },
    videos: {
      eyebrow: "Videos",
      title: "Workplace well-being conversations",
      lead: "Selected video resources from Dr. Roxane Gervais.",
    },
  },
  services: {
    hero: {
      eyebrow: "Services",
      title: "Bespoke support for workplace well-being and performance",
      subtitle:
        "Consultancy, workshops, research, and development programmes built around evidence and your organisation's context.",
    },
    intro: {
      eyebrow: "What we do",
      title: "Services shaped to your organisation",
      lead: "Each engagement is designed around the structures, practices, people, and pressures already present in your workplace.",
    },
    cta: {
      title: "Need a focused conversation first?",
      text: "Share the issue you are trying to solve and we will help identify the right next step.",
    },
  },
  resources: {
    hero: {
      eyebrow: "Resources",
      title: "Evidence-informed guides to download",
      subtitle:
        "Practical PDFs covering leadership, work stressors, coaching outcomes, and work effectiveness.",
    },
    intro: {
      eyebrow: "PDF library",
      title: "Resources by topic",
      lead: "Downloadable guides for immediate reference and team discussion, each with a short summary and a plain-text version.",
    },
  },
  publications: {
    hero: {
      eyebrow: "Publications",
      title: "Research",
      subtitle:
        "Selected articles on organisational change, psychosocial risk, participation, recovery, presenteeism, and work culture.",
    },
    intro: {
      eyebrow: "Articles",
      title: "Selected publications",
      lead: "Articles by Dr. Roxane Gervais published on OSHwiki, the occupational safety and health encyclopaedia of the European Agency for Safety and Health at Work (EU-OSHA).",
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Start a focused conversation",
      subtitle: "Tell us what is happening in your organisation and what you would like to improve.",
    },
    intro: {
      eyebrow: "Get in touch",
      title: "Contact Practical Psychology Consultancy",
      lead: "Use the form, call directly, or contact us by email.",
    },
  },
};
