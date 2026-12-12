import { smoothScroll } from './helpers';

export default function Accordions(wrapper) {
    var acc = wrapper.getElementsByClassName("accordion");
    var i;

    for (i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            this.classList.toggle("active");
            var panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
            } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
            }
            setTimeout(() => {

                smoothScroll('.panel');

              }, 100);
        });
    }
}
