import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';
import '../../styles/SuccessModal.css';

const SuccessModal = ({ isOpen, onClose, issueId }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="success-modal"
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 50 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <button className="modal-close" onClick={onClose}>
              <FaTimes />
            </button>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <FaCheckCircle className="success-icon" />
            </motion.div>
            
            <h2>Report Submitted!</h2>
            <p>Thank you for helping improve your community</p>
            
            <div className="success-details">
              <p>✓ Your complaint has been registered</p>
              <p>✓ Authorities will be notified</p>
              <p>✓ You'll receive updates on progress</p>
            </div>

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={onClose}>
                View My Reports
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SuccessModal;
