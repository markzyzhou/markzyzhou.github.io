// All the English text on the site. The Chinese version is in profile.zh.ts:
// when you change one, change the other.

export const profile = {
  name: 'Mark Zhou',
  title: 'Technical Lead, Compute SRE',
  headline: 'I lead compute reliability work at TikTok in Dublin.',
  about:
    'My work covers compute infrastructure, the Kubernetes platform and the tools people use to operate them, including AI agents. Before TikTok I spent six years at Huawei, first writing software in Shenzhen, then in site reliability and solutions architecture in Ireland.',
  description:
    'Mark Zhou is a technical lead in compute SRE at TikTok in Dublin, working on Kubernetes, infrastructure reliability and AI agents for operations.',
  email: 'zhouzhongyuan96@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mark-zhou-05841427a',
  github: 'https://github.com/markzyzhou',
};

export type Role = {
  title: string;
  org: string;
  place?: string;
  start: string; // YYYY-MM, first month
  end?: string; // YYYY-MM, last month. Leave out for the current role.
  kind: 'tiktok' | 'huawei' | 'study';
  text?: string;
};

// Newest first.
export const roles: Role[] = [
  {
    title: 'Technical Lead, Compute SRE',
    org: 'TikTok',
    place: 'Dublin',
    start: '2026-05',
    kind: 'tiktok',
    text: 'Compute infrastructure and Kubernetes platform engineering, with a focus on reliability and observability. I also work on the operations management platform and on using AI agents to make operations more efficient.',
  },
  {
    title: 'Site Reliability Engineer',
    org: 'TikTok',
    place: 'Ireland',
    start: '2024-10',
    end: '2026-05',
    kind: 'tiktok',
    text: 'On-call cover and incident response, routine health checks and alerting. I also worked on making the operations platform more efficient, on decommissioning data centres, and in depth on Kubernetes components.',
  },
  {
    title: 'Solutions Architect',
    org: 'Huawei',
    place: 'Ireland',
    start: '2023-09',
    end: '2024-10',
    kind: 'huawei',
    text: 'Worked with software partners to integrate their products with Huawei Cloud services, databases and Kubernetes. Met cloud native vendors at KubeCon Paris 2024 to build partnerships.',
  },
  {
    title: 'Site Reliability Engineer',
    org: 'Huawei',
    place: 'Ireland',
    start: '2021-09',
    end: '2023-09',
    kind: 'huawei',
    text: 'SRE lead for the Kubernetes, load balancing and MLOps platforms, covering upgrades, automated deployment, monitoring, cost and disaster recovery drills. The Kubernetes platform ran without incidents. Received Huawei’s Future Star award.',
  },
  {
    title: 'Software Engineer',
    org: 'Huawei',
    place: 'Shenzhen',
    start: '2018-07',
    end: '2021-08',
    kind: 'huawei',
    text: 'Open source work at Huawei’s 2012 Labs, on Apache ServiceComb and the openEuler community.',
  },
  {
    title: 'Bachelor’s degree, Intelligence Science and Technology',
    org: 'Beijing University of Posts and Telecommunications',
    start: '2014-09',
    end: '2018-06',
    kind: 'study',
  },
];

export type Project = {
  name: string;
  context: string;
  problem: string;
  work: string;
  result: string;
  link?: string;
};

// The "Earlier projects" section appears once there is at least one project here.
export const projects: Project[] = [
  {
    name: 'Moving European services from virtual machines to containers',
    context: 'Huawei consumer business, SRE lead',
    problem: 'Huawei’s consumer services in Europe were moving from virtual machines to containers.',
    work: 'I led the SRE side of the migration: container network planning, resource selection, building up the platform, monitoring dashboards, and tracking progress and risk.',
    result: 'The migration met its target, with no incidents.',
  },
  {
    name: 'Cutting GPU costs on a machine learning platform',
    context: 'Huawei consumer business, SRE lead',
    problem: 'The MLOps platform covered both training and inference, and managing its GPU resources was part of the job.',
    work: 'I led operations for the platform and introduced GPU time-sharing and a policy for sharing resources.',
    result: 'GPU costs fell significantly, and the platform ran without incidents.',
  },
  {
    name: 'Open source: Apache ServiceComb and openEuler',
    context: 'Huawei 2012 Labs, software engineer',
    problem: 'My first role was in open source, covering both feature development and running the communities.',
    work: 'I built features and wrote technical articles for Apache ServiceComb. For openEuler, I worked with a university bioinformatics lab on an Arm64 distribution for their field.',
    result: 'Became a ServiceComb contributor and launched the openEuler bioinformatics distribution.',
  },
];

export const skills = [
  { label: 'Platforms', text: 'Kubernetes, containers, load balancing, MLOps and GPU scheduling, public cloud' },
  { label: 'Practice', text: 'On-call and incident response, monitoring and alerting, disaster recovery, cost management' },
  { label: 'Tools', text: 'Python, Linux, shell' },
  { label: 'Languages', text: 'English (fluent), Chinese (native)' },
];

export const ui = {
  experience: 'Experience and education',
  projects: 'Earlier projects',
  skills: 'Skills and languages',
  email: 'Email me',
  contactBefore: 'To talk about a role or a project, write to ',
  contactAfter: '.',
};
