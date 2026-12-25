import { parseCommandArgs, reportCommandErrors } from '@/cli/args';
import type { DoctorOptions } from '@/hosts/doctor-types';

export function parseDoctorFlags(args: string[]): DoctorOptions | null {
  const parsed = parseCommandArgs(
    {
      label: 'doctor',
      booleans: { json: ['--json'], skipUpdateCheck: ['--skip-update-check'] },
    },
    args,
  );
  if (reportCommandErrors(parsed.errors)) return null;

  return { json: parsed.flags.json, skipUpdateCheck: parsed.flags.skipUpdateCheck };
}
