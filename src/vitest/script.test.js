import { describe, it, expect } from 'vitest';
import Testing from './cube-logic.js';

describe(`stress`, () =>
{
    it(`Shuffles, and then unshuffles a cube,
        using move history and move inversion.`, () =>
    {
        const cube = new Testing(`asymmetric`);
        const result = cube.stressTest(1000);
        expect(result[0]).toBe(`SUCCESS`);
    });
}
);

describe(`revolution`, () =>
{
    it(`Fully revolves each move, clockwise and counterclockwise.`, () =>
    {
        const cube = new Testing(`asymmetric`);
        const result = cube.revolutionTest();
        expect(result[0]).toBe(`SUCCESS`);
    });
}
);