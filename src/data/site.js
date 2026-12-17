// All editable website content lives in this file.

const base = import.meta.env.BASE_URL
export const img = (name, small = false) => `${base}images/${name}${small ? '-640' : ''}.webp`

export const brand = {
  name: 'CINEARTZ',
  logo: `${base}logo/cineartz-wordmark.webp`,
  logoSmall: `${base}logo/cineartz-wordmark-small.webp`,
  intro: 'CINEARTZ is a marketing agency. We help brands get noticed and grow with videos, reels, social media and paid ads.',
}

export const showreel = `${base}videos/showreel.mp4`

// Fill these in to show them on the site. Anything left empty stays hidden.
export const contact = {
  email: '',
  phone: '+91 70411 28201',
  address: '',
  // URL of a form service (Formspree, your own PHP script...) that accepts a JSON POST.
  // Without it the form opens the visitor's email app, which needs `email` above.
  formEndpoint: '',
}

// Opens the phone's dialler with the number filled in.
export const callLink = contact.phone && `tel:${contact.phone.replace(/[^+\d]/g, '')}`

// Example: { label: 'Instagram', url: 'https://instagram.com/your-page' }
export const social = []

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About us', to: '/about' },
  { label: 'Service', to: '/service' },
  { label: 'Project', to: '/project' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact us', to: '/contact' },
]

// Pictures of the 3D carousel on the home page, in order. The ring has 12 places, so the first four repeat.
// These eight come from the reference website: get permission or replace them before the site goes public.
export const heroCards = [
  'hero/vr-hand', 'hero/astronaut', 'hero/city', 'hero/forest', 'hero/vr-blue', 'hero/robot-man', 'hero/vr-pink', 'hero/robot',
  'hero/vr-hand', 'hero/astronaut', 'hero/city', 'hero/forest',
]

export const whoWeAre =
  'Every film we make starts with one marketing goal. More clicks on an ad, more sign-ups on a page, or a product people finally understand. Then we design each frame to reach it.'

// The four service pictures come from the reference website: get permission or replace them before the site goes public.
export const services = [
  {
    slug: 'paid-social-media-ads',
    title: 'Paid social media ads',
    desc: 'Short, thumb-stopping ads for Instagram, Facebook and YouTube, shaped around the hook, the offer and the way each platform is watched.',
    points: ['Hook-first creative structure', 'Several variations to test', 'Native vertical formats'],
    overview: [
      'A paid ad has about three seconds to earn the next three. We write those seconds first, then build the rest of the film around a single offer.',
      'You receive a set of openings, bodies and endings that can be recombined, so testing a new idea does not mean filming a new ad.',
    ],
    image: 'services/social',
  },
  {
    slug: 'landing-page-videos',
    title: 'Landing page videos',
    desc: 'Clear, persuasive films that sit at the top of your page, explain the offer quickly and give visitors a reason to act.',
    points: ['Script matched to the page', 'Short cuts for retargeting', 'Product-focused messaging'],
    overview: [
      'A landing page film should answer what it is, who it is for and why now, before the visitor scrolls. We script it alongside your page copy so the two never repeat each other.',
      'Every film is captioned and designed to make sense with the sound off.',
    ],
    image: 'services/landing',
  },
  {
    slug: 'product-explainer-videos',
    title: 'Product explainer videos',
    desc: 'Simple, good-looking explainers that turn a complicated product into a story people follow the first time.',
    points: ['Plain-language scripting', '3D and motion design', 'Feature-by-feature cutdowns'],
    overview: [
      'We start by explaining your product back to you in one sentence. When that sentence is right, the storyboard almost draws itself.',
      'Live action, 3D or motion graphics: we choose whichever shows the idea with the least effort from the viewer.',
    ],
    image: 'services/explainer',
  },
  {
    slug: 'brand-and-authority-content',
    title: 'Brand and authority content',
    desc: 'Founder stories, brand films and interviews that make a company feel credible, human and worth remembering.',
    points: ['Founder-led storytelling', 'Interview and podcast filming', 'A reusable content library'],
    overview: [
      'People buy from companies they trust. We find the stories that earn that trust and film them without the corporate gloss.',
      'One well-planned filming day can supply months of posts, clips and page content.',
    ],
    image: 'services/brand',
  },
]

// Concept pieces, labelled as concepts on the site. Replace with real client work when available.
export const projects = [
  {
    slug: 'ad-creatives', title: 'Ad creatives', category: 'Paid social', image: 'home/proj-ad', cover: 'pages/ad-wide', gallery: ['hero/vr-pink', 'services/social'],
    desc: 'A modular ad system: six openings, three stories and two endings, made to be mixed and tested.',
    brief: 'Show how a technology brand could keep its paid social fresh without organising a new production every month.',
    approach: 'We designed one visual world and split the script into interchangeable parts. Each opening tries a different angle: a problem, a bold claim or an unexpected image.',
    stats: [[6, '', 'Opening hooks'], [36, '', 'Possible edits'], [3, '', 'Aspect ratios']],
  },
  {
    slug: 'funnel-videos', title: 'Funnel videos', category: 'Funnels', image: 'home/proj-funnel', cover: 'home/blog-2', gallery: ['home/cta-1', 'home/blog-3'],
    desc: 'One friendly character guides the viewer from the first impression to the final decision.',
    brief: 'Connect awareness, consideration and purchase with a single character, so each film feels like the next chapter.',
    approach: 'The robot introduces the problem, demonstrates the product and answers objections. Colour shifts at every stage, so returning viewers sense progress.',
    stats: [[3, '', 'Funnel stages'], [9, '', 'Films planned'], [1, '', 'Lead character']],
  },
  {
    slug: 'sales-video', title: 'Sales video', category: 'Sales', image: 'home/proj-sales', cover: 'services/explainer', gallery: ['services/landing', 'home/proj-sales'],
    desc: 'A longer film that presents the offer calmly and answers doubts before they are raised.',
    brief: 'Hold attention for two full minutes on a page where most visitors expect to skim.',
    approach: 'We organised the script as questions and answers, with a clear visual change every ten seconds and a minimal studio set that keeps the eye on the product.',
    stats: [[120, 's', 'Running time'], [7, '', 'Questions answered'], [4, '', 'Short cutdowns']],
  },
  {
    slug: 'course-funnel', title: 'Course funnel', category: 'Education', image: 'home/proj-course', cover: 'pages/headset', gallery: ['home/proj-course', 'home/cta-3'],
    desc: 'Launch films, lesson intros and webinar assets for an online course.',
    brief: 'Give an independent teacher a launch that looks as considered as the lessons themselves.',
    approach: 'A shared sound identity and title system runs through every asset, from the teaser to the final lesson, and can be updated without an editor.',
    stats: [[12, '', 'Lesson intros'], [5, '', 'Launch films'], [1, '', 'Title system']],
  },
  {
    slug: 'startup-brand', title: 'Startup brand', category: 'Branding', image: 'home/proj-startup', cover: 'home/proj-startup', gallery: ['hero/city', 'home/blog-4'],
    desc: 'A brand story and launch kit for a young company entering a crowded market.',
    brief: 'Make a new name feel established on its first day, with the budget of a startup.',
    approach: 'We built one striking hero film and planned every shot so that it also works as a still, a loop and a vertical clip.',
    stats: [[60, 's', 'Brand film'], [15, '', 'Looping clips'], [20, '', 'Still frames']],
  },
  {
    slug: 'trust-building', title: 'Trust-building', category: 'Authority', image: 'home/proj-trust', cover: 'hero/robot-man', gallery: ['home/faq', 'home/proj-trust'],
    desc: 'An interview format designed to make customers the heroes of the story.',
    brief: 'Turn ordinary customer conversations into films that people choose to watch to the end.',
    approach: 'Two cameras, one honest question at a time and no script for the guest. The edit opens on the turning point, then goes back to the beginning.',
    stats: [[2, '', 'Camera angles'], [8, '', 'Core questions'], [5, '', 'Clips per guest']],
  },
]

// `textInImage`: the number is already part of the picture, so the page does not write it again.
// Remove it when you use your own picture.
export const steps = [
  { title: 'Goal alignment', text: 'We agree on the audience, the offer and the one result this film must deliver.', image: 'home/step-1', textInImage: true },
  { title: 'Creative planning', text: 'Script, storyboard and shot list, designed to hold attention from the first frame.', image: 'home/step-2', textInImage: true },
  { title: 'Video production', text: 'Filming, 3D and motion design with the right light, pace and direction.', image: 'home/step-3', textInImage: true },
  { title: 'Final delivery', text: 'Edited, graded and exported for every ad platform, page and campaign you use.', image: 'hero/robot-man' },
]

export const packageServices = [
  'Instagram & Facebook', 'WhatsApp Business', 'Static / Carousel Posts', 'Reels / Videos', 'Promotional Stories',
  'Content Creation', 'AI Creatives', 'Google Business Profile', 'Photoshoot / Video Shoot', 'Paid Ads',
  'Competitor Analysis', 'Campaign & Festival Creatives', 'Analytics',
]

// `values` follows the order of packageServices.
export const packages = [
  {
    slug: 'social-starter', name: 'Social Starter', short: 'Starter', price: '₹7,999',
    bestFor: 'Establishing a consistent basic presence.',
    values: ['Yes', 'Basic setup', '6', '2 reels (limited)', '4', 'Basic', 'Basic', 'Basic', 'Extra', 'Client side (budget + ₹500 per ad fee)', 'Not included', 'Not included', 'Monthly basic'],
  },
  {
    slug: 'social-growth', name: 'Social Growth', short: 'Growth', price: '₹14,999',
    bestFor: 'Growing reach with more content and strategy.',
    values: ['Yes', 'Included', '9', '4 reels', '8', 'Advanced', 'Included', 'Included', 'As agreed', 'Client side (budget + ₹500 per ad fee)', 'Included', 'Promotional banners', 'Regular tracking + monthly report'],
  },
  {
    slug: 'social-premium', name: 'Social Premium', short: 'Premium', price: '₹24,999', recommended: true,
    bestFor: 'A near-complete monthly marketing solution for your business.',
    values: ['Yes', 'Complete management', '12', '8 videos (6 reels + 2 promo)', '12', 'Complete', 'Included (photos + videos)', 'Included', 'As agreed', 'Client side (budget + ₹500 per ad fee)', 'Monthly', 'Included', 'Monthly detailed + improvement strategy'],
  },
]

export const pricingNotes = [
  'All three packages cover Instagram, Facebook and WhatsApp Business.',
  'Add-on services (Telegram, YouTube, Meta Ads, Google Ads) and all paid ad charges are not included in any package price.',
  'All prices are monthly prices and GST is additional.',
]

// When you have real client reviews, this slider is the place for them.
export const promises = [
  {
    title: 'Strategy first', role: 'Before the camera', image: 'hero/robot-man',
    text: 'We ask about your customers before we talk about cameras. Every idea has to earn its place by helping the people you want to reach.',
    steps: ['Understand the audience', 'Agree on one goal', 'Write the idea down'],
  },
  {
    title: 'Clear communication', role: 'During production', image: 'home/blog-3',
    text: 'You always know what is happening and what comes next. Every draft arrives with the reason behind it, so giving feedback is easy.',
    steps: ['See the storyboard', 'Review each cut', 'Approve the final'],
  },
  {
    title: 'Made to be used', role: 'After delivery', image: 'home/proj-startup',
    text: 'A finished film should work everywhere you need it. We deliver it ready for feeds, stories, ads and pages, not as one lonely file.',
    steps: ['Formats per platform', 'Captions on screen', 'Short cuts to test'],
  },
]

// Replace these pictures with portraits of your own team when you have them.
export const team = [
  { name: 'Creative direction', role: 'Finds the idea and protects it', image: 'hero/astronaut' },
  { name: 'Production', role: 'Plans the shoot, light and sound', image: 'home/cta-3' },
  { name: 'Motion and 3D', role: 'Builds what a camera cannot film', image: 'home/cta-1' },
  { name: 'Edit and social', role: 'Cuts, captions and publishes', image: 'home/blog-3' },
]

export const platforms = ['Instagram', 'Facebook', 'WhatsApp Business', 'YouTube', 'Google Business Profile', 'Connected TV', 'Landing pages', 'Events']

// From the Social Premium package.
export const numbers = [
  { value: 12, suffix: '', text: 'Static and carousel posts every month with our Social Premium package.' },
  { value: 8, suffix: '', text: 'Videos every month: six reels and two promotional films.' },
  { value: 3, suffix: '', text: 'Platforms covered in every package: Instagram, Facebook and WhatsApp Business.' },
]

export const capabilities = [
  { title: 'Creative direction', meta: 'Concept, script, storyboard', image: 'hero/vr-hand' },
  { title: 'Cinematic production', meta: 'Camera, lighting, sound', image: 'pages/headset' },
  { title: '3D and motion design', meta: 'Modelling, animation, titles', image: 'home/blog-4' },
  { title: 'Edit and finish', meta: 'Cut, colour, platform exports', image: 'services/landing' },
]

export const faqs = [
  { q: 'Who do you usually work with?', a: 'Startups, software companies, online shops, educators and service businesses. If video plays a part in how you win customers, we are a good fit.' },
  { q: 'Do you help with strategy, or only production?', a: 'Both. Each project starts with the audience, the offer and the platform. Production only begins when we agree on what the film has to achieve.' },
  { q: 'How long does a typical project take?', a: 'It depends on the number of films and the kind of shoot. We agree on the delivery date with you before production starts.' },
  { q: 'Will I be involved in the process?', a: 'Yes. You approve the script, the storyboard and each cut. We guide you through every stage so it never becomes a second job.' },
  { q: 'What do the monthly packages cover?', a: 'All three packages cover Instagram, Facebook and WhatsApp Business. The pricing section lists every service in each package.' },
  { q: 'Are paid ads included in the price?', a: 'No. Paid ads are paid by the client: the ad budget plus a fee of ₹500 per ad. Telegram, YouTube, Meta Ads and Google Ads are add-on services, and GST is additional.' },
]

export const posts = [
  {
    slug: 'why-marketing-videos-fail', title: 'Why most marketing videos fail, and how to fix yours', category: 'Strategy', date: '8 Dec 2026', read: '3 min read', image: 'home/blog-2', featured: true,
    excerpt: 'Beautiful footage cannot rescue a film that does not know what it is for. The fix starts long before anyone picks up a camera.',
    body: [
      ['Start with one job', 'Ask what the viewer should do after watching. If the answer contains the word "and", you have two films. Split them, and both become easier to write and to measure.'],
      ['Cut the warm-up', 'Logos, drone shots and slow fades ask for patience that a viewer has not agreed to give. Open on the problem, the result or the most surprising image you have.'],
      ['Say it the way a customer would', 'Read your script aloud to someone outside the company. Every sentence they ask you to repeat needs rewriting.'],
      ['End with a next step', 'A film that ends on a slogan ends the conversation. Tell people exactly where to go and what they will find there.'],
    ],
  },
  {
    slug: 'video-at-every-stage', title: 'How to use video at every stage of the funnel', category: 'Marketing', date: '1 Dec 2026', read: '3 min read', image: 'home/blog-1',
    excerpt: 'Someone who has never heard of you needs a different film from someone comparing prices. Here is how to plan for both.',
    body: [
      ['Awareness: be worth noticing', 'Talk about the problem and not the product. Keep it short, visual and understandable without sound.'],
      ['Consideration: be worth understanding', 'Now show how it works. Explainers, demonstrations and comparisons belong here, and viewers will accept a longer running time.'],
      ['Decision: be worth trusting', 'Answer the last objections. Customer interviews, guarantees and a clear look at what happens after purchase work well.'],
      ['Plan them together', 'Filming all three stages in one production keeps the look consistent and the cost under control.'],
    ],
  },
  {
    slug: 'landing-page-videos', title: 'Landing page videos: when they help and when they get in the way', category: 'Conversion', date: '24 Nov 2026', read: '2 min read', image: 'home/blog-3',
    excerpt: 'A film can make a page clearer. It can also slow it down and hide the one thing the visitor came for.',
    body: [
      ['Use one when the product needs showing', 'Software, physical mechanisms and unfamiliar services all benefit from a demonstration that text cannot match.'],
      ['Skip it when the offer is already obvious', 'If a headline and a photo say everything, a film only adds a decision the visitor did not need to make.'],
      ['Protect the loading time', 'Show a light poster image first and load the film when the visitor asks for it.'],
      ['Test it properly', 'Compare the page with and without the film. Watch completed actions, not just plays.'],
    ],
  },
  {
    slug: 'strategy-before-production', title: 'Strategy before production: the hour that saves a week', category: 'Process', date: '12 Nov 2026', read: '2 min read', image: 'home/blog-4',
    excerpt: 'The cheapest place to change your mind is on paper. One focused conversation prevents most expensive surprises.',
    body: [
      ['Write the brief in five lines', 'Audience, problem, promise, proof and action. If one line is hard to write, that is the part to discuss.'],
      ['Decide where it will be seen', 'A vertical ad and a conference screen need different framing, pace and type sizes. Choose before storyboarding.'],
      ['Agree on who approves', 'Name one person with the final word. Feedback by committee is the most common reason that projects run late.'],
    ],
  },
  {
    slug: 'first-three-seconds', title: 'The first three seconds: five openings worth testing', category: 'Advertising', date: '30 Oct 2026', read: '2 min read', image: 'pages/retro-tv',
    excerpt: 'You do not need a new ad to get a new result. Often you only need a new beginning.',
    body: [
      ['The result first', 'Show the finished outcome, then explain how to reach it.'],
      ['The wrong way', 'Show the frustrating method everyone recognises. Viewers stay to see the alternative.'],
      ['The direct question', 'Ask something that only your ideal customer would answer with yes.'],
      ['The unexpected image', 'Use a picture that does not belong in the feed, and connect it to your message quickly.'],
      ['The plain claim', 'Say the benefit in under seven words, with nothing else on the screen.'],
    ],
  },
]

export const imageAlt = {
  'hero/vr-hand': 'Person with a VR headset reaching towards glowing cubes',
  'hero/astronaut': 'Pink astronaut with a sound wave on the visor',
  'hero/city': 'City skyline at night seen from above',
  'hero/vr-pink': 'Person wearing a VR headset on a pink background',
  'hero/robot-man': 'Robot and man facing each other',
  'home/cta-1': 'Colourful robot walking through a garden',
  'home/cta-3': 'Engineer with a VR headset working on a glowing engine',
  'pages/about-1': 'Three colleagues laughing together in an office',
  'pages/about-2': 'Colleagues around a laptop in a meeting',
  'pages/about-3': 'Three colleagues in front of an office window',
  'pages/mission': 'Two people discussing work over a table',
  'pages/story-1': 'Two colleagues looking at a laptop',
  'pages/story-2': 'People working on laptops in a cafe',
  'pages/metrics': 'Robot with glowing purple lights',
  'pages/ad-wide': 'Man wearing a VR headset in purple light',
  'pages/headset': 'VR headset in dark red light',
  'pages/retro-tv': 'Retro beige television and computer',
  'home/proj-ad': 'Man wearing a VR headset in purple light',
  'home/proj-funnel': 'Close-up of a robot astronaut helmet on a pink background',
  'home/proj-sales': 'Close-up of a grey robot with large eyes',
  'home/proj-course': 'Person wearing a VR headset, seen from the side',
  'home/proj-startup': 'Person with a VR headset reaching towards glowing cubes',
  'home/proj-trust': 'Person with a VR headset surrounded by mist',
  'home/blog-1': 'Abstract cloud of orange and blue light',
  'home/blog-2': 'Illustration of a robot resting beside a river in autumn',
  'home/blog-3': 'Robot with a glowing visor in a neon room',
  'home/blog-4': 'Glowing ribbed sculpture in orange and purple',
  'home/faq': 'Person in a mustard jacket holding a VR headset',
  'services/social': 'Hands holding a phone surrounded by social media icons',
  'services/landing': 'Desk with a monitor and a laptop showing campaign charts',
  'services/explainer': 'Skincare bottle on a wooden stand beside green leaves',
  'services/brand': 'Computer on a white desk showing a brand strategy sketch',
  astronaut: '3D astronaut with a glowing sound wave on the visor',
  lens: 'Close-up of a camera lens with coloured reflections',
  garden: 'Glowing flowers in a night garden',
  city: 'City skyline at night seen from above',
  'vr-pink': 'Figure wearing a VR headset on a pink background',
  reel: 'Film reels with a colourful film strip',
  'robot-mint': 'Friendly robot waving on a green background',
  planet: 'Orange planet with rings',
  camera: 'Cinema camera on a tripod',
  tunnel: 'Neon pink tunnel',
  mic: 'Studio microphone with sound bars',
  blob: 'Glossy purple abstract shape',
  phone: 'Phone playing a video, surrounded by social icons',
  monitor: 'Video editing timeline on a monitor',
  bottle: 'Product bottle on a wooden stand',
  studio: 'Photo studio with two softbox lights',
  streaks: 'Cinema camera surrounded by streaks of light',
  'robot-pink': 'Friendly robot waving on a pink background',
  'robot-mono': 'White robot on a grey background',
  clapper: 'Film clapperboard on a yellow background',
  'vr-blue': 'Figure wearing a VR headset on a blue background',
  'vr-violet': 'Figure wearing a VR headset on a violet background',
  alley: 'Person walking through a neon-lit street in the rain',
}
