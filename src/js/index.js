// Импорт стилей)
// import '../css/bootstrap.min.css';
// import '../css/animate.css';
// import '../css/style.css';

// Импорт картинок
// import '../assets/images/favicon.ico';
// import '../assets/images/logotype.png';
// import '../robots.txt';

import timer from './modules/timer'
// import menu from './modules/menu'
import modal from './modules/modal'
// import modalOrder from './modules/modalOrder'
import calc from './modules/calc'
// import tabs from './modules/tabs'
import slider from './modules/slider'
import sliderCarousel from './modules/sliderCarousel'
import sendForm from './modules/sendForm'
import scrollUp from './modules/scrollUp'
import showSertificate from './modules/showSertificate'

document.addEventListener('DOMContentLoaded', () => {
	timer('31 december 2026', 'order_1')
	timer('31 december 2026', 'order_2')
	// menu();
	modal()
	// modalOrder();
	calc()
	// tabs();
	// slider();
	sliderCarousel('.swiper-benefits', 3, '.benefits__arrow', 30)
	sliderCarousel('.swiper-services', 2, '.services__arrow', 30)
	scrollUp()
	sendForm({
		formId: 'form1',
		calcData: 'calc-total',
	})

	sendForm({
		formId: 'form2',
		calcData: 'calc-total',
	})

	sendForm({
		formId: 'callback-form',
		calcData: 'calc-total',
	})

	sendForm({
		formId: 'callback-form-2',
		calcData: 'calc-total',
	})

	sendForm({
		formId: 'application-form',
		calcData: 'calc-total',
	})

	sendForm({
		formId: 'application-form-2',
		calcData: 'calc-total',
	})

	// sendForm({
	// 	formId: 'order_2',
	// });
})

showSertificate()

if (module.hot) {
	module.hot.accept()
}
