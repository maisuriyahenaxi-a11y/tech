export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "capabilities", label: "Capabilities" },
  { id: "industries", label: "Industries" },
  { id: "work", label: "Our Work" },
  { id: "innovation", label: "Innovation" },
  { id: "contact", label: "Contact" },
] as const;

export interface VerifiedMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export const VERIFIED_COMPANY_METRICS: VerifiedMetric[] = [
  {
    id: "professionals",
    target: 150,
    suffix: "K+",
    label: "Global Professionals",
    detail: "Multidisciplinary technology, consulting & engineering talent",
  },
  {
    id: "countries",
    target: 90,
    suffix: "+",
    label: "Countries",
    detail: "Serving enterprises across North America, Europe, APAC & MEA",
  },
  {
    id: "clients",
    target: 1100,
    suffix: "+",
    label: "Global Clients",
    detail: "Including Fortune 500 & Fortune Global 500 enterprises",
  },
  {
    id: "heritage",
    target: 1986,
    suffix: "",
    label: "Established Heritage",
    detail: "Nearly four decades of Mahindra Group engineering trust",
  },
];

export interface BrandPillar {
  id: string;
  title: string;
  tagline: string;
  description: string;
  accent: string;
}

export const BRAND_PILLARS: BrandPillar[] = [
  {
    id: "innovation",
    title: "Innovation",
    tagline: "Building what comes next.",
    description:
      "Through Makers Lab R&D, TechM Orion agentic AI platforms, and next-generation engineering, we turn emerging science into production enterprise advantage.",
    accent: "#E31837",
  },
  {
    id: "trust",
    title: "Trust",
    tagline: "Delivering with integrity and quality.",
    description:
      "Rooted in Mahindra Group values and governance-first engineering, TechM VerifAI and Zero-Trust architectures safeguard mission-critical operations.",
    accent: "#151515",
  },
  {
    id: "transformation",
    title: "Transformation",
    tagline: "Creating measurable business value.",
    description:
      "We unite deep industry domain expertise with cloud, data, and automation to help global enterprises modernize core operations and Scale at Speed™.",
    accent: "#A80F2B",
  },
];

export interface GlobalRegionNode {
  id: string;
  name: string;
  hubs: string;
  focus: string;
  lat: number;
  lon: number;
}

export const GLOBAL_NETWORK_REGIONS: GlobalRegionNode[] = [
  {
    id: "na",
    name: "North America",
    hubs: "Plano TX (Americas HQ) • East Brunswick NJ • New York • Dallas • San Jose • Chicago",
    focus: "Fortune 500 Cloud Modernization, Applied AI, Financial Systems & 5G Core",
    lat: 35,
    lon: -97,
  },
  {
    id: "eu",
    name: "Europe",
    hubs: "London • Frankfurt • Amsterdam • Stockholm • Paris",
    focus: "Autonomous Telecom Networks, Sustainable Manufacturing & Core Banking",
    lat: 50,
    lon: 10,
  },
  {
    id: "apac",
    name: "Asia Pacific",
    hubs: "Pune • Bengaluru • Hyderabad • Singapore • Tokyo • Sydney",
    focus: "Global Delivery Centers, Makers Lab R&D, Chip-to-Cloud & Digital Engineering",
    lat: 19,
    lon: 78,
  },
  {
    id: "mea",
    name: "Middle East",
    hubs: "Dubai • Riyadh • Doha",
    focus: "Sovereign Cloud, Smart Infrastructure, Energy & Digital Government",
    lat: 25,
    lon: 51,
  },
  {
    id: "latam",
    name: "Latin America & Global",
    hubs: "Mexico City • Guadalajara • São Paulo",
    focus: "Nearshore Americas Engineering, Enterprise Applications & BPS Automation",
    lat: 19,
    lon: -99,
  },
];

export interface CapabilityItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  applications: string[];
  technologies: string[];
  visualType: "ai" | "cloud" | "apps" | "engineering" | "network" | "security";
}

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: "ai-genai",
    title: "Artificial Intelligence & Generative AI",
    shortTitle: "AI & Generative AI",
    description:
      "Transform enterprise operations with intelligent AI, Generative AI, data-driven decision-making, and autonomous workflows.",
    highlights: [
      "Generative AI",
      "Agentic AI",
      "AI-driven automation",
      "Machine learning",
      "Enterprise AI platforms",
      "AI governance",
    ],
    applications: [
      "TechM Orion multi-agent enterprise workflow orchestration",
      "TechM VerifAI continuous LLM safety, bias, and hallucination guardrails",
      "Domain-tuned RAG knowledge hubs & enterprise copilots",
      "Predictive analytics & real-time decision intelligence",
    ],
    technologies: ["TechM Orion", "TechM VerifAI", "NVIDIA AI Enterprise", "AWS Bedrock", "Azure OpenAI", "Databricks"],
    visualType: "ai",
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infrastructure Services",
    shortTitle: "Cloud & Infrastructure",
    description:
      "Modernize enterprise technology environments through cloud transformation, infrastructure optimization, and intelligent operations.",
    highlights: [
      "Cloud migration",
      "Hybrid and multi-cloud",
      "Cloud-native engineering",
      "Infrastructure management",
      "AIOps",
      "Digital workplace",
    ],
    applications: [
      "Regulated US multi-cloud landing zones & mainframe modernization",
      "Automated FinOps telemetry & cloud workload rightsizing",
      "AIOps self-healing infrastructure & predictive incident remediation",
      "Modern resilient hybrid workplace engineering",
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Kubernetes", "Terraform", "Red Hat OpenShift"],
    visualType: "cloud",
  },
  {
    id: "digital-apps",
    title: "Digital Enterprise Applications",
    shortTitle: "Enterprise Applications",
    description:
      "Connect enterprise operations through modern business applications, intelligent platforms, and integrated digital ecosystems.",
    highlights: [
      "SAP",
      "Salesforce",
      "Oracle",
      "ServiceNow",
      "Enterprise application modernization",
      "Business platform integration",
    ],
    applications: [
      "SAP S/4HANA Cloud transformation & SAP Business Technology Platform",
      "Salesforce Data Cloud, Agentforce & MuleSoft API integration",
      "Oracle Cloud ERP & supply chain unification",
      "ServiceNow enterprise workflow & IT service automation",
    ],
    technologies: ["SAP S/4HANA", "Salesforce", "Oracle Cloud", "ServiceNow", "MuleSoft", "SAP BTP"],
    visualType: "apps",
  },
  {
    id: "engineering-services",
    title: "Engineering Services",
    shortTitle: "Engineering Services",
    description:
      "Build intelligent, connected, and future-ready products through advanced engineering and digital innovation.",
    highlights: [
      "Product engineering",
      "Automotive engineering",
      "Embedded systems",
      "Software-defined vehicles",
      "Digital engineering",
      "Chip-to-cloud development",
    ],
    applications: [
      "Software-defined vehicle (SDV) architectures & connected mobility",
      "Silicon & embedded systems from chip verification to cloud edge",
      "Industry 4.0 smart manufacturing & digital twins",
      "Next-generation industrial & aerospace product R&D",
    ],
    technologies: ["AUTOSAR", "Embedded C/C++", "Azure Digital Twins", "ROS2", "AWS IoT", "Edge AI"],
    visualType: "engineering",
  },
  {
    id: "network-services",
    title: "Network Services",
    shortTitle: "Network Services",
    description:
      "Transform connectivity and communication infrastructure through next-generation network technologies and intelligent network operations.",
    highlights: [
      "5G",
      "Network transformation",
      "Network automation",
      "Private networks",
      "Software-defined networking",
      "Next-generation connectivity",
    ],
    applications: [
      "Autonomous network operations & AI-driven self-healing RAN",
      "Private 5G enterprise networks for smart factories and logistics",
      "Cloud-native 5G core & Open RAN engineering",
      "Software-defined WAN (SD-WAN) and edge orchestration",
    ],
    technologies: ["Private 5G", "Open RAN", "SD-WAN", "Azure Network Twin", "Kubernetes CNF", "AIOps"],
    visualType: "network",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Digital Trust",
    shortTitle: "Cybersecurity & Trust",
    description:
      "Secure digital ecosystems with modern cybersecurity frameworks, intelligent monitoring, and proactive risk management.",
    highlights: [
      "Cybersecurity consulting",
      "Identity and access management",
      "Threat detection",
      "Security operations",
      "Cloud security",
      "Governance and compliance",
    ],
    applications: [
      "Zero-Trust architecture & enterprise identity governance",
      "24/7 Managed Detection & Response (MDR) cyber defense centers",
      "Cloud Security Posture Management (CSPM) & DevSecOps",
      "OT/IoT security hardening & regulatory audit readiness",
    ],
    technologies: ["Zero-Trust IAM", "Microsoft Sentinel", "CrowdStrike", "Palo Alto Networks", "Okta", "SOAR"],
    visualType: "security",
  },
];

export const BPS_CAPABILITY = {
  id: "bps-automation",
  title: "Business Process Services & Intelligent Automation",
  shortTitle: "BPS & Intelligent Automation",
  description:
    "Reimagine front-, middle-, and back-office enterprise operations by uniting human domain specialists with Agentic AI, intelligent document processing, and end-to-end workflow automation.",
  highlights: [
    "AWS Agentic Process Transformation (APT) CoE",
    "Human-in-the-loop intelligent customer experience",
    "Finance, accounting & order-to-cash automation",
    "AI-augmented trust & safety and compliance operations",
  ],
  applications: [
    "Transitioning legacy rule-based BPO into autonomous outcome-driven workflows",
    "Omnichannel intelligent contact centers powered by GenAI copilots",
    "Automated claims, KYC, and supply chain exception resolution",
    "Continuous process mining & operational telemetry",
  ],
  technologies: ["TechM Orion", "AWS APT CoE", "ServiceNow", "UiPath", "Power Automate", "VerifAI"],
};

export type IndustryCategory =
  | "All"
  | "BFSI"
  | "Telecom"
  | "Manufacturing"
  | "Automotive"
  | "Healthcare"
  | "Retail"
  | "TME"
  | "Energy"
  | "Travel & Logistics";

export interface IndustryItem {
  id: string;
  filterKey: Exclude<IndustryCategory, "All">;
  name: string;
  tagline: string;
  challenges: string[];
  capabilities: string[];
  opportunities: string[];
  accent: string;
  themeCode: string;
}

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: "bfsi",
    filterKey: "BFSI",
    name: "Banking, Financial Services & Insurance",
    tagline: "Core modernization, governed AI risk intelligence, and frictionless digital banking.",
    challenges: [
      "Legacy monolithic core banking & payments silos",
      "Real-time fraud sophistication & strict regulatory scrutiny",
      "Fragmented customer benefit & wealth advisory experiences",
    ],
    capabilities: [
      "Cloud-native core & payment modernization",
      "Agentic AI & RAG customer intelligence hubs",
      "Zero-Trust security & automated regulatory reporting",
    ],
    opportunities: [
      "Autonomous underwriting, KYC & multi-bank cash orchestration",
      "Personalized AI wealth & cardholder engagement",
      "Real-time streaming risk and treasury visibility",
    ],
    accent: "#E31837",
    themeCode: "FIN-CORE",
  },
  {
    id: "telecom",
    filterKey: "Telecom",
    name: "Telecommunications",
    tagline: "Autonomous networks, cloud-native 5G monetization, and AI-powered subscriber operations.",
    challenges: [
      "Rising OPEX across sprawling multi-vendor 5G/fiber networks",
      "Complex BSS/OSS transformation and legacy billing debt",
      "Need for rapid enterprise B2B network slicing monetization",
    ],
    capabilities: [
      "AI-driven autonomous network operations & digital twins",
      "Cloud-native 5G core, Open RAN & edge orchestration",
      "Generative AI service assurance & billing modernization",
    ],
    opportunities: [
      "Self-healing, energy-efficient autonomous telecom operations",
      "Enterprise private 5G & network-as-a-service APIs",
      "Hyper-personalized omnichannel subscriber care",
    ],
    accent: "#151515",
    themeCode: "5G-NET",
  },
  {
    id: "manufacturing",
    filterKey: "Manufacturing",
    name: "Manufacturing",
    tagline: "Industry 4.0 smart factories, digital twins, and resilient global supply chains.",
    challenges: [
      "Unplanned asset downtime & disconnected OT/IT plant telemetry",
      "Supply chain volatility & multi-tier inventory blind spots",
      "Legacy ERP customization slowing plant modernization",
    ],
    capabilities: [
      "Private 5G smart factory & industrial IoT platforms",
      "SAP S/4HANA digital core & supply chain visibility",
      "Predictive maintenance & computer-vision quality inspection",
    ],
    opportunities: [
      "Autonomous shop-floor scheduling & digital twin simulation",
      "Zero-defect AI visual inspection at production line speed",
      "Real-time carbon and energy footprint optimization",
    ],
    accent: "#A80F2B",
    themeCode: "IND-4.0",
  },
  {
    id: "automotive",
    filterKey: "Automotive",
    name: "Automotive",
    tagline: "Software-defined vehicles, connected mobility clouds, and smart assembly engineering.",
    challenges: [
      "Transitioning hardware-centric architectures to software-defined vehicles",
      "Managing OTA software complexity & automotive cybersecurity",
      "Synchronizing global R&D, dealer networks, and EV ecosystems",
    ],
    capabilities: [
      "Chip-to-cloud embedded & SDV platform engineering",
      "Connected vehicle cloud, telematics & dealer CRM modernization",
      "Private 5G plant testing & automated ECU flashing",
    ],
    opportunities: [
      "Continuous in-vehicle digital services & predictive diagnostics",
      "Accelerated ADAS simulation & virtual validation loops",
      "Unified EV charging, fleet & mobility-as-a-service platforms",
    ],
    accent: "#E31837",
    themeCode: "SDV-AUTO",
  },
  {
    id: "healthcare",
    filterKey: "Healthcare",
    name: "Healthcare & Life Sciences",
    tagline: "Interoperable clinical clouds, accelerated drug discovery, and HIPAA-aligned AI.",
    challenges: [
      "Fragmented clinical data across EHR, imaging, and lab platforms",
      "Clinician administrative burnout & lengthy trial cycles",
      "Strict HIPAA, HITRUST, and FDA compliance mandates",
    ],
    capabilities: [
      "Interoperable FHIR healthcare data lakes & cloud modernization",
      "Governed GenAI clinical summarization & pharmacovigilance",
      "Compliant medical device & connected health engineering",
    ],
    opportunities: [
      "AI-assisted clinical trial matching & regulatory authoring",
      "Unified patient engagement & proactive care coordination",
      "Automated revenue cycle & prior authorization workflows",
    ],
    accent: "#151515",
    themeCode: "HLTH-AI",
  },
  {
    id: "retail",
    filterKey: "Retail",
    name: "Retail & Consumer Goods",
    tagline: "Composable commerce, intelligent demand sensing, and hyper-personalized merchandising.",
    challenges: [
      "Peak-season traffic volatility and omnichannel inventory mismatches",
      "Rising customer acquisition costs & margin compression",
      "Fragmented loyalty and supply chain fulfillment data",
    ],
    capabilities: [
      "Composable headless commerce & cloud storefront engineering",
      "AI demand forecasting & dynamic assortment planning",
      "Unified CDP, Salesforce Commerce & store operations",
    ],
    opportunities: [
      "Conversational GenAI shopping concierges & visual search",
      "Real-time ship-from-store inventory orchestration",
      "Automated supplier collaboration & smart pricing",
    ],
    accent: "#A80F2B",
    themeCode: "RETAIL-X",
  },
  {
    id: "tme",
    filterKey: "TME",
    name: "Technology, Media & Entertainment",
    tagline: "AI-native product engineering, streaming scale, and intelligent content workflows.",
    challenges: [
      "Rapid AI feature delivery pressure amidst rising GPU compute costs",
      "Content monetization, rights management & audience retention",
      "Multi-platform engineering velocity & SaaS reliability",
    ],
    capabilities: [
      "Full-stack platform engineering & GenAI product acceleration",
      "Cloud-native streaming pipelines & media metadata AI",
      "FinOps optimization & automated QA/DevSecOps",
    ],
    opportunities: [
      "Automated localization, content tagging & personalized discovery",
      "Multi-tenant SaaS architecture modernization",
      "Agentic developer productivity & release automation",
    ],
    accent: "#E31837",
    themeCode: "TME-CLOUD",
  },
  {
    id: "energy",
    filterKey: "Energy",
    name: "Energy & Utilities",
    tagline: "Grid modernization, predictive asset intelligence, and zero-trust OT resilience.",
    challenges: [
      "Integrating distributed renewable generation into legacy grids",
      "Protecting critical OT/SCADA infrastructure from cyber threats",
      "Balancing decarbonization targets with field reliability",
    ],
    capabilities: [
      "Edge-to-cloud smart meter & grid telemetry analytics",
      "Zero-Trust OT/IT security operations & compliance",
      "Field workforce mobility & predictive asset management",
    ],
    opportunities: [
      "AI-driven load forecasting & outage prevention",
      "Digital twins for substations, wind & solar fleets",
      "Automated customer energy efficiency & billing portals",
    ],
    accent: "#151515",
    themeCode: "GRID-OT",
  },
  {
    id: "travel",
    filterKey: "Travel & Logistics",
    name: "Travel, Transportation & Logistics",
    tagline: "Real-time fleet intelligence, resilient freight orchestration, and seamless passenger journeys.",
    challenges: [
      "Disrupted global freight corridors & dynamic capacity constraints",
      "Disconnected reservation, loyalty, and crew scheduling systems",
      "Real-time visibility across air, sea, rail, and last-mile networks",
    ],
    capabilities: [
      "Cloud-native logistics control towers & IoT cargo tracking",
      "AI route optimization & dynamic disruption recovery",
      "Modern passenger digital experience & loyalty platforms",
    ],
    opportunities: [
      "Autonomous supply chain exception handling & ETA prediction",
      "Frictionless digital check-in & personalized travel rebooking",
      "Fuel & emissions optimization across global fleets",
    ],
    accent: "#A80F2B",
    themeCode: "LOG-FLOW",
  },
];

export type CaseStudyFilter =
  | "All Industries"
  | "Banking & Finance"
  | "Telecommunications"
  | "Manufacturing"
  | "Automotive"
  | "Healthcare"
  | "Retail"
  | "Technology";

export interface CaseStudyItem {
  id: string;
  industry: Exclude<CaseStudyFilter, "All Industries">;
  sourceType: "Documented Tech Mahindra Case Study" | "Illustrative Demonstration Concept";
  title: string;
  clientLabel: string;
  challenge: string;
  solution: string;
  approach: string;
  outcomes: string[];
  techStack: string[];
  accent: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "payment-card-agentic-ai",
    industry: "Banking & Finance",
    sourceType: "Documented Tech Mahindra Case Study",
    title: "Agentic AI Benefit Discovery Platform for Multinational Payment Leader",
    clientLabel: "Global Multinational Payment Card Services Leader",
    challenge:
      "Cardholders struggled to discover personalized benefits across fragmented issuer platforms and disparate mobile and web portals.",
    solution:
      "Deployed an Agentic AI-powered conversational assistant built on a Retrieval-Augmented Generation (RAG) architecture on Databricks to unify issuer knowledge in real time.",
    approach:
      "Integrated multi-issuer policy repositories into governed vector pipelines with continuous accuracy validation across web and mobile channels.",
    outcomes: [
      "Over 90% accuracy in personalized cardholder benefit identification (documented)",
      "Unified real-time benefit discovery across fragmented issuer ecosystems",
    ],
    techStack: ["Agentic AI", "Databricks", "RAG Architecture", "Enterprise APIs"],
    accent: "#E31837",
  },
  {
    id: "telecom-cme-aws",
    industry: "Telecommunications",
    sourceType: "Documented Tech Mahindra Case Study",
    title: "AWS & GenAI Modernization of High-Volume Telecom Cash Management Engine",
    clientLabel: "Leading Global Telecommunications Provider",
    challenge:
      "Legacy Cash Management Engine (CME) processing millions of transactions annually faced multi-bank reconciliation bottlenecks and limited real-time reporting visibility.",
    solution:
      "Architected an AWS-hosted payment modernization platform integrated with Generative AI capabilities to automate multi-bank payment workflows and real-time reporting.",
    approach:
      "Refactored monolithic treasury workflows into resilient cloud-native services on AWS with automated reconciliation and intelligent anomaly reporting.",
    outcomes: [
      "Automated multi-bank payment workflows handling millions of annual transactions (documented)",
      "Eliminated manual reconciliation bottlenecks with real-time financial reporting",
    ],
    techStack: ["AWS", "Generative AI", "Cloud-Native Microservices", "Automated Reporting"],
    accent: "#151515",
  },
  {
    id: "european-telco-autonomous",
    industry: "Telecommunications",
    sourceType: "Documented Tech Mahindra Case Study",
    title: "AI-Driven Autonomous Network Operations for Telecom Service Providers",
    clientLabel: "Major European Telecommunications Operators",
    challenge:
      "Complex multi-layer telecom network architectures relied heavily on manual fault triage, creating latency in traffic optimization and service assurance.",
    solution:
      "Embedded AI and machine learning models across network operations to enable automated traffic optimization, anomaly prediction, and self-healing workflows.",
    approach:
      "Transitioned reactive NOC workflows into closed-loop AIOps automation with continuous telemetry correlation.",
    outcomes: [
      "Enabled self-healing network capabilities and automated traffic optimization (documented)",
      "Reduced manual intervention across complex multi-vendor telecom infrastructure",
    ],
    techStack: ["AIOps", "Machine Learning", "Autonomous Networks", "5G Assurance"],
    accent: "#A80F2B",
  },
  {
    id: "automotive-private-5g",
    industry: "Automotive",
    sourceType: "Documented Tech Mahindra Case Study",
    title: "Private 5G & Industry 4.0 Smart Factory for Automotive Manufacturing",
    clientLabel: "Automotive Manufacturing Operations (Makers Lab & 5G Practice)",
    challenge:
      "Assembly-line ECU software flashing, automated quality inspections, and connected factory tooling demanded deterministic ultra-low-latency wireless connectivity.",
    solution:
      "Deployed Private 5G networks integrated with edge IoT orchestration labs to power automated ECU flashing, device management, and real-time quality checks.",
    approach:
      "Combined edge compute nodes with dedicated Private 5G spectrum management and industrial IoT device telemetry.",
    outcomes: [
      "Deterministic low-latency connectivity for assembly-line ECU flashing and QA (documented)",
      "Streamlined real-time factory device management across Industry 4.0 workflows",
    ],
    techStack: ["Private 5G", "Edge Computing", "Industrial IoT", "Makers Lab"],
    accent: "#E31837",
  },
  {
    id: "manufacturing-digital-twin-concept",
    industry: "Manufacturing",
    sourceType: "Illustrative Demonstration Concept",
    title: "Multi-Plant Digital Twin & SAP S/4HANA Predictive Supply Chain",
    clientLabel: "Illustrative Concept — Global Industrial Manufacturer",
    challenge:
      "Disparate plant ERP instances and delayed equipment telemetry limit cross-facility production balancing and spare-parts forecasting.",
    solution:
      "Blueprint uniting SAP S/4HANA Cloud with Azure Digital Twins and computer-vision quality monitoring across assembly plants.",
    approach:
      "Phased greenfield cloud ERP rollout paired with edge-to-cloud OPC-UA telemetry ingestion (illustrative reference architecture).",
    outcomes: [
      "Illustrative Concept: Unified cross-plant operational visibility and predictive maintenance readiness",
      "Illustrative Concept: Standardized ERP data model across manufacturing sites",
    ],
    techStack: ["SAP S/4HANA", "Azure Digital Twins", "Edge AI", "Kubernetes"],
    accent: "#151515",
  },
  {
    id: "healthcare-clinical-rag-concept",
    industry: "Healthcare",
    sourceType: "Illustrative Demonstration Concept",
    title: "HIPAA-Aligned Clinical Interoperability Lakehouse & VerifAI Triage",
    clientLabel: "Illustrative Concept — US Multi-Hospital Health Network",
    challenge:
      "Clinicians spend excessive time navigating siloed EHR, imaging, and lab portals prior to patient consultations.",
    solution:
      "Reference architecture combining FHIR-standardized cloud data lakehouses with TechM VerifAI citation-grounded clinical summarization.",
    approach:
      "Zero-Trust HIPAA cloud landing zone with human-in-the-loop governance guardrails (illustrative blueprint, not a client claim).",
    outcomes: [
      "Illustrative Concept: Citation-backed clinical intake synthesis with strict PII/PHI governance",
      "Illustrative Concept: Unified FHIR interoperability across care settings",
    ],
    techStack: ["FHIR", "Microsoft Azure", "TechM VerifAI", "Zero-Trust IAM"],
    accent: "#A80F2B",
  },
  {
    id: "retail-composable-concept",
    industry: "Retail",
    sourceType: "Illustrative Demonstration Concept",
    title: "Composable Omnichannel Commerce & Agentic Inventory Copilot",
    clientLabel: "Illustrative Concept — North American Omnichannel Retailer",
    challenge:
      "Legacy monolithic commerce storefronts struggle during peak seasonal surges while store inventory remains disconnected from digital demand.",
    solution:
      "Composable Next.js micro-frontends integrated with Salesforce Data Cloud and TechM Orion demand-sensing agents.",
    approach:
      "API-first MuleSoft integration layer synchronizing warehouse, store POS, and storefront availability (illustrative blueprint).",
    outcomes: [
      "Illustrative Concept: Elastic edge storefront scalability for peak retail events",
      "Illustrative Concept: Real-time inventory allocation across digital and physical channels",
    ],
    techStack: ["Next.js", "Salesforce Data Cloud", "MuleSoft", "TechM Orion"],
    accent: "#E31837",
  },
  {
    id: "tech-agentic-devops-concept",
    industry: "Technology",
    sourceType: "Illustrative Demonstration Concept",
    title: "Multi-Cloud FinOps & Autonomous DevSecOps Engineering Platform",
    clientLabel: "Illustrative Concept — US Enterprise Software Leader",
    challenge:
      "Rapid SaaS feature expansion across AWS and Azure clusters drives spiraling GPU/Kubernetes costs and manual compliance checks.",
    solution:
      "Automated FinOps workload rightsizing paired with AI-assisted CI/CD security posture verification and infrastructure-as-code.",
    approach:
      "Policy-as-code guardrails and continuous telemetry observability across multi-region clusters (illustrative blueprint).",
    outcomes: [
      "Illustrative Concept: Automated multi-cloud cluster optimization and FinOps visibility",
      "Illustrative Concept: Continuous DevSecOps policy compliance across releases",
    ],
    techStack: ["Kubernetes", "Terraform", "FinOps", "AWS & Azure"],
    accent: "#151515",
  },
];

export interface InnovationPillar {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  flagship: string;
  accent: string;
}

export const INNOVATION_PILLARS: InnovationPillar[] = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    title: "Enterprise Intelligence at Foundation Scale",
    subtitle: "Domain-Tuned LLMs, Generative AI & Responsible Governance",
    description:
      "Moving organizations from isolated experiments to production AI systems engineered with verifiable accuracy, domain fluency, and continuous governance.",
    capabilities: [
      "Enterprise RAG knowledge engines & multimodal copilots",
      "TechM VerifAI 360-degree model validation & hallucination mitigation",
      "GPU-accelerated inference optimization on NVIDIA & hyperscaler clouds",
    ],
    flagship: "TechM VerifAI + Enterprise AI CoEs",
    accent: "#E31837",
  },
  {
    id: "agentic",
    label: "Agentic AI",
    title: "Autonomous Multi-Agent Enterprise Workflows",
    subtitle: "TechM Orion™ & Human-in-the-Loop Orchestration",
    description:
      "Autonomous digital agents that reason, plan, and execute complex multi-step workflows across SAP, Salesforce, and core systems under strict observer-agent oversight.",
    capabilities: [
      "TechM Orion platform powered by AWS & NVIDIA AI Enterprise",
      "Pre-built vertical agents in the TechM Orion Marketplace",
      "VerifAI observer agents enforcing policy, safety, and auditability",
    ],
    flagship: "TechM Orion Agentic Platform",
    accent: "#FF4D67",
  },
  {
    id: "makers-lab",
    label: "Makers Lab",
    title: "Where Applied Research Meets Enterprise Reality",
    subtitle: "Tech Mahindra’s Global R&D & Emerging Tech Incubator",
    description:
      "Bridging academic breakthroughs and enterprise production—pioneering sovereign & Indic LLMs, quantum exploration, robotics, and spatial computing.",
    capabilities: [
      "Proprietary AI research including IndusQ & BHAML initiatives",
      "Quantum-inspired optimization & post-quantum readiness",
      "Co-innovation sprints with Fortune 500 engineering leaders",
    ],
    flagship: "Global Makers Lab Network",
    accent: "#E31837",
  },
  {
    id: "mobility",
    label: "Future of Mobility",
    title: "Software-Defined Vehicles & Connected Ecosystems",
    subtitle: "Chip-to-Cloud Automotive & Autonomous Intelligence",
    description:
      "Re-architecting the vehicle as an intelligent, updatable software platform—spanning embedded silicon, ADAS validation, telematics, and smart EV factories.",
    capabilities: [
      "Software-defined vehicle (SDV) zonal & central compute software",
      "Connected vehicle cloud & predictive fleet diagnostics",
      "Automotive Industry 4.0 smart manufacturing & ECU automation",
    ],
    flagship: "SDV & Connected Mobility Studio",
    accent: "#FF4D67",
  },
  {
    id: "5g",
    label: "5G & Next-Gen Networks",
    title: "Autonomous Connectivity & Intelligent Edge Fabric",
    subtitle: "Private 5G, Open RAN & AI Network Digital Twins",
    description:
      "Empowering global operators and industrial enterprises with self-healing 5G networks, automated network slicing, and ultra-low-latency edge ecosystems.",
    capabilities: [
      "AI-driven 5G Network Digital Twins (Microsoft Azure & Fabric)",
      "Private 5G industrial networks for manufacturing & logistics",
      "Cloud-native Open RAN & zero-touch network automation",
    ],
    flagship: "Autonomous 5G & Edge Fabric",
    accent: "#E31837",
  },
];

export interface MethodologyStage {
  step: string;
  code: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
}

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: "01",
    code: "DISCOVER",
    title: "Discover",
    summary: "Understand business challenges, customer needs, and enterprise goals.",
    details:
      "We conduct rapid executive alignment, workload telemetry discovery, and value-stream mapping to pinpoint high-ROI modernization and AI opportunities without disrupting live operations.",
    deliverables: [
      "Enterprise Architecture & Data Readiness Audit",
      "Risk, Compliance & Security Baseline",
      "Prioritized Transformation Value Case",
    ],
  },
  {
    step: "02",
    code: "DESIGN",
    title: "Design",
    summary: "Develop a future-ready technology roadmap and architecture.",
    details:
      "Our principal architects design composable, cloud-agnostic blueprints, agentic AI workflows, and zero-trust guardrails tailored to regulatory and scale demands.",
    deliverables: [
      "Target Composable Reference Architecture",
      "Agentic AI & Data Governance Blueprint",
      "Phased Cutover & FinOps Roadmap",
    ],
  },
  {
    step: "03",
    code: "TRANSFORM",
    title: "Transform",
    summary: "Engineer, integrate, modernize, and implement digital solutions.",
    details:
      "Multidisciplinary engineering pods execute iterative modernization—refactoring core apps, deploying TechM Orion agents, migrating cloud workloads, and hardening security.",
    deliverables: [
      "Infrastructure-as-Code & Cloud Landing Zones",
      "Production GenAI, ERP & API Integrations",
      "Automated Testing, Red-Teaming & Zero-Downtime Cutover",
    ],
  },
  {
    step: "04",
    code: "SCALE",
    title: "Scale",
    summary: "Optimize performance, accelerate innovation, and create sustainable business value.",
    details:
      "Post-launch, AIOps observability, FinOps optimization, and VerifAI continuous monitoring ensure your enterprise compounds velocity and value at Scale at Speed™.",
    deliverables: [
      "24/7 AIOps & Autonomous Threat Operations",
      "Continuous FinOps & Inference Optimization",
      "Quarterly Executive Value Realization Reviews",
    ],
  },
];

export interface VerifiedLeadershipQuote {
  id: string;
  quote: string;
  speaker: string;
  role: string;
  context: string;
  sourceLabel: string;
}

export const VERIFIED_LEADERSHIP_QUOTES: VerifiedLeadershipQuote[] = [
  {
    id: "mohit-joshi",
    quote:
      "For nearly four decades, Tech Mahindra has been synonymous with innovation, trust, and transformation. As we step into a new era defined by AI and digital reinvention, our refreshed brand represents the next phase of our journey, one that honors our legacy while embracing the limitless opportunities ahead. This is our reintroduction to the world – the same Tech Mahindra, but with renewed clarity and intent. It signals our ambition to help global enterprises Scale at Speed™.",
    speaker: "Mohit Joshi",
    role: "Chief Executive Officer & Managing Director, Tech Mahindra",
    context: "Tech Mahindra Refreshed Brand Identity Launch (October 24, 2025)",
    sourceLabel: "Official Tech Mahindra Announcement",
  },
  {
    id: "peeyush-dubey",
    quote:
      "Great brands tell a clear story, and our story is one of purposeful evolution. Our research affirmed the deep trust in the Tech Mahindra name and our Mahindra heritage, so our goal was not to change the narrative but to sharpen its focus. This refreshed identity – more contemporary, confident, and cohesive – tells the world precisely who we are today.",
    speaker: "Peeyush Dubey",
    role: "Chief Marketing Officer, Tech Mahindra",
    context: "Tech Mahindra 39th Anniversary Brand Refresh",
    sourceLabel: "Official Tech Mahindra Press Release",
  },
  {
    id: "lozenge-meaning",
    quote:
      "At the heart of the new identity is the introduction of a distinctive 'lozenge' symbol, a compact, dynamic interpretation of the Mahindra Group's iconic 'Rise' beam. The lozenge signifies focused energy, ambition, and precision, visually expressing Tech Mahindra’s unique identity within the powerful Mahindra ecosystem.",
    speaker: "Tech Mahindra Brand Philosophy",
    role: "Mahindra Group Heritage & Lozenge Identity",
    context: "Refreshed Visual Identity & Scale at Speed™ Promise",
    sourceLabel: "Official Tech Mahindra Brand Statement",
  },
];

export interface TrustRecognition {
  partner: string;
  category: string;
  detail: string;
}

export const TRUST_RECOGNITIONS: TrustRecognition[] = [
  {
    partner: "Amazon Web Services (AWS)",
    category: "3x Consecutive Global Partner of the Year",
    detail: "AWS Global Industry Partner of the Year (Telco, Media, Entertainment, Gaming & Sports – Consulting) & AWS Agentic Process Transformation CoE.",
  },
  {
    partner: "Microsoft Azure",
    category: "Telco & Media Partner of the Year",
    detail: "Honored by Microsoft for AI-driven 5G Network Digital Twins, Microsoft Fabric, and 12 advanced cloud specializations.",
  },
  {
    partner: "NVIDIA",
    category: "Accelerated Agentic AI Infrastructure",
    detail: "Powering TechM Orion with NVIDIA AI Enterprise and accelerated computing for production industry agents.",
  },
  {
    partner: "SAP",
    category: "Global SAP Strategic Partner",
    detail: "End-to-end SAP S/4HANA Cloud, SAP Business AI, and SAP BTP modernization across global enterprises.",
  },
  {
    partner: "Salesforce",
    category: "Enterprise CRM & Data Cloud Integration",
    detail: "Modernizing enterprise customer ecosystems with Salesforce Data Cloud, Agentforce, and MuleSoft APIs.",
  },
  {
    partner: "Gartner & Forrester",
    category: "Independent Analyst Recognition",
    detail: "Consistently evaluated across Gartner Magic Quadrants, Peer Insights, and Forrester Waves for digital engineering, network, and cloud services.",
  },
];

export const OFFICIAL_LINKS = {
  website: "https://www.techmahindra.com/",
  brand: "https://www.techmahindra.com/about-us/our-brand/",
  contact: "https://www.techmahindra.com/",
  careers: "https://careers.techmahindra.com/",
  privacy: "https://www.techmahindra.com/en-in/privacy/",
  terms: "https://www.techmahindra.com/en-in/terms-of-use/",
  linkedin: "https://www.linkedin.com/company/tech-mahindra",
  x: "https://x.com/tech_mahindra",
  instagram: "https://www.instagram.com/techmahindra/",
  youtube: "https://www.youtube.com/@TechMahindra_Official",
};
