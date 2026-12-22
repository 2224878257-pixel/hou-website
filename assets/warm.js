// Keep bookmarks for the original hash-based article and research reader.
function routeBookmark() {
  if (/^#(note\/|notes$|about$|store$|lab$|research$|global$|growth$|books$|results$|videos?$|tools$|projects?$|services?$|product\/)/.test(location.hash)) {
    location.replace('legacy.html' + location.search + location.hash)
  }
}
routeBookmark()
window.addEventListener('hashchange', routeBookmark)

for (const group of document.querySelectorAll('[data-switch]')) {
  const buttons = [...group.querySelectorAll('button')]
  buttons.forEach((button, index) => {
    button.setAttribute('aria-pressed', index === 0)
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button))
      switch (group.dataset.switch) {
        case 'theme':
          document.body.dataset.theme = index
          document.getElementById('current').textContent = button.textContent
          break
        case 'filter':
          group.closest('section').querySelectorAll('[data-type]').forEach(item => {
            item.hidden = index !== 0 && item.dataset.type !== button.textContent
          })
          break
        default:
          group.nextElementSibling.querySelectorAll('p').forEach((p, i) => {
            p.hidden = i !== index
          })
      }
    })
  })
}
