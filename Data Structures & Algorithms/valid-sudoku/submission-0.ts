class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        for (let i = 0; i < board.length; i++) {
            let rowMask = 0;
            let colMask = 0;
            let boxMask = 0;

            for (let j = 0; j < board.length; j++) {
                // row
                const rowItem = board[i][j];
                if (rowItem !== ".") {
                    const bit = 1 << (Number(rowItem) - 1);

                    if ((rowMask & bit) > 0) return false;
                    rowMask |= bit; // rowMask = rowMask | bit
                }

                // col
                const colItem = board[j][i];
                if (colItem !== ".") {
                    const bit = 1 << (Number(colItem) - 1);

                    if ((colMask & bit) > 0) return false;
                    colMask |= bit;
                }

                // box
                const row = Math.floor(i / 3) * 3 + Math.floor(j / 3);
                const col = (i % 3) * 3 + (j % 3);
                const boxItem = board[row][col];
                if (boxItem !== ".") {
                    const bit = 1 << (Number(boxItem) - 1);

                    if ((boxMask & bit) > 0) return false;
                    boxMask |= bit;
                }
            }
        }

        // bitmask still take space O(1) but use less memory because it is constant
        return true;
    }
}
