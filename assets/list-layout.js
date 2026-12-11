/**
 * Keeps list screens (Posts, Pages, Media) tidy when a folders plugin floats
 * a sidebar to the left of the table.
 *
 * WordPress gives `.tablenav` `clear: both`, so the bulk-actions row and the
 * table drop below any left float and leave a gap as tall as the sidebar.
 * Once such a sidebar shows up we take it out of the float flow: it moves into
 * a full-height column on the left of #wpbody-content, sticks below the admin
 * bar while the page scrolls, and the content gets matching padding.
 *
 * Some plugins already push the content to make room for their sidebar (a
 * margin on .wrap). That offset is taken off our padding so the gap between
 * the sidebar and the list is never doubled.
 */
( function () {
	'use strict';

	var body = document.getElementById( 'wpbody-content' );
	if ( ! body ) {
		return;
	}

	var GAP = 20;

	// WordPress' own left floats that must never be treated as a sidebar.
	var CORE = '.subsubsub, .tablenav, .alignleft, .search-box, #screen-meta, #screen-meta-links, .notice, .wp-header-end, .clear';

	function isSidebar( el ) {
		if ( el.nodeType !== 1 || el.matches( CORE ) ) {
			return false;
		}
		var style = window.getComputedStyle( el );
		if ( style.float !== 'left' || style.display === 'none' ) {
			return false;
		}
		var w = el.offsetWidth;
		return w >= 150 && w <= 480 && el.offsetHeight >= 120;
	}

	function find() {
		var wrap = body.querySelector( ':scope > .wrap' );
		var pool = Array.prototype.slice.call( body.children );
		if ( wrap ) {
			pool = pool.concat( Array.prototype.slice.call( wrap.children ) );
		}
		for ( var i = 0; i < pool.length; i++ ) {
			if ( isSidebar( pool[ i ] ) ) {
				return pool[ i ];
			}
		}
		return null;
	}

	function apply( side ) {
		// The column spans the whole content height so the sidebar can stick inside it.
		var col = document.createElement( 'div' );
		col.className = 'po-lf-col';
		body.insertBefore( col, body.firstChild );
		col.appendChild( side );
		body.classList.add( 'po-lf-host' );
		side.classList.add( 'po-lf-side' );

		var wrap = body.querySelector( ':scope > .wrap' );
		var meta = document.getElementById( 'screen-meta' );
		var sync = function () {
			var w = side.offsetWidth;
			// The column starts where the list does, so an open "Screen Options" panel stays uncovered.
			body.style.setProperty( '--po-lf-top', ( wrap ? wrap.offsetTop : 10 ) + 'px' );
			body.style.setProperty( '--po-lf-pad', ( w + GAP ) + 'px' );
			body.style.setProperty( '--po-lf-h', side.offsetHeight + 'px' );
			// If the sidebar's plugin pushes the content as well, take that off our padding
			// (2px is WordPress' own left margin on .wrap).
			if ( w && wrap ) {
				var extra = wrap.getBoundingClientRect().left - side.getBoundingClientRect().right - GAP - 2;
				if ( extra > 1 ) {
					body.style.setProperty( '--po-lf-pad', Math.max( 0, w + GAP - extra ) + 'px' );
				}
			}
		};
		sync();
		// The sidebar can be collapsed, expanded or grow with its folder tree.
		if ( window.ResizeObserver ) {
			var watch = new ResizeObserver( sync );
			watch.observe( side );
			if ( meta ) {
				watch.observe( meta );
			}
		}
		window.addEventListener( 'resize', sync );
	}

	var css = document.createElement( 'style' );
	css.id = 'prymeoperator-list-layout';
	css.textContent =
		'#wpbody-content.po-lf-host{position:relative;box-sizing:border-box;padding-left:var(--po-lf-pad);min-height:calc(var(--po-lf-top,10px) + var(--po-lf-h) + 10px)}' +
		'#wpbody-content.po-lf-host>.po-lf-col{position:absolute;left:0;top:var(--po-lf-top,10px);bottom:0}' +
		'.po-lf-col>.po-lf-side{position:sticky!important;top:calc(var(--wp-admin--admin-bar--height,32px) + 10px);float:none!important;margin:0!important;max-height:calc(100vh - var(--wp-admin--admin-bar--height,32px) - 20px);overflow-y:auto;box-sizing:border-box}' +
		'@media (max-width:782px){#wpbody-content.po-lf-host{padding-left:0;min-height:0}#wpbody-content.po-lf-host>.po-lf-col{position:static}.po-lf-col>.po-lf-side{position:static!important;max-height:none;width:auto!important;margin:10px 10px 0 0!important}}';
	document.head.appendChild( css );

	function tryApply() {
		if ( body.classList.contains( 'po-lf-host' ) ) {
			return true;
		}
		var side = find();
		if ( side ) {
			apply( side );
			return true;
		}
		return false;
	}

	if ( tryApply() ) {
		return;
	}
	// Folder sidebars are usually injected by script after the page loads.
	var observer = new MutationObserver( function () {
		if ( tryApply() ) {
			observer.disconnect();
		}
	} );
	observer.observe( body, { childList: true, subtree: true } );
	setTimeout( function () {
		observer.disconnect();
	}, 10000 );
} )();
