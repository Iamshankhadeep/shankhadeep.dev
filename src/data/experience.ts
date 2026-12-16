import type { StaticImageData } from "next/image";

// Defines the structure for a single work experience entry
export interface WorkExperience {
  id: number;
  company: string;
  logoUrl?: string | StaticImageData; // Optional company logo
  title: string;
  startDate: string; // e.g., "Jan 2020"
  endDate: string; // e.g., "Present" or "Dec 2021"
  responsibilities: string[];
  achievements?: string[]; // Optional
  technologies: string[];
}

// Array to hold all work experience entries
export const experiences: WorkExperience[] = [
  {
    id: 7,
    company: 'Sync Labs',
    title: 'Software Engineer',
    startDate: 'Oct 2025',
    endDate: 'Sep 2026',
    responsibilities: [
      'Built a video analysis API for the lip-sync agent. It used Gemini Flash to count speakers and detect obscured mouths from sampled frames, then stored the results in PostgreSQL.',
      'Used the analysis to skip unnecessary speaker selection and recommend a lip-sync model when faces were partially obscured.',
      'Made video generation retries safer by checking the generation ID and session state before each update. Late failure events could no longer overwrite a successful retry.',
      'Added progress tracking and cancellation for video imports, with checks to keep late webhooks from reopening cancelled jobs.',
      'Built a Stripe subscription API so users could upgrade without leaving the editor.',
    ],
    technologies: ['TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Gemini Flash', 'Stripe', 'React'],
  },
  {
    id: 1,
    company: 'Camcorder.Ai',
    title: 'Full Stack Developer',
    startDate: 'Aug 2023',
    endDate: 'Jun 2025',
    responsibilities: [
      'Built video previews with Remotion Player and rendered exports with Remotion Lambda.',
      'Integrated Deepgram transcription and built a word-level transcript editor for compositions with multiple videos.',
      'Processed video on demand with Modal and used Amazon S3 and CloudFront for media storage and delivery.',
    ],
    technologies: ['Remotion', 'TypeScript', 'JavaScript', 'React', 'S3', 'CloudFront', 'Deepgram', 'Modal', 'Lambda'],
  },
  {
    id: 2,
    company: 'Funnel Rolodex (ClickFunnels sister company)',
    title: 'Full Stack Developer',
    startDate: 'May 2021',
    endDate: 'Jul 2023',
    responsibilities: [
      'Added H.265, VP8 and VP9 encoding options and configurable constant rate factor (CRF) settings to the FFmpeg renderer.',
      'Contributed to Remotion Player, which plays React compositions as video in the browser.',
      'Added support for Apple M1 and custom puppeteer-core setups.',
    ],
    technologies: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Hasura', 'GraphQL', 'Stripe', 'AWS EBS', 'S3', 'Cognito', 'CloudWatch', 'Lambda'],
  },
  {
    id: 3,
    company: 'Remotion',
    title: 'Lead Collaborator',
    startDate: 'Feb 2021',
    endDate: 'Present',
    responsibilities: [
      'Added support for puppeteer-core, Apple M1.',
      'Supported H265, VP8/VP9 codecs, customized CRF in FFmpeg.',
      'Worked on @remotion/player to play React components as videos in-browser.',
    ],
    technologies: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'FFmpeg', 'Puppeteer'],
  },
  {
    id: 4,
    company: 'Technixia Automation',
    title: 'Full Stack Developer',
    startDate: 'Nov 2020',
    endDate: 'Mar 2021',
    responsibilities: [
      'Built an IoT mobile app using React Native, Redux, MQTT.',
      'Implemented MQTT server backend connected to MongoDB.',
      'Created dashboard web app to control IoT hardware.',
    ],
    technologies: ['React Native', 'Redux', 'JavaScript', 'MQTT', 'MongoDB', 'React'],
  },
  {
    id: 5,
    company: 'Delivast',
    title: 'Frontend Developer',
    startDate: 'Apr 2020',
    endDate: 'Nov 2020',
    responsibilities: [
      'Developed the delivast.co.za demo website.',
      'Added user-operator messaging service.',
      'Built a dashboard web app.',
      'Optimized React app load time (1.3s → 450ms).',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 6,
    company: 'Software Heritage',
    title: 'Open Source Contributor',
    startDate: 'Jan 2020',
    endDate: 'Mar 2020',
    responsibilities: [
      'Implemented Web API (URL, URLSearchParams).',
      'Added missing checkboxes for specific URLs.',
      'Created frontend algorithm to reduce backend requests.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS'],
  },
];
