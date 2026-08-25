/**
 * Dummy value so src/db/index.ts (which throws at import time if
 * DATABASE_URL is missing) doesn't blow up module loading in tests.
 * No real connection is made — DB access is mocked per-test.
 */
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = "postgresql://user:pass@localhost:5432/test";
}

// Pin the timezone so date/time logic (e.g. getAvailability, which converts
// UTC to local) produces the same result on any machine running the tests,
// not just whatever timezone the runner happens to be in.
process.env.TZ = "America/Sao_Paulo";
