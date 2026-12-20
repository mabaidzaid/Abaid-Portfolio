export const profile = {
  name: 'Abaidullah Zaid', role: 'Multistack Developer',
  location: 'Vehari, Pakistan', email: 'mabaidullahzaid@gmail.com', phone: '+92 320 861 8616',
  github: 'https://github.com/mabaidzaid', linkedin: 'https://www.linkedin.com/in/m-abaidullah-zaid786', cv: '/Abaidullah_Zaid_CV.pdf',
};
export const stats = [{ value: '10+', label: 'Production websites' }, { value: 'AI', label: 'AI-powered experiences' }, { value: '2025', label: 'Software engineering graduate' }];
export const technologies = [
  { name: 'WordPress', mark: 'W', type: 'CMS development' }, { name: 'React.js', mark: 'react', type: 'User interfaces' },
  { name: 'Laravel', mark: 'laravel', type: 'Web applications' }, { name: 'Tailwind CSS', mark: 'tailwind', type: 'Responsive styling' },
];
export const additionalTech = ['WooCommerce', 'PostgreSQL', 'Node.js', 'Flask', 'Firebase', 'REST APIs', 'JWT', 'Python', 'TensorFlow', 'OpenCV', 'Machine Learning', 'Prompt Engineering'];
export const tools = [
  ['Elementor','Page builder'],['WooCommerce','Commerce'],['Git','Version control'],['GitHub','Collaboration'],
  ['Postman','API testing'],['cPanel','Hosting'],['Vercel','Deployment'],['Render','Deployment'],
  ['Cloudflare','Web infrastructure'],['Firebase','Backend platform'],['Docker','Containers'],['GitHub Actions','Workflows'],
];
export const generalSkills = [
  { title: 'Development', items: ['Responsive UI', 'Requirement Analysis', 'System Design', 'Debugging', 'Performance Optimization', 'Code Maintainability'] },
  { title: 'Frontend & CMS', items: ['WordPress development', 'Elementor implementation', 'React interfaces', 'WooCommerce', 'Cross-device compatibility', 'UI/UX implementation'] },
  { title: 'AI & Integrations', items: ['AI-powered web applications', 'API integration', 'Prompt Engineering', 'Image Classification', 'REST API workflows', 'Automation-oriented websites'] },
];
export const services = [
 { title: 'Custom WordPress Development', description: 'Responsive WordPress websites built with Elementor, WooCommerce, and custom functionality.', tags: ['Custom layouts', 'Elementor', 'WooCommerce', 'Custom features'], icon: 'wordpress' },
 { title: 'Frontend Development', description: 'Modern responsive interfaces built with reusable components, clean layouts, and cross-device consistency.', tags: ['React.js', 'Tailwind CSS', 'Responsive UI', 'Interactive components'], icon: 'frontend' },
 { title: 'AI-Powered Web Experiences', description: 'Web experiences that integrate AI-assisted workflows, APIs, intelligent interfaces, and automation-oriented features.', tags: ['AI integrations', 'REST APIs', 'Automation UI', 'Prompt-driven experiences'], icon: 'ai' },
 { title: 'Website QA & Optimization', description: 'Detailed responsive fixes, testing, revision handling, performance improvements, and final delivery preparation.', tags: ['Cross-device QA', 'Debugging', 'Performance review', 'Delivery checks'], icon: 'qa' },
];
export type Project = {
 id: string; title: string; category: string; stack: string; filters: string[];
 image: string; thumbnail: string; width: number; height: number;
};
export const projects: Project[] = [
  {
    "id": "success-jackpot",
    "title": "Success Jackpot",
    "category": "Digital marketing agency",
    "stack": "AI Stack",
    "filters": [
      "AI Stack"
    ],
    "image": "/work/screencapture-192-168-1-26-8080-2026-12-10-11_21_54.png",
    "thumbnail": "/work/marketing-site-preview.jpg",
    "width": 1920,
    "height": 13607
  },
  {
    "id": "repair-care-uae",
    "title": "Repair Care UAE",
    "category": "Appliance repair",
    "stack": "AI Stack",
    "filters": [
      "AI Stack"
    ],
    "image": "/work/repair-care-uae.png",
    "thumbnail": "/work/repair-care-uae-preview.webp",
    "width": 1895,
    "height": 900
  },
  {
    "id": "ae-appliances-repair",
    "title": "AE Appliances Repair",
    "category": "Appliance repair",
    "stack": "AI Stack",
    "filters": [
      "AI Stack"
    ],
    "image": "/work/ae-appliances-repair.png",
    "thumbnail": "/work/ae-appliances-repair-preview.webp",
    "width": 1917,
    "height": 897
  },
  {
    "id": "fix-n-done",
    "title": "Fix N Done",
    "category": "Appliance repair",
    "stack": "AI Stack",
    "filters": [
      "AI Stack"
    ],
    "image": "/work/fix-n-done.png",
    "thumbnail": "/work/fix-n-done-preview.webp",
    "width": 1919,
    "height": 892
  },
  {
    "id": "keyframe-studio",
    "title": "Keyframe Studio",
    "category": "Video & animation",
    "stack": "AI Stack",
    "filters": [
      "AI Stack"
    ],
    "image": "/work/keyframe-studio.png",
    "thumbnail": "/work/keyframe-studio-preview.webp",
    "width": 1917,
    "height": 895
  },
  {
    "id": "recell-mart",
    "title": "Recell Mart",
    "category": "Ecommerce website",
    "stack": "WordPress",
    "filters": [
      "WordPress"
    ],
    "image": "/work/recell-mart.png",
    "thumbnail": "/work/recell-mart-preview.webp",
    "width": 1902,
    "height": 897
  },
  {
    "id": "exam-hall-management",
    "title": "Exam Hall Management System",
    "category": "Full-stack application",
    "stack": "Laravel",
    "filters": [
      "Laravel"
    ],
    "image": "/work/exam-hall-management.png",
    "thumbnail": "/work/exam-hall-management-preview.webp",
    "width": 1898,
    "height": 896
  },
  {
    "id": "ai-automation",
    "title": "AI Automation Website",
    "category": "AI automation",
    "stack": "AI Stack",
    "filters": [
      "AI Stack"
    ],
    "image": "/work/ai-automation.png",
    "thumbnail": "/work/ai-automation-preview.webp",
    "width": 1875,
    "height": 896
  },
  {
    "id": "socialhub-meta-ads",
    "title": "SocialHub",
    "category": "Meta Ads agency",
    "stack": "Agency Website",
    "filters": [],
    "image": "/work/socialhub-meta-ads.png",
    "thumbnail": "/work/socialhub-meta-ads-preview.webp",
    "width": 1897,
    "height": 897
  }
];
export const filters = ['All', 'AI Stack', 'WordPress', 'Laravel'];
export const experience = [
 { company: 'Hywiz Technologies', role: 'Multi-Stack Developer', dates: '01 JUL 2026 – 11 DEC 2026', description: 'Built and delivered custom-coded websites from scratch across marketing, agency, automation, and appliance-repair domains.', points: ['Developed responsive, business-focused websites from the initial structure through final implementation.', 'Created tailored interfaces for marketing companies, digital agencies, automation services, and appliance-repair businesses.', 'Translated project requirements into clear page structures, reusable sections, and conversion-focused calls to action.', 'Maintained visual consistency and cross-device usability across desktop, tablet, and mobile layouts.', 'Handled revisions, browser testing, performance refinements, and final delivery preparation.'] },
 { company: 'TechLape', role: 'WordPress Developer', dates: 'AUG 2025 – MAY 2026', description: 'Designed and shipped production-grade web applications for real business clients using WordPress and Laravel.', points: ['Delivered 10+ production websites using WordPress and Laravel.', 'Built responsive, user-friendly interfaces and integrated third-party APIs.', 'Extended WordPress functionality with custom development.', 'Improved loading speed and maintained secure, maintainable code.', 'Performed testing and debugging across key modules.'] },
 { company: 'ZainCloud', role: 'Web and UI Design', dates: 'NOV 2024 – JUL 2025', description: 'Worked on web development and application UI design, creating structured, responsive, and user-friendly digital experiences.', points: ['Developed basic web pages and application interfaces using modern web technologies.', 'Designed and refined website and application UI layouts with a focus on usability and visual consistency.', 'Worked on responsive design, UI refinements, and cross-device compatibility.', 'Translated project requirements into clean website layouts and functional application screens.'] }
];
export const deliveryFocus = ['Complete website delivery', 'WordPress & Elementor', 'Responsive design & fixes', 'Animation-based sections', 'AI website development', 'Revision handling', 'QA testing', 'Final submissions'];
export const education = { degree: 'BS Software Engineering', institution: 'NFC Institute of Engineering and Technology, Multan', dates: 'OCT 2021 – AUG 2025', gpa: '3.35 / 4.0', courses: ['Web Development', 'AI & Machine Learning', 'Object-Oriented Programming', 'Data Structures', 'Database Systems'] };
export const certifications = [
 { title: 'Front-End Development', platform: 'Coursera', url: 'https://coursera.org/verify/321QLAPM8K0M' },
 { title: 'Build Full Website Using WordPress', platform: 'Coursera', url: 'https://coursera.org/verify/DCMQIHDEP4KQ' },
];
export const feedback = [
 'Abaidullah successfully handled several complete website deliveries, including revisions, responsive fixes, testing, and final submissions.',
 'Strong progress across WordPress, animations, AI-based website development, and Elementor, with continued improvement in attention to detail.',
 'Solid progress in website development and UI/UX implementation, with consistent handling of responsive design, revisions, QA testing, and final delivery.',
 'Good progress across WordPress, Elementor, AI website tools, and animation-based projects.',
];
export const projectTypes = ['WordPress Website', 'Frontend Development', 'AI Website', 'Website Redesign', 'QA & Optimization', 'Other'];
