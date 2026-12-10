import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Alan Nguyen",
	subtitle: "Thủy Mặc · IT Tu Tiên",
	lang: "en", // Language code, e.g. 'en', 'vi', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 210, // Mist Slate Blue (Lam Sương Khói) — Thủy Mặc Huyền Nguyệt
		fixed: false, // Allow visitors to adjust spirit hue
	},
	banner: {
		enable: true,
		src: "assets/images/banner-xianxia.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		// {
		//   src: '/favicon/icon.png',    // Path of the favicon, relative to the /public directory
		//   theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
		//   sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		// }
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		{
			name: "Portfolio",
			url: "/portfolio/",
		},
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/nguyenbinhanltv", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar-xianxia.jpg", // Relative to the /src directory. Swap to 'assets/images/avatar-obsidian.jpg' for Option 2
	name: "Alan Nguyen",
	realm: "Hóa Thần · Tech Manager & CTO",
	badges: ["FE Japan", "Multi-Cloud K8s", "Web3 · AI"],
	bio: "Technical Manager, Tech Lead & Co-Founder/CTO (6+ YOE) — 100K+ users · 1,500+ enterprise stores.",
	location: "Ho Chi Minh City, Vietnam",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/nguyenbinhanltv",
		},
		{
			name: "LinkedIn",
			icon: "fa6-brands:linkedin-in",
			url: "https://linkedin.com/in/an-nguyen-techm",
		},
		{
			name: "Resume",
			icon: "fa6-solid:scroll",
			url: "https://registry.jsonresume.org/nguyenbinhanltv",
		},
		{
			name: "Email",
			icon: "fa6-solid:envelope",
			url: "mailto:nguyenbinhanltv@gmail.com",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
