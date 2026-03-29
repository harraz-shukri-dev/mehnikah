"use client";

import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import styles from "@/app/portfolio/portfolio.module.css";
import SplitText from "@/components/SplitText";
import { AnimatePresence } from "framer-motion";

interface Photo {
  src: string;
  width: number;
  height: number;
  category: string;
  title: string;
  description: string;
}

interface PortfolioClientProps {
  photos: Photo[];
}

export default function PortfolioClient({ photos }: PortfolioClientProps) {
  const [index, setIndex] = useState(-1);
  const [filter, setFilter] = useState("all");
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: "center", 
    loop: false,
    dragFree: true
  });

  useEffect(() => {
    if (emblaApi) {
      emblaApi.scrollTo(0);
    }
  }, [filter, emblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const filteredPhotos = filter === "all" 
    ? photos 
    : photos.filter(photo => photo.category === filter);

  return (
    <>
      <Navbar />
      
      <section className={styles.header}>
        <div className="container">
          <SplitText className={styles.title}>Portfolio</SplitText>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            A visual documentation of love between two hearts, told through light and emotion.
          </motion.p>
          
          <div className={styles.filterBar}>
            {["all", "pre-wed", "wedding", "engagement"].map((cat) => (
              <button 
                key={cat}
                className={`${styles.filterBtn} ${filter === cat ? styles.active : ""}`}
                onClick={() => setFilter(cat)}
                style={{ position: "relative" }}
              >
                {cat.replace("-", " ")}
                {filter === cat && (
                  <motion.div 
                    layoutId="activeFilter"
                    className={styles.activeIndicator}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.carouselSection}>
        <div className={styles.carouselContainer}>
          <div className={styles.embla} ref={emblaRef}>
            <AnimatePresence mode="popLayout">
              <div className={styles.embla__container}>
                {filteredPhotos.map((photo, i) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className={styles.embla__slide} 
                    key={photo.src}
                  >
                    <div 
                      className={styles.slideInner} 
                      onClick={() => setIndex(i)}
                    >
                      <Image 
                        src={photo.src}
                        alt={photo.title}
                        width={800}
                        height={1200}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 28vw"
                        className={styles.slideImage}
                      />
                      <div className={styles.slideOverlay}>
                        <h3 className={styles.slideTitle}>{photo.title}</h3>
                        <p className={styles.slideCategory}>{photo.category.toUpperCase()}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          </div>
          
          <button className={`${styles.navBtn} ${styles.prev}`} onClick={scrollPrev}>
            <ChevronLeft size={30} />
          </button>
          <button className={`${styles.navBtn} ${styles.next}`} onClick={scrollNext}>
            <ChevronRight size={30} />
          </button>
        </div>
      </section>

      <Lightbox
        slides={filteredPhotos}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Captions]}
        captions={{
          showToggle: false,
          descriptionTextAlign: "center",
          descriptionMaxLines: 3,
        }}
      />

      <WhatsAppCTA />
      <Footer />
    </>
  );
}
