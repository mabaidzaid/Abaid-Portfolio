import type { Metadata } from 'next';
import './globals.css';
const siteUrl = 'https://abaidullah-zaid-portfolio.mabaidullahzaid.chatgpt.site';
const description = 'Portfolio of Abaidullah Zaid, a Front-End and WordPress Developer focused on responsive websites, React.js, Laravel, AI-powered web experiences, QA, and performance.';
export const metadata: Metadata = {
 metadataBase: new URL(siteUrl), title: 'Abaidullah Zaid | Front-End & WordPress Developer', description,
 icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
 openGraph: { type: 'website', title: 'Abaidullah Zaid | Front-End & WordPress Developer', description, url: siteUrl, siteName: 'Abaidullah Zaid' },
 twitter: { card: 'summary', title: 'Abaidullah Zaid | Developer Portfolio', description },
 alternates: { canonical: siteUrl },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 const schema = { '@context':'https://schema.org', '@graph':[
 { '@type':'Person', '@id':siteUrl+'/#person', name:'Abaidullah Zaid', jobTitle:'Front-End & WordPress Developer', url:siteUrl, email:'mailto:mabaidullahzaid@gmail.com', sameAs:['https://github.com/mabaidzaid','https://www.linkedin.com/in/m-abaidullah-zaid786'], address:{'@type':'PostalAddress',addressLocality:'Lahore',addressCountry:'PK'} },
 { '@type':'WebSite', name:'Abaidullah Zaid | Developer Portfolio', url:siteUrl, author:{'@id':siteUrl+'/#person'} }
 ]};
 return <html lang="en" className="dark"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500&display=swap" rel="stylesheet"/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>{children}</body></html>;
}
