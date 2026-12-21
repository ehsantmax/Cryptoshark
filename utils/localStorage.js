export const setData = (data) => {
    localStorage.setItem("setting", JSON.stringify(data));
}

export const getData = () => {
    const data = JSON.parse(localStorage.getItem("setting"));
    return data ? data : {}
}