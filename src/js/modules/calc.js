const calc = () => {
	const calcBlock = document.getElementById('calc')
	if(!calcBlock) return
	
	const inputCalcItem = document.getElementById('calc-input')
	// const forms = document.querySelectorAll('form')
	// const inputsTypeText = document.querySelectorAll('form input[type="text"]')
	// const inputsTypeEmail = document.querySelectorAll('input[type="email"]')
	// const inputsTypeTel = document.querySelectorAll('input[type="tel"]')
	const calcType = document.getElementById('calc-type')
	const calcTypeMaterial = document.getElementById('calc-type-material')
	const calcSquare = document.getElementById('calc-input')
	const total = document.getElementById('calc-total')

	// Флаг, был ли произведен расчет
  let isCalculated = false;
  let lastResult = 0;

	

	const countCalc = () => {
		const calcTypeValue = calcType.options[calcType.selectedIndex].value
		const calcTypeMaterialValue = calcTypeMaterial.options[calcTypeMaterial.selectedIndex].value
		const calcSquareValue = parseFloat(calcSquare.value)

		let totalValue = 0

		if(calcType.value && calcTypeMaterial.value && calcSquare.value) {
			totalValue = calcTypeValue * calcSquareValue * calcSquareValue
			isCalculated = true;
      lastResult = totalValue;
		} else {
			totalValue = 0
			isCalculated = false;
      lastResult = 0;
		}

		total.removeAttribute('disabled')
		total.value =  totalValue

		// Добавляем атрибут с результатом для удобства получения
    total.dataset.total = totalValue;
	}

	calcBlock.addEventListener('input', (e) => {
		if(e.target === calcType || e.target === calcTypeMaterial  || e.target === calcSquare) {
			countCalc();
		}
	})

	inputCalcItem.addEventListener('input', e => {
			e.target.value = e.target.value.replace(/\D+/, '')
	})

	// Функция для получения данных калькулятора извне
    const getCalcResult = () => {
        return {
            isCalculated: isCalculated,
            total: lastResult,
            type: calcType.options[calcType.selectedIndex]?.text || '',
            material: calcTypeMaterial.options[calcTypeMaterial.selectedIndex]?.text || '',
            square: parseFloat(calcSquare.value) || 0
        };
    };

    // Добавляем метод для получения данных в глобальный объект
    window.__calc = {
        getResult: getCalcResult,
        isCalculated: () => isCalculated,
        getTotal: () => lastResult
    };

    return {
        getResult: getCalcResult,
        isCalculated: () => isCalculated,
        getTotal: () => lastResult
    };
	

	// Для текстовых полей - кириллица, дефис и пробел
	// inputsTypeText.forEach(input => {
	// 	input.addEventListener('input', e => {
	// 			e.target.value = e.target.value.replace(/[^а-яА-ЯёЁ\s-]/g, '')
	// 	})
	// })

	// Для email - латиница, цифры и разрешенные спецсимволы
	// inputsTypeEmail.forEach(input => {
	// 	input.addEventListener('input', e => {
	// 		e.target.value = e.target.value.replace(/[^a-zA-Z0-9@\-_.!~*']/g, '')
	// 	})
	// })

	// Для телефона - цифры, круглые скобки и дефис
	// inputsTypeTel.forEach(input => {
	// 	input.addEventListener('input', e => {
	// 		e.target.value = e.target.value.replace(/[^0-9()\-]/g, '')
	// 	})
	// })
}

export default calc
