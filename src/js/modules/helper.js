const animateModal = (timing, draw, duration) => {
		let animationId = null
		let start = performance.now()

		if (animationId) {
			cancelAnimationFrame(animationId)
			animationId = null
		}

		const animate = (time) => {
			let timeFraction = (time - start) / duration
			if (timeFraction > 1) timeFraction = 1

			let progress = timing(timeFraction)
			draw(progress)

			if (timeFraction < 1) {
				animationId = requestAnimationFrame(animate)
			} else {
				animationId = null
			}
		}

		animationId = requestAnimationFrame(animate)
		return animationId
	}

	// Функции для easing (законы изменения анимации)
	const timingFunctions = {
		// Линейная анимация
		linear: (timeFraction) => timeFraction,
		
		// Ease-in (ускорение в начале)
		easeIn: (timeFraction) => timeFraction * timeFraction,
		
		// Ease-out (замедление в конце)
		easeOut: (timeFraction) => 1 - Math.pow(1 - timeFraction, 3),
		
		// Ease-in-out (ускорение и замедление)
		easeInOut: (timeFraction) => {
			if (timeFraction < 0.5) {
				return 2 * timeFraction * timeFraction
			} else {
				return 1 - Math.pow(-2 * timeFraction + 2, 2) / 2
			}
		},
		
		// Эффект "пружины" (bounce)
		bounce: (timeFraction) => {
			for (let a = 0, b = 1; 1; a += b, b /= 2) {
				if (timeFraction >= (7 - 4 * a) / 11) {
					return -Math.pow((11 - 6 * a - 11 * timeFraction) / 4, 2) + Math.pow(b, 2)
				}
			}
		}
	}

	const clearForm = (modalElement, options = {}) => {
    if (!modalElement) {
        console.warn('⚠️ modalElement не передан для очистки');
        return;
    }

    const { clearHidden = false, preserveSubject = false } = options;

    // Находим все формы внутри модального окна
    const forms = modalElement.querySelectorAll('form');
    
    if (forms.length === 0) {
        console.log('ℹ️ В модальном окне не найдено форм для очистки');
        return;
    }

    forms.forEach(form => {
        // Очищаем все поля ввода
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            // Пропускаем скрытые поля, если не указано иное
            if (input.type === 'hidden' && !clearHidden) return;
            
            // Пропускаем кнопки
            if (input.type === 'submit' || input.type === 'button' || input.type === 'reset') return;
            
            // Сохраняем значение subject, если нужно
            if (preserveSubject && input.name === 'subject') {
                // Сохраняем значение, но не очищаем
                return;
            }

						// Очищаем значение
            input.value = '';
            
            // Сбрасываем стили ошибок
            input.style.borderColor = '';
            input.style.boxShadow = '';
            input.style.borderRadius = '';
            
            // Убираем классы ошибок
            input.classList.remove('error', 'is-invalid', 'is-valid');
            
            // Убираем атрибуты состояния валидации
            input.removeAttribute('aria-invalid');
            input.removeAttribute('aria-describedby');
            
            // Если это select, сбрасываем на первый пункт
            if (input.tagName === 'SELECT') {
                input.selectedIndex = 0;
                // Триггерим событие change для обновления связанных элементов
                const event = new Event('change', { bubbles: true });
                input.dispatchEvent(event);
            }

						// Сбрасываем дата-атрибуты
            if (input.dataset) {
                Object.keys(input.dataset).forEach(key => {
                    if (key.startsWith('clean') || key.startsWith('original')) {
                        delete input.dataset[key];
                    }
                });
            }
        });
        
        // Удаляем все сообщения об ошибках внутри формы
        const errors = form.querySelectorAll('.field-error, .general-error, .help-block.error, .form-status, .invalid-feedback, .valid-feedback');
        errors.forEach(error => {
            error.remove();
        });

				// Удаляем статусные блоки
        const statusBlocks = form.querySelectorAll('.form-status');
        statusBlocks.forEach(block => {
            block.remove();
        });
        
        // Сбрасываем валидацию
        form.classList.remove('was-validated', 'has-error', 'has-success');
        form.noValidate = true;
        
        // Удаляем атрибуты состояния формы
        form.removeAttribute('data-submitted');
        form.removeAttribute('data-valid');
    });
    
    // Удаляем все общие ошибки за пределами форм
    const generalErrors = modalElement.querySelectorAll('.general-error, .alert-danger, .alert-success');

		generalErrors.forEach(error => {
        // Удаляем только если это сообщение об ошибке, а не системное уведомление
        if (error.classList.contains('general-error') || 
            (error.classList.contains('alert') && error.textContent.includes('ошибка'))) {
            error.remove();
        }
    });
    
    // Очищаем любые статусные сообщения вне форм
    const statusMessages = modalElement.querySelectorAll('.form-status, .alert');
    statusMessages.forEach(msg => {
        if (msg.classList.contains('form-status') || 
            msg.classList.contains('alert-danger') || 
            msg.classList.contains('alert-success')) {
            msg.remove();
        }
    });
    
    // Сбрасываем атрибуты данных на модальном окне
    modalElement.removeAttribute('data-has-errors');
    modalElement.removeAttribute('data-submitted');
    
    console.log('🧹 Форма успешно очищена от ошибок и данных');
}

const clearFormById = (formId, options = {}) => {
    const form = document.getElementById(formId);
    if (!form) {
        console.warn(`⚠️ Форма с ID "${formId}" не найдена`);
        return;
    }
    
    // Создаем временный контейнер для формы, чтобы использовать clearForm
    const wrapper = document.createElement('div');
    form.parentNode.insertBefore(wrapper, form);
    wrapper.appendChild(form);
    
    clearForm(wrapper, options);
    
    // Возвращаем форму на место
    wrapper.parentNode.insertBefore(form, wrapper);
    wrapper.remove();
    
    console.log(`🧹 Форма "${formId}" очищена`);
}

const hasFormErrors = (modalElement) => {
    if (!modalElement) return false;
    
    const errors = modalElement.querySelectorAll('.field-error, .general-error');
    return errors.length > 0;
}

const highlightErrors = (modalElement) => {
    if (!modalElement) return;
    
    const errorFields = modalElement.querySelectorAll('.field-error');
    errorFields.forEach(error => {
        const parentGroup = error.closest('.form-group');
        if (parentGroup) {
            const input = parentGroup.querySelector('input, textarea, select');
            if (input) {
                input.style.borderColor = '#d9534f';
                input.classList.add('error');
            }
        }
    });
}

// Экспортируем все функции
export { 
    animateModal, 
    timingFunctions, 
    clearForm, 
    clearFormById,
    hasFormErrors,
    highlightErrors
}
