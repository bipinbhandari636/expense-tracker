import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true }) {
  return (
    <motion.section whileHover={hover ? { y: -2 } : undefined} className={`card ${className}`}>
      {children}
    </motion.section>
  );
}
