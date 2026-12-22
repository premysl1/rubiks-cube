import Cube from "../../ts/cube-logic";
import type { Move } from "../../ts/cube-logic";

export default class testSuite {
  stressTest() {
    const depth = 1000;
    const cube = new Cube(`asymmetric`);
    const origininalCube = JSON.stringify(cube);
    type History = {
      move: Move;
      direction: boolean;
    }[];
    const history: History = [];

    for (let i = 0; i < depth; i++) {
      const randomMove = cube.moves[Math.floor(Math.random() * cube.moves.length)];
      const randomDirection = Math.random() < 0.5;

      cube[randomMove](randomDirection);
      history.push({
        move: randomMove,
        direction: randomDirection,
      });
    }

    for (let i = depth - 1; i >= 0; i--) {
      const { move, direction } = history[i];

      cube[move](!direction);
    }

    if (JSON.stringify(cube) === origininalCube) {
      return {
        result: `Passed`,
      };
    }

    return {
      result: `Failed`,
      history,
    };
  }

  revolutionTest() {
    let cube = new Cube(`asymmetric`);
    const originalCube = JSON.stringify(structuredClone(cube));
    type Result = {
      move: Move;
      passedClockwise: boolean;
      passedCounterclockwise: boolean;
    }[];
    const results: Result = [];

    for (const move of cube.moves) {
      let didMovePassClockwise = false;
      let didMovePassCounterclockwise = false;

      const revolve = (clockwise: boolean) => {
        for (let rotation = 0; rotation < 4; rotation++) {
          cube[move](clockwise);
        }

        if (JSON.stringify(cube) === originalCube) {
          if (clockwise) {
            didMovePassClockwise = true;
          } else {
            didMovePassCounterclockwise = true;
          }
        }

        cube = new Cube(`asymmetric`);
      };

      revolve(true);
      revolve(false);

      results.push({
        move,
        passedClockwise: didMovePassClockwise,
        passedCounterclockwise: didMovePassCounterclockwise,
      });
    }

    if (results.every((result) => result.passedClockwise && result.passedCounterclockwise)) {
      return {
        result: `Passed`,
      };
    }

    return {
      result: `Failed`,
      failedResults: results.filter(
        (result) => !(result.passedClockwise && result.passedCounterclockwise),
      ),
    };
  }
}
