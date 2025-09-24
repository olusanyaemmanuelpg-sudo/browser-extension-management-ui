/** @format */

export let extension = JSON.parse(localStorage.getItem('extension')) || [];
export function saveTostorage() {
	localStorage.setItem('extension', JSON.stringify(extension));
}
