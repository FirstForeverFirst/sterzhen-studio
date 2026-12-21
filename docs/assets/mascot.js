(() => {
  const asset = './assets/mascot-arch.svg'

  function enhance() {
    const hero = document.querySelector('.hero-visual')
    if (hero && !hero.querySelector('.hero-mascot')) {
      const mascot = document.createElement('div')
      mascot.className = 'hero-mascot'
      mascot.setAttribute('aria-hidden', 'true')
      mascot.innerHTML = `<img src="${asset}" alt="">`
      hero.insertBefore(mascot, hero.querySelector('.hero-note'))
    }

    const heading = document.querySelector('.approach-section .section-heading')
    if (heading && !heading.querySelector('.approach-intro')) {
      const text = heading.querySelector(':scope > p')
      if (text) {
        const intro = document.createElement('div')
        intro.className = 'approach-intro'
        intro.innerHTML = `<img src="${asset}" alt="Арка — маскот студии «Стержень»">`
        heading.replaceChild(intro, text)
        intro.appendChild(text)
      }
    }

    document.querySelectorAll('.success-state').forEach((state) => {
      if (state.querySelector('.success-mascot-wrap')) return
      const wrap = document.createElement('div')
      wrap.className = 'success-mascot-wrap'
      wrap.innerHTML = `<img class="success-mascot" src="${asset}" alt=""><span class="success-mascot-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>`
      state.prepend(wrap)
    })
  }

  const observer = new MutationObserver(enhance)
  observer.observe(document.documentElement, { childList: true, subtree: true })
  enhance()
})()
