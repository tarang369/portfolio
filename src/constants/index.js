import {
    carrent,
    javascript,
    jobit,
    mongodb,
    nodejs,
    reactjs,
    tailwind,
    tripguide,
} from "../assets";

export const navLinks = [
    {
        id: "work",
        title: "Work",
    },
    {
        id: "about",
        title: "About",
    },
    {
        id: "testimonials",
        title: "Testimonials",
    },
    {
        id: "contact",
        title: "Get In Touch",
    },
];

export const heroContent = {
    eyebrow: "Developer",
    name: {
        first: "Tarang",
        last: "Jain",
    },
    description:
        "Crafting exceptional digital experiences through modern web technologies",
    primaryCta: {
        label: "Get In Touch",
        href: "#contact",
    },
    secondaryCta: {
        label: "View Work",
        href: "#work",
    },
};

export const aboutContent = {
    eyebrow: "About",
    description:
        "I turn complex ideas into seamless experiences; creating pixel-perfect, user-centric designs that enhance digital experiences",
};

export const stats = [
    {
        value: "5+",
        label: "Years of Experience",
    },
    {
        value: "7+",
        label: "Projects Shipped",
    },
    {
        value: "10+",
        label: "Happy Clients",
    },
    {
        value: "∞",
        label: "Happy Clients",
    },
];

export const stackGroups = [
    {
        title: "Frontend",
        items: [
            {
                label: "Javascript",
                icon: javascript,
            },
            {
                label: "React",
                icon: reactjs,
            },
            {
                label: "Next.js",
                glyph: "N",
            },
            {
                label: "Tailwind CSS",
                icon: tailwind,
            },
        ],
    },
    {
        title: "Backend",
        items: [
            {
                label: "Node.js",
                icon: nodejs,
            },
        ],
    },
    {
        title: "Database",
        items: [
            {
                label: "MongoDB",
                icon: mongodb,
            },
            {
                label: "PostgreSQL",
                glyph: "P",
            },
        ],
    },
];

export const projects = [
    {
        id: "proapp",
        index: "1.",
        title: "ProApp - Mobile App",
        subtitle: "React Native",
        href: "https://example.com/proapp",
        image: jobit,
    },
    {
        id: "zebpay",
        index: "2.",
        title: "Zebpay - Dashboard",
        subtitle: "Next.JS • Emotion",
        href: "https://example.com/zebpay",
        image: tripguide,
    },
    {
        id: "claimslate",
        index: "3.",
        title: "Claimslate",
        subtitle: "Next.JS",
        href: "https://example.com/claimslate",
        image: carrent,
    },
    {
        id: "socialstar",
        index: "4.",
        title: "Socialstar",
        subtitle: "Next.JS",
        href: "https://example.com/socialstar",
        image: null,
    },
];

export const experiences = [
    {
        id: "allps",
        company: "ALLPS",
        year: "2023",
        role: "Frontend Developer",
        description:
            "I turn complex ideas into seamless experiences; creating pixel-perfect, user-centric designs that enhance digital experiences.",
        tags: ["React", "Next.JS", "Tailwind CSS", "ShadCN"],
        resumeHref: "mailto:tarang@gmail.com?subject=Resume%20Request",
    },
    {
        id: "procreator",
        company: "Procreator",
        year: "2022",
        role: "Frontend Developer",
        description:
            "Partnered with product and design teams to craft polished interfaces, ship high-quality user flows, and improve component consistency across projects.",
        tags: ["Figma", "React", "Design Systems"],
        resumeHref: "mailto:tarang@gmail.com?subject=Resume%20Request",
    },
    {
        id: "socialstar-role",
        company: "Socialstar",
        year: "2020 - 2022",
        role: "Full Stack Developer",
        description:
            "Built and scaled production-ready features across the stack, balancing frontend performance, backend APIs, and delivery speed for client-facing products.",
        tags: ["Node.js", "MongoDB", "REST APIs"],
        resumeHref: "mailto:tarang@gmail.com?subject=Resume%20Request",
    },
];

export const testimonials = [
    {
        id: "kritika",
        quote: "I have worked with Tarang Jain, he is an amazing developer, pays attention to detail, very hard working and a good team player.",
        name: "Kritika Mehta",
        title: "Product Designer",
        initials: "KM",
    },
    {
        id: "poonam",
        quote: "A passionate, enthusiastic and curious developer. During his tenure he worked on multiple projects with very strict deadlines but he performed extremely well even under pressure.",
        name: "Poonam Dhoot",
        title: "Manager / Data Engineer",
        initials: "PD",
    },
    {
        id: "smitha",
        quote: "Tarang is passionate about writing code and solving problems through the development of creative and innovative software.",
        name: "Smitha N",
        title: "Manager",
        initials: "SN",
    },
    {
        id: "shreya",
        quote: "Tarang brings thoughtful engineering and strong collaboration to every product conversation. He turns ambiguity into crisp execution quickly.",
        name: "Shreya Patil",
        title: "Product Lead",
        initials: "SP",
    },
    {
        id: "naman",
        quote: "He combines design sensitivity with dependable frontend delivery, which makes him especially effective on modern product teams.",
        name: "Naman Batra",
        title: "Engineering Manager",
        initials: "NB",
    },
];

export const contactContent = {
    eyebrow: "Connect With Me",
    footerTitle: "Thank You For Stopping By",
    email: "tarang@gmail.com",
    fields: {
        name: {
            label: "Name*",
            placeholder: "Enter your name",
        },
        email: {
            label: "Email*",
            placeholder: "Enter your email",
        },
        message: {
            label: "Message",
            placeholder: "Tell me about your project",
        },
    },
};

export const socialLinks = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/",
        icon: "instagram",
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/",
        icon: "facebook",
    },
    {
        label: "X",
        href: "https://x.com/",
        icon: "x",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: "linkedin",
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/",
        icon: "youtube",
    },
];
