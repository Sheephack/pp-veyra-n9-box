import animationsCSS from './js/animations-css';
import Accordions from './js/accordion';

(function init() {
  const siteWrapper = document.querySelector('#site-wrapper');

  if (siteWrapper) {

    Accordions(siteWrapper)

    if ( siteWrapper.classList.contains('animations-active') ) {
      const animates = document.querySelectorAll('.animate');
      if (animates.length > 0) {
          animationsCSS(animates);
      }
    }

  } else {

    setTimeout(init, 1000);
  }
})();
