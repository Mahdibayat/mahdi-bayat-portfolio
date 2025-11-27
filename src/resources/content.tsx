import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Row, Text, SmartLink } from "@once-ui-system/core";

const person: Person = {
  firstName: "Mahdi",
  lastName: "Bayat",
  name: `Mahdi Bayat`,
  role: "Frontend Engineer",
  avatar: "/images/mahdibayat.jpg",
  email: "mahdibayat2@hotmail.com",
  location: "Asia/Tehran", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: [], // optional: Leave the array empty if you don't want to display languages
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Mahdibayat",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "www.linkedin.com/in/mahdi-bayat-2aa8492a0",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Frontend Engineer</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">React</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          NextJs
        </Text>
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4">Typescript</Text>
      </Row>
    ),
    href: "#",
  },
  subline: (
    <>
      Frontend developer with{" "}
      <Text as="span" size="xl" weight="strong">
        6+
      </Text>{" "}
      years of experience working with React, Next.js, and TypeScript. Built
      production-grade applications in airline, Web3/NFT, and vehicle tracking
      industries.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Lead Frontend Developer responsible for building and maintaining airline web applications using React, Next.js, TypeScript, and Tailwind.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Developed high-performance booking flows Improved UI consistency and
        code architecture Integrated internal APIs and enhanced UX across the
        platform
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Flysepehran",
        timeframe: "April 2023 - Present",
        role: "Frontend Developer",
        achievements: [
          <>
            FlySepehran is an airline company. I worked as the Lead Frontend
            Developer, responsible for developing and maintaining
            flysepehran.com
          </>,
          <>
            booking.flysepehran.com using Next.js, React, and TypeScript.
            Focused on multi-language support, security, and performance
            optimization. <br />
            <SmartLink href="https://flysepehran.com">
              flysepehran.com
            </SmartLink>
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/flysepehran/flysepehran.avif",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Xitonix",
        timeframe: "July 2021 – Present",
        role: "Frontend Developer",
        achievements: [
          <>
            7Working alongside my other projects, I have been responsible for
            developing and maintaining the company’s frontend web platforms
          </>,
          <>
            admin panels, PWA, tracking systems, and related web applications.
            The company specializes in vehicle security and GPS tracking
            solutions.
            <br />
            <SmartLink href="https://xitonix.com"> xitonix.com</SmartLink>
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/xitonix/xitonix.avif",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Synthetics Solutions (Miami, USA), Miami",
        timeframe: "October 2022 – March 2023",
        role: "Frontend - web3",
        achievements: [
          <>
            Worked with Synthetics Solutions (Miami, USA), a company focused on
            NFT and Web3 development on the Solana network. Contributed to
            various innovative projects and concepts. syntheticsolutions
          </>,
        ],
        images: [],
      },
      {
        company: "hoomaan.co",
        timeframe: "November 2019 – October 2022",
        role: "Frontend Developer",
        achievements: [
          <>
            The company specializes in website design, mobile application
            development, and SEO. This was where I began my professional career
            in frontend development.
          </>,
          <>
            <SmartLink href="https://shenasamelk.com/">Shenasa Melk</SmartLink>
          </>,
        ],
        images: [
          {
            src: "/images/projects/shenasamelk/shenasamelk.avif",
            alt: "shenasa Project",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Kashmar University of Higher Education, Kashmar B.Sc",
        description: (
          <>
            B.Sc. in Water Engineering (with focus on data analysis and software
            modeling)
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "",
        description: null,
        tags: [
          {
            name: "React",
            icon: "react",
          },
          {
            name: "NextJs",
            icon: "nextJs",
          },
          {
            name: "Typescript",
            icon: "typescript",
          },
          {
            name: "nodeJs",
            icon: "nodeJs",
          },
          {
            name: "git",
            icon: "git",
          },
          {
            name: "web3",
            icon: "web3",
          },
          {
            name: "Tailwind",
            icon: "tailwind",
          },
          {
            name: "leaflet",
            icon: "leaflet",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

export { person, social, home, about, work };
