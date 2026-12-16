const wait = (s) => new Promise((r) => setTimeout(r,s*1000))

// abl list -> badge ids
const ablIn = document.getElementById("ablin")
const ablPrefix = document.getElementById("ablprefix")
const ablOut = document.getElementById("ablout")
const ablCopyButton = document.getElementById("ablcopy")

function listToBadgeIds() {
    let list = ablIn.value
    let pref = ablPrefix.value
    ablOut.innerHTML = list.replace(/https:\/\/www.roblox.com\/badges\/(\d+)\/.*/g,`${pref}$1`)
}

async function copyBadgeIds() {
    const t = ablOut.innerHTML
    navigator.clipboard.writeText(t)
    ablCopyButton.innerHTML = "copied!"
    await wait(2)
    ablCopyButton.innerHTML = "copy?"
}