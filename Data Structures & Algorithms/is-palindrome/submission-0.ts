class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        if (s.length === 1) return true;

        const n = s.length;
        let left = 0;
        let right = n - 1;

        const isAlphanumeric = (char: string): number => {
            const code = char.charCodeAt(0);
            // 0-9
            if (code >= 48 && code <= 57) return code;
            // A-Z
            if (code >= 65 && code <= 90) return code + 32;
            // a-z
            if (code >= 97 && code <= 122) return code;

            return -1;
        };

        // trace: "A man, a plan: a canal: Panama"
        // n = 29, right = n - 1 = 28
        //
        // iter 1: left=0 ('A'->65->97), right=28 ('a'->97) => match, left=1, right=27
        // iter 2: left=1 (' '->-1) => skip to left=2 ('m'->109); right=27 ('m'->109) => match, left=3, right=26
        // iter 3: left=3 ('a'->97); right=26 ('a'->97) => match, left=4, right=25
        while (left < right) {
            let leftCode = isAlphanumeric(s[left]);
            // skip non-alpha
            while (left < right && leftCode === -1) {
                left++;
                leftCode = isAlphanumeric(s[left]);
            }

            let rightCode = isAlphanumeric(s[right]);
            while (left < right && rightCode === -1) {
                right--;
                rightCode = isAlphanumeric(s[right]);
            }

            if (leftCode !== rightCode) return false;

            left++;
            right--;
        }

        return true;
    }
}
