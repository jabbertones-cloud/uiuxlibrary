/** Local read-only audit helper. Caller must install the existing network policy. */
import { errors } from 'playwright';
import { observeFirstAction } from './action-witness.mjs';

export async function observeActionTrial(page, target) {
  const before = await observeFirstAction(page, target);
  if (before.status !== 'IN_FIRST_VIEWPORT') return { ...before, trial: 'NOT_RUN' };
  const scroll = () => page.evaluate(() => [window.scrollX, window.scrollY]);
  if ((await scroll()).some(n => n !== 0))
    return { ...before, trial: 'HOLD', trialReason: 'NOT_INITIAL_SCROLL_POSITION' };
  const locator = page.getByRole(target.role || 'link', { name: target.name, exact: true });
  try {
    await locator.click({ trial: true, timeout: 1500 });
  } catch (error) {
    return { ...before, trial: error instanceof errors.TimeoutError ? 'NOT_ACTIONABLE' : 'HOLD',
      trialReason: error instanceof errors.TimeoutError ? 'ACTIONABILITY_TIMEOUT' : 'TRIAL_UNVERIFIED' };
  }
  const after = await observeFirstAction(page, target);
  if (after.status !== 'IN_FIRST_VIEWPORT' || (await scroll()).some(n => n !== 0) ||
      Object.keys(before.box).some(k => Math.abs(before.box[k] - after.box[k]) > 1))
    return { ...before, trial: 'HOLD', trialReason: 'TRIAL_CHANGED_GEOMETRY' };
  return { ...before, trial: 'ACTIONABLE',
    notVerified: ['actual_click', 'destination_or_submission', 'human_notice', 'user_understanding', 'conversion'] };
}
