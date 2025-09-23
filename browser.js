/** @format */

function clicked(paramLink) {
	const mainLink = document.querySelectorAll(paramLink);
	const mainLinkAction = mainLink.forEach((link) => {
		link.addEventListener('click', () => {
			mainLink.forEach((l) => l.classList.remove('active-Link'));
			link.classList.add('active-Link');
		});
	});
}
clicked('.js-main-a');
clicked('.js-action-a');
