import { describe, it, expect } from "vite-plus/test";
import testSuite from "./test";

const cube = new testSuite();

describe(`stress`, () => {
  it(`Shuffles and then unshuffles a cube
      using move history and move inversion.`, () => {
    expect(cube.stressTest()).toStrictEqual({ result: `Passed` });
  });
});

describe(`revolution`, () => {
  it(`Fully revolves each move clockwise and counterclockwise.`, () => {
    expect(cube.revolutionTest()).toStrictEqual({ result: `Passed` });
  });
});
