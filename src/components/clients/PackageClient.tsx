"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import styles from "@/app/package/package.module.css";

interface PackageType {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight: boolean;
}

interface PackageClientProps {
  packages: PackageType[];
}

export default function PackageClient({ packages }: PackageClientProps) {
  return (
    <>
      <Navbar />
      
      <section className={styles.header}>
        <div className="container">
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Investment
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Preserving your legacy is an investment in your memories.
          </motion.p>
        </div>
      </section>

      <section className={styles.packageSection}>
        <div className="container">
          <div className={styles.grid}>
            {packages.map((pkg, index) => (
              <motion.div 
                key={pkg.name}
                className={`${styles.card} ${pkg.highlight ? styles.highlighted : ""}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {pkg.highlight && <div className={styles.badge}>Most Devoted</div>}
                <h3 className={styles.packageName}>{pkg.name}</h3>
                <div className={styles.price}>{pkg.price}</div>
                <p className={styles.description}>{pkg.description}</p>
                <ul className={styles.features}>
                  {pkg.features.map(feat => (
                    <li key={feat}>
                      <Check size={16} className={styles.check} /> {feat}
                    </li>
                  ))}
                </ul>
                <a 
                  href={`https://wa.me/601137402668?text=Hi, I'm interested in the ${pkg.name} package.`}
                  target="_blank"
                  className={styles.bookBtn}
                >
                  Book this Package
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCTA />
      <Footer />
    </>
  );
}
