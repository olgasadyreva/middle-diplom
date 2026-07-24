import timer from './modules/timer'
import modal from './modules/modal'
import calc from './modules/calc'
import slider from './modules/slider'
import sliderCarousel from './modules/sliderCarousel'
import sendForm from './modules/sendForm'
import scrollUp from './modules/scrollUp'
import showSertificate from './modules/showSertificate'

document.addEventListener('DOMContentLoaded', () => {
	timer('31 december 2026', 'order_1')
	timer('31 december 2026', 'order_2')

	modal()

	calc()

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
})

showSertificate()

if (module.hot) {
	module.hot.accept()
}
