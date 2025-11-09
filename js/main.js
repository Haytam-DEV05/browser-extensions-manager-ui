let a = []
fetch("../API/data.json")
  .then(response => {
    if (response.ok) return response.json()
  })
  .then(data => {
    a = data.data
    checkType()
  })

var type
const btns = document.querySelectorAll('.extensionsList .ulButtons button')
btns.forEach(b => {
  b.addEventListener('click', e => {
    btns.forEach(btn => btn.classList.remove('active'))
    e.target.classList.add('active')
    type = e.target.textContent
    checkType()
  })
})

function checkType () {
  if (!type || type === 'All') {
    getBoxes(a)
  } else if (type === 'Active') {
    getBoxes(a.filter(ele => ele.isActive === true))
  } else if (type === 'Inactive') {
    getBoxes(a.filter(ele => ele.isActive !== true))
  }
}

function getBoxes (boxes) {
  const boxesContainer = document.querySelector('.boxes')
  boxesContainer.innerHTML = ``
  boxes.forEach((b, index) => {
    boxesContainer.innerHTML += `
      <div class="box">
        <div>
          <img src=${b.logo} alt=${b.name} />
          <div class="info">
            <h3 class="name">${b.name}</h3>
            <p class="description">${b.description}</p>
          </div>
          <div class="top">
            <button class="remove" data-index="${index}">Remove</button>
            <div class="radio" data-index="${index}">
              <span class="cercle ${b.isActive ? 'active' : ''}"></span>
            </div>
          </div>
        </div>
      </div>
    `
  })
}

/* ========== Dark / Light Mode ========== */
const themeToggle = document.getElementById('themeToggle')

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode')
  themeToggle.src = './assets/images/icon-sun.svg'
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode')

  if (document.body.classList.contains('dark-mode')) {
    themeToggle.src = './assets/images/icon-sun.svg'
    localStorage.setItem('theme', 'dark')
  } else {
    themeToggle.src = './assets/images/icon-moon.svg'
    localStorage.setItem('theme', 'light')
  }
})




