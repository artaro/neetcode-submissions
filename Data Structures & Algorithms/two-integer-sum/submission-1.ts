class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const result = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            const wanted = target - nums[i];

            if (result.has(wanted)) {
                return [result.get(wanted), i];
            } else {
                result.set(nums[i], i);
            }
        }
    }
}
