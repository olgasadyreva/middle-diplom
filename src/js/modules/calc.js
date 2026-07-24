const calc = () => {
	const calcBlock = document.getElementById('calc')
	if (!calcBlock) return

	const inputCalcItem = document.getElementById('calc-input')
	const calcType = document.getElementById('calc-type')
	const calcTypeMaterial = document.getElementById('calc-type-material')
	const calcSquare = document.getElementById('calc-input')
	const total = document.getElementById('calc-total')

	let isCalculated = false
	let lastResult = 0

	const countCalc = () => {
		const calcTypeValue = calcType.options[calcType.selectedIndex].value
		const calcTypeMaterialValue = calcTypeMaterial.options[calcTypeMaterial.selectedIndex].value
		const calcSquareValue = parseFloat(calcSquare.value)

		let totalValue = 0

		if (calcType.value && calcTypeMaterial.value && calcSquare.value) {
			totalValue = calcTypeValue * calcSquareValue * calcSquareValue
			isCalculated = true
			lastResult = totalValue
		} else {
			totalValue = 0
			isCalculated = false
			lastResult = 0
		}

		total.removeAttribute('disabled')
		total.value = totalValue

		total.dataset.total = totalValue
	}

	calcBlock.addEventListener('input', e => {
		if (e.target === calcType || e.target === calcTypeMaterial || e.target === calcSquare) {
			countCalc()
		}
	})

	inputCalcItem.addEventListener('input', e => {
		e.target.value = e.target.value.replace(/\D+/, '')
	})

	const getCalcResult = () => {
		return {
			isCalculated: isCalculated,
			total: lastResult,
			type: calcType.options[calcType.selectedIndex]?.text || '',
			material: calcTypeMaterial.options[calcTypeMaterial.selectedIndex]?.text || '',
			square: parseFloat(calcSquare.value) || 0,
		}
	}

	window.__calc = {
		getResult: getCalcResult,
		isCalculated: () => isCalculated,
		getTotal: () => lastResult,
	}

	return {
		getResult: getCalcResult,
		isCalculated: () => isCalculated,
		getTotal: () => lastResult,
	}
}

export default calc
