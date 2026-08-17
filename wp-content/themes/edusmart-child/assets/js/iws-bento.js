/* ==========================================================================
   IWS BENTO
   A vanilla port of React Bits' MagicBento, applied to any grid marked
   data-bento. Used on the Three Pathways cards and the Trustpilot reviews.

   Ported: the global spotlight that follows the cursor across the whole grid,
   the per-card border glow driven by --glow-x / --glow-y / --glow-intensity,
   hover tilt, cursor magnetism, and the click ripple.

   NOT ported: the particle/star layer. Burak's own configuration has
   enableStars false, and it is the only part of the upstream component that
   genuinely needs GSAP. Everything else is a CSS custom property being written
   on pointermove, so this adds no dependency to a site that currently has none.
   Dropping GSAP saves ~70KB gzipped on a page already carrying a hero
   carousel, two marquees and a 110-tile 3D dome.

   Glow colour is amber #D97706 = 217,119,6, the palette's accent
   (IWS_DESIGN.md 3.1). Kept at low alpha deliberately: 3.4 calls amber "a
   whisper, never a statement", so it may light an edge on hover but must never
   read as a fill.

   Disabled under prefers-reduced-motion and on pointer:coarse. A tilt that
   tracks a cursor is meaningless on a touch screen and the magnetism fights
   scrolling.
   ========================================================================== */
( function ( window, document ) {
	'use strict';

	var GLOW = '217, 119, 6';
	var SPOT_RADIUS = 320;

	function ready() {
		var grids = Array.prototype.slice.call( document.querySelectorAll( '[data-bento]' ) );
		if ( ! grids.length ) {
			return;
		}

		var reduce = window.matchMedia &&
			window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		var coarse = window.matchMedia &&
			window.matchMedia( '(pointer: coarse)' ).matches;
		if ( reduce || coarse ) {
			return;
		}

		grids.forEach( function ( grid ) {
			init( grid, grid.getAttribute( 'data-bento-glow' ) || GLOW );
		} );
	}

	function init( grid, glow ) {
		var cards = Array.prototype.slice.call( grid.querySelectorAll( '[data-bento-card]' ) );
		if ( ! cards.length ) {
			return;
		}
		cards.forEach( function ( c ) {
			c.style.setProperty( '--glow-color', glow );
			c.classList.add( 'iwsb' );
		} );

		/* One spotlight per grid, parked in the grid rather than on <body> so it
		   cannot outlive the section or stack up if a grid is re-initialised. */
		var spot = document.createElement( 'div' );
		spot.className = 'iwsb__spot';
		spot.setAttribute( 'aria-hidden', 'true' );
		spot.style.setProperty( '--glow-color', glow );
		grid.appendChild( spot );

		var proximity = SPOT_RADIUS * 0.5;
		var fade = SPOT_RADIUS * 0.75;
		var raf = null;
		var last = null;

		function paint() {
			raf = null;
			if ( ! last ) {
				return;
			}
			var mx = last.x, my = last.y;
			var gr = grid.getBoundingClientRect();

			spot.style.left = ( mx - gr.left ) + 'px';
			spot.style.top = ( my - gr.top ) + 'px';

			var nearest = Infinity;
			cards.forEach( function ( card ) {
				var r = card.getBoundingClientRect();
				var cx = r.left + r.width / 2;
				var cy = r.top + r.height / 2;
				var d = Math.max( 0,
					Math.hypot( mx - cx, my - cy ) - Math.max( r.width, r.height ) / 2 );
				nearest = Math.min( nearest, d );

				var intensity = 0;
				if ( d <= proximity ) {
					intensity = 1;
				} else if ( d <= fade ) {
					intensity = ( fade - d ) / ( fade - proximity );
				}
				card.style.setProperty( '--glow-x', ( ( mx - r.left ) / r.width * 100 ) + '%' );
				card.style.setProperty( '--glow-y', ( ( my - r.top ) / r.height * 100 ) + '%' );
				card.style.setProperty( '--glow-intensity', intensity.toFixed( 3 ) );
				card.style.setProperty( '--glow-radius', SPOT_RADIUS + 'px' );
			} );

			var op = nearest <= proximity ? 0.75
				: nearest <= fade ? ( ( fade - nearest ) / ( fade - proximity ) ) * 0.75
				: 0;
			spot.style.opacity = op.toFixed( 3 );
		}

		grid.addEventListener( 'pointermove', function ( e ) {
			last = { x: e.clientX, y: e.clientY };
			if ( ! raf ) {
				raf = window.requestAnimationFrame( paint );
			}
		}, { passive: true } );

		grid.addEventListener( 'pointerleave', function () {
			last = null;
			spot.style.opacity = '0';
			cards.forEach( function ( c ) { c.style.setProperty( '--glow-intensity', '0' ); } );
		} );

		/* ---- tilt, magnetism, ripple ------------------------------------ */
		cards.forEach( function ( card ) {
			var tilt = ! card.hasAttribute( 'data-bento-no-tilt' );

			card.addEventListener( 'pointermove', function ( e ) {
				var r = card.getBoundingClientRect();
				var x = e.clientX - r.left, y = e.clientY - r.top;
				var cx = r.width / 2, cy = r.height / 2;
				if ( tilt ) {
					card.style.setProperty( '--tilt-x', ( ( ( y - cy ) / cy ) * -5 ).toFixed( 2 ) + 'deg' );
					card.style.setProperty( '--tilt-y', ( ( ( x - cx ) / cx ) * 5 ).toFixed( 2 ) + 'deg' );
				}
				/* Magnetism is deliberately weaker than upstream's 0.05. At that
				   strength three cards in a row visibly chase the cursor and the
				   section reads as a toy rather than a comparison table. */
				card.style.setProperty( '--mag-x', ( ( x - cx ) * 0.022 ).toFixed( 2 ) + 'px' );
				card.style.setProperty( '--mag-y', ( ( y - cy ) * 0.022 ).toFixed( 2 ) + 'px' );
			}, { passive: true } );

			card.addEventListener( 'pointerleave', function () {
				card.style.setProperty( '--tilt-x', '0deg' );
				card.style.setProperty( '--tilt-y', '0deg' );
				card.style.setProperty( '--mag-x', '0px' );
				card.style.setProperty( '--mag-y', '0px' );
			} );

			card.addEventListener( 'click', function ( e ) {
				/* Never ripple from a click that was actually aimed at a control
				   inside the card, or every button press throws a flare. */
				if ( e.target.closest( 'a, button, input, select, summary' ) ) {
					return;
				}
				var r = card.getBoundingClientRect();
				var x = e.clientX - r.left, y = e.clientY - r.top;
				var reach = Math.max(
					Math.hypot( x, y ), Math.hypot( x - r.width, y ),
					Math.hypot( x, y - r.height ), Math.hypot( x - r.width, y - r.height )
				);
				var rip = document.createElement( 'span' );
				rip.className = 'iwsb__ripple';
				rip.style.width = rip.style.height = ( reach * 2 ) + 'px';
				rip.style.left = ( x - reach ) + 'px';
				rip.style.top = ( y - reach ) + 'px';
				rip.style.setProperty( '--glow-color', glow );
				card.appendChild( rip );
				window.requestAnimationFrame( function () { rip.classList.add( 'is-out' ); } );
				window.setTimeout( function () { rip.remove(); }, 820 );
			} );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', ready );
	} else {
		ready();
	}
}( window, document ) );
