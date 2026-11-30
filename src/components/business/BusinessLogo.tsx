'use client';

import { useState } from 'react';
import type { Business } from '@/lib/types';
import { getBusinessLogoUrl } from '@/lib/utils';
import { CategoryIcon } from '../ui/CategoryIcon';

interface BusinessLogoProps {
  business: Business;
  iconName: string;
  iconClassName?: string;
  imageClassName?: string;
}

/** Renders the business logo; falls back to the category icon if the logo fails to load. */
export function BusinessLogo({
  business,
  iconName,
  iconClassName = 'w-12 h-12',
  imageClassName = 'w-full h-full object-contain',
}: BusinessLogoProps) {
  const [failed, setFailed] = useState(false);
  const logoUrl = getBusinessLogoUrl(business);
  if (!logoUrl || failed) {
    return <CategoryIcon name={iconName} className={iconClassName} />;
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
