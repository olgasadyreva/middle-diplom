import { animateModal, timingFunctions, clearForm } from './helper'

const modal = () => {
	const modal = document.querySelector('.header-modal')
	const modalOrder = document.querySelector('.services-modal')
	const overlay = document.querySelector('.overlay')
	const buttons = document.querySelectorAll('a.fancyboxModal')

	let currentModal = null
	let animationId = null

	const isMobile = () => {
		return window.innerWidth < 768
	}

	const openModal = e => {
		e.preventDefault()

		if (e.target && e.target.closest('.btn-warning')) {
			currentModal = modal
		} else if (e.target && e.target.closest('.btn-success')) {
			currentModal = modalOrder
		}

		if (!currentModal) return

		currentModal.style.display = 'block'
		overlay.style.display = 'block'

		if (isMobile()) {
			currentModal.style.opacity = '1'
			currentModal.style.transform = 'scale(1) translateY(0)'
			return
		}

		currentModal.style.opacity = 0
		currentModal.style.transform = 'scale(0.8) translateY(-50px)'

		animateModal(
			timingFunctions.easeOut,
			progress => {
				currentModal.style.opacity = progress
				currentModal.style.transform = `scale(${0.8 + 0.2 * progress}) translateY(${-50 + 50 * progress}px)`
			},
			500,
		)
	}

	const closeModal = () => {
		if (!currentModal) return

		clearForm(currentModal, {
			clearHidden: false,
			preserveSubject: true,
		})

		if (isMobile()) {
			if (animationId) {
				cancelAnimationFrame(animationId)
				animationId = null
			}

			currentModal.style.display = 'none'
			overlay.style.display = 'none'

			setTimeout(() => {
				clearForm(currentModal)
			}, 100)

			currentModal = null
			return
		}

		if (currentModal) {
			const closingModal = currentModal

			animateModal(
				timingFunctions.easeIn,
				progress => {
					closingModal.style.opacity = 1 - progress
					closingModal.style.transform = `scale(${1 - 0.2 * progress}) translateY(${50 * progress}px)`
				},
				300,
			)

			currentModal = null

			setTimeout(() => {
				closingModal.style.display = 'none'
				overlay.style.display = 'none'
				clearForm(closingModal)
			}, 300)
		}
	}

	buttons.forEach(btn => {
		btn.addEventListener('click', e => {
			openModal(e)
		})
	})

	overlay.addEventListener('click', closeModal)

	document.addEventListener('click', e => {
		if (e.target.classList.contains('header-modal__close') || e.target.classList.contains('services-modal__close')) {
			closeModal()
		}
	})

	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && currentModal && currentModal.style.display === 'block') {
			closeModal()
		}
	})

	window.addEventListener('resize', () => {
		if (currentModal && currentModal.style.display === 'block') {
			if (isMobile()) {
				if (animationId) {
					cancelAnimationFrame(animationId)
					animationId = null
				}
				currentModal.style.opacity = '1'
				currentModal.style.transform = 'scale(1) translateY(0)'
			}
		}
	})
}

export default modal
