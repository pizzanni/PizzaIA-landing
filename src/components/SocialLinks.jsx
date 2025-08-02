import React from 'react';
import { FaLinkedin, FaGithub  , FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './SocialLinks.css';

const SocialLinks = () => {
  const icons = [
    { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/luis-pizzanni-b9a93a283/' },
    { icon: <FaGithub />, url: 'https://github.com/pizzanni' },
    { icon: <FaInstagram />, url: 'https://www.instagram.com/soylapizza._?igsh=OGc2ZzZ5YjhhazFv&utm_source=qr' }
  ];

  return (
    <div className="social-links">
      {icons.map((item, index) => (
        <motion.a
          key={index}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.3, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
};

export default SocialLinks;

