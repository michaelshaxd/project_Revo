class SectionSlider {
  selectors = {
    sectionSlider: '[data-js-section-slider]',
    slider: '[data-js-slider]',
    previosButton: '[data-js-slider-previous-button]',
    nextButton: '[data-js-slider-next-button]',
    sliderCard: '[data-js-slider-card]',
  }

  stateClasses = {
    isScrolledToRight: 'is-scrolled-to-right',
    isScrolledToEnd: 'is-scrolled-to-end',
  }

  constructor(element) {
    this.sectionSliderElement = element;
    this.previosButtonElement = this.sectionSliderElement.querySelector(this.selectors.previosButton);
    this.nextButtonElement = this.sectionSliderElement.querySelector(this.selectors.nextButton);
    this.cardElement = this.sectionSliderElement.querySelector(this.selectors.sliderCard);

    if (this.cardElement) {
      this.onButtonClick();
      this.onScroll();
    }
  }

  onButtonClick() {
    this.cardWidth = this.cardElement.offsetWidth + 10;
    this.cardWidthReverse = this.cardWidth * -1;

    this.onPreviousButtonClick();
    this.onNextButtonClick();
  }

  onPreviousButtonClick() {
    this.previosButtonElement.addEventListener('click', () => this.sectionSliderElement.scrollBy({
      left: this.cardWidthReverse,
      behavior: "smooth"
    }));
  }

  onNextButtonClick() {
    this.nextButtonElement.addEventListener('click', () => this.sectionSliderElement.scrollBy({
      left: this.cardWidth,
      behavior: "smooth"
    }));
  }

  onScroll() {
    this.sectionSliderElement.addEventListener('scroll', () => {
      if (this.sectionSliderElement.scrollLeft > 1) {
        this.sectionSliderElement.classList.add(this.stateClasses.isScrolledToRight);
      } else {
        this.sectionSliderElement.classList.remove(this.stateClasses.isScrolledToRight);
      }

      const isEnded =
        this.sectionSliderElement.scrollLeft
        + this.sectionSliderElement.clientWidth
        >= this.sectionSliderElement.scrollWidth;

      if (isEnded) {
        this.sectionSliderElement.classList.add(this.stateClasses.isScrolledToEnd);
      }
      else {
        this.sectionSliderElement.classList.remove(this.stateClasses.isScrolledToEnd);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const sectionSliders = document.querySelectorAll('[data-js-slider]');

  sectionSliders.forEach(slider => {
    new SectionSlider(slider);
  });
});

export default SectionSlider;