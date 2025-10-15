// Filtros
document.querySelectorAll('[js-item-filtrar] [value="todos"]').forEach(function(element) {
	element.addEventListener('input', function() {
		var checkboxes = element.closest('[js-item-filtrar]').querySelectorAll('input[type="checkbox"]:not([value="todos"])');
		checkboxes.forEach(function(checkbox) {
			checkbox.checked = element.checked;
		});
	});
});

// Open modal
document.querySelectorAll('[js-open-modal]').forEach(function(element) {
	element.addEventListener('click', function(e) {
		e.preventDefault();

		document.querySelectorAll('[js-modal]').forEach(function(el) {
			el.classList.remove('active');
		});

		document.querySelector('.content-app').classList.add('bg');

		let modal = this.getAttribute('js-open-modal');
		document.querySelector('[js-modal].' + modal).classList.add('active');
	});
});

// Close modal
document.querySelectorAll('[js-fechar-modal]').forEach(function(element) {

	element.addEventListener('click', function(e) {
		document.querySelector('.content-app').classList.remove('bg');
		document.querySelectorAll('[js-modal]').forEach(function(modal) {
			modal.classList.remove('active');
		});
	});
});



//Faq
document.querySelectorAll('.item-faq .pergunta').forEach(function(item) {
	item.addEventListener('click', function() {
		let faqItem = this.parentElement;
		if(faqItem.classList.contains('active')){
			faqItem.classList.remove('active');
		} else {
			document.querySelectorAll('.item-faq').forEach(function(item) {
				item.classList.remove('active');
			});
			faqItem.classList.add('active');
		}
	});
});


//copiar codigo 
document.querySelectorAll('[js-copiar-codigo]').forEach(function(item) {
	item.addEventListener('click', function(e) {
		e.preventDefault();
		let codigo = this.getAttribute('js-copiar-codigo');
		navigator.clipboard.writeText(codigo)
		.then(function() {
			alert("Código copiado para a área de transferência: " + codigo);
		})
		.catch(function(error) {
			alert('Erro ao copiar o código para a área de transferência');
		});
	});
});


document.querySelectorAll('[js-back]').forEach(function(element) {
	element.addEventListener('click', function(e) {
		e.preventDefault();
		history.go(-1);
	});
});
