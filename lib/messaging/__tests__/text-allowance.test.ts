import { describe, expect, it } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { textAllowanceFor } from '@/lib/messaging/text-allowance';

const admin = {} as unknown as SupabaseClient;

describe('textAllowanceFor', () => {
  it('is 100 for everyone, including a business still on its free trial', async () => {
    expect(await textAllowanceFor(admin, 't')).toBe(100);
  });
});
