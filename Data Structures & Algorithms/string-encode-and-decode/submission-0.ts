class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encoded = ''

        for (const str of strs) {
            const formatted = str.length + '#' + str
            encoded += formatted
        }

        return encoded
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        //"5#Hello5#World"
        let decoded = []
        let i = 0

        while(i<str.length) {
            const flag = str.indexOf('#', i)
            const digits = Number(str.slice(i, flag))
            const word = str.slice(flag + 1, flag + 1 + digits)

            decoded.push(word)
           
             i = flag + 1 + digits
        }

        return decoded
    }
}
