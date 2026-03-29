"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Select from "react-select";
import { toast } from "sonner";
import Swal from "sweetalert2";
import { sendTelegramNotification } from "@/app/actions";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import styles from "@/app/contact/contact.module.css";
import confetti from "canvas-confetti";

const serviceOptions = [
  { value: "pre-wedding", label: "Pre-Wedding" },
  { value: "wedding-day", label: "Wedding Day" },
  { value: "engagement", label: "Engagement" },
  { value: "other", label: "Other Services" },
];

const customSelectStyles = {
  control: (provided: any, state: any) => ({
    ...provided,
    backgroundColor: "transparent",
    border: state.isFocused ? "1px solid #3D2B1F" : "1px solid rgba(61, 43, 31, 0.2)",
    boxShadow: "none",
    borderRadius: "8px",
    padding: "5px",
    "&:hover": {
      borderColor: "#3D2B1F",
    },
  }),
  option: (provided: any, state: any) => ({
    ...provided,
    backgroundColor: state.isSelected ? "#3D2B1F" : state.isFocused ? "#F8F5E2" : "white",
    color: state.isSelected ? "white" : "#3D2B1F",
    "&:active": {
      backgroundColor: "#3D2B1F",
    },
  }),
};

export default function ContactClient() {
  const [loading, setLoading] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    formData.append("service", selectedService?.label || "Not specified");

    try {
      const result = await sendTelegramNotification(formData);
      
      if (result.success) {
        // Trigger celebratory confetti
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          // since particles fall down, start a bit higher than random
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ["#3D2B1F", "#A39171", "#FDFCF0"] });
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ["#3D2B1F", "#A39171", "#FDFCF0"] });
        }, 250);

        Swal.fire({
          title: "Message Sent!",
          text: "We will contact you shortly, sweet couple!",
          icon: "success",
          confirmButtonColor: "#3D2B1F",
        });
        (e.target as HTMLFormElement).reset();
        setSelectedService(null);
      } else {
        toast.error("Failed to send notification. Please try WhatsApp directly.");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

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
            Say Hello
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Let's start your story together. Tell us about your special day.
          </motion.p>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.grid}>
            <motion.div 
              className={styles.info}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className={styles.infoTitle}>Connect with Us</h2>
              <div className={styles.infoItem}>
                <h3>Studio</h3>
                <p>Jalan Memori Indah, Kuala Lumpur, Malaysia</p>
              </div>
              <div className={styles.infoItem}>
                <h3>Inquiries</h3>
                <p>hello@mehnikah.com</p>
                <p>+601137402668</p>
              </div>
              <div className={styles.infoItem}>
                <h3>Social</h3>
                <p>Instagram: @mehnikah.co</p>
                <p>Facebook: Mehnikah Photography</p>
              </div>
            </motion.div>

            <motion.form 
              className={styles.form}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input type="text" name="name" required placeholder="Your name" />
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Email Address</label>
                  <input type="email" name="email" required placeholder="your@email.com" />
                </div>
                <div className={styles.formGroup}>
                  <label>Phone Number</label>
                  <input type="tel" name="phone" required placeholder="+60 12-345 6789" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Interested In</label>
                <Select
                  instanceId="service-select"
                  options={serviceOptions}
                  styles={customSelectStyles}
                  placeholder="Select a service"
                  value={selectedService}
                  onChange={setSelectedService}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Tell use about your event</label>
                <textarea name="message" rows={5} required placeholder="Date, venue, and any special requests..."></textarea>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? "Sending..." : "Submit Inquiry"}
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      <WhatsAppCTA />
      <Footer />
    </>
  );
}
