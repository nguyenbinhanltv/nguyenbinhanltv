export type ProjectDomain =
	| "all"
	| "web3"
	| "enterprise"
	| "iot-fintech"
	| "healthtech-ai"
	| "founder";

export interface ArchitectureLayer {
	layer: string;
	xianxiaTitle: string;
	items: string[];
}

export interface CultivationProject {
	id: string;
	name: string;
	subtitle: string;
	period: string;
	role: string;
	teamSize: string;
	company: string;
	realm: string;
	domains: Exclude<ProjectDomain, "all">[];
	featured?: boolean;
	isFounderVenture?: boolean;
	scaleHighlight: string;
	summary: string;
	highlights: string[];
	techStack: string[];
	liveUrls?: { label: string; url: string }[];
	architecture: ArchitectureLayer[];
}

export interface CareerStage {
	id: string;
	realm: string;
	realmKanji: string;
	period: string;
	company: string;
	companySubtitle: string;
	role: string;
	location: string;
	summary: string;
	achievements: string[];
	stack: string[];
	current?: boolean;
}

export interface SkillPillar {
	id: string;
	xianxiaName: string;
	title: string;
	subtitle: string;
	icon: string;
	skills: string[];
}

export interface ImpactMetric {
	value: string;
	label: string;
	sublabel: string;
	xianxiaTag: string;
}

export interface CredentialItem {
	id: string;
	title: string;
	subtitle: string;
	badge: string;
	details: string;
	icon: string;
}

export const CULTIVATOR_IDENTITY = {
	fullName: "Nguyen Binh An",
	alias: "Alan Nguyen",
	handle: "@nguyenbinhanltv",
	title: "Technical Manager & Tech Lead · Co-Founder & CTO",
	realm: "Hóa Thần · Technical Manager & CTO",
	realmKanji: "化神",
	mottoVi: "Nhất niệm thành trận, vạn dòng hóa linh",
	mottoEn: "Architecting, securing & scaling distributed realms.",
	location: "Ho Chi Minh City, Vietnam",
	email: "nguyenbinhanltv@gmail.com",
	github: "https://github.com/nguyenbinhanltv",
	linkedin: "https://linkedin.com/in/an-nguyen-techm",
	resume: "https://registry.jsonresume.org/nguyenbinhanltv",
	summary:
		"Technical Manager, Tech Lead, and Co-Founder & CTO with 6+ years of software engineering experience (including ~4 years leading cross-functional teams) architecting and operating high-scale distributed systems—serving 100,000+ users and 1,500+ enterprise stores under strict Japanese and global quality standards.",
};

export const IMPACT_METRICS: ImpactMetric[] = [
	{
		value: "6+ YOE",
		label: "Engineering & Leadership",
		sublabel: "~4 yrs leading teams up to 9",
		xianxiaTag: "Tu Vi",
	},
	{
		value: "100K+",
		label: "Production Users",
		sublabel: "Japan & Vietnam platforms",
		xianxiaTag: "Chúng Sinh",
	},
	{
		value: "1,500+",
		label: "Enterprise Stores",
		sublabel: "Mission-critical ERP & CRM",
		xianxiaTag: "Phân Đà",
	},
	{
		value: "4 Clouds",
		label: "Multi-Cloud K8s",
		sublabel: "AWS EKS · GCP GKE · Azure · VPS",
		xianxiaTag: "Trận Pháp",
	},
];

export const DOMAIN_FILTERS: {
	id: ProjectDomain;
	label: string;
	xianxiaLabel: string;
}[] = [
	{ id: "all", label: "All Systems", xianxiaLabel: "Vạn Pháp" },
	{ id: "web3", label: "Web3 & Multi-Chain", xianxiaLabel: "Linh Khế" },
	{ id: "enterprise", label: "Enterprise ERP / CRM", xianxiaLabel: "Tông Môn" },
	{ id: "iot-fintech", label: "IoT & FinTech", xianxiaLabel: "Linh Mạch" },
	{ id: "healthtech-ai", label: "HealthTech & AI", xianxiaLabel: "Đan Đạo" },
	{ id: "founder", label: "Founder & CTO", xianxiaLabel: "Khai Tông" },
];

export const CULTIVATION_PROJECTS: CultivationProject[] = [
	{
		id: "vitachain",
		name: "VitaChain",
		subtitle: "Multi-Chain Web3 Health & Wellness Ecosystem",
		period: "08/2026 – Present",
		role: "Technical Manager & Tech Lead",
		teamSize: "Team of 8",
		company: "MetaGRIT Việt Nam",
		realm: "Hóa Thần · Web3",
		domains: ["web3", "healthtech-ai"],
		featured: true,
		scaleHighlight: "ETH · Solana · Polygon",
		summary:
			"Decentralized Web3 HealthTech ecosystem fusing daily wellness telemetry with tokenized incentives, staking, and cross-chain smart contract indexing across Ethereum, Solana, and Polygon.",
		highlights: [
			"Leading an 8-engineer cross-functional team across mobile, Web3 portal, asset management, and hybrid microservices.",
			"Engineered Flutter mobile app, Next.js Web3 portal, React AMS, and Angular CMS powered by Java Spring Boot & Node.js services with Redis caching and wallet auth.",
			"Architected AWS EKS production cloud with SNS event messaging, CloudFront CDN, Route 53 DNS, Bitbucket Pipelines + ArgoCD GitOps, and real-time CloudWatch observability.",
		],
		techStack: [
			"Flutter",
			"Next.js",
			"React",
			"Angular",
			"Java Spring Boot",
			"Node.js",
			"Redis",
			"Ethereum",
			"Solana",
			"Polygon",
			"AWS EKS",
			"ArgoCD",
		],
		architecture: [
			{
				layer: "Client & Web3 Channels",
				xianxiaTitle: "Ngoại Môn Giao Diện",
				items: [
					"Flutter Wellness Mobile App",
					"Next.js Web3 Portal (Wallet Auth)",
					"React Asset Management System (AMS)",
					"Angular Operations CMS",
				],
			},
			{
				layer: "Hybrid Microservices & Smart Contracts",
				xianxiaTitle: "Lõi Trận Pháp & Linh Khế",
				items: [
					"Java Spring Boot Core Services",
					"Node.js Web3 Indexer & API",
					"Multi-Chain Smart Contracts (ETH / Solana / Polygon)",
					"AWS SNS Event Messaging",
				],
			},
			{
				layer: "Data & High-Speed Cache",
				xianxiaTitle: "Linh Khố Lưu Trữ",
				items: [
					"Redis Distributed Cache & Session Layer",
					"Cross-Chain Rewards & Staking Ledger",
				],
			},
			{
				layer: "Cloud Ops & GitOps",
				xianxiaTitle: "Hộ Sơn Đại Trận",
				items: [
					"AWS EKS · CloudFront CDN · Route 53",
					"Bitbucket Pipelines + ArgoCD GitOps",
					"AWS CloudWatch Real-Time Observability",
				],
			},
		],
	},
	{
		id: "warranty-claim-erp",
		name: "Used-Car Warranty Claim Platform",
		subtitle: "Enterprise Automotive CMS & ERP (Major Japanese Automaker)",
		period: "01/2026 – Present",
		role: "Technical Manager & Tech Lead",
		teamSize: "Team of 9",
		company: "MetaGRIT Việt Nam",
		realm: "Hóa Thần · Enterprise",
		domains: ["enterprise"],
		featured: true,
		scaleHighlight: "~1,500 Stores · Big-Data Scale",
		summary:
			"Mission-critical automotive warranty CMS & ERP managing the complete lifecycle of hundreds of thousands of insurance contracts and repair/incident claim workflows across ~1,500 Japanese dealerships.",
		highlights: [
			"Leading architecture and delivery for a 9-engineer team under strict Japanese enterprise quality & audit standards.",
			"Engineered multi-role CASL authorization, multi-status approval workflows (intake, repair authorization, settlement), and real-time case collaboration via Socket.IO.",
			"Built high-volume background processing & export pipelines via NestJS (CQRS) + Redis/BullMQ on high-availability AWS EKS with ArgoCD GitOps.",
		],
		techStack: [
			"React",
			"UmiJS",
			"CASL",
			"NestJS (CQRS)",
			"Prisma",
			"PostgreSQL",
			"Redis / BullMQ",
			"Socket.IO",
			"AWS EKS",
			"CloudFront",
			"ArgoCD",
		],
		architecture: [
			{
				layer: "Enterprise Portals",
				xianxiaTitle: "Bách Gia Cửa Hiệu",
				items: [
					"React + UmiJS Enterprise ERP & CMS",
					"CASL Fine-Grained Multi-Role RBAC",
					"Real-Time Case Discussion UI",
				],
			},
			{
				layer: "CQRS & Async Engine",
				xianxiaTitle: "Nội Công Xử Lý",
				items: [
					"NestJS CQRS Domain Modules",
					"Socket.IO Live Claim Messaging",
					"BullMQ High-Volume Background Workers",
				],
			},
			{
				layer: "Big-Data Persistence",
				xianxiaTitle: "Tàng Thư Dữ Liệu",
				items: [
					"PostgreSQL + Prisma ORM (100K+ Contracts)",
					"Redis Queue & Hot Cache",
					"AWS S3 Document & Evidence Vault",
				],
			},
			{
				layer: "HA Cloud & Observability",
				xianxiaTitle: "Hộ Sơn Đại Trận",
				items: [
					"AWS EKS High-Availability Cluster",
					"CloudFront CDN · Route 53 DNS",
					"ArgoCD GitOps · AWS CloudWatch",
				],
			},
		],
	},
	{
		id: "oleqima-cto",
		name: "OLEQIMA (Duc Long Food)",
		subtitle: "OCOP 3-Star AgriTech Manufacturing, E-Commerce & Export ERP",
		period: "Co-Founder & CTO",
		role: "Co-Founder & CTO",
		teamSize: "End-to-End Tech Strategy",
		company: "OLEQIMA Venture",
		realm: "Khai Tông Lập Phái · CTO",
		domains: ["founder", "enterprise"],
		featured: true,
		isFounderVenture: true,
		scaleHighlight: "OCOP 3-Star · Retail + OEM Export",
		summary:
			"Co-founded and architected end-to-end digital infrastructure for Vietnam's OCOP 3-star specialty superfood brand (Japanese freeze-dried lucuma & produce)—unifying D2C commerce, B2B/OEM export CRM, and factory ERP.",
		highlights: [
			"Co-founded and lead complete product & technology roadmap from brand commerce to supply-chain automation.",
			"Launched high-conversion brand & e-commerce storefront (oleqima.com) serving retail consumers and international OEM / Private Label buyers.",
			"Built custom B2B/OEM Wholesale CRM (partner onboarding, wholesale quotes, export pipelines) and internal ERP (production batches, inventory, fulfillment, revenue analytics).",
		],
		techStack: [
			"System Architecture",
			"E-Commerce",
			"B2B / OEM CRM",
			"Manufacturing ERP",
			"Supply Chain",
			"Cloud Ops",
		],
		liveUrls: [{ label: "oleqima.com", url: "https://oleqima.com" }],
		architecture: [
			{
				layer: "Brand & D2C Storefront",
				xianxiaTitle: "Mặt Tiền Tông Môn",
				items: [
					"High-Conversion Brand & Commerce Portal (oleqima.com)",
					"International OEM / Private Label Showcase",
				],
			},
			{
				layer: "B2B & Wholesale CRM",
				xianxiaTitle: "Thương Hội Quản Trị",
				items: [
					"Distributor Onboarding & Tiered Pricing",
					"Wholesale Quoting & Export Deal Pipelines",
				],
			},
			{
				layer: "Internal Factory ERP",
				xianxiaTitle: "Luyện Đan Xưởng",
				items: [
					"Production Batch & Freeze-Dry Lot Tracking",
					"Inventory, Order Fulfillment & Revenue Analytics",
				],
			},
			{
				layer: "Unified Cloud Foundation",
				xianxiaTitle: "Hộ Sơn Trận",
				items: [
					"Automated CI/CD & Production Reliability",
					"Data Synchronization Across Retail & B2B",
				],
			},
		],
	},
	{
		id: "dashcam-crm",
		name: "Insurance Dashcam Booking & CRM",
		subtitle: "Nationwide Japanese Auto Installation & Dispatch Platform",
		period: "02/2025 – Present",
		role: "Tech Lead",
		teamSize: "Team of 7",
		company: "MetaGRIT Việt Nam",
		realm: "Hóa Thần · 100K+ Users",
		domains: ["enterprise"],
		featured: false,
		scaleHighlight: "100,000+ Users · 1,500+ Partner Stores",
		summary:
			"Nationwide Japanese dashcam installation booking, on-site technician dispatch, and partner-shop CRM serving over 100,000 drivers across 1,500+ partner stores.",
		highlights: [
			"Leading a 7-engineer team across customer booking portals (React/UmiJS), operator CMS, and partner CRMs (Angular, React/UmiJS).",
			"Architected high-throughput NestJS & Laravel backends backed by PostgreSQL, MySQL, and Redis across diverse vehicle model matrices.",
			"Built and operate a self-hosted Kubernetes cluster on Sakura VPS with GitOps CI/CD (Bitbucket Pipelines + ArgoCD) and Grafana Stack monitoring.",
		],
		techStack: [
			"React",
			"UmiJS",
			"Angular",
			"NestJS",
			"Laravel",
			"PostgreSQL",
			"MySQL",
			"Redis",
			"Self-Hosted K8s",
			"ArgoCD",
			"Grafana Stack",
		],
		architecture: [
			{
				layer: "Multi-Portal Experience",
				xianxiaTitle: "Đa Cổng Đạo Trường",
				items: [
					"Customer Booking Portal (React / UmiJS)",
					"Operator CMS & Dispatch Console (Angular)",
					"1,500+ Partner-Shop CRMs",
				],
			},
			{
				layer: "High-Throughput APIs",
				xianxiaTitle: "Lõi Điều Phối",
				items: [
					"NestJS & Laravel Hybrid Backends",
					"Vehicle Compatibility & Slot Scheduling Engine",
				],
			},
			{
				layer: "Polyglot Data Layer",
				xianxiaTitle: "Linh Khố",
				items: ["PostgreSQL & MySQL", "Redis Caching & Booking Locks"],
			},
			{
				layer: "Self-Hosted K8s Ops",
				xianxiaTitle: "Tự Kiến Trận Pháp",
				items: [
					"Self-Hosted Kubernetes on Sakura VPS",
					"Bitbucket Pipelines + ArgoCD GitOps",
					"Full-Stack Grafana Observability",
				],
			},
		],
	},
	{
		id: "airnix-tokyo",
		name: "Airnix Tokyo",
		subtitle: "Gym Membership, Session Booking & Biometric Workout Platform",
		period: "01/2025 – 01/2026",
		role: "Tech Lead",
		teamSize: "Team of 5",
		company: "MetaGRIT Việt Nam",
		realm: "Hóa Thần · GCP GKE",
		domains: ["healthtech-ai"],
		scaleHighlight: "Tokyo Gyms · HealthKit & Polar",
		summary:
			"Tailored biometric & 3D workout platform for Airnix fitness clubs in Tokyo—combining wearable heart-rate telemetry, session booking, and membership operations on GCP GKE.",
		highlights: [
			"Customized FitSync's biometric/3D engine into Flutter member apps, NestJS + PostgreSQL APIs, and an Angular gym operations CMS.",
			"Integrated Apple HealthKit and Polar wearable heart-rate sensors for real-time synced training sessions.",
			"Operated cloud-native GCP GKE infrastructure with Cloud DNS, Cloud Storage, Artifact Registry, ArgoCD GitOps, and Grafana Stack.",
		],
		techStack: [
			"Flutter",
			"Angular",
			"NestJS",
			"PostgreSQL",
			"HealthKit",
			"Polar BLE",
			"GCP GKE",
			"ArgoCD",
			"Grafana",
		],
		architecture: [
			{
				layer: "Wearables & Member App",
				xianxiaTitle: "Linh Khí Cảm Biến",
				items: [
					"Flutter App (HealthKit + Polar Sensor Sync)",
					"Angular Gym Management & Booking CMS",
				],
			},
			{
				layer: "Workout & Booking Services",
				xianxiaTitle: "Nội Công Tâm Pháp",
				items: ["NestJS REST & Biometric Ingestion APIs", "Session & Membership Engine"],
			},
			{
				layer: "Storage & Registry",
				xianxiaTitle: "Linh Khố",
				items: ["PostgreSQL", "GCP Cloud Storage Bucket & Artifact Registry"],
			},
			{
				layer: "GCP Kubernetes Ops",
				xianxiaTitle: "Thiên Vân Trận",
				items: ["GCP GKE · Cloud DNS", "Bitbucket + ArgoCD GitOps · Grafana Stack"],
			},
		],
	},
	{
		id: "fitsync-3d",
		name: "FitSync 3D HealthTech",
		subtitle: "Smart Fitness, 3D Body Scan & Multi-Wearable Tracking Platform",
		period: "02/2023 – 08/2024",
		role: "Senior Full-Stack Engineer",
		teamSize: "Team of 5",
		company: "MetaGRIT · AIRSTAGE",
		realm: "Nguyên Anh · 3D & Health",
		domains: ["healthtech-ai"],
		scaleHighlight: "3D Body Scan · Apple / Android / Polar",
		summary:
			"Smart wellness platform uniting on-app 3D body composition scanning, multi-wearable biometric analytics, custom workout builders, and gamified point/voucher missions.",
		highlights: [
			"Built Flutter biometric pipelines syncing steps, calories, heart rate, and weight across Apple HealthKit, Android Health Connect, Polar wearables, and smartwatches.",
			"Integrated on-app 3D body scan composition visualization alongside custom workout builders and reward missions.",
			"Engineered NestJS + PostgreSQL backend & Angular CMS deployed on GCP GKE with ArgoCD GitOps and Grafana monitoring.",
		],
		techStack: [
			"Flutter",
			"Angular",
			"NestJS",
			"PostgreSQL",
			"3D Body Scan",
			"HealthKit",
			"Health Connect",
			"Polar",
			"GCP GKE",
			"ArgoCD",
		],
		architecture: [
			{
				layer: "Biometric & 3D Mobile",
				xianxiaTitle: "Pháp Nhãn 3D",
				items: [
					"Flutter App with On-App 3D Body Scan",
					"Apple HealthKit · Android Health Connect · Polar",
				],
			},
			{
				layer: "Analytics & Missions Core",
				xianxiaTitle: "Lõi Chuyển Hóa",
				items: ["NestJS Biometric & Gamification APIs", "Angular Admin & Voucher CMS"],
			},
			{
				layer: "Cloud Persistence",
				xianxiaTitle: "Linh Khố",
				items: ["PostgreSQL Time-Series Metrics", "GCP Cloud Storage (3D Mesh Assets)"],
			},
			{
				layer: "GitOps Infrastructure",
				xianxiaTitle: "Hộ Sơn Trận",
				items: ["GCP GKE · Cloud DNS · Artifact Registry", "Bitbucket + ArgoCD · Grafana"],
			},
		],
	},
	{
		id: "japan-ai-ocr",
		name: "Enterprise Document Digitization & AI-OCR",
		subtitle: "Japan DX Automated Invoice & Accounting Pipeline",
		period: "02/2023 – 08/2024",
		role: "Senior Full-Stack Engineer",
		teamSize: "Team of 4",
		company: "MetaGRIT · AIRSTAGE",
		realm: "Nguyên Anh · Japan DX",
		domains: ["healthtech-ai", "enterprise"],
		scaleHighlight: "Japan DX · Automated E-Invoice OCR",
		summary:
			"End-to-end Japan DX platform digitizing high-volume paper invoices and corporate documents through mobile capture, automated OCR extraction pipelines, and accounting reconciliation CMS.",
		highlights: [
			"Built Flutter mobile document capture, NestJS + MariaDB OCR extraction pipelines, and Angular accounting reconciliation & e-invoice export CMS.",
			"Automated CI/CD via Bitbucket Pipelines deploying containerized Docker / Docker Compose & Nginx workloads on AWS EC2 (Ubuntu Linux).",
			"Instrumented full-stack operational visibility using Grafana Stack.",
		],
		techStack: [
			"Flutter",
			"Angular",
			"NestJS",
			"MariaDB",
			"AI-OCR",
			"AWS EC2",
			"Docker Compose",
			"Nginx",
			"Grafana Stack",
		],
		architecture: [
			{
				layer: "Capture & Accounting UI",
				xianxiaTitle: "Thu Thập & Kiểm Toán",
				items: ["Flutter Mobile Invoice Capture", "Angular Reconciliation & Audit CMS"],
			},
			{
				layer: "AI-OCR Pipeline",
				xianxiaTitle: "Luyện Văn Trận",
				items: ["NestJS OCR Orchestration API", "Automated E-Invoice Export Engine"],
			},
			{
				layer: "Storage",
				xianxiaTitle: "Linh Khố",
				items: ["MariaDB Structured Ledger", "Encrypted Document Archive"],
			},
			{
				layer: "AWS Container Ops",
				xianxiaTitle: "Hộ Sơn Trận",
				items: ["AWS EC2 (Ubuntu) · Docker Compose · Nginx", "Bitbucket Pipelines · Grafana Stack"],
			},
		],
	},
	{
		id: "pinbus-iot",
		name: "Pinbus — Nationwide O2O IoT Power-Bank Network",
		subtitle: "Real-Time 4G IoT Telemetry & Multi-Gateway FinTech Ecosystem",
		period: "06/2022 – 02/2023",
		role: "Senior Full-Stack Engineer · Core Team",
		teamSize: "Team of 8",
		company: "Pinbus (Five Rings JSC)",
		realm: "Kim Đan · IoT & FinTech",
		domains: ["iot-fintech"],
		scaleHighlight: "Nationwide 4G IoT · 5+ Payment Gateways",
		summary:
			'Nationwide "rent-anywhere, return-anywhere" smart battery-sharing network orchestrating real-time 4G IoT cabinets, instant QR web rentals, and multi-gateway instant deposit refunds.',
		highlights: [
			"Engineered Java Spring Boot core platform on AWS EKS orchestrating real-time 4G IoT cabinet telemetry via MQTT, async queues via RabbitMQ, and Redis caching.",
			"Built rental flows & multi-gateway payments (ZaloPay, VNPay, MoMo, Banking, Visa/MasterCard) plus a zero-install Vue.js Instant-Rental WebApp.",
			"Delivered Angular Operations & Partner Portal (revenue sharing, cabinet audit) and React.js Field-Engineering App.",
		],
		techStack: [
			"Java Spring Boot",
			"MQTT",
			"RabbitMQ",
			"Redis",
			"Vue.js",
			"Angular",
			"React.js",
			"AWS EKS",
			"Grafana",
			"ZaloPay / VNPay / MoMo",
		],
		liveUrls: [{ label: "pinbus.vn", url: "https://pinbus.vn" }],
		architecture: [
			{
				layer: "Rider & Fleet Apps",
				xianxiaTitle: "Tứ Phương Ứng Dụng",
				items: [
					"Pinbus Main App & Zero-Install Vue.js QR WebApp",
					"Angular Operations & Partner Revenue Portal",
					"React.js Field-Engineering Hardware App",
				],
			},
			{
				layer: "IoT & Payment Core",
				xianxiaTitle: "Lôi Mạch Điều Khiển",
				items: [
					"Java Spring Boot Core Microservices",
					"MQTT Real-Time 4G Cabinet Telemetry",
					"ZaloPay · VNPay · MoMo · Visa/MasterCard",
				],
			},
			{
				layer: "Messaging & Cache",
				xianxiaTitle: "Truyền Âm & Linh Khố",
				items: ["RabbitMQ Async Ejection Queues", "Redis High-Speed State Cache"],
			},
			{
				layer: "Cloud Infrastructure",
				xianxiaTitle: "Hộ Sơn Trận",
				items: ["AWS EKS Production Cluster", "Grafana Real-Time Telemetry Alerts"],
			},
		],
	},
	{
		id: "jp-k8s-suite",
		name: "Japanese Web Suite on K8s & Enterprise Foundations",
		subtitle: "Multi-Site K8s Hosting (4 Live JP Sites) · Torenta · Zeitgypsum · Odoo ERP",
		period: "01/2020 – Present",
		role: "Tech Lead → Full-Stack Engineer",
		teamSize: "Teams of 3–6",
		company: "MetaGRIT · INOTEK · B2B ERP",
		realm: "Trúc Cơ → Hóa Thần",
		domains: ["enterprise"],
		scaleHighlight: "4 Live JP Sites · Multi-Industry Commerce & ERP",
		summary:
			"Containerized zero-downtime Kubernetes multi-site suite for Japanese hospitality, martial arts & corporate clients, paired with foundational B2B/B2C commerce & custom Odoo ERP systems.",
		highlights: [
			"Delivered & operate 4 live Japanese client platforms (agoodday.me, tsukamoto-dojo.jp, shimamoto.works, raker.jp) on self-hosted Kubernetes with Bitbucket CI/CD & ArgoCD GitOps.",
			"Built Torenta (Japan multi-industry recruitment marketplace) and Zeitgypsum (B2B/B2C building materials commerce with QR & vouchers) using Laravel, Flutter, Ionic & Angular.",
			"Developed custom Python/Odoo ERP modules (Sales, Inventory, multi-step approvals, QWeb PDF & XLSX financial reporting engines) backed by tuned PostgreSQL queries.",
		],
		techStack: [
			"Kubernetes",
			"ArgoCD",
			"Laravel",
			"Flutter",
			"Angular",
			"Ionic",
			"Python / Odoo",
			"WordPress",
			"PostgreSQL",
			"MySQL",
		],
		liveUrls: [
			{ label: "agoodday.me", url: "https://agoodday.me" },
			{ label: "tsukamoto-dojo.jp", url: "https://tsukamoto-dojo.jp" },
			{ label: "shimamoto.works", url: "https://shimamoto.works" },
			{ label: "raker.jp", url: "https://raker.jp" },
		],
		architecture: [
			{
				layer: "Live Web & Mobile Suites",
				xianxiaTitle: "Bách Hoa Cổng Thông Tin",
				items: [
					"4 Live Japanese Client Platforms on K8s",
					"Torenta Recruitment & Zeitgypsum B2B/B2C Apps",
				],
			},
			{
				layer: "ERP & Commerce Engines",
				xianxiaTitle: "Nội Công Nghiệp Vụ",
				items: [
					"Laravel & WordPress Containerized Services",
					"Python Odoo ORM, ACL Rules & QWeb Reporting",
				],
			},
			{
				layer: "Databases",
				xianxiaTitle: "Linh Khố",
				items: ["Tuned PostgreSQL & MySQL Instances"],
			},
			{
				layer: "Zero-Downtime GitOps",
				xianxiaTitle: "Hộ Sơn Trận",
				items: ["Internal Self-Hosted K8s Cluster", "Bitbucket CI/CD + ArgoCD GitOps"],
			},
		],
	},
];

export const CAREER_TIMELINE: CareerStage[] = [
	{
		id: "metagrit-manager",
		realm: "Hóa Thần",
		realmKanji: "化神",
		period: "08/2024 – Present",
		company: "METAGRIT VIỆT NAM · OLEQIMA",
		companySubtitle: "Japanese Enterprise Software & AgriTech Venture",
		role: "Technical Manager & Tech Lead · Co-Founder & CTO",
		location: "Ho Chi Minh City",
		current: true,
		summary:
			"Promoted to Technical Manager & Tech Lead leading multiple 5–9 engineer squads across Web3, Automotive Enterprise ERP, Nationwide CRM, and Tokyo HealthTech—while co-founding & scaling OLEQIMA as CTO.",
		achievements: [
			"VitaChain (Team of 8): Multi-chain Web3 HealthTech across Ethereum, Solana & Polygon on AWS EKS + ArgoCD.",
			"Used-Car Warranty Claim ERP (Team of 9): Big-data automotive claims serving ~1,500 Japanese automaker stores via NestJS CQRS & Socket.IO.",
			"Dashcam Booking & CRM (Team of 7): 100,000+ users across 1,500+ partner stores on Self-Hosted Kubernetes (Sakura VPS) + Grafana.",
			"Airnix Tokyo (Team of 5) & 4 Live JP Sites on K8s (agoodday.me, tsukamoto-dojo.jp, shimamoto.works, raker.jp).",
			"Co-Founder & CTO at OLEQIMA (oleqima.com): Unified OCOP 3-Star e-commerce, B2B/OEM export CRM, and factory supply-chain ERP.",
		],
		stack: [
			"AWS EKS",
			"GCP GKE",
			"Kubernetes",
			"ArgoCD",
			"React / UmiJS",
			"NestJS CQRS",
			"Java Spring Boot",
			"Flutter",
			"Web3 (ETH/SOL/POL)",
		],
	},
	{
		id: "metagrit-senior",
		realm: "Nguyên Anh",
		realmKanji: "元嬰",
		period: "02/2023 – 08/2024",
		company: "METAGRIT VIỆT NAM · AIRSTAGE CO., LTD.",
		companySubtitle: "Japan DX & Smart HealthTech",
		role: "Senior Full-Stack Engineer",
		location: "Ho Chi Minh City",
		summary:
			"Delivered flagship Japan DX AI-OCR document digitization and FitSync 3D biometric health platforms with automated Docker & GCP GKE GitOps pipelines.",
		achievements: [
			"AI-OCR Platform (Team of 4): Flutter capture, NestJS + MariaDB OCR pipelines, Angular accounting CMS on AWS EC2 + Docker + Grafana.",
			"FitSync 3D HealthTech (Team of 5): Apple HealthKit, Android Health Connect, Polar wearables & on-app 3D body scan on GCP GKE + ArgoCD.",
		],
		stack: [
			"Flutter",
			"Angular",
			"NestJS",
			"PostgreSQL",
			"MariaDB",
			"3D Scan",
			"AI-OCR",
			"GCP GKE",
			"AWS EC2",
		],
	},
	{
		id: "pinbus",
		realm: "Kim Đan",
		realmKanji: "金丹",
		period: "06/2022 – 02/2023",
		company: "Pinbus (Five Rings JSC)",
		companySubtitle: "Nationwide O2O IoT Power-Bank Network (pinbus.vn)",
		role: "Senior Full-Stack Engineer · Core Product Team",
		location: "Ho Chi Minh City",
		summary:
			"Engineered the real-time 4G IoT charging core, multi-gateway payment settlements, and operations fleet portals for a nationwide battery-sharing network.",
		achievements: [
			"Java Spring Boot core on AWS EKS orchestrating 4G IoT cabinet telemetry via MQTT, RabbitMQ async queues, and Redis caching.",
			"Integrated ZaloPay, VNPay, MoMo, Banking & Visa/MasterCard with instant deposit refunds + Vue.js zero-install QR WebApp.",
			"Shipped Angular Operations/Partner Portal and React.js Field-Engineering Hardware App.",
		],
		stack: [
			"Java Spring Boot",
			"MQTT",
			"RabbitMQ",
			"Redis",
			"Vue.js",
			"Angular",
			"React",
			"AWS EKS",
			"FinTech Payments",
		],
	},
	{
		id: "inotek",
		realm: "Trúc Cơ",
		realmKanji: "築基",
		period: "07/2021 – 06/2022",
		company: "INOTEK Corp",
		companySubtitle: "Japan & Vietnam Software Outsourcing",
		role: "Middle Full-Stack Engineer",
		location: "Ho Chi Minh City",
		summary:
			"Built multi-platform web, mobile, and multi-role CMS products for Japanese recruitment and B2B/B2C building-materials manufacturers.",
		achievements: [
			"Torenta: Multi-industry Japan recruitment marketplace (Laravel, Angular, Ionic) connecting hiring enterprises & candidates end-to-end.",
			"Zeitgypsum: B2B bulk procurement, B2C commerce, QR tracking & voucher platform (Laravel, Flutter, Angular).",
		],
		stack: ["Laravel", "Angular", "Flutter", "Ionic", "Multi-Role CMS", "QR Commerce"],
	},
	{
		id: "b2b-odoo",
		realm: "Luyện Khí",
		realmKanji: "煉氣",
		period: "01/2020 – 07/2021",
		company: "B2B Company",
		companySubtitle: "Enterprise ERP Solutions",
		role: "Junior Full-Stack Engineer",
		location: "Ho Chi Minh City",
		summary:
			"Laid deep enterprise ERP foundations by engineering custom Python/Odoo modules and tuned PostgreSQL financial reporting engines.",
		achievements: [
			"Extended Odoo Sales, Inventory & Operations workflows with multi-step approvals, ACL/record rules, and REST integrations.",
			"Built automated QWeb PDF & XLSX management reporting backed by optimized PostgreSQL queries.",
		],
		stack: ["Python", "Odoo ERP", "PostgreSQL", "JavaScript", "QWeb PDF/XLSX"],
	},
];

export const SKILL_PILLARS: SkillPillar[] = [
	{
		id: "frontend-mobile",
		xianxiaName: "Ngự Kiếm Chi Thuật",
		title: "Frontend & Mobile",
		subtitle: "Multi-platform web & native apps",
		icon: "material-symbols:devices-outline-rounded",
		skills: [
			"React",
			"Next.js",
			"UmiJS",
			"Angular / SSR",
			"Vue / Nuxt",
			"TypeScript",
			"Tailwind CSS",
			"Flutter",
			"React Native",
			"Astro",
			"Svelte",
		],
	},
	{
		id: "backend-systems",
		xianxiaName: "Nội Công Tâm Pháp",
		title: "Backend & Systems",
		subtitle: "High-throughput & systems languages",
		icon: "material-symbols:terminal-rounded",
		skills: [
			"NestJS / Node.js",
			"Java / Spring Boot",
			"Go",
			"Rust (Actix · Axum · Tokio)",
			"Python / Odoo",
			"Laravel",
			"REST / WebSockets",
			"CQRS / Socket.IO",
		],
	},
	{
		id: "cloud-devops",
		xianxiaName: "Hộ Sơn Trận Pháp",
		title: "Multi-Cloud K8s & GitOps",
		subtitle: "Production cloud ops & observability",
		icon: "material-symbols:cloud-done-outline-rounded",
		skills: [
			"AWS (EKS · EC2 · CloudFront · Route 53)",
			"GCP (GKE · DNS · Storage)",
			"Azure",
			"Kubernetes",
			"Docker",
			"ArgoCD (GitOps)",
			"Bitbucket CI",
			"Jenkins",
			"Grafana Stack",
			"CloudWatch",
			"ELK Stack",
			"Linux / Nginx",
			"MQTT / RabbitMQ",
		],
	},
	{
		id: "data-ai-web3",
		xianxiaName: "Linh Khố · Đan Đạo · Linh Khế",
		title: "Data, AI & Multi-Chain Web3",
		subtitle: "Distributed data, GenAI & smart contracts",
		icon: "material-symbols:hub-outline-rounded",
		skills: [
			"PostgreSQL",
			"MySQL / MariaDB",
			"MongoDB",
			"Redis / BullMQ",
			"Web3 (ETH · Solana · Polygon)",
			"GenAI / ML",
			"AI-OCR",
		],
	},
	{
		id: "architecture-leadership",
		xianxiaName: "Tông Sư Đạo Pháp",
		title: "Architecture & Leadership",
		subtitle: "Scaling teams & mission-critical systems",
		icon: "material-symbols:architecture-rounded",
		skills: [
			"Software Architecture",
			"Distributed Systems",
			"Enterprise ERP & CRM",
			"Tech Management",
			"Agile / Scrum",
			"Japanese Enterprise QA",
		],
	},
];

export const CREDENTIALS: CredentialItem[] = [
	{
		id: "fe-japan",
		title: "Fundamental Information Technology Engineer (FE)",
		subtitle: "基本情報技術者 · IPA Japan National IT Credential",
		badge: "IPA Japan",
		details:
			"National Japanese IT engineering certification validating deep fundamentals in computer science, algorithms, networks, security, and enterprise system design.",
		icon: "material-symbols:verified-outline-rounded",
	},
	{
		id: "arctic-vault",
		title: "GitHub Arctic Code Vault Contributor",
		subtitle: "50+ Open-Source Repositories Preserved",
		badge: "Open Source",
		details:
			"Recognized by GitHub for contributing open-source code archived in the Svalbard Arctic World Archive for future generations.",
		icon: "material-symbols:ac-unit-rounded",
	},
	{
		id: "hoa-sen-bs",
		title: "B.S. in Information Technology",
		subtitle: "Hoa Sen University · 08/2018 – 08/2022 · GPA 3.2 / 4.0",
		badge: "GPA 3.2 / 4.0",
		details:
			"ITSS Web Mentor & core member of Developer Student Clubs (@DSC-HSU). Languages: Vietnamese (Native), English (Professional).",
		icon: "material-symbols:school-outline-rounded",
	},
];
