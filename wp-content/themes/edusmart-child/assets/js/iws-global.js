/* IWS site-wide behaviour. Loaded on every page.
   Currently one thing: the announcement bar above the header.

   The messages all sit in the DOM from the server, so they are present without
   JavaScript and the bar is never empty. This only swaps which one is opaque. */
( function () {
	'use strict';

	var HOLD = 4200;

	var bar = document.querySelector( '.iwsbar' );
	if ( ! bar ) {
		return;
	}
	var msgs = Array.prototype.slice.call( bar.querySelectorAll( '.iwsbar__msg' ) );
	if ( msgs.length < 2 ) {
		return;
	}

	/* Only the visible message should reach a screen reader; the others would
	   otherwise be read as three consecutive unrelated sentences. */
	function sync( n ) {
		msgs.forEach( function ( m, i ) {
			var on = i === n;
			m.classList.toggle( 'is-on', on );
			m.setAttribute( 'aria-hidden', on ? 'false' : 'true' );
		} );
	}

	var i = 0;
	sync( 0 );

	if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
		return;
	}

	var timer = null;
	function stop() {
		if ( timer ) {
			window.clearInterval( timer );
			timer = null;
		}
	}
	function run() {
		stop();
		timer = window.setInterval( function () {
			i = ( i + 1 ) % msgs.length;
			sync( i );
		}, HOLD );
	}

	/* Hovering to read a message should not have it swap out mid-sentence. */
	bar.addEventListener( 'mouseenter', stop );
	bar.addEventListener( 'mouseleave', run );
	bar.addEventListener( 'focusin', stop );
	bar.addEventListener( 'focusout', run );
	document.addEventListener( 'visibilitychange', function () {
		if ( document.hidden ) {
			stop();
		} else {
			run();
		}
	} );

	run();
}() );


/* ==========================================================================
   VIDEO LIGHTBOX
   Every YouTube link on the site opens in a centred modal over a blurred page,
   instead of a small iframe swapped into whatever card was clicked.

   Two things make this work everywhere rather than only on the sections we
   built:

   1. It is a single delegated listener in the CAPTURE phase on the document.
      The student-video carousel ships its own inline click handler bound to
      each card, which replaces the card's contents with an iframe. A capture
      listener on the document runs before any listener on the target, so
      stopPropagation() here means that inline handler never fires. No markup
      has to be edited for it to be superseded.

   2. It only claims a click when it can actually extract an 11-character video
      id. Anything else, the footer's youtube.com/@iwsonlineschool channel link
      most of all, is left alone and navigates normally.
   ========================================================================== */
( function () {
	'use strict';

	var ID_RE = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
	var BARE_ID = /^[A-Za-z0-9_-]{11}$/;

	var box = null, frame = null, closeBtn = null, cap = null;
	var lastFocus = null;

	function videoIdOf( el ) {
		var attr = el.getAttribute( 'data-yt' ) || el.getAttribute( 'data-id' ) ||
			el.getAttribute( 'data-video-id' );
		if ( attr && BARE_ID.test( attr ) ) {
			return attr;
		}
		var m = ID_RE.exec( el.getAttribute( 'href' ) || '' );
		return m ? m[ 1 ] : null;
	}

	/* Shorts are shot 9:16. Playing one in a 16:9 frame pillarboxes it into a
	   thin strip with two black bars wider than the video itself. */
	function isPortrait( el ) {
		if ( el.hasAttribute( 'data-ratio' ) ) {
			return 'portrait' === el.getAttribute( 'data-ratio' );
		}
		return /\/shorts\//.test( el.getAttribute( 'href' ) || '' );
	}

	function build() {
		box = document.createElement( 'div' );
		box.className = 'iwsvid';
		box.setAttribute( 'role', 'dialog' );
		box.setAttribute( 'aria-modal', 'true' );
		box.setAttribute( 'aria-label', 'Video' );

		var scrim = document.createElement( 'div' );
		scrim.className = 'iwsvid__scrim';

		frame = document.createElement( 'div' );
		frame.className = 'iwsvid__frame';

		cap = document.createElement( 'p' );
		cap.className = 'iwsvid__cap';

		closeBtn = document.createElement( 'button' );
		closeBtn.type = 'button';
		closeBtn.className = 'iwsvid__close';
		closeBtn.setAttribute( 'aria-label', 'Close video' );
		closeBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

		frame.appendChild( cap );
		box.appendChild( scrim );
		box.appendChild( frame );
		box.appendChild( closeBtn );
		document.body.appendChild( box );

		scrim.addEventListener( 'click', close );
		closeBtn.addEventListener( 'click', close );
	}

	function open( id, portrait, label ) {
		if ( ! box ) {
			build();
		}
		lastFocus = document.activeElement;

		box.classList.toggle( 'iwsvid--portrait', !! portrait );
		cap.textContent = label || '';

		var iframe = document.createElement( 'iframe' );
		/* nocookie: no YouTube cookie is set unless the visitor actually plays,
		   which keeps the consent position honest. */
		iframe.src = 'https://www.youtube-nocookie.com/embed/' + id +
			'?autoplay=1&rel=0&playsinline=1&modestbranding=1';
		iframe.setAttribute( 'allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen' );
		iframe.setAttribute( 'allowfullscreen', '' );
		iframe.setAttribute( 'title', label || 'IWS Online School video' );
		frame.appendChild( iframe );

		/* Hold the scrollbar's width as padding, or the page jumps sideways the
		   moment overflow is hidden. */
		var gap = window.innerWidth - document.documentElement.clientWidth;
		if ( gap > 0 ) {
			document.body.style.paddingRight = gap + 'px';
		}
		document.documentElement.classList.add( 'iwsvid-lock' );

		/* One frame, so the opening transition has a start state to run from. */
		window.requestAnimationFrame( function () {
			box.classList.add( 'is-open' );
			closeBtn.focus();
		} );
	}

	function close() {
		if ( ! box || ! box.classList.contains( 'is-open' ) ) {
			return;
		}
		box.classList.remove( 'is-open' );
		document.documentElement.classList.remove( 'iwsvid-lock' );
		document.body.style.paddingRight = '';

		/* Remove the iframe rather than hiding it. A hidden YouTube iframe keeps
		   playing, so the visitor closes the box and the audio carries on. */
		var iframe = frame.querySelector( 'iframe' );
		if ( iframe ) {
			iframe.src = 'about:blank';
			iframe.remove();
		}
		if ( lastFocus && lastFocus.focus ) {
			lastFocus.focus();
		}
		lastFocus = null;
	}

	document.addEventListener( 'keydown', function ( e ) {
		if ( ! box || ! box.classList.contains( 'is-open' ) ) {
			return;
		}
		if ( 'Escape' === e.key ) {
			close();
			return;
		}
		/* Keep Tab inside the dialog. Only two stops exist, the close button and
		   the player, so the trap is a straight two-way cycle. */
		if ( 'Tab' === e.key ) {
			var iframe = frame.querySelector( 'iframe' );
			if ( ! iframe ) {
				e.preventDefault();
				closeBtn.focus();
				return;
			}
			if ( e.shiftKey && document.activeElement === closeBtn ) {
				e.preventDefault();
				iframe.focus();
			} else if ( ! e.shiftKey && document.activeElement === iframe ) {
				e.preventDefault();
				closeBtn.focus();
			}
		}
	} );

	/* WINDOW, capture phase, and the reason is specific.
	   The student-video carousel ships an inline script that registers its own
	   capture listener on `document` and calls preventDefault() on every card
	   click before swapping a small iframe into the card. Two consequences,
	   both measured on staging 25 Jul 2026:

	     - Listeners on the SAME node in the SAME phase fire in registration
	       order, and an inline body script always registers before a footer
	       one. stopPropagation() would not have helped either: it does not
	       stop other listeners already bound to that same node.
	     - It left e.defaultPrevented true for every click, so an ordinary
	       "don't hijack a click someone else handled" guard here silently
	       swallowed every video.

	   window is the first node in the capture path, so nothing on the page can
	   get in front of it. stopImmediatePropagation is deliberate and is only
	   reached once a real 11-character video id has been matched, so the
	   carousel's own arrows and every non-video link are untouched. */
	window.addEventListener( 'click', function ( e ) {
		if ( e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ) {
			return;
		}
		var trigger = e.target.closest ?
			e.target.closest( 'a[href],[data-yt],[data-video-id]' ) : null;
		if ( ! trigger || trigger.hasAttribute( 'data-no-lightbox' ) ) {
			return;
		}
		var id = videoIdOf( trigger );
		if ( ! id ) {
			return;
		}
		e.preventDefault();
		e.stopImmediatePropagation();

		var label = trigger.getAttribute( 'data-label' ) ||
			( trigger.querySelector( '.vts__name' ) ? trigger.querySelector( '.vts__name' ).textContent : '' );
		var role = trigger.querySelector( '.vts__role' );
		if ( label && role ) {
			label += ', ' + role.textContent;
		}
		open( id, isPortrait( trigger ), label );
	}, true );
}() );


/* ==========================================================================
   MARKER HIGHLIGHT SWEEP
   Lives here, not in iws-home.js, because .hl is a site-wide device and that
   file only loads on the front page. Measured on staging 25 Jul 2026: the
   marker on /student-stories/ never received .is-in, so it rendered as Royal
   text carrying the block's side padding with a visible gap where the block
   should have been. Anything site-wide belongs in the site-wide file.

   Position sweep rather than IntersectionObserver, for the reason recorded in
   Website/STATE.md: jump to the bottom of a page and every element scrolled
   PAST without ever intersecting never fires. The sweep runs on the existing
   rAF-throttled scroll tick, so it costs one rect read per pending mark.

   Elements are staggered per section so a heading and its neighbours draw in
   sequence rather than all snapping together.
   ========================================================================== */
( function () {
	'use strict';

	var marks = Array.prototype.slice.call( document.querySelectorAll( '.hl' ) );
	if ( ! marks.length ) {
		return;
	}

	function light( m, delay ) {
		window.setTimeout( function () { m.classList.add( 'is-in' ); }, delay );
	}

	if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
		marks.forEach( function ( m ) { m.classList.add( 'is-in' ); } );
		return;
	}

	var ticking = false;

	/* READ PASS, then WRITE PASS (13 Aug 2026). Every rect is taken before
	   anything is scheduled, so one layout serves the whole list and no write
	   can ever land between two reads.

	   light() only sets a timer today, so this particular loop was not yet
	   paying for the interleave. The split is made explicit anyway because this
	   is the function that paints the .hl markers on EVERY page: leaving the
	   guarantee as a property of light()'s implementation means the next person
	   to make light() touch the DOM silently reintroduces N forced layouts.

	   The behaviour is identical. marks is in document order from
	   querySelectorAll, tops[] is read in that same order, and n still counts
	   only the marks that light, so the 140 + n*90 stagger is unchanged. */
	function sweep() {
		if ( ! marks.length ) {
			return;
		}
		var limit = window.innerHeight * 0.92;

		var tops = new Array( marks.length );
		for ( var i = 0; i < marks.length; i++ ) {
			tops[ i ] = marks[ i ].getBoundingClientRect().top;
		}

		var still = [];
		var n = 0;
		for ( var j = 0; j < marks.length; j++ ) {
			if ( tops[ j ] < limit ) {
				light( marks[ j ], 140 + n * 90 );
				n++;
			} else {
				still.push( marks[ j ] );
			}
		}
		marks = still;
		if ( ! marks.length ) {
			window.removeEventListener( 'scroll', onScroll );
			window.removeEventListener( 'resize', sweep );
		}
	}

	function onScroll() {
		if ( ! ticking ) {
			ticking = true;
			window.requestAnimationFrame( function () {
				ticking = false;
				sweep();
			} );
		}
	}

	window.addEventListener( 'scroll', onScroll, { passive: true } );
	window.addEventListener( 'resize', sweep, { passive: true } );
	/* Catches a page that loads already scrolled, and late layout shifts such as
	   web fonts landing. */
	window.addEventListener( 'load', sweep );
	sweep();
}() );


/* ==========================================================================
   SITE-WIDE SCROLL SYSTEM
   Burak, 25 Jul: "make the website have scroll effect on scroll please, like
   loading on scroll or etc."

   Three things, all driven by ONE rAF-throttled scroll handler, all
   transform/opacity only, all inert under prefers-reduced-motion:

     1. reveal    every section on every page rises and fades as it arrives
     2. count     numbers count up the first time they are reached
     3. scrollytelling  the pinned-media sections (.iwsreal)

   Position sweeps, never IntersectionObserver. Recorded in Website/STATE.md:
   jump to the bottom of a page and everything scrolled PAST without ever
   intersecting stays at opacity 0 for good. Measured on 25 Jul as 4 of 19
   sections revealed, 15 permanently invisible.
   ========================================================================== */
( function () {
	'use strict';

	var reduce = window.matchMedia &&
		window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	/* --- 1. section reveal ------------------------------------------------
	   L2 (27 Jul): this used to add .iws-reveal to every container on non-home
	   pages, but the .iws-reveal CSS lives in iws-home.css, which loads on the
	   front page only -- so on inner pages the class did nothing except keep a
	   position sweep running against elements that never change. The dead branch
	   is removed. Turning inner-page reveals ON is a real option (move the
	   .iws-reveal block from iws-home.css into iws-global.css), but it adds an
	   above-the-fold fade to 26 pages that has never been tested, so it is a
	   deliberate design decision for Burak, not a silent flip. The front page
	   still reveals its own sections from iws-home.js. */
	var pending = [];

	/* --- 2. count-up ------------------------------------------------------
	   Reads the number already in the DOM, so the real figure is what a crawler
	   and a no-JS reader see. Suffixes like "+" survive. */
	var counters = Array.prototype.slice.call( document.querySelectorAll( '[data-count]' ) );
	counters.forEach( function ( el ) {
		el.setAttribute( 'data-count-to', el.textContent.trim() );
	} );

	function runCount( el ) {
		var raw = el.getAttribute( 'data-count-to' ) || '';
		var m = raw.match( /^([^\d]*)([\d.,]+)(.*)$/ );
		if ( ! m ) { return; }
		var pre = m[ 1 ], post = m[ 3 ];
		var digits = m[ 2 ];
		var decimals = ( digits.split( '.' )[ 1 ] || '' ).length;
		var target = parseFloat( digits.replace( /,/g, '' ) );
		if ( ! isFinite( target ) ) { return; }
		var grouped = digits.indexOf( ',' ) !== -1;
		var t0 = null, DUR = 1100;

		function fmt( v ) {
			var s = decimals ? v.toFixed( decimals ) : String( Math.round( v ) );
			if ( grouped ) {
				var parts = s.split( '.' );
				parts[ 0 ] = parts[ 0 ].replace( /\B(?=(\d{3})+(?!\d))/g, ',' );
				s = parts.join( '.' );
			}
			return pre + s + post;
		}
		function tick( now ) {
			if ( null === t0 ) { t0 = now; }
			var p = Math.min( 1, ( now - t0 ) / DUR );
			/* ease-out cubic: fast start, settles onto the real number */
			el.textContent = fmt( target * ( 1 - Math.pow( 1 - p, 3 ) ) );
			if ( p < 1 ) {
				window.requestAnimationFrame( tick );
			} else {
				el.textContent = raw;   /* land on the authored string exactly */
			}
		}
		window.requestAnimationFrame( tick );
	}

	/* --- 3. scrollytelling ------------------------------------------------ */
	var tellers = Array.prototype.slice.call( document.querySelectorAll( '.iwsreal' ) )
		.map( function ( root ) {
			return {
				root: root,
				steps: Array.prototype.slice.call( root.querySelectorAll( '.iwsreal__step' ) ),
				figs: Array.prototype.slice.call( root.querySelectorAll( '.iwsreal__fig' ) ),
				bar: root.querySelector( '.iwsreal__prog i' ),
				at: 0
			};
		} )
		.filter( function ( t ) { return t.steps.length && t.figs.length; } );

	function tellStep( t ) {
		/* The active step is whichever one's midpoint is closest to this line.
		   Reading "which step crossed the line last" instead breaks when
		   scrolling upward.

		   0.5, not 0.44, since 26 Jul. The pinned tile's centre sits on the
		   viewport centre (.iwsreal__pin in iws-home.css), so the step that is
		   being described has to be judged against the same line or the text
		   activates while it is still above the tile. Measured at the old value:
		   the trigger sat at 326px while the tile centre sat at 437px, and step
		   1 was 113px out of line with the film it belonged to. These two
		   numbers must move together. */
		var line = window.innerHeight * 0.5;
		var best = 0, bestD = Infinity;
		for ( var i = 0; i < t.steps.length; i++ ) {
			var r = t.steps[ i ].getBoundingClientRect();
			var d = Math.abs( ( r.top + r.height / 2 ) - line );
			if ( d < bestD ) { bestD = d; best = i; }
		}
		if ( best === t.at ) { return; }
		t.at = best;
		t.steps.forEach( function ( s, i ) { s.classList.toggle( 'is-on', i === best ); } );
		t.figs.forEach( function ( f, i ) {
			var on = i === best;
			f.classList.toggle( 'is-on', on );
			var v = f.querySelector( 'video' );
			if ( v ) {
				if ( on ) { v.play().catch( function () {} ); } else { v.pause(); }
			}
		} );
		if ( t.bar ) {
			t.bar.style.setProperty( '--p', ( ( best + 1 ) / t.steps.length ).toFixed( 3 ) );
		}
	}

	/* --- the one handler -------------------------------------------------- */
	/* READ PASS, then WRITE PASS, per group (13 Aug 2026). The pending loop used
	   to call getBoundingClientRect() and classList.add() alternately, so N
	   elements cost N forced layouts rather than one. Same for the counters
	   filter. Order of operations and the resulting classes are unchanged. */
	function sweep() {
		if ( pending.length ) {
			var limit = window.innerHeight * 0.92;
			var ptops = new Array( pending.length );
			for ( var i = 0; i < pending.length; i++ ) {
				ptops[ i ] = pending[ i ].getBoundingClientRect().top;
			}
			var still = [];
			for ( var j = 0; j < pending.length; j++ ) {
				if ( ptops[ j ] < limit ) {
					pending[ j ].classList.add( 'is-in' );
					( function ( s ) {
						window.setTimeout( function () { s.classList.add( 'is-done' ); }, 900 );
					}( pending[ j ] ) );
				} else {
					still.push( pending[ j ] );
				}
			}
			pending = still;
		}
		if ( counters.length ) {
			var mark = window.innerHeight * 0.88;
			var ctops = new Array( counters.length );
			for ( var c = 0; c < counters.length; c++ ) {
				ctops[ c ] = counters[ c ].getBoundingClientRect().top;
			}
			var keep = [];
			for ( var d = 0; d < counters.length; d++ ) {
				if ( ctops[ d ] < mark ) {
					if ( ! reduce ) { runCount( counters[ d ] ); }
				} else {
					keep.push( counters[ d ] );
				}
			}
			counters = keep;
		}
		for ( var k = 0; k < tellers.length; k++ ) {
			tellStep( tellers[ k ] );
		}
	}

	var ticking = false;
	function onScroll() {
		if ( ! ticking ) {
			ticking = true;
			window.requestAnimationFrame( function () {
				ticking = false;
				sweep();
			} );
		}
	}
	window.addEventListener( 'scroll', onScroll, { passive: true } );
	window.addEventListener( 'resize', sweep, { passive: true } );
	window.addEventListener( 'load', sweep );
	sweep();
}() );


/* ==========================================================================
   ACCESSIBILITY REPAIRS
   From the measured audit, 25 Jul 2026. These are faults in the inherited
   theme markup, so they are patched in the DOM rather than by forking the
   theme's templates.

   1. The header and footer logos are links wrapping an image with no alt and no
      label, so both announce as "link" and nothing else. Six such links on the
      homepage.
   2. Every blog card renders TWICE into the tab order: once as the thumbnail
      link and again as the title link, both to the same URL, the first with no
      text at all. The thumbnail is decorative once the title is there, so it
      comes out of the tab order rather than being given a duplicate label.
   3. #content is the skip link's target and has to exist and be focusable.
   4. Classic (non-Elementor) pages ship a hidden <h1 class="page-title"> from
      the theme's page wrapper, on top of the page's own real, visible H1 --
      two H1s in the DOM, one of them invisible and purely a template leftover.
      Found on /student-stories/, the site's only classic page, 27 Jul 2026.
   ========================================================================== */
( function () {
	'use strict';

	/* --- 1. label the logo links ---------------------------------------- */
	Array.prototype.forEach.call(
		document.querySelectorAll( 'a.phys-logo, a.flogo, .site-branding > a, .iws-ft-brand > a' ),
		function ( a ) {
			if ( a.getAttribute( 'aria-label' ) || a.textContent.trim() ) {
				return;
			}
			a.setAttribute( 'aria-label', 'IWS Online School, home' );
		}
	);

	/* --- 2. de-duplicate the blog cards --------------------------------- */
	Array.prototype.forEach.call(
		document.querySelectorAll( 'a.post-thumbnail' ),
		function ( a ) {
			if ( a.textContent.trim() ) {
				return;
			}
			var card = a.closest( 'article, .elementor-post, li' );
			var titled = card && card.querySelector( 'a[href="' + a.getAttribute( 'href' ) + '"]' );
			/* Only demote it when the same URL really is reachable by a link that
			   HAS text. Otherwise the card would lose its only route in. */
			if ( titled && titled !== a && titled.textContent.trim() ) {
				a.setAttribute( 'tabindex', '-1' );
				a.setAttribute( 'aria-hidden', 'true' );
			} else {
				a.setAttribute( 'aria-label', 'Read the article' );
			}
		}
	);

	/* --- 3. give the skip link something to land on --------------------- */
	var main = document.querySelector( '#content, main, .site-main, [role="main"]' );
	if ( main ) {
		if ( ! main.id ) {
			main.id = 'content';
		}
		/* -1 so it can receive focus programmatically from the skip link without
		   becoming a tab stop of its own. */
		if ( ! main.hasAttribute( 'tabindex' ) ) {
			main.setAttribute( 'tabindex', '-1' );
		}
	}

	/* --- 4. demote the hidden template h1 on classic pages --------------- */
	Array.prototype.forEach.call( document.querySelectorAll( 'h1.page-title' ), function ( h ) {
		if ( h.offsetParent !== null ) {
			return; /* actually visible: it is the real heading, leave it */
		}
		var replacement = document.createElement( 'div' );
		replacement.className = h.className;
		replacement.innerHTML = h.innerHTML;
		h.replaceWith( replacement );
	} );
}() );


/* The footer is a <div>, so assistive tech gets no contentinfo landmark and a
   screen-reader user cannot jump to it. Patched in the DOM because the footer
   is a WPCode snippet, not a theme template we own. */
( function () {
	'use strict';
	var f = document.querySelector( 'footer, .iws-ft' );
	if ( f && ! f.getAttribute( 'role' ) && 'FOOTER' !== f.tagName ) {
		f.setAttribute( 'role', 'contentinfo' );
	}
}() );


/* ==========================================================================
   MOBILE NAVIGATION AND THE STICKY CALL TO ACTION
   Site-wide, because the header is on every page. Everything here is a no-op
   above 1199px, which is where the theme swaps the navigation for the burger.

   The drawer's submenus are a desktop mega-menu: position:fixed, opacity:0,
   305 x 798px, hanging invisibly over the whole drawer. The CSS makes them
   inline and collapsed; this makes them open on a tap instead of navigating
   away, which was Burak's complaint on 26 Jul: "when clicked on the hamburger
   menu buttons programmes, about and so on the actual pages appear, i dont
   want that, i want when a user clicks those buttons drop down should open".
   ========================================================================== */
( function ( window, document ) {
	'use strict';

	function isDrawer() {
		return window.matchMedia( '(max-width:1199px)' ).matches;
	}

	/* ---- 1. parent items open their submenu instead of navigating -------- */
	var parents = Array.prototype.slice.call(
		document.querySelectorAll( '.width-navigation .navbar-nav > li.menu-item-has-children' )
	);

	parents.forEach( function ( li ) {
		var link = li.querySelector( ':scope > a' );
		var sub = li.querySelector( ':scope > ul' );
		if ( ! sub ) { return; }

		/* Programmes and For Schools point at real pages, and folding them into
		   a toggle would make those pages unreachable from the drawer. The page
		   goes back in as the first item of its own submenu, so nothing is lost
		   and nothing is reached by accident. */
		var href = link && link.getAttribute( 'href' );

		/* L30 (30 Jul 2026, Burak with screenshots): only inject when the submenu
		   does NOT already reach the parent page. Three of the four sections had
		   gained a real, properly named menu item for their own landing page
		   (About Us, How We Teach, How to Apply), so the injected "Overview" was
		   a second link to the same URL sitting right above it. Compare resolved
		   PATHS, not href strings: the menu mixes absolute and relative hrefs, so
		   "/about-us/" and "https://…/about-us/" are the same destination written
		   two ways and a string compare misses it. */
		var already = false;
		if ( href && '#' !== href ) {
			var parentPath = new URL( href, location.origin ).pathname.replace( /\/+$/, '/' );
			already = Array.prototype.some.call( sub.querySelectorAll( 'a[href]' ), function ( el ) {
				return new URL( el.getAttribute( 'href' ), location.origin ).pathname.replace( /\/+$/, '/' ) === parentPath;
			} );
		}

		if ( href && '#' !== href && ! already && ! sub.querySelector( '[data-parent-link]' ) ) {
			var first = document.createElement( 'li' );
			first.className = 'menu-item iws-parent-link';
			var a = document.createElement( 'a' );
			a.href = href;
			a.setAttribute( 'data-parent-link', '1' );
			/* Label: "All <section>". L23 (27 Jul) had switched this to "Overview"
			   because "All about" and "All how it works" read badly — but those are
			   exactly the parents that no longer reach this branch, since they now
			   have their own named item. The only section that still needs the
			   injected link is Programmes, and "All Programmes" reads correctly and
			   avoids the bare "Overview" Burak rejected on 30 Jul. */
			a.textContent = 'All ' + ( link.textContent || '' ).trim().split( '\n' )[ 0 ].trim();
			first.appendChild( a );
			sub.insertBefore( first, sub.firstChild );
		}

		function toggle( e ) {
			if ( ! isDrawer() ) { return; }
			e.preventDefault();

			/* TWO ACCORDIONS WERE DRIVING ONE MENU. 30 Jul 2026, Burak: "most of
			   the underneath buttons are not clickable most of the time and its
			   super buggy."

			   This function and iws-menu.js are both bound to the same row link,
			   and they open the submenu with DIFFERENT classes:
			     iws-global.css  li.is-open  > .thim-ekits-menu__dropdown { max-height:520px }
			     iws-menu.css    .iws-open   > ul { max-height:600px !important }

			   Traced with a patched DOMTokenList: ONE tap produced 14 class
			   mutations -- 12 removals of is-open (8 of them from the body-class
			   MutationObserver below, which can never be satisfied because that
			   observer waits for body.mobile-menu-open while this drawer sets
			   body.iws-mm-open), then one is-open toggle here and one iws-open
			   toggle in iws-menu.js.

			   Because the observer strips is-open asynchronously, the two states
			   drift apart. Once they are opposite, a tap sets is-open true while
			   iws-menu flips iws-open to false -- and iws-menu's !important wins,
			   so the panel CLOSES on the tap that should open it. That is the
			   "works sometimes" behaviour exactly.

			   iws-menu.js owns the drawer: it has the accessible button, the
			   aria-expanded state and the chevron. So this handler stands down
			   whenever that button is present. Resolved at CLICK time, not bind
			   time, because iws-menu.js creates those buttons at runtime -- the
			   same trap that made an earlier fix here silently do nothing. */
			if ( li.querySelector( '.iws-mm-toggle' ) ) { return; }

			e.stopPropagation();
			var open = li.classList.contains( 'is-open' );
			/* One at a time. Four open accordions in a 390px drawer is a wall
			   of links with no shape to it. */
			parents.forEach( function ( o ) { o.classList.remove( 'is-open' ); } );
			li.classList.toggle( 'is-open', ! open );
			if ( link ) { link.setAttribute( 'aria-expanded', ! open ? 'true' : 'false' ); }
		}

		if ( link ) {
			link.setAttribute( 'aria-expanded', 'false' );
			link.addEventListener( 'click', toggle );
		}
		var caret = li.querySelector( ':scope > .thim-ekits-menu__icon' );
		if ( caret ) {
			caret.addEventListener( 'click', toggle );
		}
	} );

	/* Close everything when the drawer closes, so it does not reopen mid-way
	   down next time. The theme toggles body.mobile-menu-open. */
	if ( window.MutationObserver ) {
		new window.MutationObserver( function () {
			/* Stand down for the same reason as toggle() above. body.mobile-menu-open
			   is never set by the current drawer (it sets body.iws-mm-open), so this
			   condition is permanently true and it was stripping is-open from every
			   row on EVERY body class change -- measured at 8 times per tap. Harmless
			   on its own, destructive next to a second accordion. */
			if ( document.querySelector( '.iws-mm-toggle' ) ) { return; }
			if ( ! document.body.classList.contains( 'mobile-menu-open' ) ) {
				parents.forEach( function ( o ) { o.classList.remove( 'is-open' ); } );
			}
		} ).observe( document.body, { attributes: true, attributeFilter: [ 'class' ] } );
	}

	/* ---- 2. the sticky call-to-action bar -------------------------------- */
	/* The header's two buttons move to the foot of the screen on a phone, where
	   a thumb is, and appear only once the reader is past the hero: the hero
	   carries its own buttons and a bar over them on first paint is a nag.
	   Position sweep on the existing scroll handler rather than an observer,
	   for the same reason the section reveals use one: jump straight to the
	   bottom of the page and an observer never fires. */
	/* The bar is looked up on every call, NOT cached. It is injected by a
	   WPCode snippet that runs after this file, so a reference taken at
	   startup is null and the whole feature silently does nothing. Measured:
	   sizes applied, class never did. */
	var ticking = false;
	function place() {
		ticking = false;
		var cta = document.querySelector( '.mfhcta' );
		if ( ! cta ) { return; }
		if ( ! isDrawer() ) {
			cta.classList.remove( 'is-up' );
			return;
		}
		var hero = document.querySelector( '.iwshero' );
		var past = hero
			? hero.getBoundingClientRect().bottom < 80
			: window.scrollY > window.innerHeight * 0.6;
		cta.classList.toggle( 'is-up', past );
	}
	window.addEventListener( 'scroll', function () {
		if ( ! ticking ) { ticking = true; window.requestAnimationFrame( place ); }
	}, { passive: true } );
	window.addEventListener( 'resize', place, { passive: true } );
	place();
	window.addEventListener( 'load', place );
	window.setTimeout( place, 800 );
}( window, document ) );


/* ==========================================================================
   SWIPER REPAIR
   The blog carousel lays out before it has its final width and leaves two
   slides stacked at the same x, which is the doubled, overlapping text in
   Burak's phone screenshot of 26 Jul. Measured: twelve slides, two of them at
   x=20, and the container without swiper-initialized on it.

   The cause is ordinary: these carousels sit inside .iws-reveal sections that
   start at opacity 0 and animate, and WP Rocket defers scripts, so Swiper
   measures a box that is not its final one. Telling every instance to
   re-measure once the page has settled is the standard remedy and is safe to
   run when there is nothing to fix.
   ========================================================================== */
( function ( window, document ) {
	'use strict';

	function refresh() {
		Array.prototype.forEach.call(
			document.querySelectorAll( '.swiper, .swiper-container' ),
			function ( el ) {
				var s = el.swiper;
				if ( s && s.update ) {
					try { s.update(); } catch ( e ) {}
				}
			}
		);
	}

	window.addEventListener( 'load', function () {
		refresh();
		window.setTimeout( refresh, 500 );
		window.setTimeout( refresh, 1600 );
	} );
	/* And once more whenever the viewport changes shape, which is the other
	   moment a carousel that measured early gets it wrong. */
	var t = null;
	window.addEventListener( 'resize', function () {
		window.clearTimeout( t );
		t = window.setTimeout( refresh, 220 );
	}, { passive: true } );
}( window, document ) );


/* ==========================================================================
   ACCORDION STATE, ANNOUNCED SITE-WIDE  (27 Jul 2026)

   47 disclosure buttons across 7 pages -- /faq/ alone has 23, plus 4 on each of
   /admissions/ and the five programme pages -- toggled open and shut carrying no
   aria-expanded at all. A sighted user sees the answer appear; a screen-reader
   user is told nothing, and cannot tell an open answer from a closed one.

   The toggle itself is a DELEGATED click listener living in a page-level inline
   script (`window.__accInit`), repeated per page. Rather than edit that in seven
   places and hope the eighth page gets it too, the state is mirrored from here:
   one delegated listener, site-wide, reading the class the inline script sets.

   Registered in the BUBBLE phase deliberately, so the inline script's own
   capture-phase handler has already toggled `.open` by the time this reads it.
   Ordering matters here and getting it backwards would report the previous state
   on every click.
   ========================================================================== */
( function () {
	'use strict';

	var items = document.querySelectorAll( '.acc-item' );
	if ( ! items.length ) {
		return;
	}

	/* Seed the resting state, and wire aria-controls so the button names the
	   region it governs. Ids are only invented where the answer has none. */
	Array.prototype.forEach.call( items, function ( item, i ) {
		var q = item.querySelector( '.acc-q' );
		var a = item.querySelector( '.acc-a' );
		if ( ! q ) {
			return;
		}
		q.setAttribute( 'aria-expanded', item.classList.contains( 'open' ) ? 'true' : 'false' );
		if ( a ) {
			if ( ! a.id ) {
				a.id = 'iws-acc-' + i;
			}
			q.setAttribute( 'aria-controls', a.id );
		}
	} );

	function sync() {
		Array.prototype.forEach.call( document.querySelectorAll( '.acc-item' ), function ( item ) {
			var q = item.querySelector( '.acc-q' );
			if ( ! q ) {
				return;
			}
			var open = item.classList.contains( 'open' ) ? 'true' : 'false';
			if ( q.getAttribute( 'aria-expanded' ) !== open ) {
				q.setAttribute( 'aria-expanded', open );
			}
		} );
	}

	document.addEventListener( 'click', function ( e ) {
		if ( e.target.closest && e.target.closest( '.acc-q' ) ) {
			/* The inline handler runs first; read the result, not the intent. */
			sync();
		}
	}, false );
}() );


/* ==========================================================================
   L20 (27 Jul 2026): remove the parent theme's leftover mobile menubar.

   The Edusmart parent theme ships `.navbar-mobile-button` on every page with two
   FOLLOWED outbound links to its own demo site (edusmart.physcode.com), inside a
   malformed nested anchor. It is already `display:none` via an inline style, so
   users never see it -- but hidden links still pass authority to the theme
   vendor and clutter the crawlable DOM. It is dead theme cruft, so it is removed
   outright rather than hidden harder. */
( function () {
	'use strict';
	Array.prototype.forEach.call(
		document.querySelectorAll( '.navbar-mobile-button' ),
		function ( el ) { el.remove(); }
	);
}() );
