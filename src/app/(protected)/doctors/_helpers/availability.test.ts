import { describe, expect, it } from "vitest";

import type { doctorsTable } from "@/db/schema";

import { getAvailability } from "./availability";

type Doctor = typeof doctorsTable.$inferSelect;

const makeDoctor = (overrides: Partial<Doctor> = {}): Doctor =>
  ({
    availableFromWeekDay: 1, // Monday
    availableFromTime: "08:00:00",
    availableToWeekDay: 5, // Friday
    availableToTime: "18:30:00",
    ...overrides,
  }) as Doctor;

describe("getAvailability", () => {
  // getAvailability reads availableFromTime/availableToTime as UTC wall-clock
  // values and returns them converted to local time — so assertions read the
  // result back in UTC to stay independent of whatever timezone the test
  // happens to run in (vitest.setup.ts also pins TZ for extra safety).
  it("extracts the hour/minute/second from availableFromTime into `from`", () => {
    const { from } = getAvailability(makeDoctor({ availableFromTime: "08:15:30" }));

    expect(from.utc().hour()).toBe(8);
    expect(from.utc().minute()).toBe(15);
    expect(from.utc().second()).toBe(30);
  });

  it("extracts the hour/minute/second from availableToTime into `to`", () => {
    const { to } = getAvailability(makeDoctor({ availableToTime: "18:30:00" }));

    expect(to.utc().hour()).toBe(18);
    expect(to.utc().minute()).toBe(30);
    expect(to.utc().second()).toBe(0);
  });

  it("defaults seconds to 0 when availableFromTime omits them", () => {
    const { from } = getAvailability(makeDoctor({ availableFromTime: "09:00" }));

    expect(from.utc().second()).toBe(0);
  });
});
