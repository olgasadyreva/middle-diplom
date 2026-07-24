import { animateModal, timingFunctions } from './helper'

const modalOrder = () => {
	console.log('open modal')
	const modalOrders = document.querySelectorAll('.services-modal')
	const buttons = document.querySelectorAll('.fancyboxModal:not(.btn-lg), .fancyboxModal:not(.btn-block)')

	let currentModal;
	let animationId = null

	const isMobile = () => {
		return window.innerWidth < 768
	}

	const openModal = (currentModal) => {
		currentModal.style.display = 'block'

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
				currentModal.stylecurrentModal = `scale(${0.8 + 0.2 * progress}) translateY(${-50 + 50 * progress}px)`
			},
			500,
		)
	}

	const closeModal = (currentModal) => {
		if (isMobile()) {
			if (animationId) {
				cancelAnimationFrame(animationId)
				animationId = null
			}

			currentModal.style.display = 'none'
			return
		}

		animateModal(
			timingFunctions.easeIn,
			progress => {
				currentModal.style.opacity = 1 - progress
				currentModal.style.transform = `scale(${1 - 0.2 * progress}) translateY(${50 * progress}px)`
			},
			300,
		)

		setTimeout(() => {
			currentModal.style.display = 'none'
		}, 300)
	}

	buttons.forEach(btn => {
		currentModal = document.querySelector('.services-modal.services-modal--opened')
		btn.addEventListener('click', (event) => {
			event.preventDefault()
			openModal(currentModal)
		})
	})

	modalOrders.forEach(modalOrder => {
		modalOrder.addEventListener('click', e => {
			e.preventDefault();
			currentModal = document.querySelector('.services-modal.services-modal--opened')
			if (!e.target.closest('.fancybox-skin') || e.target.classList.contains('services-modal__close')) {
				closeModal(currentModal)
			}
		})
	})

	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && modalOrder.style.display === 'block') {
			closeModal()
		}
	})

	window.addEventListener('resize', () => {
		modalOrders.forEach(modalOrder => {
		if (modalOrder.style.display === 'block') {
			if (isMobile()) {
				if (animationId) {
					cancelAnimationFrame(animationId)
					animationId = null
				}
				modalOrder.style.opacity = '1'
				modalOrder.style.transform = 'scale(1) translateY(0)'
			}
	}
		});
	})
}

export default modalOrder
