let timerInterval;

const timer = (deadline, parentId) => {
	const parentElement = document.getElementById(`${parentId}`);
	console.log(parentElement);
	const timerDays = parentElement.querySelector('#timer-days')
	const timerHours = parentElement.querySelector('#timer-hours')
	const timerMinutes = parentElement.querySelector('#timer-minutes')
	const timerSeconds = parentElement.querySelector('#timer-seconds')

	

	const getTimeRemaining = () => {
		let dateStop = new Date(deadline).getTime();
		let dateNow = new Date().getTime();
		let timeRemaining = (dateStop - dateNow)/1000;
		let days = Math.floor(timeRemaining / (60 * 60 * 24));
		let hours = Math.floor((timeRemaining % ( 60 * 60 * 24)) / (60 * 60));
		let minutes = Math.floor((timeRemaining / 60) % 60)
		let seconds = Math.floor(timeRemaining % 60);

return { timeRemaining, days, hours, minutes, seconds };
	}

	const updateClock = () => {
		let getTime = getTimeRemaining();

		timerDays.textContent = String(getTime.days).padStart(2, '0');
		timerHours.textContent = String(getTime.hours).padStart(2, '0');
		timerMinutes.textContent = String(getTime.minutes).padStart(2, '0');
		timerSeconds.textContent = String(getTime.seconds).padStart(2, '0');

		if (getTime.timeRemaining <= 0) {
			clearInterval(timerInterval);
			timerDays.textContent = '00';
			timerHours.textContent = '00';
      timerMinutes.textContent = '00';
      timerSeconds.textContent = '00';
		}
	}
	
	timerInterval = setInterval(updateClock, 1000);
	updateClock();
}

export default timer;
