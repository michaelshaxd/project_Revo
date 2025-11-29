class Gift {
  selectors = {
    root: '[data-js-gift]',
    button: '[data-js-gift-button]',
    giftBody: '[data-js-gift-body]',
    image: '[data-js-gift-image]'
  }

  stateClasses = {
    isActive: 'is-active',
    isShowing: 'is-showing',
  }

  constructor() {
    this.giftElement = document.querySelector(this.selectors.root)
    this.imageElements = this.giftElement.querySelectorAll(this.selectors.image)
    this.bodyElements = this.giftElement.querySelectorAll(this.selectors.giftBody)
    this.buttonElements = this.giftElement.querySelectorAll(this.selectors.button)

    this.onButtonClick()
  }

  onButtonClick() {
    this.buttonElements.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        this.removeClasses()
        this.addClasses(index)
      })
    })
  }

  removeClasses() {
    this.bodyElements.forEach((el) => {
      el.classList.remove(this.stateClasses.isShowing)
    })
    this.imageElements.forEach((img) => {
      img.classList.remove(this.stateClasses.isShowing)
    })
    this.buttonElements.forEach((btn) => {
      btn.classList.remove(this.stateClasses.isActive)
    })
  }

  addClasses(index) {
    this.bodyElements[index].classList.add(this.stateClasses.isShowing)
    this.imageElements[index].classList.add(this.stateClasses.isShowing)
    this.buttonElements[index].classList.add(this.stateClasses.isActive)
  }
}

export default Gift