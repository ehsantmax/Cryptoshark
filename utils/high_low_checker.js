export const hlChecker = (status) => {
    const bool = String(status).startsWith("-");
    return bool ? `text-red-500` : `text-green-500`
}