import { describe, expect, it } from "vitest";
import { MAP, project, southness, spread } from "@/lib/geo";

describe("project", () => {
  it("puts the north west corner of the map at the origin", () => {
    expect(project(MAP.north, MAP.west)).toEqual({ x: 0, y: 0 });
  });

  it("puts the south edge at the full height", () => {
    expect(project(MAP.south, MAP.west).y).toBeCloseTo(MAP.height);
  });

  it("draws a degree of longitude shorter than a degree of latitude", () => {
    const start = project(23, 91);
    const east = project(23, 92).x - start.x;
    const south = project(22, 91).y - start.y;
    expect(east / south).toBeCloseTo(Math.cos((23.3 * Math.PI) / 180), 2);
  });
});

describe("spread", () => {
  it("leaves positions alone when they are far enough apart", () => {
    expect(spread([10, 60, 200], 40, 0, 300)).toEqual([10, 60, 200]);
  });

  it("moves crowded positions apart around their middle", () => {
    expect(spread([100, 100, 100], 40, 0, 300)).toEqual([60, 100, 140]);
  });

  it("pushes on to a neighbour when a crowd grows into it", () => {
    const out = spread([100, 100, 130], 40, 0, 300);
    expect(out[1]! - out[0]!).toBeCloseTo(40);
    expect(out[2]! - out[1]!).toBeCloseTo(40);
  });

  it("stays inside the limits", () => {
    expect(spread([5, 5, 5], 40, 20, 300)).toEqual([20, 60, 100]);
    expect(spread([299, 299], 40, 20, 300)).toEqual([260, 300]);
  });
});

describe("southness", () => {
  it("runs from 0 at the northern end to 1 at the southern end", () => {
    expect(southness(25, 21, 25)).toBe(0);
    expect(southness(23, 21, 25)).toBe(0.5);
    expect(southness(21, 21, 25)).toBe(1);
  });
});
