/* Case-file content: about, projects, buildings, archive.
   Every project is written as a story: context → role → process → decisions → outcome → takeaway. */
(function(){
  window.LINKS = {
    mail:'mailto:andersonyang0412@gmail.com',
    li:'https://www.linkedin.com/in/andyanghuaizhuo/',
    gh:'https://github.com/andersonyangdesign',
    x:'https://x.com/anderson_y1234',
    flir:'https://tractian.com/en/flir-ace',
    epda:'https://www.productdesignaward.eu/winners/epda/2022/10868/'
  };

  /* tiny helper: figure = { src, cap } */
  const f = (src, cap) => ({ src, cap });

  window.PROJECTS = {
    /* ================================================================
       FLIR ACE — Tractian
       ================================================================ */
    flir: {
      kind:'Tractian · Current work', crumb:'Tractian / FLIR ACE', building:'b-tractian',
      logo:'assets/logos/tractian-white.svg', logoCls:'tr',
      title:'FLIR ACE', sub:'AI-guided thermal inspections for the FLIR iXX',
      summary:'FLIR ACE connects the FLIR iXX thermal camera to Tractian AI. Pick an open insight, get walked to the right spot on the right asset, capture with the trigger, and the thermography report lands on the asset’s record in the Tractian platform.',
      tags:['Product I own','AI + hardware','Android app','2025 — Now'],
      meta:[
        {k:'Role', v:'Product Designer — I own this product'},
        {k:'Company', v:'Tractian'},
        {k:'Platform', v:'FLIR iXX thermal camera · Tractian platform'}
      ],
      hero:{type:'flir', alt:'The FLIR iXX thermal camera beside a Tractian thermography inspection report'},
      links:[{label:'View FLIR ACE live ↗', href:window.LINKS.flir, ext:true}],
      stats:[
        {t:'Two ways to scan', s:'Guided inspection for follow-ups and routine routes; quick capture for a one-off check.'},
        {t:'Every image on the right asset', s:'Scanning the sensor’s QR code links the capture to that machine automatically.'},
        {t:'Built for the device in hand', s:'Runs on the FLIR iXX; a press of the trigger captures and uploads to Tractian.'}
      ],
      story:[
        { n:'01', k:'Context', h:'A thermal reading is only useful if it reaches the right asset',
          p:[
            'Thermal inspections catch problems early — a bearing running hot, a coupling out of alignment, a motor above its reference temperature. On the Tractian platform those problems already surface as insights, each tied to a specific machine on the floor. But the camera that captures the image has traditionally lived in its own world: photos get taken, and someone works out later which asset they belong to and gets them into the maintenance record.',
            'The FLIR iXX is a capable thermal camera. The gap was never capture — it was everything around it: knowing which part to scan, aiming at the right spot, and getting the reading onto the asset.'
          ],
          groups:[{cols:2, theme:'none', ar:'4/5', fit:'cover', figs:[
            f('assets/thermal-feed.webp', 'A thermal capture — motor bearing running hot'),
            f('assets/qr-scan-feed.webp', 'The QR code on the sensor is the handshake between camera and asset')
          ]}]
        },
        { n:'02', k:'The idea', h:'Link the camera to Tractian AI — and make the scan guided',
          p:[
            'FLIR ACE connects the FLIR iXX to Tractian AI. Open the app on the camera and you see the open insights from the platform, each with the asset it sits on. Pick one and FLIR ACE walks through a short, step-by-step guided scan: which part to point at, what to look for. Press the trigger and the capture uploads to Tractian as a thermography report on that asset.',
            'For work that isn’t tied to an open insight, quick capture does the same job with fewer taps: scan the sensor’s QR code, pull the trigger, done. Two speeds, one outcome — a thermal image that knows which machine it belongs to.'
          ],
          groups:[{cols:1, theme:'cool', ar:'4/3', fit:'contain', figs:[
            f('assets/platform-thermography-report.png', 'The result on the Tractian platform: a thermography inspection report tied to an asset — max, min, reference and delta temperatures, plus recommendations.')
          ]}]
        },
        { n:'03', k:'Design decisions', h:'Guidance over raw data',
          p:[
            'A technician standing at a machine, holding a camera in one hand, has very little attention to spare for an interface. Every screen in FLIR ACE is built around that moment:'
          ],
          cards:{cols:2, items:[
            {t:'One decision at a time', s:'The guided scan shows a single step — “Front shaft end. Aim at the bearing housing on the drive side. Look for a bright hot spot at the cap versus the surrounding housing.” Nothing else competes for attention while the camera is in your hand.'},
            {t:'Start from the insight', s:'The AI Insights list on the camera leads with the open insights from the platform and the asset each one belongs to. The inspection starts from the problem, not from a file browser.'},
            {t:'Identity comes from the asset', s:'The QR code on the sensor does the bookkeeping. One scan ties each capture to that machine automatically — nobody re-types an asset ID at the end of a route.'},
            {t:'The trigger is the main button', s:'Capture happens with the FLIR iXX trigger. The app confirms the upload, files the report on the asset and gets out of the way.'}
          ]},
          groups:[{cols:1, theme:'cool', ar:'4/3', fit:'contain', bare:true, figs:[
            f('assets/flir-ix.webp', 'FLIR ACE runs on the FLIR iXX camera and is distributed on the FLIR ACE App Gallery.')
          ]}],
          chips:['Runs on FLIR iXX','Android 13+','Capture with the iXX trigger','Tractian account required','FLIR ACE App Gallery']
        },
        { n:'04', k:'Outcome', h:'Live on the FLIR iXX — and wired into the platform',
          p:[
            'FLIR ACE is live for the FLIR iXX. It is distributed on the FLIR ACE App Gallery, runs on the camera and signs in with a Tractian account. Every guided scan and anomaly check is saved as a thermography report on the asset in the Tractian platform — so a thermal reading stops being a photo on a phone and becomes part of the maintenance history.',
            'It is the public piece of my work at Tractian: I own the product, from shaping the workflow with design and engineering to shipping it on the FLIR iXX.'
          ],
          cards:{cols:3, items:[
            {t:'Guided inspection', s:'Follow up on a platform insight: step-by-step guidance for which part to scan and what to look for.'},
            {t:'Quick capture', s:'Scan the sensor QR, pull the trigger and the image uploads to Tractian — built for a one-off check.'},
            {t:'Routine routes', s:'Run a route and every scan is saved to the asset’s record, quietly building its history and health score.'}
          ]}
        },
        { n:'05', k:'Takeaway', h:'The hardware is the hero',
          p:[
            'FLIR ACE reminded me that the interface for a tool is often not a screen at all — it is a short sequence of certainties. Tell me which machine. Show me where to point. Confirm the trigger. Put the result where the team already looks.',
            'The camera is the hero. The app’s job is to make the reading trustworthy and the record effortless.'
          ]
        }
      ],
      note:'<b>More Tractian work is under NDA.</b> FLIR ACE is the public piece for now — happy to walk through the rest in a conversation.'
    },

    /* ================================================================
       Porsche Cars North America — Interaction Design Intern, 2024
       ================================================================ */
    porsche: {
      kind:'Porsche · 2024', crumb:'Porsche / Cars North America', building:'b-porsche',
      logo:'assets/logos/porsche-crest.png', logoCls:'crest',
      title:'Porsche Cars North America', sub:'Interaction Design Intern · May — December 2024',
      summary:'A year with the UX Strategy team in Atlanta, working across the digital touchpoints that surround a Porsche owner: the 210 dealer websites we audited, My Porsche App and Porsche.com concepts, CRM communications, and the internal software and onboarding that keep the teams behind them consistent.',
      tags:['Interaction design','UX research','Automotive','Content governance'],
      meta:[
        {k:'Role', v:'Intern, Interaction Designer'},
        {k:'Team', v:'UX Strategy · CRM & digital planning'},
        {k:'Based in', v:'Atlanta, GA'}
      ],
      hero:{src:'assets/hero/porsche.jpg', alt:'Collage of My Porsche App and Porsche.com interface concepts', theme:'dark', fit:'cover'},
      stats:[
        {t:'210 dealer sites audited', s:'In-depth UX audits across Porsche dealer websites — usability, information architecture and design.'},
        {t:'2025 product updates', s:'Key design concepts for the My Porsche App and Porsche.com were selected for inclusion.'},
        {t:'100+ improvements', s:'Actionable fixes identified through CX journey workshops and implemented with the team.'}
      ],
      story:[
        { n:'01', k:'Context', h:'A luxury brand is only as consistent as its least consistent touchpoint',
          p:[
            'Porsche Cars North America sits at arm’s length from its dealers: the cars are Porsche’s, but the website a customer visits to shop for one is run dealer by dealer. That produced a wide spread in how the brand showed up online, and friction across a journey that runs from browsing a car to receiving it and living with it.',
            'I joined the UX Strategy team as an Interaction Design Intern in May 2024, working with the CRM and digital planning teams and with departments across the organization. The remit was broad by design: audit what existed, find where the experience broke down, and propose how it should work instead — for customers, dealers and the internal teams who keep the data and content flowing.'
          ]
        },
        { n:'02', k:'The audits', h:'210 dealer websites, read the way a customer would',
          p:[
            'The first job was a clear-eyed look at what was already live. I conducted in-depth UX audits across 210 Porsche dealer websites, evaluating each against the same three lenses: usability, information architecture and overall design. Looking at the sites side by side made the pattern obvious — the gap was rarely one broken page; it was the variation between dealers, and the small frictions that add up when a customer visits several of them before buying.',
            'The findings fed directly into the team’s roadmap and into CX journey workshops, where we turned audit insights into concrete fixes. More than 100 actionable improvements came out of that work — everything from how inventory is found to how a lead reaches the right person at the dealership.'
          ],
          cards:{cols:3, items:[
            {t:'Usability', s:'Could a customer find the car, the price and the next step without hesitating?'},
            {t:'Information architecture', s:'How inventory, model information and dealer services were organised — and where the paths split.'},
            {t:'Design & brand consistency', s:'Whether each site felt like Porsche, and held the standard a luxury brand is judged by.'}
          ]}
        },
        { n:'03', k:'The concepts', h:'Reimagining the app and the site for the miles around the car',
          p:[
            'Alongside the audits I worked with the CRM and digital planning teams on concepts for My Porsche App and Porsche.com, aligning UX improvements with business goals. The briefs ranged from the first moment of ownership — a new car being handed over in the app — to the everyday rituals around it: checking charge, warming or cooling the cabin, keeping the car in view when you are away from it.',
            'Working with DMS vendors such as CDK and with internal CRM teams, I helped simplify how data moves between systems so those experiences could be personal without feeling intrusive. Several of the concepts were selected for consideration in the 2025 product updates.'
          ],
          groups:[
            {cols:2, theme:'dark', ar:'6/5', fit:'contain', figs:[
              f('assets/proj/porsche/taycan-app.png', 'My Porsche App concepts — “Charging on the go” and the Taycan configurator'),
              f('assets/proj/porsche/app-widgets.png', 'iOS widgets — range, locate, climate and charging at a glance')
            ]},
            {cols:2, theme:'soft', auto:true, bare:true, figs:[
              f('assets/proj/porsche/my-porsche.png', 'Digital onboarding — “Congratulations and Welcome!”: a personalized first welcome for a new Porsche owner'),
              f('assets/proj/porsche/site-concept.png', 'CRM email — “Spread Some Holiday Cheer with Porsche”, a holiday campaign for owners')
            ]}
          ]
        },
        { n:'04', k:'Inside the machine', h:'Onboarding, data and the systems behind the storefront',
          p:[
            'The best customer-facing idea fails if the people behind it can’t do their jobs easily. A large part of my work lived inside those systems. I designed onboarding workflows and product training materials for internal software — mapping what a new team member actually needs to do, and simplifying how each process is explained. On the CRM side I helped with content governance: managing updates and organisation in the CMS so every touchpoint stayed consistent, accurate and up to a luxury brand’s standard.',
            'The results showed up in the day-to-day: shorter ramp-up time, cleaner data going into the systems and fewer questions landing on support.'
          ],
          cards:{cols:3, items:[
            {t:'40% faster onboarding', s:'Redesigned workflows and training materials shortened the time it takes to get teams productive in internal software.'},
            {t:'60% data accuracy', s:'Cleaner data acquisition and governance alongside DMS and CRM partners.'},
            {t:'30% fewer support tickets', s:'Clearer processes and self-serve training cut the questions raised by internal users.'}
          ]}
        },
        { n:'05', k:'Off the clock', h:'The people and the cars',
          p:[
            'It helped that I was a car person long before I was a Porsche intern. Working alongside people who care this much about the product — and who still made time to explain a CRM system, a data set or how to talk to a customer — was the best part of the year. There were track days, the heritage workshop and an Oktoberfest with the team in Atlanta.'
          ],
          groups:[
            {cols:3, theme:'none', ar:'1/1', fit:'cover', figs:[
              f('assets/proj/porsche/team.jpg', 'The Porsche team at Oktoberfest in Atlanta'),
              f('assets/proj/porsche/white-911.jpg', 'A 911 outside the office — a perk of the job'),
              f('assets/proj/porsche/classic.jpg', 'Porsche Classic — inside the heritage workshop'),
              f('assets/proj/porsche/pitlane.png', 'Pit lane at the track'),
              f('assets/proj/porsche/speedway.png', 'Race weekend with the team'),
              f('assets/proj/porsche/above-beyond.png', 'Above &amp; Beyond — Customer Service Week 2024')
            ]},
            {cols:1, theme:'none', auto:true, figs:[
              f('assets/proj/porsche/oktoberfest.png', 'Prost! Oktoberfest with the Porsche family')
            ]}
          ]
        },
        { n:'06', k:'Takeaway', h:'Consistency is a design material',
          p:[
            'Porsche taught me that interaction design at this scale is as much about alignment as it is about screens: an audit is only useful if it turns into fixes, a concept only matters if the teams who build it believe in it, and a luxury experience is made of a hundred small moments being consistent.',
            'I left with a much sharper sense of how research, data and design decisions connect — and with a lot of gratitude for the team that let me sit at the table.'
          ]
        }
      ],
      note:'<b>Under NDA.</b> Detailed project work is shared in conversation — feel free to reach out.'
    },

    /* ================================================================
       Porsche Digital Experience — portfolio deck, 2024
       ================================================================ */
    'porsche-exp': {
      kind:'Porsche · Portfolio deck', crumb:'Porsche / Digital Experience', building:'b-porsche',
      logo:'assets/logos/porsche-crest.png', logoCls:'crest',
      title:'Porsche Digital Experience', sub:'A visual story of my time at Porsche Cars North America — 2024',
      summary:'A short deck made after my internship: how I worked as an Interaction Designer with the CRM team, the digital initiatives I touched, and the team and car culture that made the year.',
      tags:['UX strategy','UX design','Project management'],
      meta:[
        {k:'Role', v:'Interaction Designer · CRM team'},
        {k:'Year', v:'2024'},
        {k:'Format', v:'Four-slide portfolio deck'}
      ],
      story:[
        { n:'01', k:'About the deck', h:'Why I made it',
          p:[
            'I made this deck at the end of my internship for one reason: I loved working at Porsche. It is a short visual story of the year — the work, the people and the car culture around it — rather than a project report.',
            'I was an Interaction Designer on the CRM team, contributing to the team and partnering with departments across the organization to improve the user experience internally while driving new digital initiatives. Because of NDAs with the company, the deck stays at the level of the work and the people; project details are best shared in conversation.'
          ]
        },
        { deck:{
            title:'The deck · Porsche Digital Experience', meta:'Four slides · the work, the people, the cars',
            slides:[
              {src:'assets/proj/porsche/exp-1.jpg', cap:'Cover — Porsche Digital Experience: the role, the team and the digital initiatives'},
              {src:'assets/proj/porsche/exp-2.jpg', cap:'Why Porsche — “A passionate car enthusiast and motorsports fan”'},
              {src:'assets/proj/porsche/exp-3.jpg', cap:'Oktoberfest — “the German fun with my Porsche family”'},
              {src:'assets/proj/porsche/exp-4.jpg', cap:'The team — “everyone has showed me kindness and taught me various things… to be continued”'}
            ]
        }},
        { n:'02', k:'The work', h:'What the year was made of',
          p:[
            'The deck’s three tags — UX strategy, UX design and project management — are an honest summary of the role. The work sat between disciplines: translating research and business goals into interface concepts, keeping several teams moving toward the same experience, and sweating the details of how it looked and felt.',
            'It was also where I learned how much of design happens in conversation: with CRM and data teams, with colleagues in other departments, and with the customers whose experience we were trying to improve.'
          ],
          cards:{cols:3, items:[
            {t:'UX strategy', s:'Framing the problem, connecting UX goals to business goals, and deciding where the experience should go next.'},
            {t:'UX design', s:'Turning that direction into interface concepts, flows and high-fidelity designs that hold up to a luxury brand.'},
            {t:'Project management', s:'Coordinating across teams and stakeholders so the work kept moving from idea to something real.'}
          ]}
        },
        { n:'03', k:'Takeaway', h:'Made for the love of cars',
          p:[
            'As a lifelong car enthusiast and motorsports fan, working at Porsche was a dream come true. Experiencing these beautifully crafted engineering marvels daily is something I will never tire of — and getting to apply engineering problem-solving and design thinking to the digital side of that brand was a privilege.',
            'The deck is my thank-you note to the team that made it: the people who taught me about CRM systems, data analytics, UX research and how to handle a special case with care. To be continued.'
          ]
        }
      ],
      note:'<b>Under NDA.</b> Detailed project work is shared in conversation.'
    },

    /* ================================================================
       Comfort+Sport Seat Cover — GM HMI Lab, Georgia Tech
       ================================================================ */
    hmi: {
      kind:'GM HMI Lab · Georgia Tech · 2022 — 2023', crumb:'Georgia Tech / GM HMI Lab', building:'b-gatech',
      logo:'assets/logos/gm.svg', logoCls:'mark',
      title:'Comfort+Sport Seat Cover', sub:'Adding comfort features to sports cars — without replacing the seat',
      summary:'A research, product design and prototyping project at the GM HMI Lab. Interviews with a GT3 driver, a supercar owner and a speed-shop manager became personas, pain-point maps and a concept for an adjustable, ventilated seat cover built and tested as a physical prototype.',
      tags:['UX research','Product design','Prototyping','Automotive'],
      meta:[
        {k:'Role', v:'Graduate researcher & lead designer (individual project)'},
        {k:'Lab', v:'GM HMI Lab · Georgia Tech'},
        {k:'Year', v:'2022'}
      ],
      hero:{src:'assets/proj/hmi/seat-cover-dark.png', alt:'Comfort+Sport seat cover concept render on a pair of sports seats', theme:'dark', fit:'contain'},
      stats:[
        {t:'Three stakeholder interviews', s:'A pro GT3 driver, a supercar owner and a speed-shop manager — three different views of the same seat.'},
        {t:'Comfort + sport', s:'One cover for daily driving and track days: adjustable support, ventilation and removable foam.'},
        {t:'Working prototype', s:'Built with fans, foam and cardboard, then tested in a real seat rig.'}
      ],
      story:[
        { n:'01', k:'Context', h:'Brilliant on the track, stubborn on the commute',
          p:[
            'Sports cars come with seats engineered for one job: holding the driver in place at speed while keeping weight down. Deep bolsters and a tight fit are exactly right for a lap — and often wrong for the drive to work. The owners we spoke with described the same friction: the seat has to be re-adjusted every time they get in, it fits one driver well and everyone else badly, and the comfort features that make a long drive pleasant — ventilation, cooling, adjustable support — are rare, expensive or simply not offered.',
            'The brief was open: add comfort features to sports cars already on the market, without asking owners to replace the seats their cars came with. Whatever the answer was, it had to be adjustable, customisable, comfortable for daily driving and racing, and reasonably priced.'
          ]
        },
        { n:'02', k:'Research', h:'Let the people who live with these seats describe the problem',
          p:[
            'To ground the brief I interviewed three people who experience sports seats from very different sides: a pro-level GT3 driver, a supercar owner who commutes in his cars and drives them across countries, and the sales manager of a sports-seat retailer.'
          ],
          groups:[
            {cols:3, theme:'soft', auto:true, bare:true, figs:[
              f('assets/proj/hmi/persona-gt3.png', 'GT3 Pro Driver — Henry has driven a lot of vehicles in a lot of countries'),
              f('assets/proj/hmi/persona-supercar.png', 'Supercar driver — Zach commutes in his supercars and takes them across countries'),
              f('assets/proj/hmi/persona-manager.jpg', 'Speed Shop Manager — Mathew sells sports seats for a living')
            ]},
            {cols:1, theme:'none', auto:true, maxH:620, figs:[
              f('assets/proj/hmi/competitive.png', 'Patent research — US10464445B2 describes an active seat bolster adjusted from an occupant pressure map; one of the existing technologies we studied for gaps.')
            ]}
          ],
          after:[
            'The interviews were paired with a patent review of existing seat technologies — active bolsters driven by occupant pressure, synchronised height adjustment — to see what was already possible and where the gaps sat. Three themes came back in every conversation: <b>seats are designed for one body</b> (“no seats really fit me well unless it’s custom made”), <b>adjustability is limited</b> because mechanisms add weight, and <b>ventilation and support</b> are the comfort features drivers miss most.'
          ]
        },
        { n:'03', k:'Ideation', h:'Map the pain points, then sketch a way out',
          p:[
            'The interviews were synthesised into pain-point maps for each stakeholder, and those maps set the targets for ideation: fit more than one driver, add airflow through the seat, and give drivers a way to change support between a commute and a track day. The idea that answered all three was a seat <i>cover</i> rather than a new seat — a layer that sits over an existing sports seat and adds the missing features without touching the car.'
          ],
          groups:[{cols:3, theme:'soft', auto:true, bare:true, figs:[
            f('assets/proj/hmi/pain-gt3.png', 'GT3 Pro Driver — major pain points'),
            f('assets/proj/hmi/pain-supercar.png', 'Supercar driver — major pain points'),
            f('assets/proj/hmi/pain-manager.jpg', 'Speed Shop Manager — major pain points')
          ]}],
          after:[
            'Each team member developed concept sketches from the interview and patent research. The strongest pieces were combined into one direction — <b>the Comfort+Sport Seat Cover</b>: adjustable side bolsters that move with the driver, fans and cooling channels between the padding and the seat, and removable foam inserts to tune support and fit.'
          ]
        },
        { n:'04', k:'Design', h:'One cover, three jobs: fit, airflow and support',
          p:[
            'The sketches pushed on the mechanics that would make the cover work in both settings. Adjustable bolsters tighten around the torso for cornering and relax for the daily drive. A ventilation layer uses fans to pull air across the contact area, where heat builds up on a long trip. Removable foam inserts let one cover fit different bodies and change its support profile without new tooling.',
            'The form had to stay light and affordable enough to be realistic: simple construction, replaceable parts and a design that respects the look and feel of the seats it covers.'
          ],
          groups:[{cols:2, theme:'soft', maxH:520, fit:'contain', figs:[
            f('assets/proj/hmi/sketch-1.jpg', 'Concept sketches — bolsters, airflow channels and attachment ideas'),
            f('assets/proj/hmi/sketch-2.jpg', 'Sketch sheet — covers, harnesses and cooling concepts')
          ]}]
        },
        { n:'05', k:'Prototype & testing', h:'Built it, then sat in it',
          p:[
            'To test the idea physically, I built a full-scale seat-cover prototype: a structure of cardboard and foam with adjustable side bolsters, removable foam inserts, and small fans, cooling components and wiring to move air through the cover. I then tested it in a real seat rig to see how it felt to sit in, adjust and use.',
            'Testing with the prototype made the trade-offs concrete — comfort gained versus bulk added, airflow versus padding, adjustability versus weight. It confirmed that a cover could deliver a noticeable change in fit and temperature without replacing the seat, and surfaced where the next iteration needed to focus.'
          ],
          groups:[{cols:2, theme:'soft', ar:'4/3', fit:'contain', figs:[
            f('assets/proj/hmi/seat-cover-3d.jpg', 'Prototype — fans, foam inserts and adjustable bolsters inside the cover'),
            f('assets/proj/hmi/testing.jpg', 'Usability testing — trying the prototype in a seat rig')
          ]}]
        },
        { n:'06', k:'Outcome', h:'A concept, a prototype and a publication',
          p:[
            'The project produced a working prototype and a design concept for a Comfort+Sport seat cover: adjustable support, ventilation and removable foam in a single cover that moves from a daily commute to a track day. The work was published as <b>“Adaptive Seat Cover for Motorsports and Daily Driving Situations”</b> (Yang &amp; Li, 2023, <i>World Journal of Engineering and Technology</i>).',
            'More than anything, it was a lesson in how much design room opens up when you start with the constraint instead of working around it. The mic drop moment was simple: five minutes in the prototype seat, and people didn’t want to get up.'
          ]
        }
      ]
    },

    /* ================================================================
       Autonomous Vehicle HMI & AR Prototype — GM HMI Lab, Georgia Tech
       ================================================================ */
    av: {
      kind:'GM HMI Lab · Georgia Tech · 2022 — 2023', crumb:'Georgia Tech / GM HMI Lab', building:'b-gatech',
      logo:'assets/logos/gm.svg', logoCls:'mark',
      title:'Autonomous Vehicle HMI & AR', sub:'Designing the interface — and the trust — for a personal autonomous vehicle',
      summary:'HMI research and interaction design for a compact personal autonomous vehicle: user journeys, flow diagrams and wireframes, plus a high-fidelity 3D AR prototype exploring transparent displays, head-up information and GM’s design system.',
      tags:['HMI research','UX research','AR prototyping','Automotive'],
      meta:[
        {k:'Role', v:'Graduate researcher — HMI design & AR prototyping'},
        {k:'Lab', v:'GM HMI Lab · Georgia Tech'},
        {k:'Year', v:'2022'}
      ],
      hero:{src:'assets/proj/hmi/av-ui.jpg', alt:'A rider in a simulator interacting with a transparent display showing an in-cabin climate and trip interface', theme:'dark', fit:'cover', ratio:'16/10'},
      stats:[
        {t:'Trust in autonomy', s:'Primary research and interviews to find what builds — or erodes — trust in self-driving cars.'},
        {t:'Journeys → wireframes', s:'User journeys, flow diagrams and wireframes for a personal autonomous vehicle’s HMI.'},
        {t:'High-fidelity AR', s:'3D AR interactive prototypes and a transparent-display demo, aligned to GM’s brand.'}
      ],
      story:[
        { n:'01', k:'Context', h:'When the car drives, the interface has to earn trust',
          p:[
            'Personal autonomous vehicles promise time back. The commute becomes a conversation, a film, a quiet coffee. But before anyone gets that time back, they have to trust the car with the part of driving they can no longer see. Our research at the GM HMI Lab started there: what information does a person need when the vehicle is in control, and how should it be presented so that it feels reassuring rather than distracting?',
            'The project focused on the HMI for a compact personal autonomous vehicle — the screens inside the cabin, the information in the rider’s field of view, and how the two work together to build confidence in the system.'
          ]
        },
        { n:'02', k:'Research', h:'Start with the anxieties, not the features',
          p:[
            'Primary research combined interviews with synthesis of user concerns around autonomous vehicle adoption. Instead of starting with a feature list, the work started with what makes people uneasy about handing over control:'
          ],
          cards:{cols:3, items:[
            {t:'“What is the car about to do?”', s:'Riders want a continuous, glanceable sense of the vehicle’s state and its next manoeuvre.'},
            {t:'“Why did it do that?”', s:'When the car makes a choice, the interface needs to explain it in plain language — not as a log of sensor data.'},
            {t:'“How do I take back control?”', s:'The hand-off between car and rider has to be obvious before it is needed, not discovered in the moment.'}
          ]},
          after:[
            'I led the interviews and synthesised the findings into key user concerns and needs, then translated them into user journeys, flow diagrams and wireframes. Those artefacts mapped what a rider needs to see at each moment of a trip: while the vehicle is in autonomous mode, as it prepares a manoeuvre, and when it asks the rider to take over.'
          ]
        },
        { n:'03', k:'Design', h:'Three surfaces, one relationship',
          p:[
            'With the journeys defined, I designed the interaction model and the visual language for the cabin. The concept explored three complementary surfaces — each with a clear job, so that information never competes with itself:'
          ],
          cards:{cols:3, items:[
            {t:'HUD · head-up display', s:'The minimum needed to keep a rider oriented: vehicle state, speed and what the car is about to do, kept in the forward field of view.'},
            {t:'Transparent display', s:'Information layered into the world rather than hidden behind a screen — climate, media and trip details presented where the rider is already looking.'},
            {t:'Cabin screen', s:'The place for deeper interaction when the rider chooses to engage — the counterpart to the calm, glanceable surfaces.'}
          ]},
          after:[
            'I built out the design system alongside the flows — typography, colour, components and iconography — so the touchpoints read as one product and stay aligned with GM’s brand.'
          ]
        },
        { n:'04', k:'Prototyping', h:'Put the interface in front of people’s eyes',
          p:[
            'Wireframes only take an HMI so far. To test how the interface felt at real scale, I turned the flows into high-fidelity 3D AR interactive prototypes built in Unity, plus a transparent-display demo rig that let people experience the in-cabin UI in a seated cockpit environment.',
            'Seeing the interface at scale exposed what a flat screen cannot: how much information is readable at a glance, where a display competes with the view through the windscreen, and how the placement of an element changes its meaning. The design system was applied across the prototypes so every surface felt like part of the same vehicle — and the same brand.'
          ]
        },
        { n:'05', k:'Takeaway', h:'Autonomy is an experience problem before it is a technology problem',
          p:[
            'The most valuable thing this project gave me was a working method for trust: find the moment people feel uncertain, design the smallest piece of information that answers the question behind it, and prototype it early enough that you can feel whether it works.',
            'An autonomous vehicle does not feel autonomous because of what it can do. It feels autonomous when the person inside understands what is happening and believes the car will tell them when it matters.'
          ]
        }
      ]
    },

    /* ================================================================
       Mercedes EQS MBUX Redesign — graduate design project, 2022
       ================================================================ */
    mbux: {
      kind:'Mercedes-Benz · Graduate design project · 2022', crumb:'Georgia Tech / EQS MBUX', building:'b-gatech',
      logo:'assets/logos/mercedes.svg', logoCls:'mark',
      title:'Mercedes EQS MBUX Redesign', sub:'A calmer, driver-first MBUX for the Mercedes-Benz EQS Hyperscreen',
      summary:'A user-centred redesign of the MBUX Hyperscreen that simplifies the interface, reduces cognitive load and keeps attention on the road. A mode for every kind of drive, an architecture across three screens, and a prototype tested in VR.',
      tags:['HMI architecture','UI design','Rendering','VR testing'],
      meta:[
        {k:'Role', v:'HMI architecture · UI design · rendering · VR integration'},
        {k:'Team', v:'Three designers · two-week sprint, October 2022'},
        {k:'Tools', v:'Figma · Miro · Axure · Unity · VRED Pro · KeyShot'}
      ],
      hero:{src:'assets/hero/mercedes.jpg', alt:'The redesigned MBUX interface experienced with a VR headset in the EQS cockpit', theme:'dark', fit:'cover'},
      stats:[
        {t:'A mode for every drive', s:'Relax, Sports, Theatre and Explore — each matched to a driving style, road conditions and a level of autonomy.'},
        {t:'Three screens, one system', s:'Gauge cluster, center control and passenger screen with clear jobs and deliberate hand-offs.'},
        {t:'Tested in VR', s:'Rendered, integrated in Unity and experienced in VR to gather feedback for the next iteration.'}
      ],
      story:[
        { n:'01', k:'Background', h:'A masterpiece of a screen that made simple things hard',
          p:[
            'The Mercedes-Benz User Experience (MBUX) Hyperscreen is one of the most striking interiors on the road: a single curved glass surface stretching from pillar to pillar, with ambient lighting, AI-driven suggestions and a screen for the passenger as well as the driver. It earns its praise visually — it is immersive, futuristic and seamless.',
            'In reviews and owner feedback, though, a different picture appears. The same richness that makes the Hyperscreen impressive can make it hard to use: basic tasks get buried under layers of “fancy”, the size and brightness of the display compete for attention with the road, and the cost puts it out of reach for buyers who value practicality over luxury. The screen is not short of features. It is short of restraint.'
          ],
          groups:[{cols:1, theme:'dark', auto:true, figs:[
            f('assets/proj/mbux/theatre.png', 'The Hyperscreen at work — a wide curved display spanning the dashboard, with Theatre mode playing on the center and passenger screens')
          ]}]
        },
        { n:'02', k:'The problem', h:'Information overload, buried functions, a distracted driver',
          p:[
            'Our redesign goal was simple to state and hard to do: make the MBUX Hyperscreen intuitive, minimise cognitive load and align the system with what drivers actually need. The research pointed at three specific problems to solve.'
          ],
          cards:{cols:3, items:[
            {t:'Information overload', s:'Displaying too much data at once overwhelms the driver and hides what matters in the moment.'},
            {t:'Navigational challenges', s:'Hidden or buried functions make essential tasks harder to reach than they should be.'},
            {t:'Driver distraction', s:'The sheer size and vibrancy of the display can pull attention away from the road.'}
          ]},
          groups:[{cols:2, theme:'dark', ar:'16/10', fit:'contain', figs:[
            f('assets/proj/mbux/closeup.png', 'The interface at a glance — many functions, many layers, all at once'),
            f('assets/proj/mbux/cockpit.png', 'Cockpit view — a huge, bright surface competing with the view through the windscreen')
          ]}]
        },
        { n:'03', k:'Redesign', h:'Four principles for a calmer Hyperscreen',
          p:[
            'We built the redesign on four pillars. Each one is a promise the interface has to keep on every screen:'
          ],
          cards:{cols:2, items:[
            {t:'Effortlessly intuitive', s:'If a function is used often, it should be visible at once — no hunting through menus for the things drivers do every day.'},
            {t:'Streamlined minimalism', s:'Fewer elements per screen, a clear driver-centric hierarchy and larger targets that are easy to hit at a glance.'},
            {t:'Tailored personalization', s:'The interface adapts to how the car is being driven and who is in it, instead of showing everyone everything.'},
            {t:'Autonomy-optimized', s:'When the car takes on more of the driving, the cabin can safely offer more — and steps back when the driver is in control.'}
          ]}
        },
        { n:'04', k:'HMI architecture', h:'Three screens, three jobs — and clear hand-offs',
          p:[
            'The Hyperscreen is really three displays in one piece of glass: the gauge cluster in front of the driver, the center control screen, and the passenger screen. Before designing any single screen, I mapped the interaction flow and information architecture across all three — what each screen is responsible for, and how information moves between them.',
            'The gauge cluster keeps driving state and assistance information in the driver’s line of sight. The center screen takes the lead role for navigation, media and vehicle controls, reorganised around the driver. The passenger screen gets one clear job — media and interactions for the person beside the driver — so it adds to the ride instead of competing for the driver’s attention. The assistive app extends vehicle controls and summoning to the phone.'
          ],
          groups:[
            {cols:1, theme:'dark', auto:true, figs:[
              f('assets/proj/mbux/ia.png', 'Interaction flow and information architecture across the gauge cluster, center control and passenger screen')
            ]},
            {cols:3, theme:'dark', ar:'16/10', fit:'contain', figs:[
              f('assets/proj/mbux/driver-centric.png', 'Driver-centric interaction — gauge cluster and center control arranged around the driver'),
              f('assets/proj/mbux/interface.png', 'Passenger screen — media and interaction for the person beside the driver'),
              f('assets/proj/mbux/summon.png', 'Assistive app — vehicle controls and summoning')
            ]},
            {cols:1, theme:'dark', ar:'16/9', fit:'contain', figs:[
              f('assets/proj/mbux/flow.png', 'Screen-to-screen interactions — how each display hands information to the next')
            ]}
          ]
        },
        { n:'05', k:'Drive modes', h:'A mode for every kind of drive',
          p:[
            'The second half of the redesign was a system of drive modes. Each mode tailors the interface to a driving style and road condition, and each is paired with a level of autonomy the car can offer in that context — so the screen changes with the kind of drive, not just the driver’s taste.'
          ],
          groups:[
            {cols:2, theme:'dark', ar:'16/10', fit:'contain', figs:[
              f('assets/proj/mbux/mode-comfort.png', 'Relax · Autonomous L2 — calm interface, ambient light and a seamless ride for comfort-first driving'),
              f('assets/proj/mbux/mode-red.png', 'Sports · Autonomous L0 — launch control, launch monitor and mechanical settings for an exhilarating drive'),
              f('assets/proj/mbux/mode-yellow.png', 'Theatre · Autonomous L3 — the driver can divert attention from the road and watch a movie with Dolby effects'),
              f('assets/proj/mbux/mode-gear.png', 'Explore · Autonomous L2 — a 3D surrounding map and AI-suggested destinations for an “optimal blind-box” wander')
            ]},
            {cols:3, theme:'dark', ar:'16/10', fit:'contain', figs:[
              f('assets/proj/mbux/closeup2.png', 'Center console — primary controls sized to be found and hit without looking down'),
              f('assets/proj/mbux/climate.png', 'Climate — one calm horizontal bar instead of a wall of controls'),
              f('assets/proj/mbux/vent.png', 'Turbine vents with ambient lighting — physical and digital stay connected')
            ]}
          ],
          after:[
            'The modes also answer a practical problem: integration with third-party ecosystems. According to Apple, 75% of new car buyers would rule out a vehicle that doesn’t offer CarPlay integration — so advanced Apple CarPlay was explored as part of the experience rather than left as a bolt-on.'
          ],
          aside:'<b>Explore mode</b> was the most playful piece of the system: when you are not sure where you want to go, the AI assistant suggests a destination tailored to your preferences — a “blind box” for a drive with no plan.'
        },
        { n:'06', k:'Testing', h:'We put the redesign in VR — and listened',
          p:[
            'With the interface designed, I rendered the screens into the EQS interior, integrated the prototype in Unity, and ran a small usability test in VR. Testers sat inside the car, wore a headset and interacted with the redesigned MBUX across the modes. Memorability was rated from “not memorable” to “extremely memorable”, and testers called out their favourite and least favourite elements in their own words.',
            'Two findings stood out. The elements testers remembered most were the big, immersive ones — interactive ambient lighting, watching a movie, the huge screen — while the things that frustrated them were small and specific: a navigation bar that needed to be bigger and clearer, and a passenger screen that felt like “too much”. Both went straight into the next iteration.'
          ],
          quotes:[
            {text:'For me, this interface is very easy to navigate around, and seeing everything in VR was really cool.', by:'Usability test participant'},
            {text:'I would enjoy being in the car more often with this kind of interface, driving or waiting for my sister!', by:'Usability test participant'}
          ],
          cards:{cols:2, items:[
            {t:'Loved', s:'3D map view · music interactions · car summoning as a safety feature'},
            {t:'Remembered', s:'Interactive ambient lighting · watching a movie · the huge screen'},
            {t:'Fix', s:'Make the navigation bar bigger and the labels easier to read at a glance'},
            {t:'Trim', s:'The passenger screen felt like “too extra” — give it less and keep it focused'}
          ]},
          groups:[
            {cols:2, theme:'soft', ar:'16/10', fit:'cover', figs:[
              f('assets/proj/mbux/vr-1.jpg', 'Usability testing — experiencing the redesign in VR'),
              f('assets/proj/mbux/vr-2.png', 'The VR rig — testers interacted with the prototype inside the EQS cabin')
            ]},
            {cols:2, theme:'soft', maxH:460, fit:'contain', figs:[
              f('assets/proj/mbux/whiteboard-posts.png', 'The plan on the wall — screen flow and mode structure at the start of the sprint'),
              f('assets/proj/mbux/whiteboard-sketches.png', 'Early whiteboard sketches — screens, modes and screen-to-screen flow')
            ]}
          ]
        },
        { n:'07', k:'Takeaway', h:'What VR made possible — and what scope made hard',
          p:[
            'Prototyping in VR was the most valuable decision in the sprint. Immersion and realism let us test an interface that blends physical and digital parts in an environment that felt real to testers, and it gave us user-centred validation we could act on within two weeks.',
            'The hard part was scope. A complete HMI architecture for a vehicle like the EQS can involve more than 100 interfaces, so we deliberately narrowed the project to a few core functions — enough to practise the method meaningfully without drowning in the system. If I did it again, I would protect even more time for the kind of testing that surprised us: the small controls nobody remembered, and the big ones nobody could forget.'
          ]
        }
      ],
      note:'<b>Graduate design project at Georgia Tech.</b> Three designers, two-week sprint. Happy to walk through the full process in conversation.'
    },

    /* ================================================================
       Go Vase — EPDA 2022 winner
       ================================================================ */
    govase: {
      kind:'European Product Design Award 2022 · Georgia Tech', crumb:'Georgia Tech / Go Vase', building:'b-gatech',
      logoText:'GV',
      title:'Go Vase', sub:'Sustainable flower packaging that keeps giving — from the shop to the vase',
      summary:'Winner in Packaging Design / Sustainable Design at the European Product Design Award 2022. Go Vase replaces single-use floral wrap with a folding package made from recycled paper and floral waste: carried by a cord, then opened at home to become a vase.',
      tags:['Sustainable packaging','Product design','EPDA 2022 Winner','Georgia Tech'],
      meta:[
        {k:'Role', v:'Co-designer — with Jinzhi Ye'},
        {k:'Award', v:'European Product Design Award 2022 · Winner, Packaging / Sustainable Design'},
        {k:'Context', v:'Georgia Institute of Technology'}
      ],
      hero:{src:'assets/hero/govase.jpg', alt:'Go Vase render — three vases holding flowers, with the European Product Design Award badge', theme:'none', fit:'cover', ratio:'16/10'},
      links:[{label:'EPDA 2022 winner page ↗', href:window.LINKS.epda, ext:true}],
      stats:[
        {t:'One package, two lives', s:'Carries the bouquet home, then opens into a vase — no wrap to throw away.'},
        {t:'Made from waste', s:'Recycled paper combined with floral waste collected from flower shops and customers.'},
        {t:'EPDA 2022 winner', s:'Winner in Packaging Design / Sustainable Design, European Product Design Award.'}
      ],
      story:[
        { n:'01', k:'The problem', h:'Beautiful flowers, ugly footprint',
          p:[
            'Cut flowers are one of the most wasteful things we bring into our homes. In the U.S. alone, 250 million roses are bought for Valentine’s Day, tens of millions of flowers are used for weddings and funerals, and an estimated one in five flowers is damaged or dies in transit. A single flower shop can produce hundreds of kilograms of floral waste every day, and much of it ends up in trash bags with general waste.',
            'When flowers do decompose, the pesticides and heavy metals they carry can pollute water and soil. The packaging makes things worse: the bouquet is wrapped in single-use paper or plastic film that is thrown away the moment the flowers reach the tap. Our brief was simple to ask and hard to answer — can the packaging stop being waste?'
          ],
          groups:[{cols:1, theme:'none', auto:true, figs:[
            f('assets/proj/govase/epda-3.jpg', 'The waste problem — floral waste, single-use wrap and what happens when flowers are thrown away')
          ]}]
        },
        { n:'02', k:'The system', h:'Flowers that keep giving',
          p:[
            'Go Vase is designed as a loop rather than a product on a shelf. Flower shops assemble the packaging for customers and collect floral waste; customers carry the bouquet home with a cord and keep the vase; at home the packaging lives on as a vase; and a recycling partner turns collected floral waste back into the raw material for the next batch. Waste from the shop and from customers becomes the ingredient for the next Go Vase.',
            'The loop is deliberately small and local. Every step happens within the same shop, home and neighbourhood — so the material never has to travel far to become useful again.'
          ],
          groups:[{cols:2, theme:'none', auto:true, figs:[
            f('assets/proj/govase/epda-4.jpg', 'The Go Vase loop — flower shop, customer, home and recycling partner'),
            f('assets/proj/govase/epda-2.jpg', 'Three sizes, one idea — Go Vase in a flower shop cooler')
          ]}]
        },
        { n:'03', k:'The material', h:'Paper, petals and rice paste',
          p:[
            'The body of the vase is made from floral waste — petals, stems and leaves, collected from shops and customers — pressed into sheets with recycled paper and a rice-paste binder. The result is a mouldable, biodegradable material that gives the package its visible texture and turns a waste stream into the product’s surface.',
            'Inside, a waterproof layer and a thin film hold the water, and a sachet of flower nutrient powder helps keep the stems fresh. A sustainable fibre string wraps the package for carrying and doubles as the cord that opens the vase at home. The package is produced in three sizes, and every layer has a job: protect the flowers, hold the water, then stand on its own.'
          ],
          groups:[{cols:2, theme:'none', auto:true, figs:[
            f('assets/proj/govase/epda-5.jpg', 'Raw material — floral waste, recycled paper and rice paste, with a finished wrap'),
            f('assets/proj/govase/epda-6.jpg', 'Anatomy — recycled floral waste material, waterproof layer, thin film, nutrient powder and fibre string')
          ]}]
        },
        { n:'04', k:'The form', h:'Designed to be carried, then kept',
          p:[
            'Ergonomics shaped the form as much as the material did. In the hand, the package is a faceted cone with a flared opening that gathers the stems and keeps the bouquet together; the fibre string tightens the top and bottom and gives fingers something to hold. At home, the same cord lets the pleated body open and stand, so one package becomes a vase at a height and angle that suits the bouquet.',
            'Using it takes six small steps: the package arrives at the florist rolled flat; it is rolled out and held with the string; the string is moved to tighten and loosen the top and bottom; a water cup inside is filled; the flowers go in with the nutrient powder; and the vase is ready for the table. The folds make the shape adjustable, so the vase can be narrow and tall for a few stems or open and wide for a full bunch.'
          ],
          groups:[
            {cols:2, theme:'none', auto:true, figs:[
              f('assets/proj/govase/epda-7.jpg', 'Six steps — from a flat package at the florist to a vase at home'),
              f('assets/proj/govase/epda-8.jpg', 'In the hand — the cone and fibre cord make a bouquet comfortable to carry')
            ]},
            {cols:2, theme:'none', auto:true, figs:[
              f('assets/proj/govase/epda-9.jpg', 'At home — Go Vase on a coffee table, holding the flowers after the occasion'),
              f('assets/proj/govase/epda-10.jpg', '“Let your flowers keep giving” — the finished vase in three sizes')
            ]}
          ]
        },
        { n:'05', k:'Outcome', h:'Recognition at the European Product Design Award',
          p:[
            'Go Vase was named a <b>Winner in Packaging Design / Sustainable Design</b> at the European Product Design Award 2022 (student category), where the entry was described as “a brand-new sustainable approach to floral packaging that incorporates an improved floral lifecycle, an eco-friendlier product, and a multifunctional ergonomic physical design.”',
            'It was a two-person project with Jinzhi Ye at the Georgia Institute of Technology. Working on a small, familiar object made the sustainability thinking concrete: material, lifecycle, ergonomics and cost all had to agree — and the most sustainable package turned out to be the one that is still useful after the flowers are bought.'
          ]
        },
        { n:'06', k:'Takeaway', h:'The package that stays',
          p:[
            'Go Vase began with a question: what if the thing that carries flowers could also keep them? Answering it meant thinking in loops — where the material comes from, who handles it, what happens on the kitchen table a week later — instead of designing a wrapper that only has to survive the walk home.',
            'The award was wonderful validation. The lesson I keep is simpler: the greenest package is often the one that is still in use after the purchase.'
          ]
        }
      ]
    },

    /* ================================================================
       About me
       ================================================================ */
    about: {
      kind:'About me', crumb:'About / Anderson Yang', logoText:'AY',
      title:'Anderson Yang', sub:'Product designer & builder · Atlanta, GA',
      summary:'I’m a designer-engineer who turns messy, technical problems into products people actually want to use — from industrial software and automotive HMI to physical prototypes and games.',
      tags:['UX research','Interaction design','Design systems','AR / VR prototyping','Physical + digital prototypes','Data-driven design'],
      hero:{src:'assets/proj/about/grad.jpg', alt:'Anderson Yang at Georgia Tech commencement', theme:'none', fit:'cover'},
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


  /* ================================================================
     Buildings on the overworld map — each one opens a sheet of the
     projects inside it. Building ids are prefixed with "b-" so they
     never collide with project ids.
     ================================================================ */
  window.BUILDINGS = {
    'b-tractian': {
      logo:'assets/logos/tractian-white.svg', logoCls:'tr',
      crumb:'Maple Town / Tractian HQ', kind:'Tractian · 2025 — Now',
      title:'Tractian HQ', short:'Tractian HQ',
      sub:'Product Designer · Core platform, new apps & games',
      summary:'The blue tower on the plaza — where I spend my days now, working on core platform features, new apps and games for industrial maintenance teams. The public piece of that work is FLIR ACE, the AI-guided thermal inspection app for the FLIR iXX camera.',
      note:'<b>More Tractian work is under NDA.</b> FLIR ACE is the public piece for now — happy to walk through the rest in a conversation.',
      groups:[
        {title:'Current work', meta:'2025 — Now', items:[
          {id:'flir', img:'assets/thumb/flir-card.jpg', meta:'Product I own · 2025 — Now', t:'FLIR ACE', s:'AI-guided thermal inspections for the FLIR iXX, tied directly to the Tractian platform: open insights, guided scans, QR-linked captures and thermography reports on the asset’s record.'}
        ]}
      ]
    },

    'b-porsche': {
      logo:'assets/logos/porsche-crest.png', logoCls:'crest',
      crumb:'Maple Town / Porsche Cars North America', kind:'Porsche · 2024',
      title:'Porsche Cars North America', short:'Porsche office',
      sub:'Interaction Design Intern · UX Strategy team',
      summary:'The long glass hall in the middle of town, with the handling circuit out behind it. Inside: UX audits across 210 dealer sites, My Porsche App and Porsche.com concepts, internal onboarding, and the story of a year with the team.',
      note:'<b>Under NDA.</b> Detailed project work is shared in conversation — feel free to reach out.',
      groups:[
        {title:'Inside the office', meta:'2024', items:[
          {id:'porsche', img:'assets/thumb/porsche.jpg', meta:'2024 · Interaction design', t:'Porsche Cars North America', s:'UX audits of 210 dealer websites, My Porsche App and Porsche.com concepts, and onboarding workflows for internal teams.'},
          {id:'porsche-exp', img:'assets/thumb/pexp.jpg', meta:'2024 · Portfolio deck', t:'Porsche Digital Experience', s:'A four-slide deck about the work, the team, the track days and the culture that made the year.'}
        ]}
      ]
    },

    'b-gatech': {
      logo:'assets/logos/gatech.svg', logoCls:'gatech',
      crumb:'Maple Town / Georgia Tech', kind:'Georgia Tech · 2021 — 2025',
      title:'Georgia Tech', short:'Georgia Tech',
      sub:'M.S. Industrial Design · Research, studio & course work',
      summary:'The low studio at the far end of the road — my home base from 2021 to 2025. Inside: GM HMI Lab research on autonomous-vehicle interfaces and a Comfort+Sport seat cover, the Mercedes EQS MBUX redesign, Go Vase, and the studio projects that filled the years in between.',
      groups:[
        {title:'GM HMI Lab', meta:'2022 — 2023 · with General Motors', logo:'assets/logos/gm.svg', items:[
          {id:'hmi', img:'assets/thumb/seat-cover.jpg', meta:'Research & product design · 2022', t:'Comfort+Sport Seat Cover', s:'Interview-led research and a working prototype of an adjustable, ventilated seat cover for sports cars — built without replacing the seat.'},
          {id:'av', img:'assets/thumb/av.jpg', meta:'HMI research & AR · 2022', t:'Autonomous Vehicle HMI & AR', s:'User journeys, wireframes and high-fidelity 3D AR prototypes for a compact personal autonomous vehicle — transparent display, HUD and cabin screen.'}
        ]},
        {title:'Design case files', meta:'2022', items:[
          {id:'mbux', img:'assets/thumb/mercedes.jpg', meta:'HMI architecture & UI · 2022', t:'Mercedes EQS MBUX Redesign', s:'A calmer, driver-first Hyperscreen with four drive modes, an architecture across three screens, and a prototype tested in VR.'},
          {id:'govase', img:'assets/thumb/govase.jpg', meta:'Packaging design · 2022', t:'Go Vase', s:'Sustainable floral packaging made from floral waste and recycled paper that folds into a vase — EPDA 2022 winner.'}
        ]},
        {title:'Studio & course projects', meta:'2021 — 2023 · kept in the archive', layout:'archive', items:[
          {id:'matt', img:'assets/matt.jpg', yr:'2022', t:'Matt', s:'Smart buildings as first responders — Matterport digital twins'},
          {id:'hit-it', img:'assets/hit-it.jpg', yr:'2022', t:'Hit It', s:'Smart tennis damper with a coaching app'},
          {id:'delta', img:'assets/delta.jpg', yr:'2022', t:'Delta', s:'Interactive environment for group relaxation'},
          {id:'teru', img:'assets/teru.jpg', yr:'2022', t:'Teru', s:'Weather companion robot'},
          {id:'bento', img:'assets/bento.jpg', yr:'2022', t:'Bento+', s:'Smart nutrition tray for the elderly'},
          {id:'goggle', img:'assets/goggle.jpg', yr:'2022', t:'P Smart Snow Goggle', s:'AR snow goggles · parametric design'},
          {id:'nina', img:'assets/nina.jpg', yr:'2022', t:'Nina', s:'Chair built from limited material for one user'},
          {id:'wrecke', img:'assets/wrecke.jpg', yr:'2022', t:'WreckE', s:'Autonomous touring vehicle concept for Georgia Tech'}
        ]}
      ]
    }
  };

  /* 14 projects in the archive index: the six live case files open in full,
     the eight earlier student projects are kept for the record. */
  window.ARCHIVE = [
    {id:'porsche',     img:'assets/thumb/porsche.jpg',        t:'Porsche Cars North America', s:'Interaction design · UX research', yr:'2024', live:true},
    {id:'porsche-exp', img:'assets/thumb/pexp.jpg',           t:'Porsche Digital Experience', s:'Portfolio deck · team & culture', yr:'2024', live:true},
    {id:'hmi',         img:'assets/thumb/seat-cover.jpg',     t:'Comfort+Sport Seat Cover', s:'GM HMI Lab · research, design & prototype', yr:'2022 — 23', live:true},
    {id:'av',          img:'assets/thumb/av.jpg',             t:'Autonomous Vehicle HMI & AR', s:'GM HMI Lab · AV interfaces & AR prototypes', yr:'2022 — 23', live:true},
    {id:'mbux',        img:'assets/thumb/mercedes.jpg',       t:'Mercedes EQS MBUX Redesign', s:'HMI architecture · UI · VR testing', yr:'2022', live:true},
    {id:'govase',      img:'assets/thumb/govase.jpg',         t:'Go Vase', s:'Sustainable packaging · EPDA 2022 winner', yr:'2022', live:true},
    {id:'matt',        img:'assets/matt.jpg',   t:'Matt', s:'Smart buildings · digital twins', yr:'2022'},
    {id:'hit-it',      img:'assets/hit-it.jpg', t:'Hit It', s:'Smart tennis damper', yr:'2022'},
    {id:'delta',       img:'assets/delta.jpg',  t:'Delta', s:'Interactive environment', yr:'2022'},
    {id:'teru',        img:'assets/teru.jpg',   t:'Teru', s:'Interactive weather companion', yr:'2022'},
    {id:'bento',       img:'assets/bento.jpg',  t:'Bento+', s:'Smart nutrition tray', yr:'2022'},
    {id:'goggle',      img:'assets/goggle.jpg', t:'P Smart Snow Goggle', s:'AR · parametric design', yr:'2022'},
    {id:'nina',        img:'assets/nina.jpg',   t:'Nina', s:'Chair design', yr:'2022'},
    {id:'wrecke',      img:'assets/wrecke.jpg', t:'WreckE', s:'Autonomous touring vehicle concept', yr:'2022'}
  ];
})();
