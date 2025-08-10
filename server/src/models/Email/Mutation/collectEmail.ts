import Email from '../model';
import { IContext } from '../../../types';

type Args = { input: { email: string } };

async function collectEmail(_: unknown, args: Args, _context: IContext) {
  try {
    const email = args?.input?.email?.toLowerCase().trim();
    if (!email) {
      return { success: false, error: 'Email is required' };
    }

    await Email.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    return { success: true };
  } catch (err: any) {
    if (err?.code === 11000) {
      return { success: true };
    }
    return { success: false, error: 'Unable to save email' };
  }
}

export default collectEmail;


