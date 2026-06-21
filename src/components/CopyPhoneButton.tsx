import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Check } from 'lucide-react';

interface Props {
  className?: string;
  phoneNumber?: string;
  displayNumber?: string;
  onClick?: () => void;
}

export default function CopyPhoneButton({ 
  className = "btn-gold",
  phoneNumber = "+79045381953",
  displayNumber = "+7 (904) 538-19-53",
  onClick
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onClick) {
      onClick();
    }
  };

  return (
    <button 
      onClick={handleCopy} 
      className={`relative inline-flex flex-col items-center justify-center overflow-hidden transition-all ${className}`}
      style={{ minWidth: '200px' }}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.div
            key="copied"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 absolute inset-0 justify-center whitespace-nowrap"
          >
            <Check size={18} />
            <span>Скопировано!</span>
          </motion.div>
        ) : (
          <motion.div
            key="phone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 absolute inset-0 justify-center whitespace-nowrap"
          >
            <Phone size={18} />
            <span>{displayNumber}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <span className="invisible flex items-center gap-2 whitespace-nowrap">
        <Phone size={18} />
        {displayNumber}
      </span>
    </button>
  );
}
