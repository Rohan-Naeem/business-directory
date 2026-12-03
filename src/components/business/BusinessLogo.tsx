'use client';

import { useState } from 'react';
import type { Business } from '@/lib/types';
import { getBusinessInitials, getBusinessLogoUrl } from '@/lib/utils';

interface BusinessLogoProps {
  business: Business;
  imageClassName?: string;
  initialsClassName?: string;
}

/**
 * Renders the business logo (real logo, else favicon). When the business has
 * no logo at all — or the logo fails to load — it shows the business's own
 * initials instead of a generic icon, so every card has a real visual.
 */
export function BusinessLogo({
  business,
  imageClassName = 'w-full h-full object-contain',
  initialsClassName = 'text-2xl',
}: BusinessLogoProps) {
  const [failed, setFailed] = useState(false);
  const logoUrl = getBusinessLogoUrl(business);
  if (!logoUrl || failed) {
    return (
      <span
        className={`flex items-center justify-center font-extrabold text-[#065F46] leading-none select-none ${initialsClassName}`}
        aria-label={`${business.name} initials`}
      >
        {getBusinessInitials(business.name)}
      </span>
    );
  }
  return (
    <img
      src={logoUrl}
      alt={`${business.name} logo`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={imageClassName}
    />
  );
}
