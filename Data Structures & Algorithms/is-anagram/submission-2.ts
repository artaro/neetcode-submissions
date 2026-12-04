class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        const counterS = new Map<string, number>();
        const counterT = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            if (counterS.has(s[i])) {
                counterS.set(s[i], counterS.get(s[i]) + 1);
            } else {
                counterS.set(s[i], 1);
            }

            if (counterT.has(t[i])) {
                counterT.set(t[i], counterT.get(t[i]) + 1);
            } else {
                counterT.set(t[i], 1);
            }
        }

        for (const [key, value] of counterS) {
            if (value !== counterT.get(key)) {
                return false;
            }
        }

        return true;
    }
}
