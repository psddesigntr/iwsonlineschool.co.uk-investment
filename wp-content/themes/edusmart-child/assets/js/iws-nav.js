/* ============================================================================
   iws-nav.js  —  desktop mega-panel navigation
   Added 30 July 2026. Enqueued at priority 1220, after iws-menu.js (1210).

   WHAT THIS DOES, AND WHAT IT DELIBERATELY DOES NOT
   -------------------------------------------------
   Progressive enhancement over the existing WordPress menu. The menu remains
   the single source of navigation truth: this script reads the five top-level
   items by their menu-item id, marks them, and attaches a panel to each. If
   this file fails to load, the theme's own dropdowns still work.

   - Desktop only (>=1200px). iws-menu.js owns 1199 and below, where the drawer
     rebuilt on 29 Jul has a keyboard path, focus trap and 44px targets.
   - Never touches .mfhcta / .mf-enq / .mf-wa, nor their text. 29 of 32 GTM
     triggers key on that wording and those selectors, and breaking them stops
     conversion tracking with no visible symptom.
   - Never touches .menu-right or its window-load visibility guard, which is
     what suppresses the white-box header artefact.
   - Every href below was read off the live rendered menu, not invented.

   ACCESSIBILITY
   -------------
   The trigger stays an <a> so it still works without JS and keeps its href for
   crawlers, but gains role="button", aria-expanded and aria-controls, and
   swallows the click. Escape closes and returns focus. Tab walks into the panel
   naturally because it follows the trigger in the DOM.
   ========================================================================== */

(function () {
  'use strict';

  var BP = '(min-width: 1200px)';
  var SITE = (window.location.origin || '');

  /* THE OPEN-STATE CLASS ON THE <li>, AND IT MUST NOT BE `is-open`.
     `iws-global.js` implements the mobile drawer accordion using `is-open` on
     these same five <li> elements, and it watches document.body for the theme's
     `mobile-menu-open` class. On desktop that class is never present, so its
     observer clears `is-open` from every top-level item on ANY change to body's
     class list. show() below adds `iws-nv-open` to body, which fired that
     observer and wiped the class one microtask after setting it: the caret
     never rotated and the open-state underline never held. Two features, two
     scripts, one class name.
     Traced 30 Jul by patching DOMTokenList.add/remove to capture a stack at
     mutation time. A MutationObserver cannot find this: its callback stack shows
     where the callback was invoked, not who made the change.
     Prefixed per the naming rule in Website/STATE.md: new markup does not take
     short generic class names on this site. */
  var OPEN_CLASS = 'iws-nv-is-open';

  function u(path) { return SITE + path; }

  /* ---- panel content, keyed by the real menu-item ids ----------------------

     REBUILT 31 Jul 2026 on Minerva Virtual Academy's structure, at Burak's
     instruction: "our nav bar is super complex and hard to read right now,
     delete unnecessary texts and sentences, dont add icons, add normal text
     that is clickable."

     The shape is now Minerva's and nothing else: columns of plain text links,
     each column under one highlighted heading, plus a right rail carrying a
     highlights card and a photograph. Every link is a bold name and ONE short
     line, four to six words. No icons.

     PROGRAMMES SHOWS YEAR GROUPS ONLY (Burak, 31 Jul, after reviewing the first
     build). Its "Choosing" column was removed; Three Pathways, the Learner
     Profile Test, Fees and How We Teach are all still reachable from the rail
     or from the other three panels, so nothing became unreachable.

     Deleted outright, because they were the complexity: the big h2 and its lede
     paragraph in every panel, the five stage cards carrying age + year + a
     sentence each, the tier grid, the six-row "what Tuesday looks like"
     timeline, the Trustpilot score widget and the accreditation chip rows.

     ⚠️ SIX LINKS WERE DROPPED BECAUSE THEY WERE 404s, not because of the
     redesign. /international-families/, /athletes-performers/,
     /homeschooling-families/, /gifted-learners/, /exam-information/ and
     /prospectus/ are all still DRAFT (TASKS.md section 3, "the 41 draft
     pages"), and the old nav linked all six from the header of every desktop
     page. Verified by fetching each one. Put them back when the pages publish.

     Every href below was re-checked as a live 200 on staging. */

  var PANELS = {

    'menu-item-35148': {
      cols: [
        { head: 'Year Groups', links: [
          ['Primary School', 'Ages 7 to 11', '/programmes/primary-school/'],
          ['Secondary School', 'Ages 11 to 14', '/programmes/secondary-school/'],
          ['IGCSE', 'Ages 14 to 16', '/programmes/igcse/'],
          ['A Level', 'Ages 16 to 18', '/programmes/a-level/'],
          ['University Foundation', 'Ages 17 to 21', '/programmes/university-foundation/']
        ] }
      ],
      rail: {
        head: 'Three Pathways',
        items: [
          ['Academy', '15 live lessons a week'],
          ['Bridge', '5 lessons a week'],
          ['Foundation', 'Self-paced']
        ],
        more: ['See fees and funding', '/fees/'],
        feature: {
          img: 37522,
          h: 'Not sure which fits?',
          p: 'The Learner Profile Test places your child in about 20 minutes.',
          link: ['Take the test', '/learner-profile-test/']
        }
      }
    },

    'menu-item-34958': {
      cols: [
        { head: 'School Life', links: [
          ['How We Teach', 'Lessons, class sizes, recordings', '/how-we-teach/'],
          ['School Life and Houses', 'Clubs, houses and community', '/school-life/'],
          ['Meet the Team', 'Who teaches your child', '/our-teachers/'],
          ['Computer Requirements', 'What your child needs', '/computer-requirements/']
        ] },
        { head: 'Dates and Results', links: [
          ['Term Dates', 'The 2026/27 calendar', '/term-dates/'],
          ['Results', 'Where our students go next', '/results/'],
          ['Reviews', 'Verified Trustpilot reviews', '/reviews/'],
          ['Student Stories', 'In their own words', '/student-stories/']
        ] }
      ],
      rail: {
        /* Highlights tile removed 3 Aug 2026 (Burak): the feature card below it
           moves up into its slot, so the panel is shorter. The Programmes panel
           keeps its 'Three Pathways' rail, which is a different component. */
        feature: {
          img: 37523,
          h: 'Talk it through',
          p: 'A friendly conversation about your child, at a time that suits you.',
          link: ['Book a Consultation', '/book-a-consultation/']
        }
      }
    },

    'menu-item-34985': {
      cols: [
        { head: 'How to Join', links: [
          ['Book a Consultation', 'A no-pressure conversation', '/book-a-consultation/'],
          ['How to Apply', 'The form and the timeline', '/admissions/'],
          ['Fees and Funding', 'Every figure with VAT included', '/fees/'],
          ['Learner Profile Test', 'A 20 minute placement', '/learner-profile-test/']
        ] },
        { head: 'Good to Know', links: [
          ['Questions Parents Ask', 'Recognition, exams, timezones', '/faq/'],
          ['Term Dates', 'The 2026/27 calendar', '/term-dates/'],
          ['Computer Requirements', 'What your child needs', '/computer-requirements/'],
          ['Contact Us', 'Talk to admissions', '/contact-us/']
        ] }
      ],
      rail: {
        /* Highlights tile removed 3 Aug 2026 (Burak): the feature card below it
           moves up into its slot, so the panel is shorter. The Programmes panel
           keeps its 'Three Pathways' rail, which is a different component. */
        feature: {
          img: 37524,
          h: 'Rather just ask?',
          p: 'WhatsApp reaches an admissions colleague, usually inside the hour.',
          link: ['Message admissions', '/contact-us/']
        }
      }
    },

    'menu-item-34861': {
      cols: [
        { head: 'The School', links: [
          ['About Us', 'Who we are and why', '/about-us/'],
          /* Directly under About Us, matching the WordPress menu the mobile
             drawer reads, so the two navigations agree. Burak, 31 Jul. */
          ['Welcome to IWS', 'A word from our Executive Principal', '/welcome/'],
          ['Meet the Team', 'Leadership and academic staff', '/our-teachers/'],
          ['Accreditations', 'Cambridge, COBIS, OCN London', '/accreditations/'],
          ['Partner With Us', 'Bring IWS to your school', '/for-schools/']
        ] },
        { head: 'Proof', links: [
          ['Results', 'Where our students go next', '/results/'],
          ['Reviews', 'Verified Trustpilot reviews', '/reviews/'],
          ['Student Stories', 'In their own words', '/student-stories/'],
          ['Blog', 'Curriculum, exams and online study', '/blog/']
        ] }
      ],
      rail: {
        /* Highlights tile removed 3 Aug 2026 (Burak): the feature card below it
           moves up into its slot, so the panel is shorter. The Programmes panel
           keeps its 'Three Pathways' rail, which is a different component. */
        feature: {
          img: 37525,
          h: 'What families say',
          p: '4.2 out of 5 from 10 verified Trustpilot reviews.',
          link: ['Read the reviews', '/reviews/']
        }
      }
    }
  };

  /* Rail photographs. Real IWS students from the school's own shoot, cropped
     16:10 by the face pipeline, not library stock. Uploaded 31 Jul 2026. */
  var UP = SITE + '/wp-content/uploads/2026/07/';
  var IMG = {
    37522: UP + 'iws-nav-primary-student.webp',
    37523: UP + 'iws-nav-secondary-student.webp',
    37524: UP + 'iws-nav-admissions-student.webp',
    37525: UP + 'iws-nav-about-student.webp'
  };

  /* ---- rendering ---------------------------------------------------------- */

  function el(tag, cls) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildPanel(id, spec) {
    var p = el('div', 'iws-nv');
    p.id = 'iws-nv-' + id;
    p.setAttribute('data-open', 'false');
    p.setAttribute('role', 'region');

    /* .iws-nv__clip is not decoration. The panel animates open with
       `grid-template-rows: 0fr -> 1fr` (iws-nav.css), and that only collapses to
       zero pixels if the single grid item clips its own overflow and is allowed
       to shrink below its content. Remove this wrapper and the panel stops
       animating and sits permanently open at full height. */
    var h = '<div class="iws-nv__clip"><div class="iws-nv__in">'
      + '<div class="iws-nv__grid" data-cols="' + spec.cols.length + '">';

    spec.cols.forEach(function (c) {
      h += '<div class="iws-nv__col">';
      h += '<span class="iws-nv__gh">' + esc(c.head) + '</span>';
      h += '<ul class="iws-nv__lnk">';
      c.links.forEach(function (l) {
        h += '<li><a href="' + u(l[2]) + '"><b>' + esc(l[0]) + '</b>'
          + '<span>' + esc(l[1]) + '</span></a></li>';
      });
      h += '</ul></div>';
    });

    if (spec.rail) {
      h += '<div class="iws-nv__rail">';
      /* A rail may now carry only a feature card: three panels dropped their
         highlights tile on 3 Aug 2026, so this block is conditional. */
      if (spec.rail.head && spec.rail.items) {
        h += '<div class="iws-nv__rc"><p class="iws-nv__rt">' + esc(spec.rail.head) + '</p><ul>';
        spec.rail.items.forEach(function (i) {
          h += '<li><b>' + esc(i[0]) + '</b><span>' + esc(i[1]) + '</span></li>';
        });
        h += '</ul>';
        if (spec.rail.more) {
          h += '<a class="iws-nv__more" href="' + u(spec.rail.more[1]) + '">'
            + esc(spec.rail.more[0]) + '</a>';
        }
        h += '</div>';
      }
      if (spec.rail.feature) {
        var f = spec.rail.feature;
        h += '<div class="iws-nv__cta">';
        /* decorative: the card's own heading and link carry the meaning, so the
           photograph takes an empty alt rather than repeating them to a screen
           reader. loading=lazy because a panel is closed on first paint. */
        if (f.img) {
          h += '<img class="iws-nv__thumb" src="' + IMG[f.img] + '" alt=""'
            + ' width="720" height="450" loading="lazy" decoding="async">';
        }
        h += '<div class="iws-nv__ctab"><h3>' + esc(f.h) + '</h3><p>' + esc(f.p) + '</p>'
          + '<a href="' + u(f.link[1]) + '">' + esc(f.link[0]) + '</a></div></div>';
      }
      h += '</div>';
    }

    h += '</div></div></div>';   /* grid, in, clip */
    p.innerHTML = h;
    return p;
  }

  /* ---- wiring ------------------------------------------------------------- */

  var built = false;
  var open = null;
  var scrim = null;
  var items = [];

  /* Mark the element that holds exactly the label text, so the underline is the
     width of the WORD and not of the anchor box (which also carries the caret
     and theme-owned padding).

     The theme's hover animation splits every nav label into per-character spans
     inside a `.js_hover` wrapper, and it does this AT PAGE LOAD, before this
     script runs. The served HTML shows a plain text node, which is misleading:
     by the time we look, the text node is gone. So `.js_hover` is the label, and
     it is exactly the right box. The text-node wrap below is only the fallback
     for the case where the theme's splitter has not run. */
  function tagLabel(a) {
    if (a.querySelector('.iws-nv-label')) return true;

    var jh = a.querySelector('.js_hover');
    if (jh) { jh.classList.add('iws-nv-label'); return true; }

    var moved = [];
    for (var n = 0; n < a.childNodes.length; n++) {
      if (a.childNodes[n].nodeType === 3 && a.childNodes[n].textContent.trim()) {
        moved.push(a.childNodes[n]);
      }
    }
    if (!moved.length) return false;
    var label = document.createElement('span');
    label.className = 'iws-nv-label';
    label.textContent = moved.map(function (t) { return t.textContent.trim(); }).join(' ');
    a.insertBefore(label, moved[0]);
    moved.forEach(function (t) { a.removeChild(t); });
    return true;
  }

  function close(returnFocus) {
    if (!open) return;
    var rec = open;
    rec.panel.setAttribute('data-open', 'false');
    rec.li.classList.remove(OPEN_CLASS);
    rec.a.setAttribute('aria-expanded', 'false');
    if (scrim) scrim.setAttribute('data-on', 'false');
    /* the header goes back to whatever the theme wants it to be */
    document.body.classList.remove('iws-nv-open');
    if (returnFocus) { try { rec.a.focus(); } catch (e) {} }
    open = null;
  }

  function show(rec) {
    if (open === rec) { close(true); return; }
    close(false);
    rec.panel.setAttribute('data-open', 'true');
    rec.li.classList.add(OPEN_CLASS);
    rec.a.setAttribute('aria-expanded', 'true');
    if (scrim) scrim.setAttribute('data-on', 'true');
    /* Solid white header while a panel is open. Our own class, not the theme's
       .iws-solid, which the theme's scroll handler owns and could strip. */
    document.body.classList.add('iws-nv-open');
    open = rec;
  }

  function build() {
    if (built) return;
    var header = document.getElementById('masthead');
    if (!header) return;

    Object.keys(PANELS).forEach(function (id) {
      var li = document.getElementById(id);
      if (!li) return;
      var a = li.querySelector('a');
      if (!a) return;

      var panel = buildPanel(id, PANELS[id]);
      panel.setAttribute('aria-label', (a.textContent || '').trim());
      header.appendChild(panel);

      li.classList.add('iws-nv-has');
      a.setAttribute('role', 'button');
      a.setAttribute('aria-expanded', 'false');
      a.setAttribute('aria-controls', panel.id);

      tagLabel(a);

      /* our own caret, since the theme's span is hidden by the CSS */
      if (!a.querySelector('.iws-nv-caret')) {
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'iws-nv-caret');
        svg.setAttribute('viewBox', '0 0 12 12');
        svg.setAttribute('aria-hidden', 'true');
        var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M2 4l4 4 4-4');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'currentColor');
        path.setAttribute('stroke-width', '1.8');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        svg.appendChild(path);
        a.appendChild(svg);
      }

      var rec = { li: li, a: a, panel: panel };
      items.push(rec);

      a.addEventListener('click', function (e) {
        if (!window.matchMedia(BP).matches) return;   /* let the link work on mobile */
        e.preventDefault();
        e.stopPropagation();
        show(rec);
      });
      a.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' && window.matchMedia(BP).matches) {
          e.preventDefault();
          show(rec);
          var first = rec.panel.querySelector('a');
          if (first) first.focus();
        }
      });
    });

    if (!items.length) return;

    scrim = el('div', 'iws-nv-scrim');
    scrim.setAttribute('data-on', 'false');
    document.body.appendChild(scrim);
    scrim.addEventListener('click', function () { close(false); });

    /* No Fees link in the bar. Removed 30 Jul at Burak's request; Fees still
       appears inside the Programmes and Admissions panels, where it is the
       first card and the first link respectively. */

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(true);
    });
    document.addEventListener('click', function (e) {
      if (open && !header.contains(e.target)) close(false);
    });
    /* closing on outbound focus keeps the panel from lingering behind a tab-out */
    document.addEventListener('focusin', function (e) {
      if (open && !header.contains(e.target)) close(false);
    });

    /* If the theme's splitter runs after us on some page, the label would still
       be untagged. Re-check once everything has settled. Cheap and idempotent.
       The splitter is switched off in functions.php as of 30 Jul, so this is now
       a guard against it coming back on a theme update rather than a live path. */
    window.addEventListener('load', function () {
      items.forEach(function (rec) { tagLabel(rec.a); });
    });

    /* THE HANDOVER SIGNAL, and it is load-bearing.
       iws-nav.css suppresses the theme's own dropdown only under
       html.iws-nv-ready. Setting it here, at the end of a successful build, is
       what guarantees the theme's navigation is never taken away until ours is
       actually in place. If this script fails to parse, fails to run, or bails
       out above because it found no items, the class is never set and the
       visitor keeps four levels of working theme dropdowns.
       Before the nav was server-rendered this was implicit, because the class
       the CSS keyed on was itself added by JS. The server now emits that class,
       so the guarantee has to be made explicitly. Do not move this line above
       `if (!items.length) return;`. */
    document.documentElement.classList.add('iws-nv-ready');

    built = true;
  }

  function sync() {
    if (window.matchMedia(BP).matches) { build(); }
    else { close(false); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }
  window.addEventListener('resize', function () {
    clearTimeout(window.__iwsNvT);
    window.__iwsNvT = setTimeout(sync, 150);
  });
})();
