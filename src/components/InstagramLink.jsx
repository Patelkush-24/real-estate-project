import { motion } from "framer-motion";
import { FiInstagram } from "react-icons/fi";
import { SOCIAL } from "../config";
import "./social.css";

// variant "icon": round icon button (navbar). variant "pill": icon + text button (footer, mobile menu).
export default function InstagramLink({ variant = "icon", label = "Follow us on Instagram", className = "" }) {
  return (
    <motion.a
      href={SOCIAL.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className={`ig ig-${variant} ${className}`}
      aria-label="Hearth & Hall on Instagram (opens in a new tab)"
      title="Instagram"
      whileHover={{ y: -2, rotate: variant === "icon" ? -8 : 0 }}
      whileTap={{ scale: 0.94 }}
    >
      <FiInstagram />
      {variant === "pill" && <span>{label}</span>}
    </motion.a>
  );
}
