import {Database,Code2,Boxes,Workflow,GraduationCap,Wrench,Landmark,Plane,Hotel,ShoppingCart,Warehouse,Stethoscope,School,HeartHandshake,Store,Building2} from 'lucide-react'
import type {LucideIcon} from 'lucide-react'
export const PHONES=['+237 680 918 457','+237 679 730 162']
export const WA_NUMBER='237680918457'
export const WA_MSG='Hello Nexora Smart Services Ltd. I visited your website and would like to enquire about your services.'
export const waLink=(m=WA_MSG)=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(m)}`

export type Service = {
  slug: string
  icon: LucideIcon
  title: string
  desc: string
  problem: string
  benefit: string
  industries: string
  overview: string
  offerings: string[]
  deliverables: string[]
  approach: string[]
  faqs: { question: string; answer: string }[]
}

export const services: Service[] = [
  {
    slug: 'data-management',
    icon: Database,
    title: 'Data Management & Analytics',
    desc: 'Organise, improve and analyse business information through structured data management, reporting and practical analytics.',
    problem: 'Scattered, inconsistent or unreliable records that make decisions slow and risky.',
    benefit: 'Better organised information and clearer reports to support informed decisions.',
    industries: 'SMEs, NGOs, Government, Healthcare',
    overview: 'Nexora helps organisations turn raw, fragmented or poorly organised information into structured and useful business data. We review how information is collected and stored, identify quality problems, improve data organisation and help make information easier to understand and use.',
    offerings: [
      'Data entry, digitisation and structured data collection',
      'Data cleaning, deduplication, validation and standardisation',
      'Spreadsheet design, consolidation and organisation',
      'Database planning, setup, maintenance and documentation',
      'Data analysis, summaries, dashboards and management reports',
      'Data quality procedures, access practices and backup planning'
    ],
    deliverables: [
      'Organised datasets and standardised records',
      'Data quality review and identified improvement areas',
      'Structured spreadsheets or database solutions',
      'Reports, charts and dashboards where agreed',
      'Documentation and recommendations for maintaining data quality'
    ],
    approach: [
      'Understand your organisationâ€™s information needs and objectives',
      'Review available records and agree on data quality and access requirements',
      'Clean, organise, structure and validate the information',
      'Present the agreed outputs and explain how to maintain them'
    ],
    faqs: [
      { question: 'Can you work with our existing spreadsheets?', answer: 'Yes. We can review existing spreadsheets, identify inconsistencies and help reorganise the information into a more useful structure.' },
      { question: 'Can you prepare reports from our operational data?', answer: 'Yes. We can assess the available information and agree on suitable summaries, reports or dashboards.' },
      { question: 'How do you handle confidential information?', answer: 'Data access, handling responsibilities and confidentiality expectations should be agreed before work begins.' }
    ]
  },
  {
    slug: 'software-it',
    icon: Code2,
    title: 'Software Development & IT Solutions',
    desc: 'Websites, custom applications, business management systems and practical IT solutions designed around organisational needs.',
    problem: 'Off-the-shelf tools that do not fit how your business actually works.',
    benefit: 'Technology solutions planned around your processes, users and operational requirements.',
    industries: 'All sectors',
    overview: 'Nexora develops and supports digital solutions that address practical business and organisational needs. From business websites to custom web applications and management systems, we begin by understanding the problem, the intended users and the environment in which the solution will operate.',
    offerings: [
      'Business websites and digital platforms',
      'Custom web applications and business management systems',
      'Requirements analysis, solution planning and documentation',
      'Application improvements, maintenance and troubleshooting',
      'IT infrastructure and workplace technology setup guidance',
      'Cloud deployment and configuration where suitable',
      'Security-conscious user access and system configuration'
    ],
    deliverables: [
      'Requirements summary and agreed project scope',
      'Developed or configured digital solution',
      'Testing and deployment support',
      'User guidance and handover documentation',
      'Maintenance and improvement recommendations'
    ],
    approach: [
      'Discuss the business problem, users, required features and technical environment',
      'Define the project scope, deliverables and acceptance requirements',
      'Develop or configure the agreed solution and review progress',
      'Test, hand over the solution and agree on any ongoing support'
    ],
    faqs: [
      { question: 'Do you develop business websites?', answer: 'Yes. We develop websites for businesses and organisations based on their content, objectives and functional requirements.' },
      { question: 'Can you build software for a specific business process?', answer: 'We can assess the process, document the requirements and determine an appropriate software solution and scope.' },
      { question: 'Do you provide ongoing maintenance?', answer: 'Maintenance and support arrangements can be discussed and agreed separately based on the solution and its requirements.' }
    ]
  },
  {
    slug: 'inventory-business',
    icon: Boxes,
    title: 'Inventory & Business Management',
    desc: 'Manage sales, products, stock movements and business records through Nexora POS and its business management capabilities.',
    problem: 'Stock losses, inaccurate records and limited visibility into sales and business performance.',
    benefit: 'More organised sales and stock records with improved visibility into daily operations.',
    industries: 'Supermarkets, Retail, Wholesale, Clinics',
    overview: 'Nexora POS brings point-of-sale operations and inventory management capabilities together in one business application. Nexora helps businesses review their workflows, prepare product information and configure the system to support their day-to-day sales and stock management needs. Inventory management is a capability of Nexora POS, not a separate Nexora software product.',
    offerings: [
      'Nexora POS setup and configuration',
      'Product catalogue and pricing record preparation',
      'Sales processing and transaction records',
      'Stock tracking and stock movement management',
      'Expiry monitoring where supported and configured',
      'Staff access and user roles where supported',
      'Business summaries and operational reporting'
    ],
    deliverables: [
      'Review of business workflows and system requirements',
      'Product catalogue and opening-stock preparation guidance',
      'Nexora POS setup and configuration',
      'Staff orientation on agreed workflows',
      'System handover and support arrangements'
    ],
    approach: [
      'Review your business type, sales process, products and stock requirements',
      'Agree on system configuration, data preparation and user access',
      'Set up the application and verify the agreed workflows',
      'Orient staff and agree on the appropriate support arrangement'
    ],
    faqs: [
      { question: 'Is inventory management a separate Nexora product?', answer: 'No. Inventory management is one of the business management capabilities provided through Nexora POS.' },
      { question: 'Can we request a demonstration of Nexora POS?', answer: 'Yes. Contact Nexora to discuss your business requirements and arrange a demonstration.' },
      { question: 'Can you help us organise our product list before setup?', answer: 'Yes. We can guide you in preparing product names, codes, prices and opening-stock information for the agreed setup.' }
    ]
  },
  {
    slug: 'digital-transformation',
    icon: Workflow,
    title: 'Digital Transformation & Automation',
    desc: 'Improve manual processes through practical digitisation, workflow improvement and appropriate automation.',
    problem: 'Paper-based or repetitive processes that consume time and make errors more likely.',
    benefit: 'More organised workflows and a practical path towards improved digital operations.',
    industries: 'Corporate, Education, NGOs, SMEs',
    overview: 'Digital transformation begins with understanding how an organisation works today. Nexora helps identify processes that may benefit from digitisation, improved record keeping or automation, then develops a practical approach based on priorities, available resources and technical suitability.',
    offerings: [
      'Business process review and workflow mapping',
      'Identification and prioritisation of repetitive manual tasks',
      'Digitisation of forms, records and operational information',
      'Workflow improvement and automation planning',
      'Integration planning where technically feasible',
      'Change support, staff orientation and documentation'
    ],
    deliverables: [
      'Review of current processes and workflows',
      'Prioritised improvement recommendations',
      'Proposed digital workflow or automation scope',
      'Configured process or solution where agreed',
      'User guidance and process documentation'
    ],
    approach: [
      'Understand current workflows and involve relevant stakeholders',
      'Map the process and identify delays, duplication and risks',
      'Prioritise improvements and plan implementation in manageable phases',
      'Implement or configure the agreed solution and review its effectiveness'
    ],
    faqs: [
      { question: 'Do we need to digitise the entire organisation at once?', answer: 'No. A phased approach can begin with one important process and expand as the organisation gains experience.' },
      { question: 'Can you connect our existing systems?', answer: 'We can assess the systems and their technical capabilities before confirming whether an integration is feasible.' },
      { question: 'Does digital transformation always require custom software?', answer: 'No. Some improvements can be achieved through better workflows, existing software, structured records or staff training.' }
    ]
  },
  {
    slug: 'training',
    icon: GraduationCap,
    title: 'Training & Capacity Building',
    desc: 'Build practical digital skills and help teams use business software and workplace technology more effectively.',
    problem: 'Teams that lack the digital skills or confidence to use their tools effectively.',
    benefit: 'More confident users with practical skills that support everyday work.',
    industries: 'Education, NGOs, SMEs, Corporate',
    overview: 'Nexora provides practical training designed around participantsâ€™ existing skills, workplace responsibilities and learning objectives. Training can cover basic computer use, productivity applications, data handling and selected business software.',
    offerings: [
      'Computer fundamentals and digital literacy',
      'Word processing, spreadsheets and presentation applications',
      'Spreadsheet data entry, cleaning and reporting',
      'Business software and POS user orientation',
      'Digital records and information management',
      'Workplace productivity and responsible technology use'
    ],
    deliverables: [
      'Training needs assessment',
      'Training outline and learning objectives',
      'Practical sessions and guided exercises',
      'Learning materials where agreed',
      'Feedback and training summary'
    ],
    approach: [
      'Assess participantsâ€™ current skills and training objectives',
      'Prepare a suitable training outline and practical exercises',
      'Deliver guided sessions with opportunities to practise',
      'Collect feedback and identify areas for further development'
    ],
    faqs: [
      { question: 'Can you train a group of employees?', answer: 'Yes. Training can be planned for groups based on the number of participants, their roles and the agreed learning objectives.' },
      { question: 'Can you provide training on a specific application?', answer: 'Yes. We can discuss the application, the tasks participants need to perform and the appropriate training scope.' },
      { question: 'Do you offer beginner-level training?', answer: 'Training can be designed for beginners or participants with existing digital skills, depending on the needs assessment.' }
    ]
  },
  {
    slug: 'support',
    icon: Wrench,
    title: 'Technical Support & Maintenance',
    desc: 'Practical technical assistance, troubleshooting and maintenance for computers, software and workplace technology.',
    problem: 'Technical problems and downtime that interrupt everyday operations.',
    benefit: 'A clearer process for resolving technical issues and maintaining workplace technology.',
    industries: 'All sectors',
    overview: 'Nexora helps businesses and organisations address common technology problems and maintain their workplace systems. Support is scoped according to the equipment, software, issue and availability of appropriate access.',
    offerings: [
      'Computer and peripheral troubleshooting',
      'Operating system and application support',
      'Software installation, updates and configuration',
      'Basic network and connectivity troubleshooting',
      'Routine computer and technology maintenance',
      'User assistance and technical guidance',
      'Remote or on-site assistance where available and agreed'
    ],
    deliverables: [
      'Initial issue review and agreed support scope',
      'Troubleshooting and action summary',
      'Maintenance recommendations',
      'Guidance on issues requiring specialist escalation',
      'Optional recurring support arrangement where agreed'
    ],
    approach: [
      'Receive details of the technical issue and its operational impact',
      'Confirm the required access, availability and support scope',
      'Investigate the issue and carry out agreed troubleshooting',
      'Explain the actions taken and recommend any follow-up'
    ],
    faqs: [
      { question: 'Can you provide remote technical support?', answer: 'Remote support may be suitable depending on the nature of the issue, available connectivity and security requirements.' },
      { question: 'Can we arrange scheduled maintenance?', answer: 'Yes. Maintenance requirements and suitable schedules can be discussed and agreed.' },
      { question: 'Do you support every device and software product?', answer: 'Support depends on the device, software, technical requirements and availability of suitable resources. We confirm suitability before accepting the work.' }
    ]
  },
  {
    slug: 'financial-consultancy',
    icon: Landmark,
    title: 'Financial & Business Consultancy',
    desc: 'Business performance reviews, management reporting, budgeting assistance and practical operational advisory.',
    problem: 'Limited visibility into business performance, costs and operational priorities.',
    benefit: 'Better organised management information and practical recommendations for business planning.',
    industries: 'SMEs, Entrepreneurs, Corporate',
    overview: 'Nexora provides business-focused consultancy to help organisations organise management information, understand operational performance and plan improvements. The work is based on agreed objectives and the information made available by the client.',
    offerings: [
      'Business performance and operational reviews',
      'Management reporting and information organisation',
      'Budget preparation and monitoring assistance',
      'Cost and expense information organisation',
      'Business planning and process improvement advisory',
      'Financial record organisation for management purposes'
    ],
    deliverables: [
      'Review of business objectives and available information',
      'Agreed management reports and summaries',
      'Budget templates and monitoring tools where required',
      'Observations and practical recommendations',
      'Management action points'
    ],
    approach: [
      'Understand the organisationâ€™s objectives and key questions',
      'Review available information and identify relevant gaps',
      'Agree on the analysis, reporting or advisory scope',
      'Present findings, recommendations and any relevant assumptions'
    ],
    faqs: [
      { question: 'Do you provide statutory audits or regulated accounting services?', answer: 'This service description covers management-focused consultancy and advisory support. It does not represent a claim to provide statutory audits or regulated professional accounting services.' },
      { question: 'Can you help prepare and monitor a business budget?', answer: 'Yes. We can discuss budget preparation, monitoring templates and management reporting based on the information available.' },
      { question: 'Can a new business request consultancy?', answer: 'Yes. New businesses and entrepreneurs can discuss planning, operational organisation and management information needs with Nexora.' }
    ]
  },
  {
    slug: 'travel',
    icon: Plane,
    title: 'Travel Consultancy',
    desc: 'Travel planning guidance and advisory support for individuals and organisations preparing for trips.',
    problem: 'Uncertainty about travel preparation, itinerary planning and relevant requirements.',
    benefit: 'A more organised travel plan and clearer preparation guidance.',
    industries: 'Individuals, SMEs, Corporate',
    overview: 'Nexora provides travel planning and advisory support to help individuals and organisations organise their travel needs. Guidance is based on the travellerâ€™s destination, purpose and plans. Travellers should always verify current entry, visa and carrier requirements with the relevant official authorities and service providers.',
    offerings: [
      'Travel needs discussion and itinerary guidance',
      'Business travel schedule coordination advice',
      'General travel documentation checklists',
      'Destination and travel requirement research',
      'Travel preparation and planning support'
    ],
    deliverables: [
      'Travel needs summary',
      'Draft itinerary where agreed',
      'Travel preparation checklist',
      'References to relevant official authorities or service providers'
    ],
    approach: [
      'Discuss the destination, purpose and intended travel dates',
      'Identify relevant preparation steps and information needs',
      'Prepare the agreed travel guidance and planning materials',
      'Encourage verification of current requirements with official authorities and providers'
    ],
    faqs: [
      { question: 'Can you guarantee visa approval?', answer: 'No. Visa decisions are made by the relevant immigration authorities. Nexora cannot guarantee an approval or entry decision.' },
      { question: 'Can you help plan a business trip?', answer: 'Yes. We can discuss travel objectives, itinerary guidance and preparation needs for business trips.' },
      { question: 'Does this service include ticket issuance or visa processing?', answer: 'This service description covers travel planning and advisory support. Ticket issuance or visa processing is not implied unless the relevant authorised arrangements are separately confirmed.' }
    ]
  }
]

export const products=[
{
slug:'stay',
name:'Nexora Stay',
cat:'Hotel Management System',
image:'/images/products/nexora-stay-dashboard.png',
desc:'A hotel management application designed to simplify hotel operations, improve reservation management and streamline financial and administrative processes.',
features:['Room and reservation management','Guest management','Payment tracking','Expense management','Employee management','Payroll management','Financial reporting','Operational management'],
target:'Hotels and guest houses'
},
{
slug:'pos',
name:'Nexora POS',
cat:'Point of Sale & Business Management',
image:'/images/products/nexora-pos-dashboard.png',
desc:'A business management application that helps businesses manage sales, inventory, employees and financial operations efficiently.',
features:['Sales processing','Product management','Inventory tracking','Customer management','Employee management','Payroll processing','Expense management','Business reporting'],
target:'Schools, supermarkets, shops and retail businesses'
}
]
export const industries:{slug:string;icon:LucideIcon;title:string;desc:string}[]=[
{slug:'hospitality',icon:Hotel,title:'Hospitality & Hotels',desc:'Reservations, billing and staff management handled in one place instead of paper and spreadsheets.'},
{slug:'retail',icon:ShoppingCart,title:'Supermarkets & Retail',desc:'Faster checkout, accurate stock counts and clear sales reporting.'},
{slug:'wholesale',icon:Warehouse,title:'Wholesale Businesses',desc:'Track bulk stock movement, suppliers and customer accounts.'},
{slug:'healthcare',icon:Stethoscope,title:'Healthcare & Clinics',desc:'Control supplies, monitor expiry dates and keep organised records.'},
{slug:'education',icon:School,title:'Educational Institutions',desc:'Digital records, reporting and digital skills training for staff.'},
{slug:'ngos',icon:HeartHandshake,title:'NGOs',desc:'Structured data collection, reporting and project information management.'},
{slug:'smes',icon:Store,title:'SMEs & Entrepreneurs',desc:'Affordable systems and advice to organise operations and grow.'},
{slug:'government-corporate',icon:Building2,title:'Government & Corporate',desc:'Data quality, workflow automation and secure, reliable IT systems.'}]
export const why=['Innovative business-focused solutions','Practical proprietary software','Professional technology consultancy','Customer-oriented service','Flexible business solutions','Technical support','Local market understanding','Commitment to continuous improvement']
export const values=['Innovation','Integrity','Professionalism','Customer Satisfaction','Excellence','Reliability','Continuous Improvement']
export const projectCategories=['Website Development','Software Development','Hotel Technology','Business Management Systems','Digital Transformation','IT Consultancy']
// Add new projects here. They appear on the Portfolio page automatically.
export const projects:{title:string;category:string;desc:string;objective:string;services:string[];status:string;url?:string}[]=[
{title:'Hotel Omnisport',category:'Website Development',desc:'Website design and development for Hotel Omnisport in Limbe, Cameroon, presenting its accommodation, facilities and guest information through a dedicated website.',objective:'Strengthen the hotel’s online presence and make essential accommodation information and booking enquiries easier for prospective guests to access.',services:['Website design and development','Website content structuring and presentation','Online booking-enquiry pathway'],status:'Completed',url:'https://hotelomnisport.com/'}]
// Add new articles here. Sample content is clearly labelled.
export const posts=[
{
title:'Why Small Businesses Need Inventory Tracking',
category:'Inventory Management',
excerpt:'Discover how proper inventory tracking helps small businesses reduce stock losses, control purchasing and make better decisions.',
content:[
'Inventory is one of the most important assets of many small businesses. Whether you operate a supermarket, pharmacy, wholesale shop or retail store, knowing what you have in stock is essential to running your business effectively.',
'Without proper inventory tracking, business owners may struggle with missing products, inaccurate stock counts, unnecessary purchases and unexpected stock shortages. These problems can affect customer satisfaction, cash flow and profitability.',
'Start by creating a clear record of every product. Include its name, product code, quantity available, purchase price, selling price and supplier information. Update the records whenever goods are received, sold, returned or damaged.',
'Conduct regular stock counts and compare the physical quantities with your records. Investigate differences instead of simply adjusting the figures. This can help identify recording mistakes, damaged goods, theft or other stock management problems.',
'Pay attention to fast-moving and slow-moving products. Fast-moving items may require more frequent replenishment, while slow-moving products can tie up money that could be used elsewhere in the business.',
'Digital inventory management tools can make these processes easier by bringing product records, sales and stock movements together. For businesses managing many products or multiple locations, a suitable point-of-sale system with inventory management features can improve visibility and organisation.',
'Good inventory management is not only about counting products. It is about knowing what your business owns, understanding how products move and using accurate information to make purchasing and sales decisions.'
]
},
{
title:'First Steps in Digital Transformation',
category:'Digital Transformation',
excerpt:'A practical guide to identifying manual business processes, choosing appropriate digital tools and introducing technology gradually.',
content:[
'Digital transformation is the process of using digital technology to improve how an organisation operates, serves customers and manages information. It is not simply about buying computers or installing software. It begins with understanding business challenges and identifying where technology can make a meaningful difference.',
'Many small businesses and organisations still depend on paper records, spreadsheets, manual calculations and disconnected processes. These methods may work initially, but as operations grow, they can become difficult to manage and increase the risk of errors, delays and duplicated work.',
'The first step is to review your current operations. Identify activities that consume significant time, require repeated data entry or make it difficult to access reliable information. Examples may include recording sales, managing stock, processing bookings, preparing reports or maintaining customer records.',
'Next, prioritise the problems that have the greatest effect on your business. You do not need to digitise everything at once. Start with one important process where an improvement can be clearly observed and evaluated.',
'Choose technology that matches your actual requirements. Consider ease of use, cost, security, reliability, staff training and the ability to support future growth. A small business may benefit from a suitable point-of-sale or accounting system, while a hotel may need a booking and management application.',
'Successful digital transformation also depends on people. Explain why a new system is being introduced, involve the employees who will use it and provide practical training. Allow time for users to become comfortable with the new process and collect feedback before expanding its use.',
'Finally, review the results. Check whether the new process saves time, improves record accuracy, reduces unnecessary work or makes information easier to access. Use these observations to decide what to improve next.',
'Digital transformation is a continuous journey. Starting with a clearly defined problem, choosing appropriate tools and supporting the people who use them can help organisations adopt technology in a practical and sustainable way.'
]
},
{
title:'Clean Data, Better Decisions',
category:'Data Management',
excerpt:'Understand why accurate, complete and consistent data is essential for reporting, planning and informed business decisions.',
content:[
'Businesses and organisations make decisions every day using information about customers, sales, finances, inventory, employees and operations. The quality of those decisions depends heavily on the quality of the information available.',
'Poor-quality data can contain missing values, duplicate records, spelling inconsistencies, incorrect figures or outdated information. When these problems are not addressed, reports may become misleading and managers may make decisions based on inaccurate information.',
'Data cleaning is the process of identifying and correcting problems in a dataset. It may involve removing duplicate records, standardising dates and names, checking unusual values, correcting formatting issues and handling missing information appropriately.',
'For example, a business that records the same customer under several different spellings may struggle to understand how many customers it actually serves. Similarly, inconsistent product names can make sales and inventory reports unreliable.',
'Data validation should also be part of the process. Establish clear rules for information entered into business systems. These may include required fields, valid date formats, acceptable number ranges and consistent product or customer codes. Good validation reduces errors before they spread into reports.',
'Organisations should maintain clear procedures for updating, reviewing and protecting their data. Staff should understand who is responsible for entering information, who can make changes and how important records are backed up and secured.',
'Once information is sufficiently accurate and organised, it becomes more useful for analysis. Businesses can examine sales patterns, monitor operational performance, identify changes over time and prepare reports that support planning.',
'Clean data does not automatically guarantee good decisions, but it provides a more reliable foundation for analysis. Investing in data quality helps organisations understand their operations and make decisions with greater confidence.'
]
}
];
export const blogCategories=['All','Inventory Management','Digital Transformation','Data Management']
