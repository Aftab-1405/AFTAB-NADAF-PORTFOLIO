import type { Metadata } from "next";

export const siteConfig = {
  name: "Aftab Nadaf",
  description:
    "Aftab Nadaf — SDET & Automation Engineer with 2 years of experience building Selenium-Python frameworks, automating REST API test suites, and delivering E2E quality for banking platforms. Cut regression time 60% via parallel execution.",
  url: "https://aftab-nadaf-portfolio-8dxx.vercel.app",
  ogImage: "/og-image.png",
  creator: "Aftab Nadaf",
  authors: [
    {
      name: "Aftab Nadaf",
      url: "https://aftab-nadaf-portfolio-8dxx.vercel.app",
    },
  ],
  keywords: [
    "SDET",
    "automation tester",
    "QA engineer",
    "Selenium",
    "pytest",
    "Playwright",
    "Python",
    "Java",
    "API testing",
    "REST API testing",
    "test automation",
    "software testing",
    "Page Object Model",
    "POM",
    "regression testing",
    "UAT",
    "Postman",
    "Jira",
    "portfolio",
    "Aftab Nadaf",
  ],
} as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title ?? siteConfig.name,
        },
      ],
    },
    twitter: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      images: [ogImage],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
