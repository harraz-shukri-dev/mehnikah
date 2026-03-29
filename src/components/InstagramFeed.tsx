"use client";

import Image from "next/image";
import { Camera, Heart, MessageCircle } from "lucide-react";
import styles from "./InstagramFeed.module.css";
import { motion } from "framer-motion";

const igPhotos = [
  { id: 1, src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400", likes: "1.2k", comments: "45" },
  { id: 2, src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400", likes: "892", comments: "12" },
  { id: 3, src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=400", likes: "2.5k", comments: "128" },
  { id: 4, src: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=400", likes: "1.1k", comments: "36" },
];

export default function InstagramFeed() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <Camera size={24} className={styles.icon} />
            <h2 className={styles.title}>Live from Instagram</h2>
          </div>
          <a href="https://instagram.com/mehnikah.co" target="_blank" className={styles.followBtn}>
            Follow @mehnikah.co
          </a>
        </div>

        <div className={styles.grid}>
          {igPhotos.map((photo, index) => (
            <motion.a
              key={photo.id}
              href="https://instagram.com/mehnikah.co"
              target="_blank"
              className={styles.photoCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Image 
                src={photo.src}
                alt="Instagram Photo"
                width={400}
                height={400}
                sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className={styles.image}
              />
              <div className={styles.overlay}>
                <div className={styles.stats}>
                  <span className={styles.stat}><Heart size={16} fill="currentColor" /> {photo.likes}</span>
                  <span className={styles.stat}><MessageCircle size={16} fill="currentColor" /> {photo.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
