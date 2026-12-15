import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://nimatharchen.edu.bt';
const pageTitle = 'Nima Tharchen – Academic Portfolio & Educator';
const pageDescription =
  'Academic portfolio of Nima Tharchen, Lecturer at Samtse College of Education, Bhutan, featuring 11+ years in secondary education and teacher education.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    'Nima Tharchen',
    'Samtse College of Education',
    'Lecturer',
    'Bhutan Educator',
    'B.Ed. Arts',
    'Academic Portfolio',
    'Teacher Education',
  ],
  authors: [{ name: 'Nima Tharchen' }],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: 'profile',
    siteName: 'Nima Tharchen',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Nima Tharchen',
    jobTitle: 'Lecturer',
    worksFor: {
      '@type': 'EducationalOrganization',
      name: 'Samtse College of Education',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Samtse',
        addressCountry: 'BT',
      },
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Yonphula College',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Paro College of Education',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Yangchenphug Higher Secondary School',
      },
    ],
    description: pageDescription,
  };

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-[#F9F7F2] text-[#1A211D] font-sans antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
