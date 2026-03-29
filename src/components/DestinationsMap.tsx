"use client";

import { motion } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import styles from "./DestinationsMap.module.css";
import SplitText from "./SplitText";

const destinations = [
  { id: 1, name: "Kuala Lumpur", x: "42%", y: "65%" },
  { id: 2, name: "Penang", x: "28%", y: "30%" },
  { id: 3, name: "Melaka", x: "48%", y: "78%" },
  { id: 4, name: "Langkawi", x: "22%", y: "15%" },
  { id: 5, name: "Johor Bahru", x: "58%", y: "88%" },
];

export default function DestinationsMap() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <span className={styles.subtitle}>WHERE WE'VE BEEN</span>
            <SplitText className={styles.title} type="words">Storytelling Without Borders</SplitText>
            <p className={styles.description}>
              From the bustling streets of Kuala Lumpur to the serene beaches of Langkawi, 
              we've traveled across the nation to capture love in its most authentic form. 
              No distance is too far for a beautiful story.
            </p>
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Weddings Shot</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>12</span>
                <span className={styles.statLabel}>Cities Visited</span>
              </div>
            </div>
          </div>

          <div className={styles.mapWrapper}>
            <div className={styles.mapContainer}>
              {/* Simplified Malaysia SVG Map */}
              <svg viewBox="0 0 400 300" className={styles.mapSvg}>
                <path 
                  d="M100 50 L120 40 L150 45 L180 30 L210 50 L230 80 L220 120 L200 150 L180 180 L140 200 L110 180 L80 150 L70 110 L85 80 Z" 
                  className={styles.mapPath}
                  fill="rgba(163, 145, 113, 0.1)"
                  stroke="var(--accent)"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                />
                <circle cx="200" cy="150" r="100" fill="none" stroke="rgba(163, 145, 113, 0.05)" strokeWidth="1" />
              </svg>

              {destinations.map((dest, i) => (
                <motion.div
                  key={dest.id}
                  className={styles.marker}
                  style={{ left: dest.x, top: dest.y }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, type: "spring" }}
                >
                  <div className={styles.markerPin}>
                    <Heart size={14} fill="currentColor" />
                  </div>
                  <div className={styles.markerLabel}>{dest.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
