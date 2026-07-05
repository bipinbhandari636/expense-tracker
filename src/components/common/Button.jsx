import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', className = '', icon, ...props }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`btn btn-${variant} ${className}`}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </motion.button>
  );
}
