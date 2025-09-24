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
}
renderUnchecked();
