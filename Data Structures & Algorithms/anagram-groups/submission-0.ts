class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map<string, string[]>();

        for (let i = 0; i < strs.length; i++) {
            const mapKey = strs[i].split("").sort().join("");

            if (!anagrams.has(mapKey)) {
                anagrams.set(mapKey, []);
            }

            anagrams.get(mapKey)!.push(strs[i]);
        }

        //time = nklogk, space = nk
        return [...anagrams.values()];
    }
}
