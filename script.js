// Цей шлях складається з наступних частин:
// https://jsonplaceholder.typicode.com - це ендпоінт, базовий URL, точка входу в API.
// /users - ресурс, до якого ми звертаємося.

// 

const listEl = document.querySelector(".list")
const btnRef = document.querySelector(".download")

let page = 1

function getUsersIp (page) {
    return fetch(`https://jsonplaceholder.typicode.com/users?_limit=3&_page=${page}`).then(res => res.json())

}

getUsersIp(page).then(res => creatUserInfo(res))

btnRef.addEventListener("click", () => {
        page += 1
    getUsersIp(page).then(res => {
        if (res.length === 0) {
            btnRef.disabled === true
            btnRef.textContent = "Немаэ данних"
            return
        }
        creatUserInfo(res)
    })
})

// getUsersIp(1).then(res => console.log(res))

function creatUserInfo(array) {
    const item = array.map(({name,username,email,website,phone}) => {
        return `<li>
        <h2>${name}</h2>
        <h3>${username}</h3>
        <a href="mailto:${email}">${email}</a>
        <a href="">${website}e</a>
        <p>${phone}</p>
    </li>`
    }).join("")
    listEl.insertAdjacentHTML("beforeend", item)
}