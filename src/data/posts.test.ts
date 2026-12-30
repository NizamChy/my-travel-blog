import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ELSEWHERE, PLACES } from "@/data/posts";
import { MAP } from "@/lib/geo";
import { longDate } from "@/lib/date";

const all = [...PLACES.flatMap((p) => [p, ...(p.more ?? [])]), ...ELSEWHERE];

describe("posts", () => {
  it("lists the places from north to south", () => {
    const lats = PLACES.map((p) => p.lat);
    expect(lats).toEqual([...lats].sort((a, b) => b - a));
  });

  it("keeps every place on the map", () => {
    for (const p of PLACES) {
      expect(p.lat).toBeLessThan(MAP.north);
      expect(p.lat).toBeGreaterThan(MAP.south);
      expect(p.lon).toBeGreaterThan(MAP.west);
      expect(p.lon).toBeLessThan(MAP.east);
    }
  });

  it("gives every post its own id and Facebook link", () => {
    expect(new Set(all.map((p) => p.id)).size).toBe(all.length);
    expect(new Set(all.map((p) => p.url)).size).toBe(all.length);
    for (const p of all) expect(p.url).toMatch(/^https:\/\/www\.facebook\.com\//);
  });

  it("has a photo file and a description for every post", () => {
    for (const p of all) {
      expect(existsSync(`public/photos/${p.photo.file}`), p.photo.file).toBe(true);
      expect(p.photo.alt.length).toBeGreaterThan(10);
    }
  });

  it("translates every Bangla caption", () => {
    for (const p of all) {
      if (p.caption && /[\u0980-\u09ff]/.test(p.caption)) expect(p.english, p.id).toBeTruthy();
    }
  });
});

describe("longDate", () => {
  it("does not move to another day in any time zone", () => {
    expect(longDate("2022-04-26")).toBe("26 April 2022");
  });
});
