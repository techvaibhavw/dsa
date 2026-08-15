function characterReplacement(str, replacerCount) {
    let charFreq = new Map();
    let left = 0;
    let maxLength = 0;

    for(let right = 0; right< str.length; right++) {
        charFreq.set(str[right], charFreq.get(str[right]) ? charFreq.get(str[right]) + 1: 1);

        let maxFreqLetterCount = charFreq.get(str[left]);
        if(maxLength - maxFreqLetterCount > replacerCount) {
            charFreq.set(str[left], maxFreqLetterCount--);
            left++;
        }
        maxLength = Math.max(maxLength, left - right + 1);
        
    }
    return maxLength;
}



characterReplacement('aababbaa', 1);