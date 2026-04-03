import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE_PHOTO } from '../profile';
import './ProfilePortrait.css';

const ProfilePortrait = ({ size = 'large', className = '', showBadge = false }) => {
  const [useFallback, setUseFallback] = useState(false);

  return (
    <motion.div
      className={`profile-portrait profile-portrait--${size} ${className}`.trim()}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="profile-portrait__halo" aria-hidden />
      <div className="profile-portrait__frame">
        <div className="profile-portrait__cutout">
          {!useFallback ? (
            <img
              src={PROFILE_PHOTO}
              alt="Sandhya Selvakumar"
              className="profile-portrait__img"
              width={480}
              height={480}
              loading="eager"
              decoding="async"
              onError={() => setUseFallback(true)}
            />
          ) : (
            <div className="profile-portrait__fallback" aria-hidden>
              <span>SS</span>
            </div>
          )}
        </div>
      </div>
      {showBadge && (
        <motion.div
          className="profile-portrait__badge"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.45 }}
        >
          <span className="profile-portrait__badge-dot" aria-hidden />
          Open to roles
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProfilePortrait;
