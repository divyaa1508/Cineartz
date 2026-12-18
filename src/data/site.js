// All editable website content lives in this file.

const base = import.meta.env.BASE_URL
export const img = (name, small = false) => `${base}images/${name}${small ? '-640' : ''}.webp`

export const brand = {
  name: 'CINEARTZ',
  logo: `${base}logo/cineartz-wordmark.webp`,
  logoSmall: `${base}logo/cineartz-wordmark-small.webp`,
  intro: 'CINEARTZ is a social media and digital marketing agency in Bharuch. We help businesses grow with social media, reels, shoots, Google and paid ads.',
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
  'Every post, reel and ad we make starts with one goal for your business. More enquiries on WhatsApp, more calls from Google, or more people who know your name. Then we plan each month to reach it.'

// The four service pictures come from the reference website: get permission or replace them before the site goes public.
export const services = [
  {
    slug: 'social-media-management',
    title: 'Social media management',
    desc: 'Instagram, Facebook, WhatsApp Business and Google Business Profile, planned and run for you every month, so your business stays visible and easy to contact.',
    points: ['Monthly content calendar', 'Captions, hashtags and publishing', 'WhatsApp and Google Business setup'],
    overview: [
      'We handle your Instagram and Facebook from the first plan to the monthly report: content calendar, captions, hashtags, scheduling, publishing and comment monitoring. Nothing goes live without your approval.',
      'Your WhatsApp Business gets a complete profile, catalogue, quick replies and labels, and your Google Business Profile stays up to date with photos, offers and review replies, so local customers can find you and reach you.',
    ],
    image: 'services/social',
  },
  {
    slug: 'graphic-design-branding',
    title: 'Graphic design and branding',
    desc: 'Posts, carousels, stories, festival creatives and ad designs, plus logos, brand kits, brochures, menus and print designs that all look like one brand.',
    points: ['Social posts and carousels', 'Festival and offer creatives', 'Logo and brand identity kits'],
    overview: [
      'Every design starts from your brand, so colours, fonts and tone stay the same across your feed, your WhatsApp status and your printed material. Each design includes two rounds of revisions.',
      'Besides social media creatives we design logos, brand identity kits, visiting cards, brochures, menus, standees, flex banners, flyers and presentations, delivered print-ready.',
    ],
    image: 'services/brand',
  },
  {
    slug: 'video-photo-production',
    title: 'Reels, video and photo shoots',
    desc: 'Reels, promotional videos, testimonials and YouTube videos, with product, food, business and drone shoots in Bharuch, Ankleshwar and nearby.',
    points: ['Reel shooting and editing', 'Product and business photography', 'Drone and event coverage'],
    overview: [
      'We shoot at your location in planned batch sessions, so one visit gives you content for weeks: reels, promotional videos, customer testimonials and product showcases, edited and delivered ready for each platform.',
      'Photography covers products, food, interiors, gyms, offices and events. Drone shoots are planned under India’s Drone Rules and need the property owner’s consent. YouTube videos and Shorts are available as add-ons.',
    ],
    image: 'services/explainer',
  },
  {
    slug: 'meta-google-ads',
    title: 'Meta Ads and Google Ads',
    desc: 'Facebook, Instagram and Google ad campaigns that bring calls, WhatsApp chats and leads, with influencer collaborations and Telegram promotion when they fit.',
    points: ['Campaign setup and targeting', 'Optimisation and monthly report', 'Influencer and Telegram promotion'],
    overview: [
      'We set up and manage your campaigns: audience research, ad creatives, tracking, budget pacing and regular optimisation, with a clear monthly report. You decide the ad budget and pay it directly to Meta or Google.',
      'Alongside a monthly package the management fee is ₹500 per ad. We also find and manage local influencers and run Telegram community promotions, with every creator or page fee confirmed with you in writing first.',
    ],
    image: 'services/landing',
  },
]

// Concept pieces, labelled as concepts on the site. Replace with real client work when available.
export const projects = [
  {
    slug: 'ad-creatives', title: 'Ad creatives', category: 'Meta Ads', image: 'home/proj-ad', cover: 'pages/ad-wide', gallery: ['hero/vr-pink', 'services/social'],
    desc: 'One offer, one visual idea and three ad sizes, made to test which message brings the most enquiries.',
    brief: 'Give a local business fresh Facebook and Instagram ads every month without planning a new shoot each time.',
    approach: 'We designed one ad concept, delivered it in 1:1, 4:5 and 9:16, and wrote three openings to test: the offer, the problem and the result.',
    stats: [[3, '', 'Ad sizes'], [3, '', 'Openings to test'], [1, '', 'Ad concept']],
  },
  {
    slug: 'whatsapp-enquiries', title: 'WhatsApp enquiries', category: 'WhatsApp Business', image: 'home/proj-funnel', cover: 'home/blog-2', gallery: ['home/cta-1', 'home/blog-3'],
    desc: 'Posts, reels and a Google listing that all lead to one place: a ready WhatsApp Business chat.',
    brief: 'Turn followers into conversations, so interested people can ask a question in one tap.',
    approach: 'We set up the WhatsApp Business profile, catalogue, greeting message, quick replies and labels, then added click-to-WhatsApp links on Instagram, Facebook and Google.',
    stats: [[3, '', 'Platforms linked'], [1, '', 'Product catalogue'], [4, '', 'Enquiry labels']],
  },
  {
    slug: 'promotional-video', title: 'Promotional video', category: 'Video', image: 'home/proj-sales', cover: 'services/explainer', gallery: ['services/landing', 'home/proj-sales'],
    desc: 'A 60 to 90 second business film that explains what you offer and why people should choose you.',
    brief: 'Give a business one strong video for its page, its WhatsApp status and its ads.',
    approach: 'One location, a short script and up to three hours of shooting, edited into a main film plus short reels for social media.',
    stats: [[90, 's', 'Running time'], [1, '', 'Location'], [3, 'h', 'Shoot time']],
  },
  {
    slug: 'festival-campaign', title: 'Festival campaign', category: 'Campaigns', image: 'home/proj-course', cover: 'pages/headset', gallery: ['home/proj-course', 'home/cta-3'],
    desc: 'A teaser, an offer reveal, a reel, stories and a reminder, planned around one festival.',
    brief: 'Make a festival offer visible before, during and after the day itself.',
    approach: 'We planned the campaign as a short sequence: a teaser, the offer, a shot reel and reminders in stories, all in one festival look.',
    stats: [[3, '', 'Festival posts'], [1, '', 'Shot reel'], [3, '', 'Stories']],
  },
  {
    slug: 'brand-identity', title: 'Brand identity', category: 'Branding', image: 'home/proj-startup', cover: 'home/proj-startup', gallery: ['hero/city', 'home/blog-4'],
    desc: 'A logo, colours, fonts and templates that make a new business look established from day one.',
    brief: 'Give a new business one clear look for its feed, its shop and its printed material.',
    approach: 'Three logo concepts, one refined into the final mark, then a colour palette, typography, social templates, highlight covers, letterhead and visiting card.',
    stats: [[3, '', 'Logo concepts'], [6, '', 'Social templates'], [2, '', 'Revision rounds']],
  },
  {
    slug: 'customer-testimonials', title: 'Customer testimonials', category: 'Video', image: 'home/proj-trust', cover: 'hero/robot-man', gallery: ['home/faq', 'home/proj-trust'],
    desc: 'Short interviews with real customers that help new customers trust you.',
    brief: 'Show proof from real customers instead of only telling people how good the business is.',
    approach: 'An interview setup with a lapel microphone, one honest question at a time, and subtitles so every video works with the sound off.',
    stats: [[2, 'min', 'Per video'], [2, '', 'Videos per visit'], [1, '', 'Lapel microphone']],
  },
]

// `textInImage`: the number is already part of the picture, so the page does not write it again.
// Remove it when you use your own picture.
export const steps = [
  { title: 'Know your business', text: 'We learn about your business, your customers and the one result you want most this month.', image: 'home/step-1', textInImage: true },
  { title: 'Plan the month', text: 'Your content calendar arrives by the 25th of the month before, with posts, reels and campaigns.', image: 'home/step-2', textInImage: true },
  { title: 'Create and shoot', text: 'Designs, reels and shoots are made to plan, and nothing is published without your approval.', image: 'home/step-3', textInImage: true },
  { title: 'Publish and report', text: 'We post, reply, track the numbers and send a monthly report with what to improve next.', image: 'hero/robot-man' },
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
  'All prices are monthly prices and GST is additional. Work starts after 100% advance payment.',
]

// When you have real client reviews, this slider is the place for them.
export const promises = [
  {
    title: 'Plan before posting', role: 'Every month', image: 'hero/robot-man',
    text: 'Your content calendar is ready by the 25th of the month before. You see what goes out, when and why, before anything is made.',
    steps: ['Understand the goal', 'Share the calendar', 'Approve the plan'],
  },
  {
    title: 'Your approval first', role: 'Before publishing', image: 'home/blog-3',
    text: 'Nothing goes live without your approval. Every creative includes two revision rounds, so giving feedback is simple and quick.',
    steps: ['Review each design', 'Two revision rounds', 'Approve to publish'],
  },
  {
    title: 'Honest reporting', role: 'After the month', image: 'home/proj-startup',
    text: 'Each month you get a report with reach, engagement and what to improve next. We never promise fake followers or guaranteed sales.',
    steps: ['Track the numbers', 'Share the report', 'Improve next month'],
  },
]

// Replace these pictures with portraits of your own team when you have them.
export const team = [
  { name: 'Strategy and accounts', role: 'Plans your month and stays in touch', image: 'hero/astronaut' },
  { name: 'Design', role: 'Posts, carousels and branding', image: 'home/cta-3' },
  { name: 'Video and shoots', role: 'Reels, photos and drone', image: 'home/cta-1' },
  { name: 'Ads and analytics', role: 'Campaigns, reports and growth', image: 'home/blog-3' },
]

export const platforms = ['Instagram', 'Facebook', 'WhatsApp Business', 'Google Business Profile', 'YouTube', 'Telegram', 'LinkedIn', 'Meta Ads', 'Google Ads']

// From the Social Premium package.
export const numbers = [
  { value: 12, suffix: '', text: 'Static and carousel posts every month with our Social Premium package.' },
  { value: 8, suffix: '', text: 'Videos every month: six reels and two promotional films.' },
  { value: 3, suffix: '', text: 'Platforms covered in every package: Instagram, Facebook and WhatsApp Business.' },
]

export const capabilities = [
  { title: 'Social media management', meta: 'Instagram, Facebook, WhatsApp, Google', image: 'hero/vr-hand' },
  { title: 'Design and branding', meta: 'Posts, logos, print', image: 'pages/headset' },
  { title: 'Video, photo and drone', meta: 'Reels, shoots, aerial', image: 'home/blog-4' },
  { title: 'Ads and promotion', meta: 'Meta, Google, influencers', image: 'services/landing' },
]

export const faqs = [
  { q: 'Who do you usually work with?', a: 'Local businesses such as shops, restaurants and cafés, gyms, clinics, real estate, industries and service companies in Bharuch, Ankleshwar and nearby. Outstation shoots in Vadodara, Surat or Ahmedabad are possible, with travel charged separately.' },
  { q: 'Which platforms do you manage?', a: 'Our packages cover Instagram, Facebook and WhatsApp Business, and Growth and Premium also include Google Business Profile. YouTube, LinkedIn and Telegram are available as add-on services.' },
  { q: 'What do the monthly packages cost?', a: 'Social Starter is ₹7,999, Social Growth ₹14,999 and Social Premium ₹24,999 per month, plus GST. The pricing section lists every service in each package.' },
  { q: 'Are paid ads included in the price?', a: 'No. Paid ads are paid by the client: the ad budget plus a fee of ₹500 per ad. Telegram, YouTube, Meta Ads and Google Ads are add-on services, and GST is additional.' },
  { q: 'Can I order a single service without a package?', a: 'Yes. Designs, reels, shoots, drone, Google Business Profile, ads and influencer work can be ordered one by one. For example, a standard post design is ₹350 and basic reel editing ₹400, plus GST.' },
  { q: 'How quickly do you deliver?', a: 'Static posts and stories take 1–2 working days, carousels and ad sets 2–3, and reel edits 2–3 working days after the footage. Bigger videos take 4–10 working days after the shoot.' },
  { q: 'How does payment work?', a: 'Packages run for one month and need 100% advance payment. Work starts once the payment is received, and every extra service is confirmed in writing first.' },
  { q: 'Do you guarantee followers or sales?', a: 'No. Results depend on your industry, audience, competition and platform algorithms. We promise consistent work, clear reports and steady improvement, never fake numbers.' },
]

export const posts = [
  {
    slug: 'social-media-marketing-local-business', title: 'Social media marketing for local businesses: where to start', category: 'Social media', date: '8 Dec 2026', read: '3 min read', image: 'home/blog-2', featured: true,
    excerpt: 'You do not need to be everywhere. Three well-run channels bring more enquiries than six forgotten ones.',
    body: [
      ['Start where your customers already are', 'For most local businesses that means Instagram, Facebook, WhatsApp and Google. Get these right before adding anything else.'],
      ['Post with a plan, not on mood', 'A monthly calendar with posts, reels, offers and festival days keeps you consistent, and consistency is what both the algorithms and your customers reward.'],
      ['Make it easy to contact you', 'Every profile should lead to one clear next step: a WhatsApp chat, a call or directions to your shop.'],
      ['Check the numbers every month', 'Reach, engagement and enquiries show what works. Do more of that next month and drop what does not.'],
    ],
  },
  {
    slug: 'google-business-profile-guide', title: 'Google Business Profile: how local customers find you', category: 'Local SEO', date: '1 Dec 2026', read: '3 min read', image: 'home/blog-1',
    excerpt: 'When someone searches for a business near them, your Google profile is often the first thing they see.',
    body: [
      ['Complete every detail', 'Category, hours, services, phone number, website and photos. A complete profile looks trustworthy and appears in more searches.'],
      ['Post updates every week', 'Offers, new products and festival greetings show Google and your customers that the business is active.'],
      ['Reply to every review', 'Thank happy customers and answer complaints calmly. People read the replies as closely as the reviews.'],
      ['Keep it accurate', 'Update holiday timings and changes on the same day. A wrong closing time costs a customer and often a review.'],
    ],
  },
  {
    slug: 'whatsapp-business-setup', title: 'WhatsApp Business setup: a checklist for more enquiries', category: 'WhatsApp', date: '24 Nov 2026', read: '2 min read', image: 'home/blog-3',
    excerpt: 'Most enquiries for local businesses end up on WhatsApp. A proper setup makes every chat easier to answer.',
    body: [
      ['Fill in the business profile', 'Description, address, hours and website, so people know who they are talking to.'],
      ['Add a catalogue', 'Show products or services with prices, so customers can choose before they ask.'],
      ['Set greeting, away and quick replies', 'Answer common questions in seconds and let people know when you will reply.'],
      ['Use labels', 'Mark chats as new enquiry, follow-up or order, so no customer is forgotten.'],
    ],
  },
  {
    slug: 'meta-ads-vs-google-ads', title: 'Meta Ads or Google Ads: which one does your business need?', category: 'Advertising', date: '12 Nov 2026', read: '3 min read', image: 'home/blog-4',
    excerpt: 'One reaches people while they scroll, the other while they search. The right choice depends on what you sell.',
    body: [
      ['Meta Ads create demand', 'Facebook and Instagram ads show your offer to people who were not looking for it yet. They suit new products, offers and visual businesses.'],
      ['Google Ads capture demand', 'Search ads appear when someone is already looking for what you offer, such as a clinic, a repair service or a supplier near them.'],
      ['Start small and measure', 'A modest daily budget per campaign is enough to learn what works. Increase it only when the enquiries come in.'],
      ['Count enquiries, not likes', 'Track calls, WhatsApp chats and form leads. Those are the numbers that pay for the ads.'],
    ],
  },
  {
    slug: 'festival-marketing-plan', title: 'Festival marketing: plan your posts, reels and offers early', category: 'Campaigns', date: '30 Oct 2026', read: '2 min read', image: 'pages/retro-tv',
    excerpt: 'Festivals are when customers are ready to buy. Businesses that plan two weeks ahead get noticed first.',
    body: [
      ['Choose the festivals that matter to your customers', 'Diwali, Navratri, Uttarayan and others: pick the days that fit your business instead of posting for every one.'],
      ['Build a short sequence', 'A teaser, the offer reveal, a reel, stories and a reminder work better than a single greeting post.'],
      ['Make the offer clear', 'Show the price, the validity and how to order, ideally with a WhatsApp link.'],
      ['Reuse what works', 'Note which posts brought enquiries and plan next year’s festival around them.'],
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
