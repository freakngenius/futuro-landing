import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("betaSignup.submit", () => {
  it("accepts valid signup data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.betaSignup.submit({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      webBrowser: "Chrome",
      roles: ["Artist", "Director"],
      industries: ["Filmmaking", "Marketing"],
      howHeard: "Friend recommendation",
      agreedToTest: true,
    });

    expect(result.success).toBe(true);
    expect(result.id).toBeTypeOf("number");
  });

  it("rejects signup without agreement", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.betaSignup.submit({
        firstName: "Jane",
        lastName: "Smith",
        email: "jane@example.com",
        webBrowser: "Firefox",
        roles: ["Manager"],
        industries: ["Advertising"],
        agreedToTest: false,
      })
    ).rejects.toThrow("You must agree to test and give feedback");
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.betaSignup.submit({
        firstName: "",
        lastName: "Doe",
        email: "invalid-email",
        webBrowser: "Chrome",
        roles: [],
        industries: ["Marketing"],
        agreedToTest: true,
      })
    ).rejects.toThrow();
  });
});
