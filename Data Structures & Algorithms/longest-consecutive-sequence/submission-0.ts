class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // optimal solution
        let bestStreak = 0;
        const set = new Set(nums);

        for (const n of set) {
            if (set.has(n - 1)) continue;
            let curStreak = 1;
            while (set.has(n + curStreak)) curStreak++;
            bestStreak = Math.max(bestStreak, curStreak);
        }

        return bestStreak;
    }
}
