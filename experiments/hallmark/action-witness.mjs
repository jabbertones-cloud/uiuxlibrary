/** Local diagnostic only: distinguish a rendered action from an on-screen action. */
export async function observeFirstAction(page, { role = 'link', name }) {
  const locator = page.getByRole(role, { name, exact: true });
  const matches = await locator.count();
  if (matches !== 1) return { status: 'HOLD', matches, reason: 'ACTION_NOT_UNIQUE' };
  const box = await locator.boundingBox();
  const viewport = page.viewportSize();
  if (!viewport || !box || !(await locator.isVisible()))
    return { status: 'HOLD', matches, reason: 'NO_VISIBLE_ACTION_BOX' };
  const inViewport = box.x >= 0 && box.y >= 0 &&
    box.x + box.width <= viewport.width + 1 && box.y + box.height <= viewport.height + 1;
  return { status: inViewport ? 'IN_FIRST_VIEWPORT' : 'BELOW_OR_OUTSIDE_VIEWPORT',
    matches, viewport, box, notVerified: ['occlusion', 'click_actionability', 'human_notice', 'user_understanding', 'conversion'] };
}
