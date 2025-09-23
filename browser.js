/** @format */

const mainLink = document.querySelectorAll('.js-main-a');
const mainLinkAction = mainLink.forEach((link) => {
	link.addEventListener('click', () => {
		mainLink.forEach((l) => l.classList.remove('active-Link'));
		link.classList.add('active-Link');
	});
});
