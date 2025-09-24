/** @format */
import { products } from './product.js';
import { extension, saveTostorage } from './extension.js';

function renderAll() {
	function html() {
		let matchingProduct = '';
		products.forEach((product) => {
			const idStr = String(product.id);
			let isChecked = extension.includes(idStr);
			matchingProduct += `
				<div class="card">
					<div class="card-header">
						<img src="${product.image}" />
						<div class="card-text">
							<h3>${product.name}</h3>
							<p>
								${product.about}
							</p>
						</div>
					</div>
					<div class="card-action">
						<button class="js-action-a" data-product-id="${product.id}">Soon →</button>
						<div class="switch" >
							<input 
								type="checkbox" 
								class="js-switch" 
								id="${product.id}" 
								data-product-id="${product.id}" 
								${isChecked ? 'checked' : ''}/>
								
							<label for="${product.id}"></label>
						</div>
					</div>
				</div>
		 `;
		});
		const html = (document.querySelector('.main-card-container').innerHTML =
			matchingProduct);
	}
	html();

	document.querySelectorAll('.js-switch').forEach((link) => {
		link.addEventListener('change', () => {
			const productId = link.dataset.productId;
			if (link.checked) {
				if (!extension.includes(productId)) {
					extension.push(productId);
					saveTostorage();
				}
			} else {
				const index = extension.indexOf(productId);
				if (index !== -1) {
					extension.splice(index, 1);
					saveTostorage();
				}
			}
			console.log(extension);
		});
	});
	function themeMode() {
		const lightImage = document.querySelector('.js-light-mode');

		if (localStorage.getItem('theme') === 'light') {
			document.body.classList.add('light-mode');
			lightImage.src = 'images/icon-moon.svg';
		} else {
			document.body.classList.remove('light-mode');
			lightImage.src = 'images/icon-sun.svg';
		}

		lightImage.addEventListener('click', () => {
			document.body.classList.toggle('light-mode');

			if (document.body.classList.contains('light-mode')) {
				lightImage.src = 'images/icon-moon.svg';
				localStorage.setItem('theme', 'light');
			} else {
				lightImage.src = 'images/icon-sun.svg';
				localStorage.setItem('theme', 'dark');
			}
		});
	}
	themeMode();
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
}
renderAll();
