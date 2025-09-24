/** @format */

import { products } from '../javascript-file/product.js';
import { extension } from '../javascript-file/extension.js';

function renderUnchecked() {
	let html = '';
	const uncheckedProducts = products.filter(
		(product) => !extension.includes(String(product.id))
	);
	uncheckedProducts.forEach((product) => {
		html += `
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
								data-product-id="${product.id}"/>
								
							<label for="${product.id}"></label>
						</div>
					</div>
				</div>
    `;
	});
	document.querySelector('.js-main-container').innerHTML = html;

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
}
renderUnchecked();
