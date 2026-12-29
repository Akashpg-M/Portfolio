import { motion } from 'framer-motion';

const AnimatedSection = ({ children, id, bordered = true }) => {
  const variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.section
      id={id}
      className={`py-16 sm:py-20 scroll-mt-16 ${bordered ? 'section-divider' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={variants}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {children}
      </div>
    </motion.section>
  );
};

export default AnimatedSection;
