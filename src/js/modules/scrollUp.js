const scrollUp = () => {
	const topBtn = document.querySelector('.smooth-scroll')

	const smoothScrollTo = (element, duration) => {
		const targetPosition = element.getBoundingClientRect().top + window.pageYOffset
		const startPosition = window.pageYOffset
		let start = null

		const animation = currentTime => {
			if (start === null) start = currentTime
			const timeElapsed = currentTime - start
			const run = easeInOutCubic(timeElapsed, startPosition, targetPosition - startPosition, duration)
			window.scrollTo(0, run)
			if (timeElapsed < duration) requestAnimationFrame(animation)
		}

		const easeInOutCubic = (t, b, c, d) => {
			t /= d / 2
			if (t < 1) return (c / 2) * t * t * t + b
			t -= 2
			return (c / 2) * (t * t * t + 2) + b
		}

		requestAnimationFrame(animation)
	}

	const checkPositionScroll = () => {
		const firstScreen = document.getElementById('offer')
		if (!firstScreen) return

		const blockOffset = firstScreen.getBoundingClientRect().top + firstScreen.getBoundingClientRect().height + 160;
		console.log(blockOffset);
		const scrollTop = window.pageYOffset || document.documentElement.scrollTop

		if (scrollTop >= blockOffset) {
			topBtn.classList.add('visible')
		} else {
			topBtn.classList.remove('visible')
		}
	}

	if (topBtn) {
		topBtn.addEventListener('click', () => {
			smoothScrollTo(document.documentElement, 500)
		})
	}

	document.addEventListener('scroll', checkPositionScroll)
}

export default scrollUp
