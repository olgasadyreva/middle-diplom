const sendForm = ({ formId, someElem = [], calcData = null }) => {
	const form = document.getElementById(formId)

	if (!form || form.tagName !== 'FORM') {
		return
	}

	const statusBlock = document.createElement('div')
	statusBlock.style.marginTop = '10px'
	statusBlock.style.padding = '10px'
	statusBlock.style.borderRadius = '4px'
	statusBlock.style.textAlign = 'center'

	const loadText = 'Отправка данных...'
	const errorText = 'Ошибка отправки. Пожалуйста, попробуйте позже.'
	const successText = 'Спасибо! Наш менеджер свяжется с вами!'

	const getCalcData = () => {
		if (!calcData) return null

		if (typeof calcData === 'object' && calcData.selectors) {
			const result = {}

			Object.entries(calcData.selectors).forEach(([key, selector]) => {
				const element = document.querySelector(selector)
				if (element) {
					if (element.tagName === 'SELECT') {
						result[key] = element.options[element.selectedIndex]?.text || element.value
					} else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
						result[key] = element.value
					} else {
						result[key] = element.textContent?.trim() || ''
					}
				}
			})

			if (calcData.totalSelector) {
				const totalElement = document.querySelector(calcData.totalSelector)
				if (totalElement) {
					result.total = totalElement.value || totalElement.textContent?.trim() || '0'
				}
			}

			const hasCalcData = Object.values(result).some(val => val && val !== '0' && val !== '')

			return hasCalcData ? result : null
		}

		if (typeof calcData === 'string') {
			const totalElement = document.getElementById(calcData)
			if (totalElement) {
				const totalValue = totalElement.value || totalElement.textContent?.trim() || '0'

				if (totalValue && totalValue !== '0') {
					return { total: totalValue }
				}
			}
			return null
		}

		return null
	}

	const setupInputMasks = inputs => {
		inputs.forEach(input => {
			const inputName = input.getAttribute('name')
			const inputType = input.getAttribute('type')

			input.addEventListener('input', function (e) {
				let value = this.value

				// Для поля телефона
				if (inputName === 'phone' || inputType === 'tel') {
					// Разрешаем только цифры и + в начале
					let cleaned = value.replace(/[^0-9+]/g, '')
					// Если есть +, он должен быть только в начале
					const plusIndex = cleaned.indexOf('+')
					if (plusIndex > 0) {
						cleaned = cleaned.substring(0, plusIndex) + cleaned.substring(plusIndex + 1).replace(/\+/g, '')
					}
					if (cleaned.indexOf('+') > 0) {
						cleaned = cleaned.replace(/\+/g, '')
					}

					if (cleaned.length > 16) {
						cleaned = cleaned.slice(0, 16)
					}
					this.value = cleaned
					this.dataset.cleanValue = cleaned
				}

				// Для поля имени
				if (inputName === 'fio' || inputName === 'name') {
					// Разрешаем только буквы (кириллица, латиница), пробелы и дефисы
					this.value = value.replace(/[^а-яА-Яa-zA-ZёЁ\s-]/g, '')
				}
			})

			// Обработка вставки из буфера обмена
			input.addEventListener('paste', function (e) {
				setTimeout(() => {
					const event = new Event('input', { bubbles: true })
					this.dispatchEvent(event)
				}, 0)
			})
		})
	}

	const validate = inputs => {
		let isValid = true
		let errorMessages = []

		inputs.forEach(input => {
			const parentGroup = input.closest('.form-group')
			if (parentGroup) {
				const existingError = parentGroup.querySelector('.field-error')
				if (existingError) {
					existingError.remove()
				}
				input.style.borderColor = ''
			}
		})

		inputs.forEach(input => {
			const value = input.value.trim()
			const inputName = input.getAttribute('name')
			const inputType = input.getAttribute('type')
			const isRequired = input.classList.contains('required') || input.hasAttribute('required')

			if (!isRequired) return

			if (!value) {
				isValid = false
				errorMessages.push('Все обязательные поля должны быть заполнены')
				showFieldError(input, 'Поле обязательно для заполнения')
				return
			}

			if (inputName === 'fio' || inputName === 'name') {
				if (value.length < 2) {
					isValid = false
					errorMessages.push('Имя должно содержать минимум 2 символа')
					showFieldError(input, 'Минимум 2 символа')
					return
				}
				// Имя должно содержать только буквы, пробелы и дефисы
				if (!/^[а-яА-Яa-zA-ZёЁ\s-]+$/.test(value)) {
					isValid = false
					errorMessages.push('Имя должно содержать только буквы')
					showFieldError(input, 'Только буквы, пробелы и дефисы')
					return
				}
			}

			// Проверка телефона
			if (inputName === 'phone' || inputType === 'tel') {
				const digitsOnly = value.replace(/[^0-9]/g, '')

				if (digitsOnly.length < 11) {
					isValid = false
					errorMessages.push('Введите корректный номер телефона (минимум 11 цифр)')
					showFieldError(input, 'Минимум 11 цифр')
					return
				}

				// Проверяем что только цифры и плюс
				if (!/^\+?[0-9]+$/.test(value)) {
					isValid = false
					errorMessages.push('Телефон должен содержать только цифры и символ +')
					showFieldError(input, 'Только цифры и +')
					return
				}
			}
		})

		if (!isValid && errorMessages.length > 0) {
			const uniqueErrors = [...new Set(errorMessages)]
			showGeneralError(form, uniqueErrors.join('. '))
		}

		return isValid
	}

	const showFieldError = (input, message) => {
		const parentGroup = input.closest('.form-group')
		if (!parentGroup) return

		input.style.borderColor = '#d9534f'

		const oldError = parentGroup.querySelector('.field-error')
		if (oldError) {
			oldError.remove()
		}

		const errorDiv = document.createElement('div')
		errorDiv.className = 'field-error'
		errorDiv.style.color = '#d9534f'
		errorDiv.style.fontSize = '12px'
		errorDiv.style.marginTop = '5px'
		errorDiv.style.paddingLeft = '12px'
		errorDiv.textContent = message

		parentGroup.appendChild(errorDiv)
	}

	const showGeneralError = (formElement, message) => {
		const errorDiv = document.createElement('div')
		errorDiv.className = 'general-error alert alert-danger'
		errorDiv.style.marginBottom = '15px'
		errorDiv.style.padding = '10px'
		errorDiv.style.borderRadius = '4px'
		errorDiv.style.backgroundColor = '#f2dede'
		errorDiv.style.border = '1px solid #ebccd1'
		errorDiv.style.color = '#a94442'
		errorDiv.textContent = message
		formElement.prepend(errorDiv)

		setTimeout(() => {
			if (errorDiv.parentNode) {
				errorDiv.remove()
			}
		}, 5000)
	}

	const sendData = data => {
		return fetch('https://jsonplaceholder.typicode.com/posts', {
			method: 'POST',
			body: JSON.stringify(data),
			headers: {
				'Content-Type': 'application/json',
			},
		}).then(res => {
			if (!res.ok) {
				throw new Error('Network response was not ok')
			}
			return res.json()
		})
	}

	const submitForm = event => {
		if (event) {
			event.preventDefault()
		}

		const formElements = form.querySelectorAll('input, textarea, select')

		const oldStatus = form.querySelector('.form-status')
		if (oldStatus) {
			oldStatus.remove()
		}

		if (!validate(formElements)) {
			return
		}

		const formBody = {}

		for (let i = 0; i < form.elements.length; i++) {
			const element = form.elements[i]
			const name = element.getAttribute('name')

			if (!name) continue

			if (element.type === 'checkbox') {
				formBody[name] = element.checked
			} else if (element.type === 'radio') {
				if (element.checked) {
					formBody[name] = element.value
				}
			} else if (element.type === 'submit' || element.type === 'button') {
				continue
			} else {
				let value = element.value.trim()

				if (name === 'phone') {
					const digitsOnly = value.replace(/[^0-9]/g, '')
					formBody[name] = digitsOnly
				} else {
					formBody[name] = value
				}
			}
		}
		someElem.forEach(elem => {
			const element = document.getElementById(elem.id)
			if (element) {
				if (elem.type === 'block') {
					formBody[elem.id] = element.textContent.trim()
				} else if (elem.type === 'input') {
					formBody[elem.id] = element.value.trim()
				}
			}
		})

		const calcDataResult = getCalcData()
		if (calcDataResult) {
			if (calcDataResult.total) {
				formBody['calc-total'] = calcDataResult.total
			}

			Object.keys(calcDataResult).forEach(key => {
				if (key !== 'total') {
					formBody[`calc-${key}`] = calcDataResult[key]
				}
			})
		}

		// Добавляем временную метку и ID формы
		formBody.timestamp = new Date().toISOString()
		formBody.formId = formId

		// Показываем статус загрузки
		statusBlock.className = 'form-status'
		statusBlock.textContent = loadText
		statusBlock.style.color = '#31708f'
		statusBlock.style.backgroundColor = '#d9edf7'
		statusBlock.style.border = '1px solid #bce8f1'
		form.appendChild(statusBlock)

		sendData(formBody)
			.then(data => {
				statusBlock.style.backgroundColor = '#dff0d8'
				statusBlock.style.border = '1px solid #d6e9c6'

				for (let i = 0; i < form.elements.length; i++) {
					const element = form.elements[i]
					if (element.type !== 'submit' && element.type !== 'button' && element.type !== 'hidden') {
						element.value = ''
						element.style.borderColor = ''
					}

					const parentGroup = element.closest('.form-group')
					if (parentGroup) {
						const error = parentGroup.querySelector('.field-error')
						if (error) error.remove()
					}
				}

				setTimeout(() => {
					if (statusBlock.parentNode) {
						statusBlock.remove()
					}
				}, 5000)
			})
			.catch(error => {
				statusBlock.textContent = errorText
				statusBlock.style.color = '#a94442'
				statusBlock.style.backgroundColor = '#f2dede'
				statusBlock.style.border = '1px solid #ebccd1'

				setTimeout(() => {
					if (statusBlock.parentNode) {
						statusBlock.remove()
					}
				}, 5000)
			})
	}

	try {
		const allInputs = form.querySelectorAll('input, textarea')
		setupInputMasks(allInputs)

		form.addEventListener('submit', submitForm)

		allInputs.forEach(input => {
			input.addEventListener('blur', function () {
				const parentGroup = this.closest('.form-group')
				if (parentGroup) {
					const error = parentGroup.querySelector('.field-error')
					if (error) {
						const value = this.value.trim()
						const inputName = this.getAttribute('name')

						if (inputName === 'phone' || this.getAttribute('type') === 'tel') {
							const digitsOnly = value.replace(/[^0-9]/g, '')
							if (digitsOnly.length >= 11 && /^\+?[0-9]+$/.test(value)) {
								error.remove()
								this.style.borderColor = ''
							}
						} else if (inputName === 'fio' || inputName === 'name') {
							if (value.length >= 2 && /^[а-яА-Яa-zA-ZёЁ\s-]+$/.test(value)) {
								error.remove()
								this.style.borderColor = ''
							}
						}
					}
				}
			})
		})
	} catch (error) {
		console.error('Ошибка инициализации формы:', error.message)
	}
}

export default sendForm
