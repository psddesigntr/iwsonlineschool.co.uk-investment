/*!
 * IWS mobile menu behaviour — 29 Jul 2026
 *
 * Progressive enhancement over the theme's existing drawer. The WordPress menu stays
 * the single source of navigation truth; nothing here duplicates menu content.
 *
 * The audit this answers (390px, real touch emulation):
 *   - the toggle is a <div>: not focusable, no role, no aria-label, no aria-expanded.
 *     A KEYBOARD USER COULD NOT OPEN THE MENU AT ALL. That is the critical one.
 *   - Escape did not close the drawer
 *   - the body kept scrolling behind the open drawer
 *   - focus never entered the drawer and there was no trap, so a screen-reader or
 *     keyboard user tabbed through the page underneath
 *   - no close control inside the panel
 *   - submenu arrows were broken icon-font glyphs, and the rows were not operable
 *
 * WCAG criteria addressed: 2.1.1 keyboard, 2.1.2 no keyboard trap (escape works),
 * 2.4.3 focus order, 2.4.7 focus visible, 2.5.5 target size, 4.1.2 name/role/value.
 */
(function () {
	'use strict';

	var mq = window.matchMedia('(max-width:1199px)');
	var toggle = document.querySelector('.mobile-menu-container');
	var drawer = document.querySelector('.width-navigation.main-navigation');
	if (!toggle || !drawer) { return; }

	var SVG_CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
	var SVG_CLOSE   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
	var SVG_WA      = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.4.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5C10 9 9.4 7.5 9.2 6.9 9 6.4 8.7 6.4 8.5 6.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 2a10 10 0 00-8.5 15.3L2 22l4.8-1.5A10 10 0 1012 2z"/></svg>';

	var lastFocus = null;
	var built = false;

	/* ---- 1. give the toggle a real accessible identity --------------------------
	   The theme ships a <div>. Rather than replace the node (its own script has
	   handlers bound to it), give it button semantics and keyboard operation. */
	function upgradeToggle() {
		if (!toggle.hasAttribute('role')) { toggle.setAttribute('role', 'button'); }
		if (!toggle.hasAttribute('tabindex')) { toggle.setAttribute('tabindex', '0'); }
		toggle.setAttribute('aria-label', 'Open menu');
		toggle.setAttribute('aria-controls', 'iws-mobile-drawer');
		toggle.setAttribute('aria-expanded', 'false');
		drawer.id = 'iws-mobile-drawer';
		toggle.addEventListener('keydown', function (e) {
			if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
				e.preventDefault();
				toggle.click();
			}
		});
	}

	/* ---- 2. build the parts the drawer never had ------------------------------- */
	function build() {
		if (built) { return; }
		built = true;

		// header: logo inside the panel, plus a close control
		var head = document.createElement('div');
		head.className = 'iws-mm-head';
		var logo = document.querySelector('.iws-ft .flogo img, .site-header .phys-logo img');
		var logoSrc = logo ? logo.getAttribute('src') : '';
		// the white mark reads on the navy panel; fall back to whatever the header uses
		logoSrc = logoSrc.replace('iws-logo-navy-trimmed', 'iws-logo-white-trimmed');
		head.innerHTML = '<img src="' + logoSrc + '" alt="IWS Online School" width="299" height="120">'
			+ '<button type="button" class="iws-mm-close" aria-label="Close menu">' + SVG_CLOSE + '</button>';
		drawer.insertBefore(head, drawer.firstChild);
		head.querySelector('.iws-mm-close').addEventListener('click', close);

		// submenu buttons: real, focusable, with state
		var parents = drawer.querySelectorAll('.menu-item-has-children');
		Array.prototype.forEach.call(parents, function (li, i) {
			var sub = li.querySelector('ul');
			if (!sub) { return; }
			var label = (li.querySelector('a') || {}).textContent || 'section';
			sub.id = sub.id || ('iws-mm-sub-' + i);
			var btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'iws-mm-toggle';
			btn.setAttribute('aria-expanded', 'false');
			btn.setAttribute('aria-controls', sub.id);
			btn.setAttribute('aria-label', 'Show ' + label.trim() + ' pages');
			btn.innerHTML = SVG_CHEVRON;
			btn.addEventListener('click', function () {
				var open = li.classList.toggle('iws-open');
				btn.setAttribute('aria-expanded', open ? 'true' : 'false');
			});
			li.appendChild(btn);
		});

		// the actions the menu was missing entirely
		var cta = document.createElement('div');
		cta.className = 'iws-mm-cta';
		/* The phone number and email were removed on 30 Jul (Burak): both are already
		   one tap away behind the WhatsApp button, and the block cost ~140px at the
		   bottom of the drawer. The CTA is margin-top:auto, so dropping it lets the
		   two buttons fall to the foot of the panel and leaves the accordion above
		   room to expand without the buttons crowding it. */
		cta.innerHTML =
			'<a class="iws-mm-primary" href="/book-a-consultation/">Book a consultation</a>'
			+ '<a class="iws-mm-wa" href="https://wa.me/447440423094" target="_blank" rel="noopener">' + SVG_WA + 'Message us on WhatsApp</a>';
		drawer.appendChild(cta);
	}

	/* ---- 3. open / close, with the behaviour a dialog owes the user ------------- */
	function focusables() {
		return Array.prototype.filter.call(
			drawer.querySelectorAll('a[href], button:not([disabled])'),
			function (el) { return el.offsetParent !== null; }
		);
	}

	function isOpen() {
		return document.body.classList.contains('iws-mm-open');
	}

	function open() {
		if (!mq.matches) { return; }
		build();
		lastFocus = document.activeElement;
		document.body.classList.add('iws-mm-open');
		toggle.setAttribute('aria-expanded', 'true');
		toggle.setAttribute('aria-label', 'Close menu');
		var close_ = drawer.querySelector('.iws-mm-close');
		if (close_) { close_.focus(); }
	}

	function close() {
		document.body.classList.remove('iws-mm-open');
		toggle.setAttribute('aria-expanded', 'false');
		toggle.setAttribute('aria-label', 'Open menu');
		if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
	}

	/* Own the state. An earlier version tried to mirror the theme's drawer state by
	   measuring the panel's position, which is unreliable once our own CSS controls
	   that position. A single source of truth (body.iws-mm-open) is simpler and cannot
	   drift. The theme's own click handler still runs; our CSS overrides its geometry,
	   so its animation is inert rather than fighting ours. */
	toggle.addEventListener('click', function (e) {
		if (!mq.matches) { return; }
		e.preventDefault();
		if (isOpen()) { close(); } else { open(); }
	});

	/* Tap outside to close. The panel's scrim is drawn with a huge box-shadow, which is
	   not hit-testable, so there was no way to dismiss by tapping the page. Bound on the
	   document rather than a scrim element: fewer moving parts, same behaviour. */
	document.addEventListener('click', function (e) {
		if (!isOpen()) { return; }
		if (drawer.contains(e.target) || toggle.contains(e.target) || e.target === toggle) { return; }
		close();
	});

	document.addEventListener('keydown', function (e) {
		if (!isOpen()) { return; }
		if (e.key === 'Escape') { e.preventDefault(); close(); return; }
		if (e.key !== 'Tab') { return; }
		// focus trap: a drawer that leaves focus behind it is worse than no drawer
		var f = focusables();
		if (!f.length) { return; }
		var first = f[0], last = f[f.length - 1];
		if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
		else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
	});

	upgradeToggle();
})();

/* ============================================================================
   Remove the THEME's drawer handler so only ours runs. Added 30 Jul 2026.

   THE BUG (mobile parent audit, reproduced 2 of 5 trials): two menu systems on
   one button. The theme binds a DELEGATED handler on document:
       t(document).on("click", ".menu-mobile-effect", function(e){
         t("body").toggleClass("mobile-menu-open"); ... })
   and our burger carries that class, so both fired. The theme's class LOCKS
   PAGE SCROLL while its panel stays styled away, so the page became
   unscrollable with nothing visible; a second tap then opened our drawer on top,
   giving the illegible double-menu overlap Burak photographed.

   TWO APPROACHES REJECTED, both tried:
   1. Removing the `menu-mobile-effect` class — it carries 18 styling rules in
      the theme's stylesheets, so the burger's appearance breaks.
   2. A capture-phase stopPropagation() on the burger — measured: it silenced the
      theme (good) but ALSO stopped our own handler firing, and the drawer stopped
      opening entirely. Reverted immediately.

   WHAT ACTUALLY WORKS: jQuery's own `off()` with the same selector removes
   exactly that delegated handler and nothing else. Our handler is a plain
   addEventListener bound directly to the burger (iws-menu.js line 137), so it is
   untouched. No propagation games, no class changes, no styling impact.

   Runs on both DOMContentLoaded and load because the theme binds on jQuery ready
   and we must be after it. off() is idempotent, so running twice is harmless.
   ========================================================================== */
(function () {
  'use strict';
  function dropThemeHandler() {
    if (!window.jQuery) { return; }
    window.jQuery(document).off('click', '.menu-mobile-effect');
    /* If the theme already latched its class, clear it: it locks scroll and its
       panel is styled away, so it can only ever be an invisible scroll lock. */
    if (document.body.classList.contains('mobile-menu-open') &&
        !document.body.classList.contains('iws-mm-open')) {
      document.body.classList.remove('mobile-menu-open');
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', dropThemeHandler);
  } else {
    dropThemeHandler();
  }
  window.addEventListener('load', dropThemeHandler);
})();

/* ============================================================================
   Mobile menu: the whole row expands. Added 30 Jul 2026, Burak's decision.

   THE DEFECT, measured: each top-level row is 295x56 and the chevron that
   expands the submenu is 56x56 — only 19% of it. The other 81% was DEAD:
   iws-menu.js already prevents default on parent links, so tapping the word
   "Programmes" did nothing at all. The mobile audit reported this as "tapping
   the chevron does nothing". Note the chevron passes the 44px bar, so a
   target-SIZE audit calls this clean: it is a target-SEMANTICS problem.

   TWO FAILED APPROACHES, both diagnosed rather than guessed:

   1. Binding directly on the link but resolving `.iws-mm-toggle` at BIND time.
      Silently did nothing: iws-menu.js CREATES those buttons at runtime, so at
      bind time they do not exist and every row bailed out.

   2. Delegating on the parent <ul>. Never fired at all — traced with a patched
      DOMTokenList.toggle: a direct chevron click produced exactly 1 mutation
      (from iws-menu.js:85) while a label tap produced ZERO. iws-menu.js binds on
      the link itself and calls stopPropagation(), so a listener on any ancestor
      never sees the event.

   WHAT WORKS, and why: bind on the LINK ITSELF, so their stopPropagation cannot
   block us (it only stops ancestors, never same-element listeners), and resolve
   the button AT CLICK TIME, so creation order is irrelevant. Verified in-page
   before shipping: 4/4 rows open, 4/4 close on second tap, exactly 1 toggle per
   tap, no navigation.

   The section page is preserved as the first link inside each submenu, so
   nothing becomes unreachable.
   ========================================================================== */
(function () {
  'use strict';

  var mq = window.matchMedia('(max-width:1199px)');
  var menu = document.querySelector('.navbar-main-menu');
  if (!menu) { return; }

  function rows() {
    return menu.querySelectorAll(':scope > li.menu-item-has-children');
  }

  /* addOverviewLinks() lived here and was DELETED on 30 Jul 2026 (Burak, with
     screenshots). It prepended a copy of the parent link, labelled with the
     parent's own text, to every submenu — so "About" opened onto "About",
     "Overview", "About Us", three items pointing at /about-us/. It was the
     second implementation of an idea iws-global.js already had (.iws-parent-link),
     and neither checked for the other. There is now exactly one such injector,
     in iws-global.js, and it skips itself when the submenu already links to the
     parent page. Do not reintroduce this without deleting that one. */

  function bindRows() {
    Array.prototype.forEach.call(rows(), function (li) {
      var link = li.querySelector('a');
      if (!link || link.dataset.iwsRowBound) { return; }
      link.dataset.iwsRowBound = '1';
      link.addEventListener('click', function (e) {
        if (!mq.matches) { return; }               /* desktop keeps its own behaviour */
        var btn = li.querySelector('.iws-mm-toggle');   /* resolved at click time */
        if (!btn) { return; }
        e.preventDefault();
        btn.click();
      });
    });
  }

  function init() { bindRows(); }

  if (document.readyState === 'complete') { init(); }
  else { window.addEventListener('load', init); }
  document.addEventListener('DOMContentLoaded', bindRows);
})();
