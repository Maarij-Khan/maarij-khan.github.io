export const UPWORK = 'https://www.upwork.com/freelancers/~019adbd1ad4037b3a6?mp_source=share'

export const CATS = ['Website', 'Web App', 'Dashboard', 'Mobile App']

const F = 'Figma prototype'
/* n = number of screenshots in shots/<id>-<k>.jpg */
export const projects = [
  {
    id: 'haniele', name: 'Haniele', short: 'Invoicing & business suite', type: 'Web App', platform: 'Desktop web', featured: true, n: 5, tool: 'Next.js',
    industry: 'Medical supplies · Operations', industryList: ['Medical supplies', 'Invoicing', 'Operations'],
    scope: ['Web app UI', 'Invoice & letter editors', 'Roles & permissions', 'Working product'],
    tagline: 'One place for a medical supplies company to manage products, customers, orders, invoices and letters.',
    headline: 'From paper invoices to *one clear system',
    desc: 'Haniele Business Suite takes a company from paper invoices to a working web app. Staff pick a customer and products, see exactly what will print, and issue the invoice in a few steps.',
    desc2: 'Orders turn into invoices in one click, letters share the same letterhead, and owners decide what each role can see and do. Screens show sample data.',
    challenge: 'Invoices have to be right the first time. The app needed to be quick for daily work while keeping numbers unique, records safe and every change traceable.'
  },
  {
    id: 'crystal-management', name: 'Crystal', short: 'Event management software', type: 'Web App', platform: 'Desktop web', featured: true, n: 6,
    industry: 'Events · SaaS', industryList: ['Event management', 'Conferences', 'SaaS'],
    scope: ['Web app UI', 'Admin dashboard', 'Data tables & forms', 'Clickable prototype'],
    tagline: 'Event management software for running conferences: registrations, contacts, users and live event stats in one place.',
    headline: 'Running a conference, *from one screen',
    desc: 'Crystal is event management software used to run large conferences. I designed the web app, from sign-in and the live event dashboard to contacts, events, users and group permissions.',
    desc2: 'The dashboard shows the countdown, attendees, exhibitors, speakers, sponsors and registrations at a glance, while every admin screen uses the same tables, forms and actions.',
    challenge: 'Event teams manage thousands of records under time pressure. The app needed dense data to stay easy to scan, with the same patterns on every screen.',
    proto: 'https://www.figma.com/proto/qomAFF4w5R7cZhKpW5TSfn/Crystal-Management?type=design&node-id=154-175&t=ISTQoual8QFbKIIZ-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=154%3A175&show-proto-sidebar=1'
  },
  {
    id: 'roadworks-dashboard', name: 'Roadworks Permits', short: 'Plan & manage roadworks dashboard', type: 'Dashboard', platform: 'Desktop web', featured: true, n: 3,
    industry: 'Public sector · GovTech', industryList: ['Public sector', 'Infrastructure', 'Permits'],
    scope: ['Dashboard UI', 'Admin portal', 'Data tables', 'Clickable prototype'],
    tagline: 'A GOV.UK-style admin dashboard for organisations that plan roadworks, request permits and manage closures.',
    headline: 'Roadworks permits, *made clear',
    desc: 'A public sector service for planning and managing roadworks. I designed the organisation admin dashboard, where teams manage closures, major and minor permits, users and their organisation profile.',
    desc2: 'It follows the GOV.UK design style: plain language, clear hierarchy and accessible components, so anyone can use it without training.',
    challenge: 'Permits, closures and users across many organisations. The dashboard had to make the next action obvious while meeting government accessibility standards.',
    proto: 'https://www.figma.com/proto/b4Dcwqij0QpsjDCZawO9xG/Plan-and-manage-roadworks?node-id=1-776&node-type=CANVAS&t=kpVm3LWDykTRVNoP-0&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&hide-ui=1'
  },
  {
    id: 'doctorcall', name: 'DoctorCall', short: 'Doctor booking app + admin', type: 'Mobile App', platform: 'iOS & Android', featured: true, n: 3,
    industry: 'Healthcare', industryList: ['Healthcare', 'Telemedicine', 'Booking'],
    scope: ['Mobile app UI', 'Doctor app', 'Admin dashboard', 'Booking flow'],
    tagline: 'Find doctors, dentists, labs and chemists nearby, book in a few taps and keep every record in one app.',
    headline: 'Healthcare booking for *patients and doctors',
    desc: 'DoctorCall connects patients with doctors, dentists, labs and chemists. I designed the patient app, the doctor app and a web admin dashboard for managing appointments.',
    desc2: 'Patients search, book and track records. Doctors manage appointments, patients, prescriptions and procedures from their own dashboard.',
    challenge: 'Three audiences in one product: patients, doctors and admins. Each needed a simple path through very different tasks.',
    proto: 'https://tinyurl.com/DoctorCall-Mobile-App', protoLabel: 'View all screens'
  },
  {
    id: 'hiptyper', name: 'HipTyper', short: 'Writing service website + web app', type: 'Web App', platform: 'Web', featured: true, n: 4,
    industry: 'Content · Services', industryList: ['Content writing', 'Marketplace', 'Services'],
    scope: ['Website design', 'Web app dashboard', 'Brand UI', 'Clickable prototype'],
    tagline: 'A bold website and customer web app for ordering custom writing in three simple steps.',
    headline: 'Order your story in *three steps',
    desc: 'HipTyper is a writing service. I designed the marketing website and the customer web app where users submit requests and receive their finished work.',
    desc2: 'A loud, colourful visual style sets it apart, while the ordering flow stays simple: submit your request, we write it, you receive it.',
    challenge: 'Make a service feel fun and trustworthy at the same time, and keep the dashboard simple for first-time customers.',
    proto: 'https://www.figma.com/proto/mxlHWvIPksLn4NwL0PeEm1/HipTyper?type=design&node-id=2-78&t=2m54Hruih6zZ0nID-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=2%3A78&hide-ui=1'
  },
  {
    id: 'cambridge-elevating', name: 'Cambridge Elevating', short: 'Premium home elevators', type: 'Website', platform: 'Responsive web', featured: true, n: 4,
    industry: 'Home · Construction', industryList: ['Home elevators', 'Construction', 'B2C & B2B'],
    scope: ['Website design', 'Landing pages', 'Lead generation', 'Clickable prototype'],
    tagline: 'A premium website for a home elevator company, built around free in-home consultations.',
    headline: 'Premium elevators, *premium first impression',
    desc: 'Cambridge Elevating installs premium home elevators. I designed a website that shows the product range and guides homeowners, dealers and architects to the right next step.',
    desc2: 'Elegant typography and large photography match the product, while clear calls to action drive consultation bookings.',
    challenge: 'Speak to homeowners, dealers and architects on one site without making it feel complicated.',
    proto: 'https://www.figma.com/proto/F3vbPeMfZaFhSfnxRpgvWa/Cambridge-Elevating?node-id=111-1430&starting-point-node-id=111%3A1430&scaling=scale-down-width&content-scaling=fixed&hide-ui=1'
  },
  {
    id: 'kool-steam-wash', name: 'Kool Steam Wash', short: 'Car wash booking app', type: 'Mobile App', platform: 'iOS & Android', featured: true, n: 3,
    industry: 'Automotive · Services', industryList: ['Car care', 'On-demand services', 'Booking'],
    scope: ['Mobile app UI', 'Booking flow', 'Wallet & payments', 'Live tracking'],
    tagline: 'Book a car wash, pick a time, pay from your wallet and track your washer live.',
    headline: 'A car wash, *booked in a minute',
    desc: 'Kool Steam Wash is an on-demand car wash app. I designed the full app: sign up, services and packages, booking, wallet, live tracking and feedback.',
    desc2: 'Over 20 screens with one consistent blue system, Face ID and Touch ID login, and a booking flow that takes only a few steps.',
    challenge: 'Fit service choice, date and time, vehicle details and payment into a booking flow that still feels quick.',
    proto: 'https://tinyurl.com/Kool-Steam-Wash-Mobile-App', protoLabel: 'View all screens'
  },
  {
    id: 'hype', name: 'Hype', short: 'Employee portal web app', type: 'Mobile App', platform: 'Mobile & tablet', n: 2,
    industry: 'HR · Workforce', industryList: ['HR', 'Workforce', 'Enterprise'],
    scope: ['Mobile UI', 'Tablet UI', 'Navigation design', 'Clickable prototype'],
    tagline: 'An employee portal for phones and tablets: self service, actions, jobs and reports in one place.',
    headline: 'The whole workplace, *in your pocket',
    desc: 'Hype is an employee and vendor portal used on mobile and tablet. I designed the login, the dashboard and the navigation that gives staff quick access to self service, actions, jobs and reports.',
    desc2: 'A clear card-based dashboard and a full side menu keep many features easy to reach on a small screen.',
    challenge: 'Fit a large enterprise tool into a simple, touch-friendly app without losing any features.',
    proto: 'https://www.figma.com/proto/22FDsX3q8yIvt5Co1pzWGY/Untitled?type=design&node-id=2-30018&t=J90Zukor5UHLT76p-0&scaling=min-zoom&page-id=0%3A1&starting-point-node-id=2%3A30018&show-proto-sidebar=1'
  },
  {
    id: 'sparrow-moving', name: 'Sparrow Moving', short: 'Full-service moving company', type: 'Website', platform: 'Responsive web', n: 4,
    industry: 'Moving · Local services', industryList: ['Moving services', 'Local business'],
    scope: ['Website design', 'Quote form', 'Lead generation'],
    tagline: 'A friendly website for a full-service moving company, built to turn visitors into quote requests.',
    headline: 'Moving made *stress-free',
    desc: 'Sparrow Moving is a full-service moving company. I designed a website that explains the process, builds trust with reviews and collects moving quotes.',
    desc2: 'Bright colours and real photography keep it warm, with the quote form always close at hand.',
    challenge: 'Moving is stressful. The site had to feel calm and make getting a quote effortless.',
    proto: 'https://www.figma.com/proto/k9thwCU0X3vStSTR4K6HTf/Sparrow-Moving?type=design&node-id=108-3&t=d5shIVPbVECeNgtL-0&scaling=scale-down&page-id=0%3A1&hide-ui=1'
  },
  {
    id: 'pink-papyrus', name: 'Pink Papyrus', short: 'Handmade pet accessories store', type: 'Website', platform: 'E-commerce', n: 4,
    industry: 'E-commerce · Pets', industryList: ['E-commerce', 'Pet accessories'],
    scope: ['E-commerce design', 'Product pages', 'Brand UI'],
    tagline: 'A playful online store for handmade leashes, collars and bandanas.',
    headline: 'Handmade with love, *sold online',
    desc: 'Pink Papyrus sells handmade pet accessories. I designed the store home page, collections and product sections.',
    desc2: 'A bright pink and teal palette with script headings gives the brand its personality.',
    challenge: 'Show a playful brand while keeping shopping simple.',
    proto: 'https://www.figma.com/proto/eTdUFVRdjPr6OOlSIlfl49/Pink-Papyrus?type=design&node-id=1-9&t=fzUGGx7tP4aTIGYV-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=1%3A9&hide-ui=1'
  },
  {
    id: 'camellia-fashion', name: 'Camellia Fashion', short: 'Fashion shopping app', type: 'Mobile App', platform: 'iOS & Android', n: 3,
    industry: 'Fashion · E-commerce', industryList: ['Fashion', 'E-commerce'],
    scope: ['Mobile app UI', 'Shopping flow', 'Product pages'],
    tagline: 'A clean fashion shopping app, from browsing collections to checkout.',
    headline: 'Fashion shopping, *simplified',
    desc: 'Camellia is a fashion shopping app. I designed the splash, home, shop, product details and cart screens.',
    desc2: 'A warm, minimal palette lets the products stand out.',
    challenge: 'Make browsing and buying clothes feel effortless on a small screen.',
    proto: 'https://tinyurl.com/Camellia-Fashion-Mobile-App', protoLabel: 'View all screens'
  },
  {
    id: 'healthwealth', name: 'HealthWealth', short: 'Health app onboarding', type: 'Mobile App', platform: 'iOS & Android', n: 3,
    industry: 'Health & wellness', industryList: ['Health', 'Wellness'],
    scope: ['Mobile app UI', 'Onboarding flow', 'Splash screen', 'Clickable prototype'],
    tagline: 'A calm splash and onboarding flow for a health and wellness app.',
    headline: 'A calm *first impression',
    desc: 'HealthWealth is a health and wellness app. I designed the splash screen and the onboarding flow that introduces new users to the app.',
    desc2: 'Soft blue gradients and large photography set a calm, trustworthy tone from the first screen.',
    challenge: 'Introduce the app quickly and make health tracking feel friendly, not clinical.',
    proto: 'https://www.figma.com/proto/qTFX6PBlWFNzIkFTqWUQWF/HealthWealth-Wireframe?type=design&node-id=1-522&t=kkpef7flmUjmeJrK-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=1%3A522&hide-ui=1'
  },
  {
    id: 'dynamic-autotune', name: 'Dynamic AutoTune', short: 'European car service centre', type: 'Website', platform: 'Landing page', n: 4,
    industry: 'Automotive', industryList: ['Automotive', 'Local services'],
    scope: ['Landing page', 'Services section', 'Lead generation'],
    tagline: 'A sharp landing page for a European car service centre in Charlotte, NC.',
    headline: 'Experience the *Dynamic difference',
    desc: 'Dynamic AutoTune services European cars. I designed a landing page that highlights services, makes and models and past projects.',
    desc2: 'Bold orange accents and premium car photography speak to enthusiasts.',
    challenge: 'Build trust with car owners and drive visit bookings.',
    proto: 'https://www.figma.com/proto/gSChNdaHfubUydN7KzctEq/Dynamic-Auto-Tune---Landing-Page?type=design&node-id=1-2&t=cTFRrOGTLJAcTlPq-0&scaling=scale-down-width&page-id=0%3A1&hide-ui=1'
  },
  {
    id: 'the-crowd-base', name: 'The Crowd Base', short: 'Marketing platform website', type: 'Website', platform: 'SaaS website', n: 4,
    industry: 'Marketing · SaaS', industryList: ['Marketing', 'SaaS'],
    scope: ['SaaS website', 'Illustration-led UI', 'Feature pages'],
    tagline: 'A SaaS website for an all-in-one platform to grow a business and engage customers.',
    headline: 'Every growth tool, *one platform',
    desc: 'The Crowd Base offers messaging, reviews, surveys, ads, SEO, ticketing and retargeting. I designed the website that explains it all.',
    desc2: 'Clean illustrations make each feature easy to understand.',
    challenge: 'Explain many features without overwhelming visitors.',
    proto: 'https://www.figma.com/proto/UMIPkGARSZKE1GND03glmx/The-Crowd-Base?type=design&node-id=1-35&t=Y13dnKathrDwZOmp-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=1%3A35&hide-ui=1'
  },
  {
    id: 'life-safe', name: 'Life-Safe', short: 'Age-in-place furniture store', type: 'Website', platform: 'Landing page', n: 4,
    industry: 'Home · E-commerce', industryList: ['Home furniture', 'E-commerce'],
    scope: ['Landing page', 'Product sections', 'E-commerce UI'],
    tagline: 'A warm landing page for furniture that helps people age in place more comfortably.',
    headline: 'Age in place, *comfortably',
    desc: 'Life-Safe sells furniture for comfortable, safe living at home. I designed a landing page with categories, featured products and testimonials.',
    desc2: 'Warm wood tones and lifestyle photography keep it welcoming.',
    challenge: 'Make a practical product feel warm and aspirational.',
    proto: 'https://www.figma.com/proto/Rp7pKn3GKsLgD6aR7fzn8b/Life-Safe-Landing-Page-backup?node-id=1-3'
  },
  {
    id: 'milinga', name: 'Milinga', short: 'Language learning marketplace', type: 'Website', platform: 'Responsive web', n: 4,
    industry: 'Education', industryList: ['Education', 'Marketplace'],
    scope: ['Website design', 'Illustration-led UI', 'Marketplace pages'],
    tagline: 'A friendly marketplace to find a language teacher for 1-on-1 lessons.',
    headline: 'Learn a language, *your way',
    desc: 'Milinga connects learners with 1000+ language teachers. I designed the website with teacher discovery, how-it-works and reviews sections.',
    desc2: 'Soft colours and playful illustrations make it approachable.',
    challenge: 'Make finding the right teacher feel easy and personal.',
    proto: 'https://www.figma.com/proto/IrlL7vWgoyzThKHJl46Cdd/Milinga?type=design&node-id=1-15&t=RVURMKIQOhg1en7Y-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=1%3A15'
  },
  {
    id: 'karkusha', name: 'Karkusha', short: 'Kids speech therapy school', type: 'Website', platform: 'Responsive web', n: 4,
    industry: 'Education · Kids', industryList: ['Education', 'Kids', 'Online classes'],
    scope: ['Website design', 'Playful UI', 'Lead form'],
    tagline: 'A colourful website for online speech therapy classes for children.',
    headline: 'A playful path to *better speech',
    desc: 'Karkusha runs online speech therapy classes for kids. I designed a bright, playful website that leads parents to book a free assessment.',
    desc2: 'Rounded shapes and cheerful colours speak to parents and children alike.',
    challenge: 'Appeal to children while building trust with parents.',
    proto: 'https://www.figma.com/proto/zqQgG1QBurK6V07zKFYrzX/karkusha?type=design&node-id=1140-4796&t=PEs9bT0zIQbn2QPr-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=1140%3A4796&hide-ui=1'
  },
  {
    id: 'la7-online', name: 'LA7 Online', short: 'Fashion activewear store', type: 'Website', platform: 'Mobile-first store', n: 3,
    industry: 'Fashion · E-commerce', industryList: ['Fashion', 'Activewear', 'E-commerce'],
    scope: ['Mobile store UI', 'Product page', 'E-commerce UI'],
    tagline: 'A mobile-first online store for activewear, from product page to checkout.',
    headline: 'Shop activewear *on the go',
    desc: 'LA7 sells activewear online. I designed the mobile store experience, with a focus on the product page.',
    desc2: 'Clear sizing, colours and delivery information help shoppers buy with confidence.',
    challenge: 'Fit everything a shopper needs on a phone screen.',
    proto: 'https://www.figma.com/proto/bCNVfnTnHvAOQNUv3oISXy/LA7---Online?type=design&node-id=1-1895&t=ouv746VJdfYhGkdv-0&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=1%3A782&hide-ui=1'
  },
  {
    id: 'hilton-head-dental-spa', name: 'Hilton Head Dental Spa', short: 'Dental clinic website', type: 'Website', platform: 'Responsive web', n: 4,
    industry: 'Healthcare · Dental', industryList: ['Healthcare', 'Dental clinic'],
    scope: ['Website design', 'Service pages', 'Booking CTA'],
    tagline: 'A calm, welcoming website for a dental spa.',
    headline: 'Dental care that feels *like a spa',
    desc: 'Hilton Head Dental Spa is a dental clinic. I designed a website that presents its services and makes booking a visit easy.',
    desc2: 'A calm, clean look matches the spa feeling of the clinic.',
    challenge: 'Make a dental visit feel relaxed and inviting.',
    proto: 'https://www.figma.com/proto/l97wZ8CfKI7nVc5v49KLuj/Hilton-Head-Dental-Spa?node-id=1-2'
  }

]

export const shot = (p, k = 1) => `shots/${p.id}-${Math.min(k, p.n)}.jpg`
export const shots = p => Array.from({ length: p.n }, (_, i) => `shots/${p.id}-${i + 1}.jpg`)

export const tools = [
  { name: 'Figma', abbr: 'Fi', bg: '#a259ff', fg: '#fff' },
  { name: 'Illustrator', abbr: 'Ai', bg: '#ff9a00', fg: '#2b1700' },
  { name: 'Photoshop', abbr: 'Ps', bg: '#31a8ff', fg: '#001e36' },
  { name: 'Adobe XD', abbr: 'Xd', bg: '#ff61f6', fg: '#2e001f' },
  { name: 'After Effects', abbr: 'Ae', bg: '#9999ff', fg: '#00005b' },
  { name: 'FigJam', abbr: 'Fj', bg: '#1bc47d', fg: '#04261a' },
  { name: 'Miro', abbr: 'Mi', bg: '#ffd02f', fg: '#050038' },
  { name: 'Framer', abbr: 'Fr', bg: '#0055ff', fg: '#fff' }
]

export const services = [
  { id: 'web-app', name: 'Web App Design', example: 'crystal-management',
    short: 'Web applications people can use from day one, from user flows to final UI.',
    long: 'I design web applications end to end: user flows, wireframes, high-fidelity screens and a clickable prototype, all built on reusable components.',
    why: 'A web app lives or dies by how easy it is to use. Clear flows mean fewer support tickets and happier users.',
    get: ['User flows & wireframes', 'High-fidelity UI', 'Component library', 'Clickable prototype'], tools: ['Figma', 'FigJam', 'Miro'] },
  { id: 'dashboard', name: 'Dashboard Design', example: 'roadworks-dashboard',
    short: 'Dashboards and admin panels that turn complex data into clear decisions.',
    long: 'Admin panels, analytics and operations dashboards. I organise dense data into views people can scan in seconds.',
    why: 'When data is clear, teams act faster. A good dashboard shows what needs attention without digging.',
    get: ['Information architecture', 'Data tables & charts', 'Filters & states', 'Dev-ready specs'], tools: ['Figma', 'FigJam'] },
  { id: 'product', name: 'SaaS Product Design', example: 'hiptyper',
    short: 'SaaS products from first idea to launch-ready screens and website.',
    long: 'From the first sketch to a launch-ready product: onboarding, core features, settings and the marketing website around it.',
    why: 'A consistent product and website build trust, and trust is what turns trials into paying customers.',
    get: ['Product strategy & flows', 'Onboarding design', 'Product UI', 'Marketing website'], tools: ['Figma', 'Illustrator', 'Framer'] },
  { id: 'mobile', name: 'Mobile App Design', example: 'kool-steam-wash',
    short: 'iOS and Android apps with thumb-friendly flows and polished screens.',
    long: 'Native-feeling iOS and Android apps: booking flows, e-commerce, healthcare and on-demand services, designed screen by screen.',
    why: 'Mobile users decide in seconds. Fast, obvious flows keep them coming back.',
    get: ['App flows', 'iOS & Android UI', 'Interactive prototype', 'App store ready assets'], tools: ['Figma', 'Illustrator', 'After Effects'] },
  { id: 'web', name: 'Websites & Landing Pages', example: 'cambridge-elevating',
    short: 'Websites and landing pages that explain clearly and turn visitors into leads.',
    long: 'Business websites, SaaS sites and landing pages with a clear message, strong visuals and obvious calls to action.',
    why: 'Your website is your best salesperson. A clear page keeps people reading and makes the next step obvious.',
    get: ['Conversion-led layout', 'Responsive design', 'Copy structure', 'Figma handoff'], tools: ['Figma', 'Photoshop', 'Illustrator'] },
  { id: 'systems', name: 'Wireframes & Design Systems', example: 'doctorcall',
    short: 'Wireframes to test ideas fast, and design systems that keep products consistent.',
    long: 'Low-fidelity wireframes to validate ideas quickly, and design systems with tokens and components that scale with your product.',
    why: 'Testing structure early saves weeks of rework, and a design system keeps every new screen consistent.',
    get: ['Wireframes', 'Design tokens', 'Component library', 'Usage guidelines'], tools: ['Figma', 'FigJam'] }
]

export const steps = [
  { t: 'Say hello', h: 'Start with one message', d: 'Tell me what you want to build. A few lines is enough to get started.', happens: ['A quick reply on Upwork', 'A few questions to fill any gaps'], you: 'Share your goal, audience and deadline.' },
  { t: 'Discovery & plan', h: 'A clear plan before any pixel', d: 'We agree on the screens, flows and priorities so everyone knows exactly what is being designed.', happens: ['Goals and users mapped', 'Sitemap and key user flows', 'Scope and timeline agreed'], you: 'Approve the plan.', tools: ['FigJam', 'Miro'] },
  { t: 'Wireframes', h: 'Structure first', d: 'Low-fidelity layouts for the key screens, so we can test the flow quickly before visual design.', happens: ['Lo-fi wireframes', 'Quick feedback rounds'], you: 'Check the flow makes sense for your users.', tools: ['Figma'] },
  { t: 'UI design', h: 'See your product come to life', d: 'High-fidelity screens for desktop, tablet and mobile, built on reusable components, with regular updates.', happens: ['High-fidelity screens', 'Design system & components', 'Regular progress updates'], you: 'Give feedback on each update.', tools: ['Figma', 'Illustrator', 'Photoshop'] },
  { t: 'Prototype', h: 'Click through it before it is built', d: 'A clickable Figma prototype so you can test the real experience and share it with your team or investors.', happens: ['Interactive prototype', 'Micro-interactions where useful'], you: 'Try it and share it with your team.', tools: ['Figma', 'After Effects'] },
  { t: 'Handoff & support', h: 'Ready for your developers', d: 'Organised Figma files with components, specs and states, plus support while your team builds.', happens: ['Dev-ready Figma files', 'Specs & exported assets', 'Support during development'], you: 'Introduce me to your developers.' }
]

export const faqs = [
  { q: 'How fast can you start?', a: 'Usually right away. Send me a message on Upwork with your project and deadline, and I will reply with next steps.' },
  { q: 'What do I get at the end?', a: 'Organised Figma files with all screens, components and states, plus a clickable prototype. Everything is ready for your developers.' },
  { q: 'Do you design both web and mobile?', a: 'Yes. I design web apps, dashboards, websites and iOS and Android apps, and can make one design system work across all of them.' },
  { q: 'How do revisions work?', a: 'You get regular updates and can give feedback at every step, so changes happen early instead of at the end.' },
  { q: 'How do we work together?', a: 'All projects run through Upwork, so payments are protected and everything is in one place.' }
]
