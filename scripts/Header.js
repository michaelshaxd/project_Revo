class Header {
  stateClasses = {
    isOpened: 'is-opened',
    isActive: 'is-active',
    isHidden: 'is-hidden',
    isLocked: 'is-locked',
  }

  constructor() {
    this.headerElement = document.querySelector('[data-js-header]')
    this.burgerButtonElement = this.headerElement.querySelector('[data-js-burger-button]')
    this.overlayElement = this.headerElement.querySelector('[data-js-overlay]')
    this.videoElement = this.headerElement.querySelector('[data-js-video]')
    this.playButtonElement = this.headerElement.querySelector('[data-js-video-play-button]')

    this.onBurgerButtonClick()
    this.onPlayButtonClick()
    this.onVideoPause()
    this.onVideoPlay()
  }

  onBurgerButtonClick() {
    this.burgerButtonElement.addEventListener('click', () => {
      this.overlayElement.classList.toggle(this.stateClasses.isOpened)
      this.burgerButtonElement.classList.toggle(this.stateClasses.isActive)
      document.documentElement.classList.toggle(this.stateClasses.isLocked)
    })
  }

  onPlayButtonClick() {
    this.playButtonElement.addEventListener('click', () => {
      this.videoElement.play()
      this.playButtonElement.classList.add(this.stateClasses.isHidden)
    })
  }

  onVideoPause() {
    this.videoElement.addEventListener('pause', () => {
      this.playButtonElement.classList.remove(this.stateClasses.isHidden)
    })
  }

  onVideoPlay() {
    this.videoElement.addEventListener('play', () => {
      this.playButtonElement.classList.add(this.stateClasses.isHidden)
    })
  }
}

export default Header