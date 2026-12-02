/// Header, menu, section track, topics, reveals and the "How it works" line.
library;

import 'dart:js_interop';
import 'dart:math' as math;

import 'package:web/web.dart';

import 'dom.dart';
import 'hero.dart';

final _bar = one<HTMLElement>('#bar');
final _track = one<HTMLElement>('#track');
final _links = all('a', _track);
final _sections = [
  for (final a in _links) one<HTMLElement>(a.getAttribute('href')!)
];

void startPage() {
  _motionSwitch();
  _menu();
  _topics();
  _reveals();
  _scroll();
}

/// Lets visitors turn animation on or off, whatever their device setting is.
void _motionSwitch() {
  for (final b in all('.motion')) {
    b.textContent = still ? 'Turn on animation' : 'Turn off animation';
    b.onClick.listen((_) {
      try {
        window.localStorage.setItem('motion', still ? 'on' : 'off');
      } catch (_) {
        return; // storage is blocked, so the choice cannot be kept
      }
      window.history.scrollRestoration = 'manual';
      window.location.reload();
    });
  }
}

void _menu() {
  final button = one<HTMLElement>('#menuBtn');
  bool isOpen() => _bar.classList.contains('open');
  void set(bool open) {
    _bar.classList.toggle('open', open);
    button
      ..setAttribute('aria-expanded', '$open')
      ..textContent = open ? 'Close' : 'Menu';
  }

  button.onClick.listen((_) => set(!isOpen()));
  for (final a in all('#nav a')) {
    a.onClick.listen((_) => set(false));
  }
  document.addEventListener(
      'keydown',
      (KeyboardEvent e) {
        if (e.key != 'Escape' || !isOpen()) return;
        set(false);
        button.focus();
      }.toJS);
  document.addEventListener(
      'click',
      (Event e) {
        if (isOpen() && !_bar.contains(e.target as Node?)) set(false);
      }.toJS);
}

/// One topic open at a time, each with its own planet.
void _topics() {
  final drawings = document.querySelectorAll('#planet svg');
  final topics = all('#topicList details').cast<HTMLDetailsElement>();
  void show(int index) {
    for (var i = 0; i < drawings.length; i++) {
      (drawings.item(i)! as Element).classList.toggle('on', i == index);
    }
  }

  show(0);
  for (final (i, topic) in topics.indexed) {
    topic.addEventListener(
        'toggle',
        (Event _) {
          if (!topic.open) return;
          for (final other in topics) {
            if (other != topic) other.open = false; // for older browsers
          }
          show(i);
        }.toJS);
  }
}

/// Fades sections in once, and runs the orbit loops only while visible.
void _reveals() {
  late final IntersectionObserver observer;
  observer = IntersectionObserver(
      (JSArray<IntersectionObserverEntry> entries, IntersectionObserver _) {
        for (final e in entries.toDart) {
          final target = e.target;
          if (target.matches('.rise:not(.person)')) {
            if (!e.isIntersecting) continue;
            target.classList.add('see');
            observer.unobserve(target);
          } else {
            target.classList.toggle('see', e.isIntersecting);
          }
        }
      }.toJS,
      IntersectionObserverInit(threshold: .08.toJS));
  final targets = document.querySelectorAll('.rise,.orbits');
  for (var i = 0; i < targets.length; i++) {
    observer.observe(targets.item(i)! as Element);
  }
}

/// Matches the header and section track to whatever is behind them.
void updateTone() {
  HTMLElement sectionAt(num y) =>
      _sections.lastWhere((s) => s.getBoundingClientRect().top <= y,
          orElse: () => _sections.first);
  bool isDark(HTMLElement s) =>
      s.id == 'top' ? heroIsDark : s.getAttribute('data-tone') == 'dark';

  if (still) heroIsDark = one('#inside').getBoundingClientRect().top <= 40;
  final top = sectionAt(40), middle = sectionAt(window.innerHeight / 2);
  final inHero = top.id == 'top';
  _bar.classList
    ..toggle('on-dark', isDark(top))
    ..toggle('in-hero', inHero && !heroIsPassing)
    ..toggle('scrolled', window.scrollY > 20);
  _bar.style.setProperty(
      '--bg',
      inHero
          ? (heroIsDark ? night : '#d9d8ff')
          : window.getComputedStyle(top).backgroundColor);
  _track.classList.toggle('on-dark', isDark(middle));
  for (final (i, a) in _links.indexed) {
    if (_sections[i] == middle) {
      a.setAttribute('aria-current', 'true');
    } else {
      a.removeAttribute('aria-current');
    }
  }
}

void _scroll() {
  final path = one<HTMLElement>('#path');
  final drawn = one<SVGPathElement>('#drawn');
  final steps = all('li', path), dots = all('b', path);
  drawn.style.strokeDasharray = '1';

  // The line runs through every numbered dot and passes below the text.
  void layLine() {
    final o = path.getBoundingClientRect();
    final d = StringBuffer();
    late double px, below;
    for (final (i, dot) in dots.indexed) {
      final r = dot.getBoundingClientRect();
      final x = r.left + r.width / 2 - o.left, y = r.top + r.height / 2 - o.top;
      if (i == 0) {
        d.write('M$x 0L$x $y');
      } else {
        final start = math.min(below, y - 40), m = (start + y) / 2;
        d.write('L$px ${start}C$px $m $x $m $x $y');
      }
      px = x;
      below = steps[i].getBoundingClientRect().bottom - o.top - 24;
    }
    final lines = path.querySelectorAll('path');
    for (var i = 0; i < lines.length; i++) {
      (lines.item(i)! as Element).setAttribute('d', '$d');
    }
  }

  void drawLine() {
    final r = path.getBoundingClientRect();
    final p =
        still ? 1.0 : clamp01((window.innerHeight * .62 - r.top) / r.height);
    drawn.style
      ..strokeDashoffset = '${1 - p}'
      ..opacity = p > 0 ? '1' : '0';
    for (final (i, step) in steps.indexed) {
      final b = dots[i].getBoundingClientRect();
      step.classList.toggle(
          'lit', still || b.top + b.height / 2 < window.innerHeight * .62);
    }
  }

  var queued = false;
  void onScroll() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame((double _) {
      queued = false;
      updateTone();
      drawLine();
    }.toJS);
  }

  ResizeObserver((JSArray<ResizeObserverEntry> _, ResizeObserver __) {
    layLine();
  }.toJS)
      .observe(path);
  document.fonts.ready.toDart.then((_) => layLine());
  window.addEventListener('scroll', ((Event _) => onScroll()).toJS,
      AddEventListenerOptions(passive: true));
  window.addEventListener('resize', ((Event _) => onScroll()).toJS);
  onScroll();
}
