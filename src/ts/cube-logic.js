'use strict';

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

//class Cube {
//    constructor(stickers) {
//        this.A = [];
//        const A = this.A;

//        if (Array.isArray(stickers) && stickers.length === 6) {
//            for (let face = 0; face < 6; face++) {
//                A.push([]);

//                for (let row = 0; row < 3; row++) {
//                    A[face].push([]);

//                    for (let col = 0; col < 3; col++) {
//                        A[face][row].push(stickers[face]);
//                    }
//                }
//            }
//        } else if (stickers === undefined) {
//            for (let face = 0; face < 6; face++) {
//                A.push([]);

//                for (let row = 0; row < 3; row++) {
//                    A[face].push([]);

//                    for (let col = 0; col < 3; col++) {
//                        A[face][row].push(face + 1);
//                    }
//                }
//            }
//        } else if (stickers === `asymmetric`) {
//            let sticker = 1;

//            for (let face = 0; face < 6; face++) {
//                A.push([]);

//                for (let row = 0; row < 3; row++) {
//                    A[face].push([]);

//                    for (let col = 0; col < 3; col++) {
//                        A[face][row].push(sticker);

//                        sticker++;
//                    }
//                }
//            }
//        }
//    }
//}

class Cube {
    constructor(stickers) {
        this.A = [];
        const A = this.A;

        function stick(getSticker) {
            for (let face = 0; face < 6; face++) {
                A.push([]);

                for (let row = 0; row < 3; row++) {
                    A[face].push([]);

                    for (let col = 0; col < 3; col++) {
                        A[face][row].push(getSticker(face));
                    }
                }
            }
        }

        if (Array.isArray(stickers) && stickers.length === 6) {
            stick(face => stickers[face]);
        } else if (stickers === undefined) {
            stick(face => face + 1);
        } else if (stickers === `asymmetric`) {
            let sticker = 1;

            stick(() => sticker++);
        }
    }
}

function rotate(face, clockwise = true)
{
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

class Moves extends Cube {
    front(clockwise = true)
    {
        const A = this.A;

        rotate(A[0], clockwise);

        let faces = [1, 5, 4, 3];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2], faces[1]];
        }

        const temp = [A[faces[0]][2][0], A[faces[0]][2][1],
            A[faces[0]][2][2]];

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

    left(clockwise = true)
    {
        const A = this.A;
        
        rotate(A[3], clockwise);

        let faces = [1, 0, 4, 2];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][0][0], A[faces[0]][1][0],
            A[faces[0]][2][0]];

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

    right(clockwise = true)
    {
        const A = this.A;
        
        rotate(A[5], clockwise);
        
        let faces = [1, 2, 4, 0];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][0][2], A[faces[0]][1][2],
            A[faces[0]][2][2]];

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

    down(clockwise = true)
    {
        const A = this.A;
        
        rotate(this.A[4], clockwise);

        let faces = [0, 5, 2, 3];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][2][0], A[faces[0]][2][1],
            A[faces[0]][2][2]];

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

    up(clockwise = true)
    {
        const A = this.A;

        rotate(A[1], clockwise);

        let faces = [2, 3, 0, 5];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][2][0], A[faces[0]][2][1],
            A[faces[0]][2][2]];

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

    back(clockwise = true)
    {
        const A = this.A;

        rotate(A[2], clockwise);

        let faces = [1, 3, 4, 5];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][0][0], A[faces[0]][0][1],
            A[faces[0]][0][2]];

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

    row(clockwise = true)
    {
        const A = this.A;

        let faces = [0, 5, 2, 3];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][1][0], A[faces[0]][1][1],
            A[faces[0]][1][2]];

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

            A[faces[1]][0][1] = temp[0] 
            A[faces[1]][1][1] = temp[1] 
            A[faces[1]][2][1] = temp[2] 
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

    column(clockwise = true)
    {
        const A = this.A;

        let faces = [0, 1, 2, 4];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][0][1], A[faces[0]][1][1],
            A[faces[0]][2][1]];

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

    ahead(clockwise = true)
    {
        const A = this.A;

        let faces = [1, 5, 4, 3];

        if (!clockwise) {
            faces = [faces[0], faces[3], faces[2],
                faces[1]];
        }

        const temp = [A[faces[0]][1][0], A[faces[0]][1][1],
            A[faces[0]][1][2]];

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

const moves = [`front`, `left`, `right`, `down`, `up`, `back`, `row`, `column`,
    `ahead`];

export default class Testing extends Moves {
    stressTest(depth)
    {
        let originStr = JSON.stringify(this.A);
        let history = [];
        
        for (let i = 0; i < depth; i++) {
            let move = moves[Math.floor(Math.random() * moves.length)];
            let clockwise = Math.random() < 0.5;

            this[move](clockwise);
            history.push([move, clockwise]);
        }

        for (let i = depth - 1; i >= 0; i--) {
            let reverse = history[i][1] ? false : true;

            this[history[i][0]](reverse);
        }

        if (JSON.stringify(this.A) !== originStr) {
            return [`FAILURE`, history]; 
        }

        return [`SUCCESS`, history];
    }

    revolutionTest()
    {
        const origin = structuredClone(this.A);
        const originStr = JSON.stringify(origin);
        const result = {};

        for (let i = 0; i < moves.length; i++) {
            let clockwisePassed = false;
            let counterclockwisePassed = false;

            const revolve = (c = true) =>
            {
                for (let rotation = 0; rotation < 4; rotation++) {
                    this[moves[i]](c);
                }

                if (JSON.stringify(this.A) === originStr) {
                    if (c) clockwisePassed = true;
                    else counterclockwisePassed = true;
                }

                this.A = structuredClone(origin);
            }

            revolve();
            revolve(false);

            result[moves[i]] = {
                clockwise: clockwisePassed,
                counterclockwise: counterclockwisePassed
            };
        }

        const clockwiseFails = moves.filter(key => !result[key].clockwise);
        const counterclockwiseFails = moves.
            filter(key => !result[key].counterclockwise);
        const isClockwiseFailed = clockwiseFails.length > 0; 
        const isCounterclockwiseFailed = counterclockwiseFails.length > 0;
        const report = [];

        isClockwiseFailed || isCounterclockwiseFailed
        ? report.push(`FAILURE`) : report.push(`SUCCESS`);

        if (isClockwiseFailed) report.push(clockwiseFails.
            join(`, `) + ` failed clockwise`);
        if (isCounterclockwiseFailed) report.push(counterclockwiseFails.
            join(`, `) + ` failed counterclockwise`);

        report.push(result);
        return report;
    }

    print(move, clockwise = true) {
        if (typeof this[move] === `function`) {
            this[move](clockwise);
        }

        for (let face = 0; face < this.A.length; face++) {
            let print;

            for (let row = 0; row < this.A[face].length; row++) {
                print = ``;

                if (row === 0) {
                    print += face;
                } else {
                    print += ` `;
                }

                print += ` ` + `| ` + this.A[face][row].join(` `) + ` |`;

                console.log(print);
            }
        }
    }
}

if (typeof globalThis.window !== `undefined`) {
    globalThis.Cube = Cube;
    globalThis.Moves = Moves;
    globalThis.moves = moves;
    globalThis.Testing = Testing;
}