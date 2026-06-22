'use client';

import { useState, useEffect } from 'react';

const roles = [
  'Backend Engineer',
  'Cloud Systems Developer',
  'Security Enthusiast',
  'API Architect',
];

export default function TypeWriter() {
  const [text, setText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => {
        setPaused(false);
        setDeleting(true);
      }, 1800);
      return () => clearTimeout(t);
    }

    const role = roles[roleIdx];
    const speed = deleting ? 50 : 110;

    const t = setTimeout(() => {
      if (!deleting) {
        const next = role.slice(0, text.length + 1);
        setText(next);
        if (next === role) setPaused(true);
      } else {
        const next = role.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(t);
  }, [text, deleting, paused, roleIdx]);

  return (
    <span>
      <span className="text-cyan-400">{text}</span>
      <span className="cursor text-cyan-400">|</span>
    </span>
  );
}
