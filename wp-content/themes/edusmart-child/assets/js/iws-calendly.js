/* Calendly loading state. See assets/css/iws-calendly.css for the measurements
   that motivated this. Two jobs only:
     1. put a branded "loading" panel over the reserved Calendly box
     2. remove it when the iframe has actually LOADED, not when it is created
   Plus a slow-connection fallback so the panel can never sit there implying
   the page is broken. */
(function () {
	'use strict';
	if (window.__iwsCalLoader) { return; }
	window.__iwsCalLoader = 1;

	var SLOW_MS = 12000;

	function build(box) {
		if (box.querySelector('.iws-cal-loading')) { return null; }
		var w = document.createElement('div');
		w.className = 'iws-cal-loading';
		w.setAttribute('role', 'status');
		w.setAttribute('aria-live', 'polite');

		var s = document.createElement('div');
		s.className = 'iws-cal-loading__spinner';

		var l = document.createElement('div');
		l.className = 'iws-cal-loading__label';
		l.textContent = 'Loading available times';

		w.appendChild(s);
		w.appendChild(l);
		box.appendChild(w);
		return w;
	}

	/* Only say "taking longer than usual" once loading has genuinely STARTED.
	   Calendly does not begin until the visitor consents, so timing this from
	   page load told anyone who took more than 12s to accept that it was slow
	   when nothing had started. Timed from the iframe appearing instead. */
	function armSlowMessage(panel) {
		if (panel.__armed) { return; }
		panel.__armed = 1;
		setTimeout(function () {
			if (panel.classList.contains('is-ready') || !panel.parentNode) { return; }
			var s = panel.querySelector('.iws-cal-loading__spinner');
			var l = panel.querySelector('.iws-cal-loading__label');
			if (s) { s.style.display = 'none'; }
			if (l) {
				l.innerHTML = 'The booking calendar is taking longer than usual. '
					+ 'You can also reach us on <a href="https://wa.me/447440423094" '
					+ 'rel="noopener" style="color:#0067E0;text-decoration:underline">WhatsApp</a>.';
			}
		}, SLOW_MS);
	}

	function watch(box) {
		/* init() is deliberately called more than once (DOMContentLoaded, the
		   Complianz consent event, and a 1.5s safety net) because the widget can
		   be activated late. Without this guard the panel is rebuilt AFTER it has
		   been removed, so a fresh "Loading" panel drops over a calendar that has
		   already loaded. Observed at 3084ms on a throttled run. One watch per box. */
		if (box.__iwsWatched) { return; }
		box.__iwsWatched = 1;

		var panel = build(box);
		if (!panel) { return; }
		var done = function () {
			panel.classList.add('is-ready');
			setTimeout(function () { if (panel.parentNode) { panel.parentNode.removeChild(panel); } }, 400);
		};
		/* The iframe is created well before it finishes loading, so poll for it
		   and then bind to its own load event. */
		var tries = 0;
		var iv = setInterval(function () {
			var f = box.querySelector('iframe');
			tries++;
			if (f) {
				clearInterval(iv);
				armSlowMessage(panel);
				if (f.complete) { done(); return; }
				f.addEventListener('load', done, { once: true });
			} else if (tries > 600) {
				clearInterval(iv);
			}
		}, 250);
	}

	function init() {
		var boxes = document.querySelectorAll('.calendly-inline-widget');
		for (var i = 0; i < boxes.length; i++) { watch(boxes[i]); }
	}

	if (document.readyState !== 'loading') { init(); } else {
		document.addEventListener('DOMContentLoaded', init);
	}
	/* Complianz can activate the widget after consent, i.e. after DOMContentLoaded. */
	document.addEventListener('cmplz_enable_category', init);
	setTimeout(init, 1500);
})();
