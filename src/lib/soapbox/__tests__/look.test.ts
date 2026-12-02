import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOOK,
  LOOK_INIT_SCRIPT,
  LOOK_STORAGE_KEY,
  isLook,
  resolveLook,
} from "../look";

/** Runs the pre-paint script against fakes and returns the look it set. */
function runInit(opts: {
  search?: string;
  stored?: string | null;
  storageThrows?: boolean;
}) {
  const dataset: Record<string, string> = {};
  const localStorage = {
    getItem(key: string) {
      if (opts.storageThrows) throw new Error("blocked");
      return key === LOOK_STORAGE_KEY ? (opts.stored ?? null) : null;
    },
  };
  const location = { search: opts.search ?? "" };
  const document = { documentElement: { dataset } };
  new Function("localStorage", "location", "document", LOOK_INIT_SCRIPT)(
    localStorage,
    location,
    document,
  );
  return dataset.sbLook;
}

describe("soapbox look", () => {
  it("defaults to the cat house", () => {
    expect(DEFAULT_LOOK).toBe("house");
    expect(resolveLook({ stored: null, linkLook: null })).toBe("house");
  });

  it("keeps a deliberate pick", () => {
    expect(resolveLook({ stored: "classic", linkLook: null })).toBe("classic");
    expect(resolveLook({ stored: "house", linkLook: null })).toBe("house");
  });

  it("lets a link's look win for the visit", () => {
    expect(resolveLook({ stored: "house", linkLook: "classic" })).toBe(
      "classic",
    );
    expect(resolveLook({ stored: "classic", linkLook: "house" })).toBe("house");
  });

  it("ignores junk", () => {
    expect(isLook("arcade")).toBe(false);
    expect(resolveLook({ stored: "arcade", linkLook: "neon" })).toBe(
      DEFAULT_LOOK,
    );
  });

  it("pre-paint script follows the same rules", () => {
    expect(runInit({})).toBe("house");
    expect(runInit({ stored: "classic" })).toBe("classic");
    expect(runInit({ stored: "classic", search: "?look=house" })).toBe("house");
    expect(runInit({ search: "?look=classic" })).toBe("classic");
    expect(runInit({ stored: "junk", search: "?look=junk" })).toBe("house");
    expect(runInit({ storageThrows: true, search: "?look=classic" })).toBe(
      "classic",
    );
    expect(runInit({ storageThrows: true })).toBe("house");
  });
});
