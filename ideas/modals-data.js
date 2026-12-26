/* Case-file content: about, projects, archive. Copy + assets from the current portfolio. */
(function(){
  window.LINKS = {
    mail:'mailto:andersonyang0412@gmail.com',
    li:'https://www.linkedin.com/in/andyanghuaizhuo/',
    gh:'https://github.com/andersonyangdesign',
    x:'https://x.com/anderson_y1234',
    flir:'https://tractian.com/en/flir-ace'
  };

  window.PROJECTS = {
    /* ---------------- FLIR ACE ---------------- */
    flir: {
      kind:'Tractian · Current work', crumb:'Tractian / FLIR ACE', building:'tractian',
      logo:'assets/logos/tractian-white.svg', logoCls:'tr',
      title:'FLIR ACE', sub:'AI-guided thermal inspections for the FLIR iXX',
      summary:'FLIR ACE connects the FLIR iXX thermal camera to Tractian AI. Technicians follow step-by-step guidance to inspect the right part of the right asset, capture a reading, and send a thermography report to the Tractian platform in one step.',
      tags:['Product I own','AI + hardware','Android app','2025 — Now'],
      meta:[
        {k:'Role', v:'Product Designer — I own this product'},
        {k:'Company', v:'Tractian'},
        {k:'Platform', v:'FLIR iXX camera · Tractian platform'}
      ],
      hero:{src:'assets/platform-thermography-report.png', alt:'Thermography inspection report on the Tractian platform', cls:'contain'},
      links:[{label:'View FLIR ACE live ↗', href:window.LINKS.flir, ext:true}],
      stats:[
        {t:'Follow up on insights', s:'Every open insight on the Tractian platform becomes a guided scan: which part to check and what to look for.'},
        {t:'Guided inspections', s:'Pick an insight, aim at the named component, and let FLIR ACE walk through each step.'},
        {t:'One-step upload', s:'Each capture links to the right asset through its QR code and lands as a thermography report.'}
      ],
      pointsTitle:'What it does',
      points:[
        '<b>Guided thermal routes.</b> Step-by-step guidance on the FLIR iXX means the right part of the right machine gets scanned every time — and routine routes quietly build each asset’s history.',
        '<b>Built for the platform.</b> Scans and anomaly checks upload straight to the asset’s record in Tractian, joining its health score and maintenance history.',
        '<b>QR-linked to the asset.</b> Point the camera at the sensor QR code and the thermal image is tied to that machine automatically — then go straight to capture or check its insights.',
        '<b>I own this product</b> — from shaping the workflow with design and engineering to shipping it on the FLIR iXX.'
      ],
      note:'<b>More Tractian work is under NDA.</b> FLIR ACE is the public piece for now — happy to walk through the rest in a conversation.',
      galleryTitle:'Inside FLIR ACE', galleryCls:'three',
      gallery:[
        {src:'assets/thermal-feed.jpg', cap:'A thermal capture — motor bearing running hot', cls:''},
        {src:'assets/qr-scan-feed.webp', cap:'Scan the sensor’s QR code to link a capture to its asset', cls:''},
        {src:'assets/flir-ix.webp', cap:'Built for the FLIR iXX thermal camera', cls:'soft'}
      ]
    },

    /* ---------------- Porsche CNA ---------------- */
    porsche: {
      kind:'Porsche · 2024', crumb:'Porsche / Cars North America', building:'porsche',
      logo:'assets/logos/porsche-crest.png', logoCls:'crest',
      title:'Porsche Cars North America', sub:'Interaction Design Intern · May — December 2024',
      summary:'UX audits across 210 dealer websites, concepts for the My Porsche App and Porsche.com, and onboarding workflows for internal teams — all held to the standards of a luxury sports car brand.',
      tags:['Interaction design','UX research','Automotive','Content governance'],
      meta:[
        {k:'Role', v:'Intern, Interaction Designer'},
        {k:'Team', v:'UX Strategy · PCNA'},
        {k:'Based in', v:'Atlanta, GA'}
      ],
      hero:{src:'assets/hero/porsche.jpg', alt:'Collage of My Porsche App and Porsche.com concepts'},
      stats:[
        {t:'210 dealer sites', s:'In-depth UX audits across Porsche dealer websites — usability, information architecture and design.'},
        {t:'2025 product updates', s:'Key design concepts for the My Porsche App and Porsche.com were selected for inclusion.'},
        {t:'DMS + CRM partners', s:'Worked with vendors such as CDK and internal CRM teams to streamline data and customer workflows.'}
      ],
      pointsTitle:'What I worked on',
      points:[
        '<b>Dealer website audits.</b> Audited UX across 210 dealer sites and turned findings into opportunities for usability, information architecture and visual design.',
        '<b>My Porsche App & Porsche.com.</b> Collaborated with CRM and digital planning teams on strategic initiatives, aligning UX improvements with business goals — key concepts were chosen for the 2025 product updates.',
        '<b>DMS workflows.</b> Partnered with DMS vendors including CDK to improve data-acquisition workflows and the customer-facing experience.',
        '<b>Internal onboarding.</b> Designed onboarding workflows and training materials for internal software to simplify processes and raise adoption across teams.',
        '<b>Content governance.</b> Managed CMS updates to keep every touchpoint consistent, accurate and up to luxury brand standards.'
      ],
      note:'<b>Under NDA.</b> Detailed project work is shared in conversation — feel free to reach out.',
      galleryTitle:'Selected work & moments',
      gallery:[
        {src:'assets/proj/porsche/taycan-app.png', cap:'My Porsche App concepts — Taycan charging and vehicle details', cls:'contain'},
        {src:'assets/proj/porsche/my-porsche.png', cap:'Digital onboarding — a new Porsche delivery in the My Porsche App', cls:'contain'},
        {src:'assets/proj/porsche/app-widgets.png', cap:'App concepts — widgets and remote vehicle controls', cls:'contain'},
        {src:'assets/proj/porsche/site-concept.png', cap:'CRM email concept — holiday campaign for Porsche owners', cls:'contain'},
        {src:'assets/proj/porsche/above-beyond.png', cap:'Client story — Above & Beyond, Customer Service Week 2024', cls:'contain'},
        {src:'assets/proj/porsche/white-911.jpg', cap:'Porsche 911 — a perk of the job'},
        {src:'assets/proj/porsche/classic.jpg', cap:'Porsche Classic — inside the heritage workshop'},
        {src:'assets/proj/porsche/team.jpg', cap:'The Porsche team — Oktoberfest in Atlanta'}
      ]
    },

    /* ---------------- Porsche Digital Experience ---------------- */
    'porsche-exp': {
      kind:'Porsche · Portfolio deck', crumb:'Porsche / Digital Experience', building:'porsche',
      logo:'assets/logos/porsche-crest.png', logoCls:'crest',
      title:'Porsche Digital Experience', sub:'A visual story of my time at Porsche Cars North America — 2024',
      summary:'A short deck made after my internship: how I worked as an Interaction Designer with the CRM team and across departments, the digital initiatives I touched, and the team and car culture that made the year.',
      tags:['UX strategy','UX design','Project management'],
      hero:{src:'assets/proj/porsche/exp-1.jpg', alt:'Porsche Digital Experience cover slide', cls:'auto'},
      pointsTitle:'About the deck',
      points:[
        '<b>Interaction Designer, CRM team.</b> Contributing to the CRM team and partnering with departments across the organization to improve user experience internally while driving new digital initiatives.',
        '<b>Made for the love of cars.</b> As a lifelong car enthusiast and motorsports fan, working at Porsche was a dream — the deck captures the work, the team, the track days and the Oktoberfest that came with it.'
      ],
      note:'<b>Under NDA.</b> Detailed project work is shared in conversation.',
      galleryTitle:'Deck highlights',
      gallery:[
        {src:'assets/proj/porsche/exp-2.jpg', cap:'Track days and the people behind Porsche', cls:'wide auto'},
        {src:'assets/proj/porsche/exp-3.jpg', cap:'Oktoberfest with the Porsche team', cls:'wide auto'},
        {src:'assets/proj/porsche/exp-4.jpg', cap:'Team culture — the Porsche family', cls:'wide auto'}
      ]
    },

    /* ---------------- GM HMI Lab ---------------- */
    hmi: {
      kind:'GM HMI Lab · 2022 — 2023', crumb:'GM HMI Lab / Georgia Tech', building:'hmi',
      logo:'assets/logos/gm.svg', logoCls:'mark',
      title:'GM HMI Lab', short:'GM HMI Lab', sub:'HMI Research & Design · Graduate Research at Georgia Tech',
      summary:'Primary research, interaction design and AR prototyping for two automotive HMI projects: a Comfort+Sport seat cover for sports cars, and the HMI for a compact autonomous vehicle.',
      tags:['HMI research','UX research','AR prototyping','Automotive'],
      meta:[
        {k:'Role', v:'Graduate Researcher'},
        {k:'Lab', v:'Georgia Tech HMI Lab · with General Motors'},
        {k:'Years', v:'Jan 2022 — Jan 2023'}
      ],
      hero:{src:'assets/proj/hmi/persona-gt3.png', alt:'GT3 Pro Driver research persona', cls:'contain'},
      stats:[
        {t:'Sports Vehicle Seat Cover', s:'Research, product design and prototyping for a comfort-first seat cover for sports cars.'},
        {t:'Compact Autonomous Vehicle', s:'HMI research and design for a personal autonomous vehicle, with high-fidelity 3D AR prototypes.'},
        {t:'Research → prototype', s:'Interviews, personas, pain points, flow diagrams and wireframes shaped both experiences.'}
      ],
      pointsTitle:'What I did',
      points:[
        '<b>Primary research.</b> Ran interviews with sports-car drivers and synthesized findings into personas, pain-point maps and user-need statements.',
        '<b>Interaction design.</b> Turned research into user journeys, flow diagrams and wireframes for a personal autonomous vehicle HMI.',
        '<b>Trust in autonomy.</b> Identified and prioritized what builds — or erodes — trust in autonomous-vehicle adoption.',
        '<b>AR prototyping.</b> Built high-fidelity 3D AR interactive prototypes, aligning the design system with GM’s brand for consistency.',
        '<b>Hands-on making.</b> Built and tested a physical seat-cover prototype with fans, foam and cooling components.'
      ],
      galleryTitle:'From research to prototype',
      gallery:[
        {src:'assets/proj/hmi/research.jpg', cap:'User-need research — why sports-car drivers want a better seat setup', cls:'wide auto'},
        {src:'assets/proj/hmi/ideation.jpg', cap:'Ideation — from insights to concepts', cls:'wide auto'},
        {src:'assets/proj/hmi/pain-gt3.png', cap:'GT3 Pro Driver — pain points surfaced in interviews', cls:'soft'},
        {src:'assets/proj/hmi/seat-cover-dark.png', cap:'Comfort+Sport seat cover — concept render', cls:'soft'},
        {src:'assets/proj/hmi/testing.jpg', cap:'Usability testing the seat-cover prototype'},
        {src:'assets/proj/hmi/av-ui.jpg', cap:'Autonomous-vehicle HMI prototype'},
        {src:'assets/proj/hmi/sketch-1.jpg', cap:'Sketch exploration', cls:'soft'},
        {src:'assets/proj/hmi/seat-cover-3d.jpg', cap:'Working physical prototype — fans, foam and cardboard', cls:'soft'}
      ]
    },

    /* ---------------- Mercedes EQS MBUX ---------------- */
    mbux: {
      kind:'Mercedes-Benz · 2022', crumb:'Mercedes-Benz / EQS MBUX',
      logo:'assets/logos/mercedes.svg', logoCls:'mark',
      title:'Mercedes EQS MBUX Redesign', sub:'A calmer, driver-first MBUX for the Mercedes-Benz EQS Hyperscreen',
      summary:'A user-centered redesign of the MBUX Hyperscreen that simplifies the interface, reduces cognitive load and keeps attention on the road. The prototype was tested in VR.',
      tags:['HMI architecture','UI design','Rendering','VR testing'],
      meta:[
        {k:'Role', v:'HMI architecture · UI · Rendering · VR integration'},
        {k:'Duration', v:'2-week sprint · October 2022'},
        {k:'Context', v:'Graduate design project'}
      ],
      hero:{src:'assets/hero/mercedes.jpg', alt:'MBUX Hyperscreen redesign tested in VR'},
      stats:[
        {t:'Calmer by default', s:'Streamlined minimalism: less on screen at once, a driver-centric hierarchy and bigger navigation targets.'},
        {t:'A mode for every drive', s:'Relax, Sports, Theatre and Explore — each adapted to driving style, road conditions and a level of autonomy.'},
        {t:'Tested in VR', s:'The prototype was experienced in VR; testers found it easy to navigate and gave concrete feedback to refine it.'}
      ],
      pointsTitle:'What I did',
      points:[
        '<b>Reframed the problem.</b> The Hyperscreen impresses on looks but overcomplicates basics — buried functions, information overload and driver distraction.',
        '<b>Rebuilt the interaction flow.</b> Mapped the HMI architecture across gauge cluster, center control and passenger screen, including how the three screens hand off to each other.',
        '<b>Simplified the interface.</b> A driver-centric layout with streamlined controls, 3D map and music interactions, and a passenger screen with a focused role — media — so it adds to the ride instead of competing with the driver.',
        '<b>Designed for every drive.</b> Drive modes adapt the interface to driving style and road conditions: Relax, Sports, Theatre and Explore — an AI-assisted “blind box” destination for when you just want to wander.',
        '<b>Tested in VR.</b> Integrated and tested the prototype in VR. Testers called it easy to navigate and loved seeing it in VR; their notes — a bigger navigation bar, less on the passenger screen — shaped the next iteration.'
      ],
      galleryTitle:'Design & testing',
      gallery:[
        {src:'assets/proj/mbux/theatre.png', cap:'Theatre mode — passenger media with drive info still up front', cls:'wide auto'},
        {src:'assets/proj/mbux/ia.png', cap:'Interaction flow and information architecture', cls:'wide auto'},
        {src:'assets/proj/mbux/driver-centric.png', cap:'Driver screen, center screen, passenger screen — each with a clear job', cls:'soft'},
        {src:'assets/proj/mbux/closeup.png', cap:'Car modes and climate — Relax, Sports, Explore, Theater'},
        {src:'assets/proj/mbux/mode-comfort.png', cap:'Relax mode — ambient light, calm interface, autonomous driving', cls:'soft'},
        {src:'assets/proj/mbux/mode-red.png', cap:'Sports mode — launch control, launch monitor, mechanical settings', cls:'soft'},
        {src:'assets/proj/mbux/mode-gear.png', cap:'Explore mode — 3D surrounding map and suggested destinations', cls:'soft'},
        {src:'assets/proj/mbux/summon.png', cap:'Assistive app — vehicle controls and summoning', cls:'soft'},
        {src:'assets/proj/mbux/vr-1.jpg', cap:'Prototype walkthrough in VR'},
        {src:'assets/proj/mbux/whiteboard-sketches.png', cap:'Early whiteboard — screens, modes and screen-to-screen flow', cls:'soft'}
      ]
    },

    /* ---------------- Go Vase ---------------- */
    govase: {
      kind:'European Product Design Award · 2022', crumb:'Go Vase / EPDA 2022',
      title:'Go Vase', sub:'A sustainable flower packaging design',
      summary:'A brand-new sustainable approach to floral packaging that incorporates an improved floral lifecycle, an eco-friendly material selection, and an ergonomic form.',
      tags:['Sustainable packaging','Product design','EPDA 2022 Winner'],
      meta:[
        {k:'Award', v:'European Product Design Award · 2022'},
        {k:'Focus', v:'Sustainable packaging · Product design'}
      ],
      hero:{src:'assets/hero/govase.jpg', alt:'Go Vase — 2022 European Product Design Award winner', cls:'r1610'},
      stats:[
        {t:'EPDA 2022 winner', s:'Recognized by the European Product Design Award in 2022.'},
        {t:'Better lifecycle', s:'Rethinks how flowers are carried, gifted and kept — from shop to home.'},
        {t:'People-first form', s:'An ergonomic shape that is easy to hold, hang and carry with flowers inside.'}
      ],
      pointsTitle:'The idea',
      points:[
        '<b>A smarter lifecycle.</b> A fresh take on floral packaging that considers the bouquet’s whole journey — and what happens to the wrap afterwards.',
        '<b>Eco-friendly materials.</b> A material selection chosen for a lighter footprint than conventional floral wrap.',
        '<b>Ergonomic form.</b> Shaped to be held, hung and carried comfortably, turning packaging into part of the gift.'
      ]
    },

    /* ---------------- About me ---------------- */
    about: {
      kind:'About me', crumb:'About / Anderson Yang', logoText:'AY',
      title:'Anderson Yang', sub:'Product designer & builder · Atlanta, GA',
      summary:'I’m a designer-engineer who turns messy, technical problems into products people actually want to use — from industrial software and automotive HMI to physical prototypes and games.',
      tags:['UX research','Interaction design','Design systems','AR / VR prototyping','Physical + digital prototypes','Data-driven design'],
      hero:{src:'assets/proj/about/grad.jpg', alt:'Anderson Yang at Georgia Tech commencement'},
      bodyTitle:'The short version',
      points:[
        '<b>Now — Tractian.</b> Product Designer on core platform features, new apps and games. I own FLIR ACE, AI-guided thermal inspections on the FLIR iXX.',
        '<b>Before — Porsche Cars North America.</b> Interaction Design Intern in 2024, working across dealer-site UX audits, My Porsche App and Porsche.com concepts, and internal onboarding.',
        '<b>Research — GM HMI Lab at Georgia Tech.</b> Graduate researcher (2022 — 23) on autonomous-vehicle HMI, AR prototyping and a Comfort+Sport seat cover.',
        '<b>Foundations.</b> B.S. Mechanical Engineering from Virginia Tech (minors in Math and Industrial Design) and an M.S. in Industrial Design (UX) from Georgia Tech, 2025.'
      ],
      facts:[
        {em:'🐱', t:'Taco & Fluffy', s:'Dog person at heart, but I have two very cute cats — great company, with completely different personalities.'},
        {em:'🎾', t:'Racket sports', s:'Played basketball growing up, picked up tennis during COVID (now my favorite sport), and just started snowboarding.'},
        {em:'🏎️', t:'Cars, always', s:'A huge car fan for as long as I can remember — especially automotive design, interiors and HMI.'},
        {em:'🤝', t:'People along the way', s:'I’ve made great friends and mentors along the way — I hope to keep making more and always learn from them.'}
      ],
      galleryTitle:'Off the clock',
      gallery:[
        {src:'assets/proj/about/cats.jpg', cap:'Taco and Fluffy'},
        {src:'assets/proj/about/tennis.jpg', cap:'Tennis — my favorite sport'},
        {src:'assets/proj/about/snowboard.jpg', cap:'First season snowboarding'},
        {src:'assets/proj/about/friends.jpg', cap:'Friends and mentors along the way'},
        {src:'assets/proj/about/porsche-museum.jpg', cap:'A visit to the Porsche Museum'},
        {src:'assets/proj/about/portrait.jpg', cap:'The original portfolio intro', cls:'soft'}
      ]
    }
  };


  /* The buildings you can click on the overworld map — each one reveals the projects inside */
  window.BUILDINGS = {
    tractian: {
      logo:'assets/logos/tractian-white.svg', logoCls:'tr',
      crumb:'Maple Town / Tractian HQ', kind:'Tractian · 2025 — Now',
      title:'Tractian HQ', short:'Tractian HQ',
      sub:'Product Designer · Core platform, new apps & games',
      summary:'The blue tower on the plaza. This is where I spend my days now — owning FLIR ACE and shaping core platform features, new apps and games for industrial maintenance teams.',
      note:'<b>More Tractian work is under NDA.</b> FLIR ACE is the public piece for now — happy to walk through the rest in a conversation.',
      items:[
        {id:'flir', img:'assets/thumb/flir.jpg', meta:'Product I own · 2025 — Now', t:'FLIR ACE', s:'AI-guided thermal inspections for the FLIR iXX thermal camera.'}
      ]
    },
    porsche: {
      logo:'assets/logos/porsche-crest.png', logoCls:'crest',
      crumb:'Maple Town / Porsche Cars North America', kind:'Porsche · 2024',
      title:'Porsche Cars North America', short:'Porsche office',
      sub:'Interaction Design Intern · UX Strategy team',
      summary:'The long glass hall in the middle of town, just past Tractian HQ — with the handling circuit out behind it. Inside: UX audits across 210 dealer sites, My Porsche App and Porsche.com concepts, onboarding workflows, and the story of the year.',
      note:'<b>Under NDA.</b> Detailed project work is shared in conversation — feel free to reach out.',
      items:[
        {id:'porsche', img:'assets/thumb/porsche.jpg', meta:'2024 · Interaction design', t:'Porsche Cars North America', s:'UX audits, My Porsche App & Porsche.com concepts, onboarding.'},
        {id:'porsche-exp', img:'assets/proj/porsche/exp-1.jpg', meta:'2024 · Portfolio deck', t:'Porsche Digital Experience', s:'A short deck about the work, the team and the track days.'}
      ]
    },
    hmi: {
      logo:'assets/logos/gm.svg', logoCls:'mark',
      crumb:'Maple Town / GM HMI Lab', kind:'GM · Georgia Tech HMI Lab · 2022 — 23',
      title:'GM HMI Lab', short:'GM HMI Lab',
      sub:'Graduate Researcher · HMI Research & Design',
      summary:'The low studio at the far end of the road. My research home before Porsche: personal autonomous-vehicle interfaces, high-fidelity AR prototypes and a physical seat-cover concept.',
      items:[
        {id:'hmi', img:'assets/proj/hmi/seat-cover-3d.jpg', meta:'Research & design · 2022 — 23', t:'GM HMI Lab', s:'Autonomous-vehicle HMI, AR prototypes and the Comfort+Sport seat cover.'}
      ]
    },
  };

  /* 14 earlier projects — highlights open a case file, the rest sit in the archive */
  window.ARCHIVE = [
    {id:'porsche',        img:'assets/thumb/porsche.jpg',        t:'Porsche Cars North America', s:'Interaction design · UX research', yr:'2024', live:true},
    {id:'porsche-exp',    img:'assets/proj/porsche/exp-1.jpg',   t:'Porsche Experience', s:'Automotive interaction', yr:'2024', live:true},
    {id:'mbux',           img:'assets/hero/mercedes.jpg',        t:'Mercedes EQS MBUX Redesign', s:'HMI · UI · VR testing', yr:'2022', live:true},
    {id:'govase',         img:'assets/thumb/govase.jpg',         t:'Go Vase', s:'Sustainable packaging · EPDA 2022', yr:'2022', live:true},
    {id:'hmi',            img:'assets/proj/hmi/seat-cover-3d.jpg', t:'HMI Research & Design', s:'GM HMI Lab · Seat cover + AR', yr:'2022 — 23', live:true},
    {id:'matt',           img:'assets/matt.jpg',   t:'Matt', s:'Smart buildings · Digital twins', yr:'2022'},
    {id:'hit-it',         img:'assets/hit-it.jpg', t:'Hit It', s:'Smart tennis damper', yr:'2022'},
    {id:'delta',          img:'assets/delta.jpg',  t:'Delta', s:'Interactive environment', yr:'2022'},
    {id:'teru',           img:'assets/teru.jpg',   t:'Teru', s:'Interactive product', yr:'2022'},
    {id:'bento',          img:'assets/bento.jpg',  t:'Bento+', s:'Smart nutrition tray', yr:'2022'},
    {id:'goggle',         img:'assets/goggle.jpg', t:'P Smart Snow Goggle', s:'AR · Parametric design', yr:'2022'},
    {id:'nina',           img:'assets/nina.jpg',   t:'Nina', s:'Chair design', yr:'2022'},
    {id:'mbux-short',     img:'assets/mbux.jpg',   t:'MBUX', s:'UI · VR testing', yr:'2022'},
    {id:'wrecke',         img:'assets/wrecke.jpg', t:'WreckE', s:'Earlier project', yr:'—'}
  ];
})();
