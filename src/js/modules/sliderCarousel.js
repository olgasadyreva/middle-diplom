import Swiper from 'swiper'
import 'swiper/css'
import { Navigation } from 'swiper/modules';
// import 'swiper/css/navigation';

const sliderCarousel = (swiperClass, countSlides, navigationClass, spaceBetween) => {
	const swiper = new Swiper(swiperClass, {
		loop: true,
		slidesPerView: 1,
		spaceBetween: 0,
		modules: [Navigation],
		observer: true,
		observeParents: true,
		resizeObserver: true,
		navigation: {
			nextEl: `${navigationClass}--right`,
			prevEl: `${navigationClass}--left`,
		},
		breakpoints: {
			576: {
				slidesPerView: countSlides,
				spaceBetween: spaceBetween,
			},
		},
	})
	console.log(swiper)
}

export default sliderCarousel
