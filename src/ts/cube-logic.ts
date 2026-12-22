"use strict";

// Let geometric structure be:

// 4 5 6
//   3
//   2
//   1

// Let cube be the preceding geometric structure, with each number representing a
// face, where viewpoint corresponds to the naming of the faces.:

// 4 5 6 respectively: left, bottom, right
//   3 back
//   2 top
//   1 front

// Cube is represented as a 3D array. Each face orientation is relative towards
// the preceding unfolded cube structure.

// {
// "A": [
//          [
//              [1, 1, 1],
//              [1, 1, 1],
//              [1, 1, 1]
//          ],
//          [
//              [2, 2, 2],
//              [2, 2, 2],
//              [2, 2, 2]
//          ],
//          [
//              [3, 3, 3],
//              [3, 3, 3],
//              [3, 3, 3]
//          ],
//          [
//              [4, 4, 4],
//              [4, 4, 4],
//              [4, 4, 4]
//          ],
//          [
//              [5, 5, 5],
//              [5, 5, 5],
//              [5, 5, 5]
//          ],
//          [
//              [6, 6, 6],
//              [6, 6, 6],
//              [6, 6, 6]
//          ]
//     ]
// }

// Let move be one of 8 possible mechanically unique moves for a cube and map moves to rotated faces.

// front → 1
// left → 4
// right → 6
// down → 5
// up → 2
// back → 3
// row
// column
// ahead

// Default rotation direction of moves is relative to
// the standard Rubik's cube notation equivalents of preceding moves.

type Sticker = number | string;
export type Stickers = [Sticker, Sticker, Sticker, Sticker, Sticker, Sticker] | `asymmetric`;
type row = Sticker[];
type Face = row[];
type CubeMatrix = Face[];

export class CubePrimitive {
  cube: CubeMatrix;

  constructor(stickers: Stickers) {
    this.cube = [];

    const stick = (getSticker: (face: number) => Sticker) => {
      for (let face = 0; face < 6; face++) {
        this.cube.push([]);

        for (let row = 0; row < 3; row++) {
          this.cube[face].push([]);

          for (let col = 0; col < 3; col++) {
            this.cube[face][row].push(getSticker(face));
          }
        }
      }
    };

    if (
      Array.isArray(stickers) &&
      stickers.every((sticker) => typeof sticker === `string` || typeof sticker === `number`) &&
      stickers.length === 6
    ) {
      stick((face: number) => stickers[face]);
    } else if (stickers === `asymmetric`) {
      let sticker = 1;

      stick(() => sticker++);
    } else {
      stick((face: number) => face + 1);
    }
  }
}

function rotate(face: Face, clockwise = true) {
  const tempCorner = face[0][0];
  const tempEdge = face[0][1];

  if (clockwise) {
    face[0][0] = face[2][0];
    face[2][0] = face[2][2];
    face[2][2] = face[0][2];
    face[0][2] = tempCorner;

    face[0][1] = face[1][0];
    face[1][0] = face[2][1];
    face[2][1] = face[1][2];
    face[1][2] = tempEdge;
  } else {
    face[0][0] = face[0][2];
    face[0][2] = face[2][2];
    face[2][2] = face[2][0];
    face[2][0] = tempCorner;

    face[0][1] = face[1][2];
    face[1][2] = face[2][1];
    face[2][1] = face[1][0];
    face[1][0] = tempEdge;
  }
}

export type Move = `front` | `left` | `right` | `down` | `up` | `back` | `row` | `column` | `ahead`;
export type Moves = Move[];

export default class Cube extends CubePrimitive {
  moves: Moves;

  constructor(stickers: Stickers) {
    super(stickers);
    this.moves = [`front`, `left`, `right`, `down`, `up`, `back`, `row`, `column`, `ahead`];
  }

  front(clockwise = true) {
    const A = this.cube;

    rotate(A[0], clockwise);

    let faces = [1, 5, 4, 3];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][2][0], A[faces[0]][2][1], A[faces[0]][2][2]];

    A[faces[0]][2][0] = A[faces[3]][0][2];
    A[faces[0]][2][1] = A[faces[3]][0][1];
    A[faces[0]][2][2] = A[faces[3]][0][0];

    A[faces[3]][0][2] = A[faces[2]][0][2];
    A[faces[3]][0][1] = A[faces[2]][0][1];
    A[faces[3]][0][0] = A[faces[2]][0][0];

    A[faces[2]][0][2] = A[faces[1]][0][2];
    A[faces[2]][0][1] = A[faces[1]][0][1];
    A[faces[2]][0][0] = A[faces[1]][0][0];

    A[faces[1]][0][2] = temp[0];
    A[faces[1]][0][1] = temp[1];
    A[faces[1]][0][0] = temp[2];
  }

  left(clockwise = true) {
    const A = this.cube;

    rotate(A[3], clockwise);

    let faces = [1, 0, 4, 2];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][0][0], A[faces[0]][1][0], A[faces[0]][2][0]];

    A[faces[0]][0][0] = A[faces[3]][0][0];
    A[faces[0]][1][0] = A[faces[3]][1][0];
    A[faces[0]][2][0] = A[faces[3]][2][0];

    A[faces[3]][0][0] = A[faces[2]][2][0];
    A[faces[3]][1][0] = A[faces[2]][1][0];
    A[faces[3]][2][0] = A[faces[2]][0][0];

    A[faces[2]][0][0] = A[faces[1]][2][0];
    A[faces[2]][1][0] = A[faces[1]][1][0];
    A[faces[2]][2][0] = A[faces[1]][0][0];

    A[faces[1]][0][0] = temp[0];
    A[faces[1]][1][0] = temp[1];
    A[faces[1]][2][0] = temp[2];
  }

  right(clockwise = true) {
    const A = this.cube;

    rotate(A[5], clockwise);

    let faces = [1, 2, 4, 0];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][0][2], A[faces[0]][1][2], A[faces[0]][2][2]];

    A[faces[0]][0][2] = A[faces[3]][0][2];
    A[faces[0]][1][2] = A[faces[3]][1][2];
    A[faces[0]][2][2] = A[faces[3]][2][2];

    A[faces[3]][0][2] = A[faces[2]][0][2];
    A[faces[3]][1][2] = A[faces[2]][1][2];
    A[faces[3]][2][2] = A[faces[2]][2][2];

    A[faces[2]][0][2] = A[faces[1]][0][2];
    A[faces[2]][1][2] = A[faces[1]][1][2];
    A[faces[2]][2][2] = A[faces[1]][2][2];

    A[faces[1]][0][2] = temp[0];
    A[faces[1]][1][2] = temp[1];
    A[faces[1]][2][2] = temp[2];
  }

  down(clockwise = true) {
    const A = this.cube;

    rotate(A[4], clockwise);

    let faces = [0, 5, 2, 3];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][2][0], A[faces[0]][2][1], A[faces[0]][2][2]];

    A[faces[0]][2][0] = A[faces[3]][2][0];
    A[faces[0]][2][1] = A[faces[3]][2][1];
    A[faces[0]][2][2] = A[faces[3]][2][2];

    A[faces[3]][2][0] = A[faces[2]][0][0];
    A[faces[3]][2][1] = A[faces[2]][0][1];
    A[faces[3]][2][2] = A[faces[2]][0][2];

    A[faces[2]][0][0] = A[faces[1]][2][0];
    A[faces[2]][0][1] = A[faces[1]][2][1];
    A[faces[2]][0][2] = A[faces[1]][2][2];

    A[faces[1]][2] = temp;
  }

  up(clockwise = true) {
    const A = this.cube;

    rotate(A[1], clockwise);

    let faces = [2, 3, 0, 5];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][2][0], A[faces[0]][2][1], A[faces[0]][2][2]];

    if (clockwise) {
      A[faces[0]][2][0] = A[faces[3]][0][0];
      A[faces[0]][2][1] = A[faces[3]][1][0];
      A[faces[0]][2][2] = A[faces[3]][2][0];

      A[faces[3]][2][0] = A[faces[2]][0][0];
      A[faces[3]][1][0] = A[faces[2]][0][1];
      A[faces[3]][0][0] = A[faces[2]][0][2];

      A[faces[2]][0][0] = A[faces[1]][0][2];
      A[faces[2]][0][1] = A[faces[1]][1][2];
      A[faces[2]][0][2] = A[faces[1]][2][2];

      A[faces[1]][0][2] = temp[2];
      A[faces[1]][1][2] = temp[1];
      A[faces[1]][2][2] = temp[0];
    } else {
      A[faces[0]][2][0] = A[faces[3]][2][2];
      A[faces[0]][2][1] = A[faces[3]][1][2];
      A[faces[0]][2][2] = A[faces[3]][0][2];

      A[faces[3]][2][2] = A[faces[2]][0][2];
      A[faces[3]][1][2] = A[faces[2]][0][1];
      A[faces[3]][0][2] = A[faces[2]][0][0];

      A[faces[2]][0][2] = A[faces[1]][0][0];
      A[faces[2]][0][1] = A[faces[1]][1][0];
      A[faces[2]][0][0] = A[faces[1]][2][0];

      A[faces[1]][0][0] = temp[0];
      A[faces[1]][1][0] = temp[1];
      A[faces[1]][2][0] = temp[2];
    }
  }

  back(clockwise = true) {
    const A = this.cube;

    rotate(A[2], clockwise);

    let faces = [1, 3, 4, 5];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][0][0], A[faces[0]][0][1], A[faces[0]][0][2]];

    A[faces[0]][0][0] = A[faces[3]][2][2];
    A[faces[0]][0][1] = A[faces[3]][2][1];
    A[faces[0]][0][2] = A[faces[3]][2][0];

    A[faces[3]][2][0] = A[faces[2]][2][0];
    A[faces[3]][2][1] = A[faces[2]][2][1];
    A[faces[3]][2][2] = A[faces[2]][2][2];

    A[faces[2]][2][0] = A[faces[1]][2][0];
    A[faces[2]][2][1] = A[faces[1]][2][1];
    A[faces[2]][2][2] = A[faces[1]][2][2];

    A[faces[1]][2][0] = temp[2];
    A[faces[1]][2][1] = temp[1];
    A[faces[1]][2][2] = temp[0];
  }

  row(clockwise = true) {
    const A = this.cube;

    let faces = [0, 5, 2, 3];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][1][0], A[faces[0]][1][1], A[faces[0]][1][2]];

    if (clockwise) {
      A[faces[0]][1][0] = A[faces[3]][2][1];
      A[faces[0]][1][1] = A[faces[3]][1][1];
      A[faces[0]][1][2] = A[faces[3]][0][1];

      A[faces[3]][2][1] = A[faces[2]][1][2];
      A[faces[3]][1][1] = A[faces[2]][1][1];
      A[faces[3]][0][1] = A[faces[2]][1][0];

      A[faces[2]][1][2] = A[faces[1]][0][1];
      A[faces[2]][1][1] = A[faces[1]][1][1];
      A[faces[2]][1][0] = A[faces[1]][2][1];

      A[faces[1]][0][1] = temp[0];
      A[faces[1]][1][1] = temp[1];
      A[faces[1]][2][1] = temp[2];
    } else {
      A[faces[0]][1][0] = A[faces[3]][0][1];
      A[faces[0]][1][1] = A[faces[3]][1][1];
      A[faces[0]][1][2] = A[faces[3]][2][1];

      A[faces[3]][0][1] = A[faces[2]][1][2];
      A[faces[3]][1][1] = A[faces[2]][1][1];
      A[faces[3]][2][1] = A[faces[2]][1][0];

      A[faces[2]][1][2] = A[faces[1]][2][1];
      A[faces[2]][1][1] = A[faces[1]][1][1];
      A[faces[2]][1][0] = A[faces[1]][0][1];

      A[faces[1]][2][1] = temp[0];
      A[faces[1]][1][1] = temp[1];
      A[faces[1]][0][1] = temp[2];
    }
  }

  column(clockwise = true) {
    const A = this.cube;

    let faces = [0, 1, 2, 4];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][0][1], A[faces[0]][1][1], A[faces[0]][2][1]];

    A[faces[0]][0][1] = A[faces[3]][0][1];
    A[faces[0]][1][1] = A[faces[3]][1][1];
    A[faces[0]][2][1] = A[faces[3]][2][1];

    A[faces[3]][0][1] = A[faces[2]][0][1];
    A[faces[3]][1][1] = A[faces[2]][1][1];
    A[faces[3]][2][1] = A[faces[2]][2][1];

    A[faces[2]][0][1] = A[faces[1]][0][1];
    A[faces[2]][1][1] = A[faces[1]][1][1];
    A[faces[2]][2][1] = A[faces[1]][2][1];

    A[faces[1]][0][1] = temp[0];
    A[faces[1]][1][1] = temp[1];
    A[faces[1]][2][1] = temp[2];
  }

  ahead(clockwise = true) {
    const A = this.cube;

    let faces = [1, 5, 4, 3];

    if (!clockwise) {
      faces = [faces[0], faces[3], faces[2], faces[1]];
    }

    const temp = [A[faces[0]][1][0], A[faces[0]][1][1], A[faces[0]][1][2]];

    A[faces[0]][1][0] = A[faces[3]][1][2];
    A[faces[0]][1][1] = A[faces[3]][1][1];
    A[faces[0]][1][2] = A[faces[3]][1][0];

    A[faces[3]][1][0] = A[faces[2]][1][0];
    A[faces[3]][1][1] = A[faces[2]][1][1];
    A[faces[3]][1][2] = A[faces[2]][1][2];

    A[faces[2]][1][0] = A[faces[1]][1][0];
    A[faces[2]][1][1] = A[faces[1]][1][1];
    A[faces[2]][1][2] = A[faces[1]][1][2];

    A[faces[1]][1][0] = temp[2];
    A[faces[1]][1][1] = temp[1];
    A[faces[1]][1][2] = temp[0];
  }
}
