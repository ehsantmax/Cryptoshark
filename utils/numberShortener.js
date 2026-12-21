export const numberShortener = (number) => {
    const numberString = String(number);
    // main number
    const number$ = numberString.split("");
    // render number
    const slicedNumber = number$.slice(0, 6).join("");
    const result = Number(slicedNumber).toLocaleString("en-US");
    console.log(number$.length, number)

    if (number$.length > 9) {
        return `${result}B`
    } else if (number$.length > 5) {
        return `${result}M`
    } else if (number$.length > 3) {
        return `${result}K`
    } else {
        return result
    }
}