'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, X, CheckCircle2, BadgeCheck } from 'lucide-react';
import { ClaimRequest } from '@/lib/types';
import { reviewClaimAction } from './actions';

function getAdminToken(): string | undefined {
  try {
    const m = document.cookie.match(/(?:^|; )gbh_admin_token=([^;]*)/);
    return m ? decodeURIComponent(m[1]) : undefined;
  } catch { return undefined; }
}

interface AdminClaimsClientProps {
  initialClaims: ClaimRequest[];
  adminToken?: string;
}

// Day 10: pending listing-claim requests with Approve / Reject.
// Approving verifies the business (Verified badge appears on its profile).
export const AdminClaimsClient: React.FC<AdminClaimsClientProps> = ({
  initialClaims,
  adminToken,
}) => {
  const [claims, setClaims] = useState<ClaimRequest[]>(initialClaims);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAction = async (id: string, decision: 'approved' | 'rejected') => {
    setActionLoading(id);
    try {
      const result = await reviewClaimAction(id, decision, adminToken || getAdminToken());
      if (!result.success) throw new Error(result.error || 'Action failed');
      setClaims(prev => prev.filter(c => c.id !== id));
      setFeedback(result.message || `Claim ${decision}.`);
      setTimeout(() => setFeedback(null), 4000);
    } catch (err: any) {
      alert(err.message || 'Error reviewing claim');
    } finally {
      setActionLoading(null);
    }
  };

  if (claims.length === 0) {
    return <p className="text-xs text-slate-500">No pending claim requests.</p>;
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl flex items-center gap-2 border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <ul className="space-y-3">
        {claims.map((claim) => (
          <li key={claim.id} className="text-xs border border-slate-200/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/business/${claim.business_id}`}
                className="font-bold text-slate-800 hover:text-[#065F46] hover:underline"
              >
                {claim.business_name}
              </Link>
              <span className="text-slate-400 text-[11px]">{new Date(claim.created_at).toLocaleString()}</span>
            </div>
            <div className="text-slate-600">
              {claim.claimant_name} · {claim.claimant_email}
              {claim.claimant_phone ? ` · ${claim.claimant_phone}` : ''}
            </div>
            {claim.message && (
              <div className="text-slate-500 italic">&ldquo;{claim.message}&rdquo;</div>
            )}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                disabled={actionLoading === claim.id}
                onClick={() => handleAction(claim.id, 'approved')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs disabled:opacity-50 cursor-pointer"
              >
                <BadgeCheck className="w-3.5 h-3.5" />
                {actionLoading === claim.id ? 'Working...' : 'Approve & Verify'}
              </button>
              <button
                type="button"
                disabled={actionLoading === claim.id}
                onClick={() => handleAction(claim.id, 'rejected')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs disabled:opacity-50 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Reject
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
