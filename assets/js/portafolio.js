/* portafolio.js — interacciones del portafolio (sin dependencias) */
(function () {
	'use strict';
	var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	function todos(sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); }

	/* ---------- Menú en celular ---------- */
	var boton = document.querySelector('.menu-boton');
	var menu = document.getElementById('menu');
	if (boton && menu) {
		boton.addEventListener('click', function () {
			var abierto = menu.classList.toggle('abierto');
			boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
		});
		todos('a', menu).forEach(function (a) {
			a.addEventListener('click', function () { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); });
		});
	}

	/* ---------- Enlace activo según la sección visible ---------- */
	function seguir(enlaces) {
		if (!('IntersectionObserver' in window) || !enlaces.length) return;
		var obs = new IntersectionObserver(function (entradas) {
			entradas.forEach(function (e) {
				if (!e.isIntersecting) return;
				enlaces.forEach(function (a) { a.classList.toggle('activo', a.getAttribute('href').split('#')[1] === e.target.id); });
			});
		}, { rootMargin: '-40% 0px -55% 0px' });
		enlaces.forEach(function (a) {
			var id = a.getAttribute('href').split('#')[1];
			var s = id && document.getElementById(id);
			if (s) obs.observe(s);
		});
	}
	seguir(todos('.menu a[href^="#"]'));
	seguir(todos('.caso-layout .fases a'));

	/* ---------- Contadores ---------- */
	var numeros = todos('[data-contar]');
	if ('IntersectionObserver' in window && !reducido && numeros.length) {
		var obsNum = new IntersectionObserver(function (entradas) {
			entradas.forEach(function (e) {
				if (!e.isIntersecting) return;
				var el = e.target, fin = parseInt(el.getAttribute('data-contar'), 10), t0 = null;
				(function paso(t) {
					if (!t0) t0 = t;
					var p = Math.min((t - t0) / 1100, 1);
					el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))).toLocaleString('es-CR');
					if (p < 1) requestAnimationFrame(paso);
				})(performance.now());
				obsNum.unobserve(el);
			});
		}, { threshold: 0.4 });
		numeros.forEach(function (n) { n.textContent = '0'; obsNum.observe(n); });
	}

	/* ---------- Filtro de proyectos ---------- */
	var proyectos = todos('.proyecto');
	var filtros = todos('.filtro');
	var contador = document.getElementById('contador');
	function filtrar(clave) {
		var visibles = 0;
		proyectos.forEach(function (p) {
			var ok = clave === 'todos' || p.getAttribute('data-tags').split(' ').indexOf(clave) > -1;
			p.hidden = !ok;
			if (ok) visibles++;
		});
		filtros.forEach(function (f) {
			var act = f.getAttribute('data-filtro') === clave;
			f.classList.toggle('activo', act);
			f.setAttribute('aria-pressed', act ? 'true' : 'false');
		});
		if (contador) contador.textContent = 'Mostrando ' + visibles + ' de ' + proyectos.length + ' proyectos';
	}
	filtros.forEach(function (f) { f.addEventListener('click', function () { filtrar(f.getAttribute('data-filtro')); }); });

	/* ---------- Matriz herramienta × caso ---------- */
	var matriz = document.getElementById('matriz');
	if (matriz) {
		var limpiar = function () { todos('.resaltado', matriz).forEach(function (x) { x.classList.remove('resaltado'); }); };
		matriz.addEventListener('mouseover', function (e) {
			var celda = e.target.closest('td, th');
			if (!celda) return;
			limpiar();
			var fila = celda.parentElement;
			if (fila.parentElement.tagName === 'TBODY') fila.classList.add('resaltado');
			var col = celda.getAttribute('data-col');
			if (col) todos('[data-col="' + col + '"]', matriz).forEach(function (c) { c.classList.add('resaltado'); });
		});
		matriz.addEventListener('mouseleave', limpiar);
		todos('button[data-filtro]', matriz).forEach(function (b) {
			b.addEventListener('click', function () {
				filtrar(b.getAttribute('data-filtro'));
				document.getElementById('proyectos').scrollIntoView({ behavior: reducido ? 'auto' : 'smooth' });
			});
		});
	}

	/* ---------- Pestañas del método ---------- */
	var tabs = todos('.pasos [role="tab"]');
	function activar(tab, enfocar) {
		tabs.forEach(function (t) {
			var sel = t === tab;
			t.setAttribute('aria-selected', sel ? 'true' : 'false');
			t.tabIndex = sel ? 0 : -1;
			document.getElementById(t.getAttribute('aria-controls')).hidden = !sel;
		});
		if (enfocar) tab.focus();
	}
	tabs.forEach(function (t, i) {
		t.addEventListener('click', function () { activar(t, false); });
		t.addEventListener('keydown', function (e) {
			var n = null;
			if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
			if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
			if (e.key === 'Home') n = tabs[0];
			if (e.key === 'End') n = tabs[tabs.length - 1];
			if (n) { e.preventDefault(); activar(n, true); }
		});
	});

	/* ---------- Copiar correo ---------- */
	todos('.copiar').forEach(function (b) {
		b.addEventListener('click', function () {
			var texto = b.getAttribute('data-copiar');
			var listo = function () { b.textContent = 'Copiado'; setTimeout(function () { b.textContent = 'Copiar'; }, 1800); };
			if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(texto).then(listo); }
			else {
				var ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select();
				try { document.execCommand('copy'); listo(); } catch (err) {}
				document.body.removeChild(ta);
			}
		});
	});

	/* ---------- Visor de imágenes ---------- */
	var imagenes = todos('.fase figure img, img[data-ampliar]');
	if (imagenes.length && window.HTMLDialogElement) {
		var visor = document.createElement('dialog');
		visor.className = 'visor';
		visor.setAttribute('aria-label', 'Imagen ampliada');
		visor.innerHTML = '<button type="button" class="visor-cerrar" aria-label="Cerrar imagen">&times;</button><img alt="" /><p></p>';
		document.body.appendChild(visor);
		var vImg = visor.querySelector('img'), vTxt = visor.querySelector('p');
		imagenes.forEach(function (img) {
			img.setAttribute('tabindex', '0');
			img.setAttribute('role', 'button');
			img.setAttribute('title', 'Clic para ampliar');
			var abrir = function () {
				vImg.src = img.currentSrc || img.src;
				vImg.alt = img.alt;
				var cap = img.closest('figure') && img.closest('figure').querySelector('figcaption');
				vTxt.textContent = cap ? cap.textContent : img.alt;
				visor.showModal();
			};
			img.addEventListener('click', function (e) { e.preventDefault(); abrir(); });   /* evita que el enlace de la tarjeta abra el caso */
			img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
		});
		visor.querySelector('.visor-cerrar').addEventListener('click', function () { visor.close(); });
		visor.addEventListener('click', function (e) { if (e.target === visor) visor.close(); });   /* clic fuera de la imagen */
	}

	/* ---------- Volver arriba ---------- */
	var arriba = document.querySelector('.arriba');
	if (arriba) {
		var revisar = function () { arriba.classList.toggle('visible', window.scrollY > 600); };
		window.addEventListener('scroll', revisar, { passive: true });
		revisar();
	}
})();
