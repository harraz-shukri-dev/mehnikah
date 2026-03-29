"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import styles from "./WhatsAppCTA.module.css";

export default function WhatsAppCTA() {
  const phoneNumber = "601137402668";
  const message = "Hi Mehnikah, I'm interested in booking your wedding photography services. Can I get more details?";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.cta}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <MessageCircle size={24} />
      <span className={styles.tooltip}>Book Now</span>
    </motion.a>
  );
}
