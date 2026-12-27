// All resume content lives here. Edit this file to update the page.

export const profile = {
  name: '蘇百彥',
  englishName: 'Ian Su',
  title: 'Web Developer / Programmer',
  summary:
    '16+ years of experience in web development across diverse industries, from frontend and backend to data visualization, now building with AI-assisted workflows',
  avatar: './assets/avatar.jpg',
  email: 'iansucode@gmail.com',
  website: 'https://iansucode.github.io',
  github: 'https://github.com/ianSuCode',
  location: 'Tainan, Taiwan',
};

export const skills = [
  { name: 'HTML5/CSS3/RWD', value: 95 },
  { name: 'Javascript', value: 90 },
  { name: 'Vue 3', value: 90 },
  { name: 'React', value: 80 },
  { name: 'Angular', value: 70 },
  { name: 'Chart.js', value: 90 },
  { name: 'Node.Js', value: 80 },
  { name: 'C#', value: 90 },
  { name: '.Net Framework/.Net Core', value: 80 },
  { name: 'Entity Framework/Linq', value: 80 },
  { name: 'TypeScript', value: 80 },
  { name: 'Tailwind CSS', value: 80 },
  { name: 'Python', value: 70 },
  { name: 'Next.js', value: 50 },
  { name: 'Git', value: 90 },
  { name: 'T-SQL', value: 80 },
  { name: 'MongoDB', value: 60 },
  { name: 'TDD', value: 80 },
  { name: 'Docker', value: 50 },
  { name: 'ROS2', value: 40 },
  { name: 'Ubuntu/Linux', value: 50 },
  { name: 'AI-assisted development', value: 85, note: 'GitHub Copilot at work; Claude Code, ChatGPT Codex for personal projects' },
];

// Each item is a string, or { name, skills, work } where work links to a card in `works`.
export const experiences = [
  {
    company: '盟立集團 Mirle',
    period: '2017 ~ Present',
    contents: [
      'Since 2025, after a reorganization: robotics-related software, integrating ROS2 with the web (no direct machine control)',
      { name: 'ROS2 service that subscribes to specified topics and uploads the topic data to the web when called', skills: 'ROS2/Ubuntu' },
      'Picked up an unfamiliar Ubuntu/ROS2 environment and finished system setup and design quickly with AI assistance (GitHub Copilot)',
      { name: 'IMM: JSON-driven form & UI generator', skills: 'Vue/JSON config/MongoDB', work: 'imm' },
      { name: 'Big data visualization', skills: 'Next.js 15/Chart.js/MongoDB' },
      { name: 'EDM(Equipment data monitor) web - Frontend', skills: 'Vue3/Chart.js', work: 'edm' },
      { name: "Adding tests for a colleague's project", skills: 'Python' },
      { name: 'AGV gRPC communication', skills: '.Net Core 6' },
      { name: 'A/C real-time monitor web', skills: 'React/.Net Core/WebSockt', work: 'ac' },
      { name: 'Server management web', skills: 'Angular/.Net Core', work: 'server' },
      { name: 'Bank mobile web', skills: 'Angular/.Net Framework' },
      { name: 'Streetlight repair web', skills: 'Angular/.Net Framework' },
      { name: 'Bank internal web SSO', skills: '.Net Framework' },
      'Employee training and technical guidance',
    ],
  },
  {
    company: '東森信息科技',
    period: '2014 ~ 2017',
    contents: [
      'B2B/B2E supplier web',
      'Internal information management web',
      'Photo management web',
      'Researching new technologies to find the best solution',
    ],
  },
  {
    company: '多奇數位/大心數位',
    period: '2012 ~ 2014',
    contents: ['Event planning web', 'Movie social networking web'],
  },
  {
    company: '啟耀光電',
    period: '2007 ~ 2010',
    contents: [
      'MES(Manufacturing execution system) web',
      'Paper-based forms to web-based forms',
      'Lab Management Information web',
    ],
  },
];

export const works = [
  {
    id: 'imm',
    name: 'IMM: JSON-driven form & UI generator',
    photos: [
      { src: 'imm/imm-layout-spec.png', alt: 'JSON layout spec beside the generated form' },
      { src: 'imm/imm-config-guide.png', alt: 'Configuration guide page' },
      { src: 'imm/imm-function-list.png', alt: 'Function list with drag-and-drop ordering', small: true },
    ],
    descriptions: [
      'Write a JSON layout spec and the matching HTML form is generated and previewed live, so new data functions (such as a MongoDB data query) need no hand-written page.',
      "Supports text, number, date-time, dropdown and checkbox fields, column widths, repeatable sections, and dropdowns that load options from an API or depend on another field's value.",
      'Function list with drag-and-drop ordering, edit/delete, chart drawing and test runs, plus a built-in Playground and a configuration guide.',
    ],
    stack: ['Frontend: Vue'],
  },
  {
    id: 'edm',
    name: 'EDM(Equipment data monitor) web - Frontend',
    photos: [{ src: 'edm.gif', alt: 'Equipment data analysis charts' }],
    descriptions: ['Displaying data analysis results.'],
    stack: ['Frontend: Vue3 / Chart.js'],
  },
  {
    id: 'server',
    name: 'Server management web',
    photos: [
      { src: 'msp/msp01.png', alt: 'Server status dashboard' },
      { src: 'msp/msp02.png', alt: 'Server history charts' },
    ],
    descriptions: [
      'Displaying current and historical status of machine equipment including CPU, memory, hard disk, network, and more.',
      'Note: The database is managed by someone else and limited to MySQL and InfluxDB. Use .NET Core and Entity Framework Core to connect to the designated database.',
    ],
    stack: ['Frontend: Angular 7 / HightChart.js', 'Backend: .NET Core 2.2 WebAPI / JWT / Repository / Unit Of Work'],
  },
  {
    id: 'ac',
    name: 'A/C real-time monitor web',
    photos: [
      { src: 'cu/all.png', alt: 'All A/C units overview' },
      { src: 'cu/chart.png', alt: 'A/C real-time chart' },
      { src: 'cu/img.png', alt: 'A/C unit detail' },
    ],
    descriptions: [
      "Developing an backend API using WebSocket for real-time transmission from A/C devices and display it. Users will be able to input configuration values to adjust the A/C device's status.",
    ],
    stack: ['Frontend: React / React-Redux / HightChart.js', 'Backend: ASP.NET Core 2.1 / Entity Framework / MSSQL / JWT / Repository / Unit Of Work'],
  },
];

export const liveDemos = [
  {
    name: 'Festival List',
    description:
      'Find Taiwan festivals from open data with search, county, type and date filters, and favorites saved in localStorage (rebuilt in 2026 with AI-assisted development)',
    stack: 'React 19, TypeScript, Tailwind CSS, Vite',
    link: './festival/',
  },
  {
    name: 'Weekblocks',
    description: 'Plan your week by placing reusable activities on a drag-and-drop grid, saved in localStorage',
    stack: 'React 19, TypeScript, Tailwind CSS',
    link: './weekblocks/',
  },
];

export const sourceCode = [
  {
    name: 'eShop',
    groups: [
      {
        label: 'Backend',
        items: [
          { name: 'Node.js', link: 'https://github.com/ianSuCode/eshop.backend-nodejs', features: 'Express 5, MongoDB, Docker Compose' },
          { name: '.NET 10', link: 'https://github.com/ianSuCode/eshop.backend-netcore', features: 'Minimal API, Three Tier Architecture, Repository/Unit of Work, EF Core (SQLite / SQL Server)' },
        ],
      },
      {
        label: 'Frontend',
        items: [
          { name: 'Vue 3', link: 'https://github.com/ianSuCode/eshop.frontend-vue3', features: 'Vue Router, Pinia', photo: { src: 'eshop/eshop-vue.png', alt: 'eShop Vue 3 frontend' } },
          { name: 'React', link: 'https://github.com/ianSuCode/eshop.frontend-react', features: 'React 19, React Router 7, React Context, React Reducer', photo: { src: 'eshop/eshop-react.png', alt: 'eShop React frontend' } },
        ],
      },
    ],
    footer: 'Features: JWT Authentication, Roles and Permissions, Seed Data',
  },
  {
    name: 'Real-Time',
    link: 'https://github.com/ianSuCode/RealTime',
    description:
      'Clients can subscribe to specific topics, and the server broadcasts messages to the clients that subscribed to each topic.',
    photos: [
      { src: 'ws/ws1.gif', alt: 'Real-time topic subscription demo' },
      { src: 'ws/ws2.gif', alt: 'Server broadcasting to subscribers' },
    ],
  },
];

export const education = [
  { period: '2002 ~ 2004', text: '二技 立德管理學院(康寧大學) - 資管系' },
  { period: '2000 ~ 2002', text: '二專 景文技術學院 - 電子科計算機組' },
];

export const additions = [{ period: '2010 ~ 2012', text: 'Working Holiday' }];
