export const themeChanger = (themeStatus) => {
    if (themeStatus) {
        document.body.dataset.theme = "dark"
    } else {
        document.body.dataset.theme = "light"
    }
}