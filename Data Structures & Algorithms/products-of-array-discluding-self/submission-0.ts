class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        // the idea is not create the extra variables to operates to get result, we'll manipulate the result instead
        let result: number[] = []
        let n = nums.length

        // trace [1,2,4,6]
        // lets first version of result store the left product
        // we guaranteed that left of nums[0] is 1
        result[0] = 1
        for (let i=1; i<n; i++) {
            // start at 2,i=1
            
            result[i] = nums[i - 1] * result[i - 1]
        }

        // right and final result
        let rightProduct = 1
        for (let i = n - 2; i>=0; i--) {
            rightProduct *= nums[i + 1]
            // result[i] = rightProduct * result[i]
            result[i] *= rightProduct
        }

        return result
    }
}
