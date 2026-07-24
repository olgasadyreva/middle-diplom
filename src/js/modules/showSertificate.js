const showSertificate = () => {
	const sectionDocuments = document.getElementById('documents')

	if (!sectionDocuments) {
		return
	}

	const closeSertificate = () => {
		const popup = document.querySelector('.sertificate-popup')

		if (popup) {
			popup.remove()
			document.body.style.overflow = ''
		}
	}

	const openSertificate = (link) => {
		closeSertificate()

		const popup = document.createElement('div')
		const overlay = document.createElement('div')
		const image = document.createElement('img')

		popup.className = 'sertificate-popup'
		overlay.className = 'sertificate-popup__overlay'
		image.className = 'sertificate-popup__image'
		image.src = link.href
		image.alt = link.querySelector('img')?.alt || ''

		overlay.addEventListener('click', closeSertificate)

		popup.append(overlay, image)
		document.body.append(popup)
		document.body.style.overflow = 'hidden'
	}

	sectionDocuments.addEventListener('click', (e) => {
		const link = e.target.closest('.sertificate-document')

		if (!link) {
			return
		}

		e.preventDefault()
		openSertificate(link)
	})

	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') {
			closeSertificate()
		}
	})

}

export default showSertificate
