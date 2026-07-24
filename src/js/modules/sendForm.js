const sendForm = ({ formId, someElem = [], calcData = null }) => {
    // Получаем элемент формы
    const form = document.getElementById(formId);
    
    // Проверяем, что форма существует и это действительно форма
    if (!form || form.tagName !== 'FORM') {
        console.error(`Форма с ID "${formId}" не найдена или не является формой`);
        return;
    }

    const statusBlock = document.createElement('div');
    statusBlock.style.marginTop = '10px';
    statusBlock.style.padding = '10px';
    statusBlock.style.borderRadius = '4px';
    statusBlock.style.textAlign = 'center';
    
    const loadText = '⏳ Отправка данных...';
    const errorText = '❌ Ошибка отправки. Пожалуйста, попробуйте позже.';
    const successText = '✅ Спасибо! Наш менеджер свяжется с вами!';

		// Функция для получения данных калькулятора
    const getCalcData = () => {
        if (!calcData) return null;
        
        // Если передан объект с селекторами
        if (typeof calcData === 'object' && calcData.selectors) {
            const result = {};
            
            // Получаем значения по селекторам
            Object.entries(calcData.selectors).forEach(([key, selector]) => {
                const element = document.querySelector(selector);
                if (element) {
                    if (element.tagName === 'SELECT') {
                        result[key] = element.options[element.selectedIndex]?.text || element.value;
                    } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                        result[key] = element.value;
                    } else {
                        result[key] = element.textContent?.trim() || '';
                    }
                }
            });
// Получаем итоговую сумму
            if (calcData.totalSelector) {
                const totalElement = document.querySelector(calcData.totalSelector);
                if (totalElement) {
                    result.total = totalElement.value || totalElement.textContent?.trim() || '0';
                }
            }
            
            // Проверяем, был ли произведен расчет (есть ли данные в полях)
            const hasCalcData = Object.values(result).some(val => val && val !== '0' && val !== '');
            
            return hasCalcData ? result : null;
        }

				// Если передан ID элемента с итогом
        if (typeof calcData === 'string') {
            const totalElement = document.getElementById(calcData);
            if (totalElement) {
                const totalValue = totalElement.value || totalElement.textContent?.trim() || '0';
                // Проверяем, был ли произведен расчет (значение не 0 и не пустое)
                if (totalValue && totalValue !== '0') {
                    return { total: totalValue };
                }
            }
            return null;
        }
        
        return null;
    };

    // Установка масок ввода
    const setupInputMasks = (inputs) => {
        inputs.forEach(input => {
            const inputName = input.getAttribute('name');
            const inputType = input.getAttribute('type');

            input.addEventListener('input', function (e) {
                let value = this.value;

                // Для поля телефона
                if (inputName === 'phone' || inputType === 'tel') {
                    // Разрешаем только цифры и + в начале
                    let cleaned = value.replace(/[^0-9+]/g, '');
                    // Если есть +, он должен быть только в начале
                    const plusIndex = cleaned.indexOf('+');
                    if (plusIndex > 0) {
                        cleaned = cleaned.substring(0, plusIndex) + cleaned.substring(plusIndex + 1).replace(/\+/g, '');
                    }
                    if (cleaned.indexOf('+') > 0) {
                        cleaned = cleaned.replace(/\+/g, '');
                    }
                    // Ограничиваем длину
                    if (cleaned.length > 16) {
                        cleaned = cleaned.slice(0, 16);
                    }
                    this.value = cleaned;
                    this.dataset.cleanValue = cleaned;
                }
                
                // Для поля имени
                if (inputName === 'fio' || inputName === 'name') {
                    // Разрешаем только буквы (кириллица, латиница), пробелы и дефисы
                    this.value = value.replace(/[^а-яА-Яa-zA-ZёЁ\s-]/g, '');
                }
            });

            // Обработка вставки из буфера обмена
            input.addEventListener('paste', function (e) {
                setTimeout(() => {
                    const event = new Event('input', { bubbles: true });
                    this.dispatchEvent(event);
                }, 0);
            });
        });
    };

    // Валидация полей
    const validate = (inputs) => {
        let isValid = true;
        let errorMessages = [];

        // Очищаем предыдущие ошибки
        inputs.forEach(input => {
            const parentGroup = input.closest('.form-group');
            if (parentGroup) {
                const existingError = parentGroup.querySelector('.field-error');
                if (existingError) {
                    existingError.remove();
                }
                input.style.borderColor = '';
            }
        });

        // Удаляем общие ошибки
        // const generalError = form.querySelector('.general-error');
        // if (generalError) {
        //     generalError.remove();
        // }

        inputs.forEach(input => {
            const value = input.value.trim();
            const inputName = input.getAttribute('name');
            const inputType = input.getAttribute('type');
            const isRequired = input.classList.contains('required') || input.hasAttribute('required');

            // Проверяем только обязательные поля
            if (!isRequired) return;

            // Проверка на пустоту
            if (!value) {
                isValid = false;
                errorMessages.push('Все обязательные поля должны быть заполнены');
                showFieldError(input, 'Поле обязательно для заполнения');
                return;
            }

            // Проверка имени
            if (inputName === 'fio' || inputName === 'name') {
                if (value.length < 2) {
                    isValid = false;
                    errorMessages.push('Имя должно содержать минимум 2 символа');
                    showFieldError(input, 'Минимум 2 символа');
                    return;
                }
                // Имя должно содержать только буквы, пробелы и дефисы
                if (!/^[а-яА-Яa-zA-ZёЁ\s-]+$/.test(value)) {
                    isValid = false;
                    errorMessages.push('Имя должно содержать только буквы');
                    showFieldError(input, 'Только буквы, пробелы и дефисы');
                    return;
                }
            }

            // Проверка телефона
            if (inputName === 'phone' || inputType === 'tel') {
                // Удаляем все не цифры для подсчета
                const digitsOnly = value.replace(/[^0-9]/g, '');
                
                if (digitsOnly.length < 11) {
                    isValid = false;
                    errorMessages.push('Введите корректный номер телефона (минимум 11 цифр)');
                    showFieldError(input, 'Минимум 11 цифр');
                    return;
                }

                // Проверяем что только цифры и плюс
                if (!/^\+?[0-9]+$/.test(value)) {
                    isValid = false;
                    errorMessages.push('Телефон должен содержать только цифры и символ +');
                    showFieldError(input, 'Только цифры и +');
                    return;
                }
            }
        });

        // Показываем общее сообщение об ошибке, если есть
        if (!isValid && errorMessages.length > 0) {
            const uniqueErrors = [...new Set(errorMessages)];
            showGeneralError(form, uniqueErrors.join('. '));
        }

        return isValid;
    };

    // Показать ошибку поля
    const showFieldError = (input, message) => {
        const parentGroup = input.closest('.form-group');
        if (!parentGroup) return;

        input.style.borderColor = '#d9534f';
        
        // Удаляем старую ошибку, если есть
        const oldError = parentGroup.querySelector('.field-error');
        if (oldError) {
            oldError.remove();
        }
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#d9534f';
        errorDiv.style.fontSize = '12px';
        errorDiv.style.marginTop = '5px';
        errorDiv.style.paddingLeft = '12px';
        errorDiv.textContent = message;
        
        parentGroup.appendChild(errorDiv);
    };

    // Показать общую ошибку
    const showGeneralError = (formElement, message) => {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'general-error alert alert-danger';
        errorDiv.style.marginBottom = '15px';
        errorDiv.style.padding = '10px';
        errorDiv.style.borderRadius = '4px';
        errorDiv.style.backgroundColor = '#f2dede';
        errorDiv.style.border = '1px solid #ebccd1';
        errorDiv.style.color = '#a94442';
        errorDiv.textContent = message;
        formElement.prepend(errorDiv);

    // Автоскрытие через 5 секунд
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    };

    // Отправка данных на сервер
    const sendData = (data) => {
        return fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json',
            },
        }).then(res => {
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        });
    };

    // Обработчик отправки формы
    const submitForm = (event) => {
        if (event) {
            event.preventDefault();
        }
        
        const formElements = form.querySelectorAll('input, textarea, select');
        
        // Удаляем старые статусы
        const oldStatus = form.querySelector('.form-status');
        if (oldStatus) {
            oldStatus.remove();
        }

        // Валидация
        if (!validate(formElements)) {
            console.log('❌ Форма не прошла валидацию');
            return;
        }

        console.log('✅ Форма прошла валидацию');

        // Собираем данные - используем form.elements вместо FormData для надежности
        const formBody = {};
        
        // Проходим по всем элементам формы
        for (let i = 0; i < form.elements.length; i++) {
            const element = form.elements[i];
            const name = element.getAttribute('name');
            
            // Пропускаем элементы без имени
            if (!name) continue;
            
            // Обрабатываем разные типы полей
            if (element.type === 'checkbox') {
                formBody[name] = element.checked;
            } else if (element.type === 'radio') {
                if (element.checked) {
                    formBody[name] = element.value;
                }
            } else if (element.type === 'submit' || element.type === 'button') {
                // Пропускаем кнопки
                continue;
            } else {
                let value = element.value.trim();
                
                // Если поле телефона, сохраняем только цифры
                if (name === 'phone') {
                    const digitsOnly = value.replace(/[^0-9]/g, '');
                    formBody[name] = digitsOnly;
                } else {
                    formBody[name] = value;
                }
            }
        }

        // Добавляем дополнительные данные
        someElem.forEach(elem => {
            const element = document.getElementById(elem.id);
            if (element) {
                if (elem.type === 'block') {
                    formBody[elem.id] = element.textContent.trim();
                } else if (elem.type === 'input') {
                    formBody[elem.id] = element.value.trim();
                }
            }
        });

				// Добавляем данные калькулятора, если они есть
        const calcDataResult = getCalcData();
        if (calcDataResult) {
            // Если есть итоговая сумма, добавляем ее
            if (calcDataResult.total) {
                formBody['calc-total'] = calcDataResult.total;
            }
            
            // Добавляем остальные данные калькулятора
            Object.keys(calcDataResult).forEach(key => {
                if (key !== 'total') {
                    formBody[`calc-${key}`] = calcDataResult[key];
                }
            });
            
            console.log('📊 Данные калькулятора добавлены:', calcDataResult);
        }

        // Добавляем временную метку и ID формы
        formBody.timestamp = new Date().toISOString();
        formBody.formId = formId;

        // Показываем статус загрузки
        statusBlock.className = 'form-status';
        statusBlock.textContent = loadText;
        statusBlock.style.color = '#31708f';
        statusBlock.style.backgroundColor = '#d9edf7';
        statusBlock.style.border = '1px solid #bce8f1';
        form.appendChild(statusBlock);

        console.log('📤 Отправка данных:', formBody);

        // Отправка
        sendData(formBody)
            .then(data => {
                console.log('✅ Успешно отправлено:', data);
                
                statusBlock.textContent = successText;
                statusBlock.style.color = '#3c763d';
                statusBlock.style.backgroundColor = '#dff0d8';
                statusBlock.style.border = '1px solid #d6e9c6';
                
                // Очищаем поля
                for (let i = 0; i < form.elements.length; i++) {
                    const element = form.elements[i];
                    if (element.type !== 'submit' && element.type !== 'button' && element.type !== 'hidden') {
                        element.value = '';
                        element.style.borderColor = '';
                    }
                    // Убираем ошибки полей
                    const parentGroup = element.closest('.form-group');
                    if (parentGroup) {
                        const error = parentGroup.querySelector('.field-error');
                        if (error) error.remove();
                    }
                }

                // Убираем статус через 5 секунд
                setTimeout(() => {
                    if (statusBlock.parentNode) {
                        statusBlock.remove();
                    }
                }, 5000);
            })
            .catch(error => {
                console.error('❌ Ошибка отправки:', error);
                
                statusBlock.textContent = errorText;
                statusBlock.style.color = '#a94442';
                statusBlock.style.backgroundColor = '#f2dede';
                statusBlock.style.border = '1px solid #ebccd1';
                
                setTimeout(() => {
                    if (statusBlock.parentNode) {
                        statusBlock.remove();
                    }
                }, 5000);
            });
    };

    try {
        // Устанавливаем маски ввода
        const allInputs = form.querySelectorAll('input, textarea');
        setupInputMasks(allInputs);

        // Обработчик отправки
        form.addEventListener('submit', submitForm);

        // Добавляем обработку потери фокуса для мгновенной валидации
        allInputs.forEach(input => {
            input.addEventListener('blur', function() {
                const parentGroup = this.closest('.form-group');
                if (parentGroup) {
                    const error = parentGroup.querySelector('.field-error');
                    if (error) {
                        // Проверяем, исправлено ли поле
                        const value = this.value.trim();
                        const inputName = this.getAttribute('name');
                        
                        if (inputName === 'phone' || this.getAttribute('type') === 'tel') {
                            const digitsOnly = value.replace(/[^0-9]/g, '');
                            if (digitsOnly.length >= 11 && /^\+?[0-9]+$/.test(value)) {
                                error.remove();
                                this.style.borderColor = '';
                            }
                        } else if (inputName === 'fio' || inputName === 'name') {
                            if (value.length >= 2 && /^[а-яА-Яa-zA-ZёЁ\s-]+$/.test(value)) {
                                error.remove();
                                this.style.borderColor = '';
                            }
                        }
                    }
                }
            });
        });

        console.log(`✅ Форма с ID "${formId}" успешно инициализирована`);
    } catch (error) {
        console.error('❌ Ошибка инициализации формы:', error.message);
    }
};

export default sendForm;
