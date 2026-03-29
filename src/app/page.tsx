"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import styles from "./page.module.css";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Heart, Sparkles } from "lucide-react";
import SplitText from "@/components/SplitText";
import HandDrawnIcons from "@/components/HandDrawnIcons";
import dynamic from "next/dynamic";

const ReactCompareSlider = dynamic(() => import("react-compare-slider").then(mod => mod.ReactCompareSlider), { ssr: false });
const ReactCompareSliderImage = dynamic(() => import("react-compare-slider").then(mod => mod.ReactCompareSliderImage), { ssr: false });

export default function Home() {
  const niches = [
    {
      title: "Pre-Wedding",
      description: "Capturing the anticipation and romance before your big day.",
      icon: <Heart size={32} />,
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Wedding Day",
      description: "Documenting every fleeting moment of your sacred union.",
      icon: <Camera size={32} />,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Engagement",
      description: "The beginning of your forever, preserved in light.",
      icon: <Sparkles size={32} />,
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <Image 
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1920"
          alt="Wedding Photography"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroContent}>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles.heroSubtitle}
          >
            MEHNIKAH PHOTOGRAPHY
          </motion.p>
          <HandDrawnIcons type="heart" className={styles.heroHeart} />
          <div className={styles.heroTitleWrapper}>
            <SplitText className={styles.heroTitle} delay={0.2}>
              Guratan Memori
            </SplitText>
            <SplitText className={styles.heroTitleSub} delay={0.5}>
              antara dua hati
            </SplitText>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={styles.heroActions}
          >
            <Link href="/portfolio" className={styles.primaryBtn}>
              Explore Portfolio
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services/Niche Section */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>WHAT WE DO</span>
            <SplitText className={styles.sectionTitle} type="words">Our Specialization</SplitText>
            <HandDrawnIcons type="camera" className={styles.sectionIcon} />
          </div>
          
          <div className={styles.nicheGrid}>
            {niches.map((niche, index) => (
              <motion.div 
                key={niche.title}
                className={styles.nicheCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className={styles.nicheImageWrapper}>
                  <Image 
                    src={niche.image}
                    alt={niche.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.nicheImage}
                    loading="lazy"
                  />
                </div>
                <div className={styles.nicheContent}>
                  <div className={styles.nicheIcon}>{niche.icon}</div>
                  <h3 className={styles.nicheTitle}>{niche.title}</h3>
                  <p className={styles.nicheDescription}>{niche.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Before/After Section */}
      <section className={styles.editingSection}>
        <div className="container">
          <div className={styles.editingGrid}>
            <div className={styles.editingLabel}>
              <span className={styles.sectionSubtitle}>BEHIND THE SCENES</span>
              <SplitText className={styles.sectionTitle} type="words">The Art of Editing</SplitText>
              <p className={styles.editingDesc}>
                Every photograph tells a story, but editing brings out the soul. 
                We meticulously craft each image to preserve the warmth, light, and emotion 
                of your special moments.
              </p>
            </div>
            
            <div className={styles.sliderWrapper}>
              <ReactCompareSlider
                itemOne={<ReactCompareSliderImage src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=40&w=1200&sat=-100" alt="Before Editing" />}
                itemTwo={<ReactCompareSliderImage src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200" alt="After Editing" />}
                className={styles.slider}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Quote */}
      <section className={styles.quoteSection}>
        <div className="container">
          <motion.div 
            className={styles.quoteContent}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <blockquote>
              "Photography is the only language that can be understood anywhere in the world."
            </blockquote>
            <cite>— Bruno Barbey</cite>
          </motion.div>
        </div>
      </section>

      <WhatsAppCTA />
      <Footer />
    </>
  );
}
