import { describe, expect, it } from "vitest";
import { loadConfig } from "./index.ts";

describe("loadConfig", () => {
  it("returns the default port when PORT is omitted or empty", () => {
    expect(loadConfig({})).toEqual({ PORT: 3001 });
    expect(loadConfig({ PORT: "" })).toEqual({ PORT: 3001 });
    expect(loadConfig({ PORT: " " })).toEqual({ PORT: 3001 });
  });

  it("coerces a numeric string to a port number", () => {
    expect(loadConfig({ PORT: "2000" })).toEqual({ PORT: 2000 });
    expect(loadConfig({ PORT: "8080" })).toEqual({ PORT: 8080 });
    expect(loadConfig({ PORT: "1" })).toEqual({ PORT: 1 });
    expect(loadConfig({ PORT: "65535" })).toEqual({ PORT: 65535 });
  });

  it("throws a readable error for invalid ports", () => {
    expect(() => loadConfig({ PORT: "abc" })).toThrow(
      /Invalid configuration.*PORT/i,
    );
    expect(() => loadConfig({ PORT: "0" })).toThrow(
      /Invalid configuration.*PORT/i,
    );
    expect(() => loadConfig({ PORT: "70000" })).toThrow(
      /Invalid configuration.*PORT/i,
    );
    expect(() => loadConfig({ PORT: "3001.5 " })).toThrow(
      /Invalid configuration.*PORT/i,
    );
  });
});
