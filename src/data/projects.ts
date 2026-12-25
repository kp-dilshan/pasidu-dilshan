import { projects as legacy } from './legacy-projects.ts';

export const projectCategories = ['Web Development', 'Robotics & Embedded Systems', 'Electronics & Instrumentation'] as const;
export type ProjectCategory = typeof projectCategories[number];
export interface ProjectMedia { src: string; alt: string }
export interface ShowcaseProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  featured?: boolean;
  status: string;
  summary: string;
  cover: ProjectMedia;
  tags: readonly string[];
  gallery?: readonly ProjectMedia[];
  sections?: readonly { title: string; text: string }[];
  video?: { src: string; poster: string; title: string; captions?: string };
  links?: readonly { label: string; url: string }[];
  relatedSkillIds: readonly string[];
  publication: 'public' | 'draft';
}

const media = (slug: string, name: string | number, alt: string): ProjectMedia => ({
  src: `/images/projects/${slug}/${name}.webp`, alt,
});
const titan = 'titanx-autonomous-sumo-robot';
const adc = '4-bit-sar-adc';
const signal = 'ne555-signal-generator';

export const webProjects = legacy.filter(({ id }) => id === 'e-commerce-website' || id === 'travel-guide-website');

export const projects: readonly ShowcaseProject[] = [
  {
    id: 'web-development', slug: 'web-development', title: 'Web Development Projects',
    category: 'Web Development', status: 'Design collection',
    summary: 'Explore two web projects covering e-commerce and travel planning.',
    cover: { src: webProjects[0].image, alt: 'Shopping trolley used as the e-commerce project cover' },
    tags: ['E-commerce', 'Travel'], relatedSkillIds: [], publication: 'public',
  },
  {
    id: titan, slug: titan, title: 'TITANX — Autonomous Sumo Robot',
    category: 'Robotics & Embedded Systems', status: 'University project',
    summary: 'A university engineering project exploring sensing, embedded control and motor-driven movement for sumo robotics.',
    cover: media(titan, 'front', 'TITANX team presenting the robot and its project display'),
    tags: ['Robotics', 'Embedded Systems', 'Automation'], relatedSkillIds: [], publication: 'public',
    sections: [
      { title: 'My contribution', text: 'I was the sole programmer on the team. I wrote the Arduino firmware and built a web dashboard that switches the robot between autonomous and manual control.' },
      { title: 'Project objective', text: 'Explore how a robot can sense its environment, make movement decisions and drive itself in a sumo arena.' },
      { title: 'Build documentation', text: 'The photographs show the assembled TITANX robot, exposed wiring and chassis work. Opponent detection and boundary correction were design goals.' },
    ],
    gallery: [
      media(titan, 1, 'Assembled TITANX with its front wedge and wheels'),
      media(titan, 4, 'Open TITANX chassis with the internal wiring exposed'),
      media(titan, 6, 'Working on the TITANX chassis during assembly'),
    ],
  },
  {
    id: adc, slug: adc, title: '4-bit SAR ADC (0–5 V)',
    category: 'Electronics & Instrumentation', status: 'University project',
    summary: 'An electronics project exploring successive approximation for a nominal 0–5 V input and a 4-bit digital output.',
    cover: media(adc, 'front', 'Populated SAR ADC board in front of the PCB layout'),
    tags: ['SAR ADC', 'Digital Logic', 'PCB'], relatedSkillIds: [], publication: 'public',
    sections: [
      { title: 'Conversion principle', text: 'Successive approximation tests bits from most significant to least significant. A comparator evaluates the input against each trial reference to decide whether to keep the bit. This is the general principle.' },
      { title: 'Theoretical design values', text: 'Four bits provide 16 possible codes. For an ideal 5 V span the step is 5 ÷ 16 = 0.3125 V. The range and step are design values. The supplied notes contain no confirmed measurement table.' },
      { title: 'Build documentation', text: 'The gallery documents the breadboard setup, PCB layout and assembly, a meter connected to the board, and the enclosure display.' },
      { title: 'My contribution', text: 'Individual project. I built the breadboard prototype, fabricated the PCB and fitted the board and display into an enclosure.' },
    ],
    gallery: [
      media(adc, 9, 'Breadboard setup with connected wires'),
      media(adc, 6, 'Photograph of the supplied ADC schematic on a screen'),
      media(adc, 7, 'PCB routing preview for the ADC'),
      media(adc, 1, 'Copper board during fabrication'),
      media(adc, 8, 'Soldering components onto the ADC board'),
      media(adc, 5, 'Populated ADC board connected to a multimeter'),
      media(adc, 4, 'Wiring inside the ADC enclosure'),
      media(adc, 3, 'ADC enclosure display and indicator lights'),
    ],
  },
  {
    id: signal, slug: signal, title: 'Signal Generator Using NE555 Timer IC',
    category: 'Electronics & Instrumentation', status: 'University project',
    summary: 'An electronics project investigating timer-based signal generation with the NE555 integrated circuit.',
    cover: media(signal, 'front', 'NE555 project board beside the signal generator report title'),
    tags: ['NE555', 'Timing Circuits', 'PCB'], relatedSkillIds: [], publication: 'public',
    sections: [
      { title: 'Project objective', text: 'Investigate signal generation with an NE555 circuit and observe its output with the actual test setup.' },
      { title: 'Operating principle', text: 'In a conventional astable 555 oscillator, resistors and a capacitor determine charge and discharge timing for a periodic output. The supplied notes describe this as a general principle. The operating mode and output measurements for this board are awaiting confirmation.' },
      { title: 'Build documentation', text: 'The gallery shows the board tracks, populated PCB and supplied schematic photograph.' },
      { title: 'My contribution', text: 'Individual project. I drew the schematic, laid out and fabricated the PCB, and assembled the circuit and controls.' },
    ],
    gallery: [
      media(signal, 4, 'Photograph of the supplied signal generator circuit schematic'),
      media(signal, 5, 'Copper board during fabrication'),
      media(signal, 2, 'Signal generator PCB tracks held up to the light'),
      media(signal, 1, 'Underside of the assembled signal generator board'),
      media(signal, 3, 'Populated signal generator PCB with its controls'),
    ],
  },
];

export const publicProjects = projects.filter(({ publication }) => publication === 'public');
export const universityProjects = publicProjects.filter(({ sections }) => sections);
