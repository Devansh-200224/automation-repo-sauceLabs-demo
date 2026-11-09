/** Shared timings and limits. Nothing product-specific belongs here. */

export const TEST_TIMEOUT_MS = 60_000;
export const ACTION_TIMEOUT_MS = 15_000;
export const EXPECT_TIMEOUT_MS = 10_000;

/**
 * The performance_glitch account loads the products page several seconds
 * slower than the others, so its sign-in gets its own allowance.
 */
export const SLOW_SIGN_IN_TIMEOUT_MS = 45_000;
