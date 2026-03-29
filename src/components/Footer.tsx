import Link from "next/link";
import styles from "./Footer.module.css";
import { Camera, Book, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>MEHNIKAH</h2>
            <p className={styles.tagline}>Guratan memori antara dua hati</p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}><Camera size={20} /></a>
              <a href="#" className={styles.socialLink}><Book size={20} /></a>
              <a href="#" className={styles.socialLink}><Mail size={20} /></a>
            </div>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.heading}>Explore</h3>
            <ul className={styles.links}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/package">Package</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.heading}>Services</h3>
            <ul className={styles.links}>
              <li>Pre-Wedding</li>
              <li>Wedding Day</li>
              <li>Engagement</li>
              <li>Family Portrait</li>
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.heading}>Legal</h3>
            <ul className={styles.links}>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} MEHNIKAH. All rights reserved.</p>
          <div className={styles.contactInfo}>
            <span className={styles.infoItem}><Phone size={14} /> +601137402668</span>
            <span className={styles.infoItem}><Mail size={14} /> hello@mehnikah.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
