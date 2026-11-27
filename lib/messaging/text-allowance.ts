import type { SupabaseClient } from '@supabase/supabase-js';
import { TEXT_ALLOWANCE_PER_MONTH } from '@/lib/messaging/credits';

/**
 * Free texts this month for a business. Everyone gets the same 100, trial or paid (decided 2026-11-27: a smaller
 * trial allowance saved little and cut off new customers when they were deciding whether to pay). Kept as a function
 * so callers don't change and a per-plan allowance can come back in one place.
 */
export async function textAllowanceFor(_admin: SupabaseClient, _tenantId: string): Promise<number> {
  return TEXT_ALLOWANCE_PER_MONTH;
}
