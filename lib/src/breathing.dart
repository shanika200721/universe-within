/// Hold to breathe: scattered specks settle into calm orbits.
library;

import 'dart:js_interop';
import 'dart:math' as math;

import 'package:web/web.dart';

import 'dom.dart';

const _inhaleSeconds = 4, _exhaleSeconds = 5;
const _notes = [
  ' ',
  'That was one. Try another.',
  'Two. Notice your shoulders.',
  'Three slow breaths. The noise has found its place.',
];

class _Speck {
  _Speck(this.ring);
  final int ring;
  final angle = random.nextDouble() * tau;
  final x = random.nextDouble() * 2 - 1;
  final y = random.nextDouble() * 2 - 1;
  final phase = random.nextDouble() * tau;
  final size = 1 + random.nextDouble() * 2;
}

void startBreathing() {
  final orb = one<HTMLButtonElement>('#orb');
  final label = one('#orbText'), note = one('#breathNote');
  final canvas = one<HTMLCanvasElement>('#dust');
  final specks = List.generate(170, (i) => _Speck(i % 5));

  var held = false, ready = false, breaths = 0;
  var lungs = 0.0, calm = 0.0, last = 0.0;

  void inhale() {
    if (held) return;
    held = true;
    label.textContent = 'Breathe in';
  }

  void exhale() {
    if (!held) return;
    held = false;
    if (ready) breaths++;
    label.textContent = ready ? 'Breathe out' : 'Hold a little longer';
    ready = false;
  }

  orb.addEventListener(
      'pointerdown',
      (PointerEvent e) {
        if (e.button != 0) return;
        orb.setPointerCapture(e.pointerId);
        inhale();
      }.toJS);
  for (final type in [
    'pointerup',
    'pointercancel',
    'lostpointercapture',
    'blur'
  ]) {
    orb.addEventListener(type, ((Event _) => exhale()).toJS);
  }
  orb.onContextMenu.listen((e) => e.preventDefault());
  orb.onKeyDown.listen((e) {
    if (e.key != ' ' && e.key != 'Enter') return;
    e.preventDefault();
    inhale();
  });
  orb.onKeyUp.listen((e) {
    if (e.key == ' ' || e.key == 'Enter') exhale();
  });

  whileVisible(canvas, (t) {
    final dt = math.min(.05, (t - last) / 1000);
    last = t;
    final before = lungs;
    lungs =
        clamp01(lungs + (held ? dt / _inhaleSeconds : -dt / _exhaleSeconds));
    if (held && lungs >= .7) ready = true;
    if (held && lungs == 1 && before < 1)
      label.textContent = 'Now let go slowly';
    if (!held && before > 0 && lungs == 0) {
      label.textContent = 'Hold to breathe in';
      note.textContent = _notes[math.min(breaths, 3)];
    }
    // Each finished breath leaves the sky a little calmer.
    final rested = math.min(1.0, breaths * .34);
    calm += (math.max(rested, lungs * .8) - calm) * math.min(1, dt * 2);

    final c = ramp(calm, 0, 1);
    orb.style.transform = 'scale(${still ? 1 : 1 + ramp(lungs, 0, 1) * .25})';

    final (g, w, h) = prepare(canvas);
    final cx = w / 2, cy = h / 2, r = math.min(w, h) / 2 - 8;
    double ringRadius(int i) => r * (.7 + i * .075);
    g
      ..strokeStyle = 'rgba(188,184,255,${c * .35})'.toJS
      ..lineWidth = 1
      ..save()
      ..translate(cx, cy);
    for (var i = 0; i < 5; i++) {
      g.ring(ringRadius(i), ringRadius(i));
    }
    g.restore();
    final shake = still ? 0 : (1 - c) * 16;
    for (final s in specks) {
      final a = s.angle + (still ? 0 : t / (14000 + s.ring * 5000));
      final x = cx + s.x * w * .49 + math.sin(t / 260 + s.phase) * shake;
      final y = cy + s.y * h * .49 + math.cos(t / 310 + s.phase * 2) * shake;
      final ox = cx + math.cos(a) * ringRadius(s.ring);
      final oy = cy + math.sin(a) * ringRadius(s.ring);
      g.disc(x + (ox - x) * c, y + (oy - y) * c, s.size,
          s.ring == 2 ? sun : '#fff');
    }
  });
}
