function minWindow(s, t) {
    if(t.length >s.length) return ''
    let strMap = new Map();
    let targetMap = new Map();
    let left = 0;
    let minLength = Infinity;
    let minStart = 0;

    for(let chars of t) {
        targetMap.set(chars, (targetMap.get(chars) || 0) + 1);
    }
    let matching = 0;
    for(let right = 0; right<s.length; right++) {
        let currentChar = s[right];
        strMap.set(currentChar, (strMap.get(currentChar) || 0) + 1)
        if(targetMap.has(currentChar) && strMap.get(currentChar) <= targetMap.get(currentChar)) {
            matching++
        }
        
        while(matching === t.length) {
            let currentLength = right - left + 1;
            if(minLength > currentLength) {
                minLength = currentLength;
                minStart = left;
            }
            if(targetMap.has(s[left]) && strMap.get(s[left]) <= targetMap.get(s[left])){
                matching--;
            }
            strMap.set(s[left], strMap.get(s[left]) - 1)
            left++;
        }
    }

    return minLength === Infinity ? '' : s.slice(minStart, minStart + minLength);
};

minWindow("ADOBECODEBANC", "ABC");