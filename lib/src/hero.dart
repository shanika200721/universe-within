/// The opening scene: scrolling travels into a person's mind.
library;

import 'dart:js_interop';
import 'dart:math' as math;

import 'package:web/web.dart';

import 'dom.dart';

final _hero = one<HTMLElement>('#top');
final _sky = one<HTMLCanvasElement>('#sky');
final _copy = one<HTMLElement>('#heroCopy');
final _inside = one<HTMLElement>('#inside');
final _feelings = all('.feelings i');

final _head = Path2D('M110 480C118 430 120 390 100 350C60 310 40 250 45 190'
        'C52 90 130 25 215 25C290 25 335 75 338 135C339 155 333 165 335 178'
        'C342 200 362 222 372 240C377 250 368 256 352 258C348 266 352 272 358 280'
        'C361 287 356 291 346 293C354 297 358 304 353 312C349 319 342 320 342 326'
        'C344 340 346 356 334 368C318 382 285 378 262 374C246 390 244 430 262 480'
        'C275 505 330 520 380 545C440 575 470 620 480 760L-60 760'
        'C-50 620 -30 570 20 540C70 525 105 510 110 480Z'
    .toJS);

/// The point inside the head that we travel towards.
const _focusX = 195.0, _focusY = 180.0;

class _Star {
  final x = random.nextDouble() * 2 - 1;
  final y = random.nextDouble() * 2 - 1;
  final depth = .3 + random.nextDouble() * .9;
  final size = .5 + random.nextDouble() * 1.5;
  final phase = random.nextDouble() * 7;
}

final _stars = List.generate(620, (_) => _Star());

/// Smoothed scroll progress through the scene, 0 to 1.
double _progress = 0;

/// Whether the header sits on night sky, and whether it needs a solid
/// background because the head is passing behind it.
bool heroIsDark = false, heroIsPassing = false;

void startHero(void Function() onToneChange) {
  whileVisible(_sky, (t) {
    _draw(t);
    if (still) return;
    final dark = _zoom > .5, passing = _progress > .06 && !dark;
    if (dark != heroIsDark || passing != heroIsPassing) {
      heroIsDark = dark;
      heroIsPassing = passing;
      onToneChange();
    }
  });
}

double get _zoom => ramp(_progress, .06, .62);

void _draw(double t) {
  final target = still
      ? 0.0
      : clamp01(-_hero.getBoundingClientRect().top /
          (_hero.offsetHeight - window.innerHeight));
  _progress += (target - _progress) * .1;
  if ((target - _progress).abs() < .0005) _progress = target;

  final (g, w, h) = prepare(_sky);
  final small = w <= 900;
  final zoom = _zoom, fly = clamp01((_progress - .06) / .94);
  final base = small
      ? math.min(w * .76, h * .44) / 330
      : math.min(h * .84 / 480, w * .42 / 400);
  final scale = base * math.pow(26, zoom);
  final cx = (small ? w * .5 : w * .73) * (1 - zoom) + w * .5 * zoom;
  final cy = (small ? h - base * 235 : h * .47) * (1 - zoom) + h * .5 * zoom;

  if (zoom < .98) _daylight(g, t, cx, cy + 20, base * 285 * (1 + zoom * 1.5));

  // The head is a window onto the night.
  g.save();
  if (zoom < .995) {
    final sway = still ? 0.0 : math.sin(t / 2600) * 4 * (1 - zoom);
    g
      ..translate(cx, cy + sway)
      ..scale(scale, scale)
      ..translate(-_focusX, -_focusY)
      ..clip(_head)
      ..translate(_focusX, _focusY)
      ..scale(1 / scale, 1 / scale)
      ..translate(-cx, -cy - sway);
  }
  _nightSky(g, t, w, h, cx, cy, base, fly);
  g.restore();

  if (!still) _words(t);
}

/// A pale sun and two slow orbits behind the head.
void _daylight(
    CanvasRenderingContext2D g, double t, double x, double y, double r) {
  g.disc(x, y, r, '#eceaff');
  const orbits = [
    (
      rx: 1.12,
      ry: .38,
      tilt: -.3,
      start: 0.0,
      size: 9.0,
      colour: sun,
      pace: 9000
    ),
    (
      rx: 1.3,
      ry: .5,
      tilt: .25,
      start: 2.4,
      size: 12.0,
      colour: violet,
      pace: 14000
    ),
  ];
  for (final o in orbits) {
    g
      ..save()
      ..translate(x, y)
      ..rotate(o.tilt)
      ..strokeStyle = 'rgba(90,84,214,.4)'.toJS
      ..lineWidth = 1.5
      ..ring(r * o.rx, r * o.ry);
    final a = o.start + (still ? 0 : t / o.pace);
    g
      ..disc(math.cos(a) * r * o.rx, math.sin(a) * r * o.ry, o.size, o.colour)
      ..restore();
  }
}

void _nightSky(CanvasRenderingContext2D g, double t, double w, double h,
    double cx, double cy, double base, double fly) {
  g
    ..fillStyle = night.toJS
    ..fillRect(0, 0, w, h);

  void glow(double x, double y, double r, String colour) {
    final gradient = g.createRadialGradient(x, y, 0, x, y, r)
      ..addColorStop(0, colour)
      ..addColorStop(1, 'rgba(23,21,63,0)');
    g
      ..fillStyle = gradient
      ..fillRect(0, 0, w, h);
  }

  // The glow settles to flat night so the next section joins seamlessly.
  g.globalAlpha = 1 - ramp(_progress, .8, 1);
  final spread = base * 190 * (1 + fly * 3.2);
  glow(
      cx - spread * .35, cy + spread * .1, spread * 1.1, 'rgba(98,90,230,.75)');
  glow(
      cx + spread * .4, cy - spread * .3, spread * .7, 'rgba(255,150,120,.32)');

  final reach = math.max(w, h) * .62;
  for (final s in _stars) {
    final k = reach * (1 + fly * s.depth * 1.3);
    final x = cx + s.x * k, y = cy + s.y * k;
    if (x < -5 || y < -5 || x > w + 5 || y > h + 5) continue;
    g
      ..globalAlpha = still ? .85 : .6 + .4 * math.sin(t / 900 + s.phase)
      ..disc(x, y, s.size * (1 + fly * .5), s.size > 1.75 ? sun : '#fff');
  }
  g.globalAlpha = 1;

  // A ringed planet and its moon drift outward as you pass them.
  final out = 1 + fly * fly * 13;
  final away = _progress > .4 ? math.pow(1 + (_progress - .4) * 4, 3) : 1;
  final r = base * 46 * (1 + fly * 1.6);
  g
    ..save()
    ..translate(cx - base * 8 * out * away, cy - base * 10 * out * away)
    ..rotate(-.4)
    ..strokeStyle = '#d9d8ff'.toJS
    ..lineWidth = r * .11
    ..ring(r * 1.85, r * .5, math.pi, tau)
    ..disc(0, 0, r, sun)
    ..ring(r * 1.85, r * .5, 0, math.pi)
    ..restore()
    ..disc(cx + base * 82 * out, cy + base * 62 * out, base * 15 * (1 + fly),
        '#8f8af5');
}

void _words(double t) {
  void show(HTMLElement e, double amount) {
    e.style
      ..opacity = '$amount'
      ..visibility = amount < .02 ? 'hidden' : 'visible';
  }

  final opening = 1 - ramp(_progress, .03, .16);
  show(_copy, opening);
  _copy.style.transform = 'translateY(${-(1 - opening) * 60}px)';
  show(_inside, ramp(_progress, .56, .72));
  for (final (i, f) in _feelings.indexed) {
    final x = math.sin(t / 2300 + i * 2) * 8, y = math.cos(t / 2700 + i) * 10;
    f.style.transform = 'translate(${x}px,${y}px)';
  }
}
