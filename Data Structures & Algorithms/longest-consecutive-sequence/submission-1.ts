class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    // longestConsecutive(nums: number[]): number {
    //     if (nums.length === 0) return 0;

    //     // brute force
    //     const sorted = [...nums].sort((a, b) => a - b);
    //     let curStreak = 1,
    //         bestStreak = 1;

    //     console.log({ sorted });

    //     for (let i = 1; i < sorted.length; i++) {
    //         if (sorted[i] === sorted[i - 1]) continue;
    //         if (sorted[i] - sorted[i - 1] === 1) curStreak++;
    //         else curStreak = 1;

    //         bestStreak = Math.max(bestStreak, curStreak);
    //     }

    //     return bestStreak;
    // }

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
