import { describe, expect, it, vi } from "vitest";

const { executeMock } = vi.hoisted(() => ({
  executeMock: vi.fn(),
}));

vi.mock("@/db", () => ({
  db: { execute: executeMock },
}));

import { GET } from "./route";

describe("smoke: GET /api/health", () => {
  it("responds 200 with status ok when the DB check succeeds", async () => {
    executeMock.mockResolvedValue({ rows: [{ "?column?": 1 }] });

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.db).toBe("up");
  });

  it("responds 503 when the DB check fails", async () => {
    executeMock.mockRejectedValue(new Error("connection refused"));

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("error");
    expect(body.db).toBe("down");
  });
});
