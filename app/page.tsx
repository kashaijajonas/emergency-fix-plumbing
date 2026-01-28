import data from '@/lib/data.json';
import Link from 'next/link';
import { FaPhoneAlt, FaTools, FaWrench, FaShower, FaTint } from 'react-icons/fa';
import styles from './page.module.css';

// Helper to get icon component (naive mapping)
const getIcon = (iconName: string | null) => {
    switch (iconName) {
        case 'repair': return <FaWrench />;
        case 'install': return <FaTools />;
        case 'drain': return <FaTint />;
        case 'shower': return <FaShower />;
        default: return <FaTools />;
    }
};

export default async function Home() {
    const services = data.services;
    const feeds = data.feeds.slice(0, 3);

    return (
        <main className={styles.main}>
            {/* Navbar */}
            <nav className={styles.navbar}>
                <div className="container">
                    <h1 className={styles.logo}>Emergency<span className={styles.accent}>Fix</span><span className={styles.logo}>Plumbing</span></h1>
                    <a href="tel:(844)212-9174" className="btn-primary">
                        <FaPhoneAlt /> Call Now
                    </a>
                </div>
            </nav>

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>Professional Plumbing Services <br /> <span>When You Need It Most</span></h1>
                        <p className={styles.heroSubtitle}>
                            Emergency Services, Installation, Repair & Maintenance, Drain Cleaning, and Replacement.
                            We connect you with top-rated experts instantly.
                        </p>
                        <div className={styles.heroButtons}>
                            <a href="tel:(844)212-9174" className={`${styles.ctaButton} btn-primary`}>
                                <FaPhoneAlt /> Call For Service
                            </a>
                            <a href="#services" className={styles.secondaryButton}>
                                View Services
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className={styles.servicesSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Our Services</h2>
                    <div className={styles.grid}>
                        {services.length > 0 ? services.map((service: any) => (
                            <div key={service.id} className={styles.card}>
                                <div className={styles.iconWrapper}>{getIcon(service.icon)}</div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        )) : (
                            <div className={styles.emptyState}>
                                <p>No services listed yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Feeds Section (e.g. Tips/Updates) */}
            {feeds.length > 0 && (
                <section className={styles.feedsSection}>
                    <div className="container">
                        <h2 className={styles.sectionTitle}>Disclaimer</h2>
                        <div className={styles.feedGrid}>
                            {feeds.map((feed: any) => (
                                <div key={feed.id} className={styles.feedCard}>
                                    {/* <span className={styles.tag}>{feed.type}</span> */}
                                    <span className={styles.tag}>Please Note that</span>
                                    {/* <p>{feed.content}</p> */}
                                    <p>emergencyfixplumbing.com is a free service to assist homeowners in connecting with local service providers.
                                        All contractors/providers are independent and this site does not warrant or guarantee any work performed.
                                        It is the responsibility of the homeowner to verify that the hired contractor furnishes the necessary license
                                        and insurance required for the work being performed. All persons depicted in a photo or video are actors or
                                        models and not contractors listed on this site.
                                    </p>
                                    {/* <small>{new Date(feed.createdAt).toLocaleDateString()}</small> */}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <footer className={styles.footer}>
                <div className="container">
                    <p>www.emergencyfixplumbing.com</p>
                </div>
            </footer>
        </main>
    );
}
