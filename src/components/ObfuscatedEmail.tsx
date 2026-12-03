'use client';

import React, { useState, useEffect } from 'react';

interface ObfuscatedEmailProps {
  user: string;
  domain?: string;
  prefix?: string;
  label?: string;
  subject?: string;
  body?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function ObfuscatedEmail({
  user,
  domain = 'leoyapi.com',
  prefix = '',
  label,
  subject,
  body,
  className = '',
  style,
}: ObfuscatedEmailProps) {
  const [email, setEmail] = useState('');

  useEffect(() => {
    // E-posta yalnızca tarayıcıda birleştirilir, SSR HTML çıktısında görünmez
    setEmail(`${user}@${domain}`);
  }, [user, domain]);

  if (!email) {
    return (
      <span className={className} style={style}>
        {prefix}{label || 'E-posta İletişim'}
      </span>
    );
  }

  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  const href = `mailto:${email}${query ? `?${query}` : ''}`;

  return (
    <a href={href} className={className} style={style}>
      {prefix}{label || email}
    </a>
  );
}
