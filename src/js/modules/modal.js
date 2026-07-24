import { animateModal, timingFunctions, clearForm } from "./helper"

const modal = () => {
	console.log('open modal');
	const modal = document.querySelector('.header-modal')
	const modalOrder = document.querySelector('.services-modal');
	const overlay = document.querySelector('.overlay');
	const buttons = document.querySelectorAll('a.fancyboxModal')
	
	let currentModal = null;
	let animationId = null

	const isMobile = () => {
		return window.innerWidth < 768
	}

	const openModal = (e) => {
		e.preventDefault()
		console.log(e.target);

		if(e.target && e.target.closest('.btn-warning')) {
				currentModal = modal;
				console.log('if');
				console.log(currentModal);
		} else if(e.target && e.target.closest('.btn-success')) {
			console.log('else if');
			currentModal = modalOrder;
			console.log(currentModal);
		}
		
		if (!currentModal) return

		currentModal.style.display = 'block'
		overlay.style.display = 'block';

		if (isMobile()) {
			currentModal.style.opacity = '1'
			currentModal.style.transform = 'scale(1) translateY(0)'
			return
		}
		
		currentModal.style.opacity = 0
		currentModal.style.transform = 'scale(0.8) translateY(-50px)'
		
		animateModal(
			timingFunctions.easeOut,
			(progress) => {
				currentModal.style.opacity = progress
				currentModal.style.transform = `scale(${0.8 + 0.2 * progress}) translateY(${-50 + 50 * progress}px)`
			},
			500
		)
	}

	const closeModal = () => {
		console.log('closeModal')
		if (!currentModal) return

		// Очищаем форму перед закрытием
		clearForm(currentModal, { 
			clearHidden: false,  // Не очищаем скрытые поля
			preserveSubject: true // Сохраняем поле subject, если нужно
		});

		if (isMobile()) {
			if (animationId) {
				cancelAnimationFrame(animationId)
				animationId = null
			}
			
			currentModal.style.display = 'none'
			overlay.style.display = 'none';
			
			// Дополнительная очистка после закрытия
			setTimeout(() => {
				clearForm(currentModal);
			}, 100);
			
			currentModal = null
			return
		}

		console.log(currentModal);
		if(currentModal) {
			const closingModal = currentModal

			animateModal(
			timingFunctions.easeIn,
			(progress) => {
				closingModal.style.opacity = 1 - progress
				closingModal.style.transform = `scale(${1 - 0.2 * progress}) translateY(${50 * progress}px)`
			},
			300
		)

		currentModal = null

		setTimeout(() => {
			closingModal.style.display = 'none'
			overlay.style.display = 'none';
			// Дополнительная очистка после закрытия
			clearForm(closingModal);
		}, 300)
		}
	}

	buttons.forEach(btn => {
		btn.addEventListener('click', (e) => {
			openModal(e)
		})
	})

	overlay.addEventListener('click', closeModal)

	document.addEventListener('click', (e) => {
		if (e.target.classList.contains('header-modal__close') || e.target.classList.contains('services-modal__close')) {
			closeModal()
		}
	})

	document.addEventListener('keydown', (e) => {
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
