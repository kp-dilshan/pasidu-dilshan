import type { Skill, SkillCategory, SkillIcon, SkillStatus } from '../types/portfolio.ts';

export const skillCategories = [
  { id: 'electronics', title: 'Electronics & Embedded Systems', icon: 'CircuitBoard' },
  { id: 'automation', title: 'Industrial Automation', icon: 'Gauge' },
  { id: 'software', title: 'Software & Web Development', icon: 'CodeXml' },
  { id: 'design', title: 'Engineering Design', icon: 'DraftingCompass' },
  { id: 'cloud-ai', title: 'Cloud & AI', icon: 'Cloud' },
  { id: 'creative', title: 'Creative Technology', icon: 'Palette' },
] as const satisfies readonly SkillCategory[];

type SkillSeed = [id: string, name: string, description: string, options?: {
  status?: SkillStatus;
  icon?: SkillIcon;
  projectIds?: readonly string[];
}];

function group(category: SkillCategory, records: readonly SkillSeed[]): Skill[] {
  return records.map(([id, name, description, options]) => ({
    id, name, description,
    category: category.id,
    icon: options?.icon ?? category.icon,
    status: options?.status,
    projectIds: options?.projectIds ?? [],
    visibility: 'public',
  }));
}

const fundamentals = { status: 'Fundamentals' } as const;
const learning = { status: 'Currently Learning' } as const;

export const skills: readonly Skill[] = [
  ...group(skillCategories[0], [
    ['esp32', 'ESP32', 'Microcontroller platform of interest for sensor and connected-device prototypes.'],
    ['microcontrollers', 'Microcontrollers', 'Programmable controllers and their role in embedded hardware.'],
    ['circuits', 'Electronic Circuits', 'Circuit building blocks and their behavior in electronic systems.'],
    ['analog', 'Analog Electronics', 'Continuous signals and analog building blocks.'],
    ['digital', 'Digital Electronics', 'Digital logic and signal states.'],
    ['sensor-integration', 'Sensor Integration', 'Connecting sensors to controllers and reading their signals.'],
    ['pcb', 'PCB Design', 'Schematic capture and board-design workflows.'],
    ['embedded', 'Embedded Systems', 'Hardware and firmware working together in a dedicated device.'],
    ['iot', 'IoT Fundamentals', 'Connected devices, sensor data and communication basics.', fundamentals],
    ['prototyping', 'Hardware Prototyping', 'Early-stage circuit assembly and design iteration.'],
    ['c-cpp', 'C/C++ Fundamentals', 'Core language concepts relevant to embedded programming.', fundamentals],
  ]),
  ...group(skillCategories[1], [
    ['instrumentation', 'Instrumentation Fundamentals', 'Principles of measurement, sensing and instrumentation.', fundamentals],
    ['industrial-sensors', 'Industrial Sensors', 'Sensor roles in industrial measurement and monitoring.'],
    ['measurement', 'Measurement Systems', 'How measurement chains capture and convey process data.'],
    ['automation-fundamentals', 'Industrial Automation Fundamentals', 'Core concepts behind automating industrial processes.', fundamentals],
    ['control-systems', 'Control Systems Fundamentals', 'Foundations of feedback and process control.', fundamentals],
    ['plc-programming', 'PLC Programming', 'Learning how programmable logic controllers sequence and control industrial processes.', learning],
  ]),
  ...group(skillCategories[2], [
    ['html5', 'HTML5', 'Semantic document structure and web content.'],
    ['css3', 'CSS3', 'Layout, styling and responsive interfaces.'],
    ['javascript', 'JavaScript', 'Browser scripting and interactive user interfaces.'],
    ['react', 'React', 'Component-based interfaces.'],
    ['responsive-web', 'Responsive Web Development', 'Layouts that adapt to different screen sizes.'],
    ['ui-ux', 'UI/UX Fundamentals', 'Interface hierarchy, interaction patterns and usable layouts.', fundamentals],
    ['tailwind', 'Tailwind CSS', 'Utility-based styling for web interfaces.'],
    ['git', 'Git', 'Version control and repository workflows.'],
    ['github', 'GitHub', 'Hosting and sharing software project repositories.', { icon: 'Github' }],
    ['python', 'Python Fundamentals', 'Basic scripts, data types and control flow.', fundamentals],
    ['mobile-development', 'Mobile Application Development', 'Exploring how to design and build applications for mobile devices.', learning],
  ]),
  ...group(skillCategories[3], [
    ['solidworks', 'SolidWorks', 'Basic part modeling and CAD workflows.', fundamentals],
    ['autocad', 'AutoCAD', 'Basic drafting and familiarization with drawing tools.', fundamentals],
    ['easyeda', 'EasyEDA', 'Schematic and PCB layout tools.'],
    ['technical-drawing', 'Technical Drawing', 'Communicating engineering designs through drawings.'],
    ['3d-modeling', '3D Modeling Fundamentals', 'Basic concepts for representing physical objects in CAD.', fundamentals],
    ['pcb-layout', 'PCB Layout Design', 'Component placement, routing and board constraints.'],
    ['revit', 'Revit', 'Recorded in the Dream Cad Academy course. Current learning level and course completion are awaiting confirmation.'],
  ]),
  ...group(skillCategories[4], [
    ['aws-fundamentals', 'AWS Cloud Fundamentals', 'Studying introductory cloud concepts and AWS services.', learning],
    ['aws-practitioner-prep', 'AWS Cloud Practitioner Preparation', 'Studying for the AWS Certified Cloud Practitioner exam.', learning],
    ['ai-development', 'AI-Assisted Software Development', 'Exploring AI tools for code assistance and development workflows.'],
    ['ai-automation', 'AI-Assisted Workflow Automation', 'Exploring AI assistance for repeated tasks and workflows.'],
    ['prompt-engineering', 'Prompt Engineering', 'Structuring and refining prompts for useful outputs.'],
  ]),
  ...group(skillCategories[5], [
    ['photoshop', 'Adobe Photoshop', 'Image editing and visual composition.'],
    ['illustrator', 'Adobe Illustrator Fundamentals', 'Basic vector illustration workflows.', fundamentals],
    ['inkscape', 'Inkscape', 'Creating and editing vector graphics.'],
    ['vector-graphics', 'Vector Graphics', 'Scalable shapes, paths and illustration.'],
    ['video-editing', 'Video Editing', 'Sequencing footage and shaping visual stories.'],
    ['ffmpeg', 'FFmpeg', 'Media conversion and audiovisual processing workflows.'],
    ['ai-image', 'AI Image Generation', 'Exploring generative tools for visual concepts.'],
    ['ai-video', 'AI Video Creation', 'Exploring generative tools for moving-image concepts.'],
  ]),
];
