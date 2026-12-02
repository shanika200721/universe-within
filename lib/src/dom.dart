/// Small helpers shared by every part of the page.
library;

import 'dart:js_interop';
import 'dart:math' as math;

import 'package:web/web.dart';

const night = '#17153f', sun = '#ffb25c', violet = '#5a54d6';
const tau = math.pi * 2;

/// True only when the visitor turned animation off in the footer.
/// The class is set by a tiny script in index.html before the page paints.
final bool still = document.documentElement!.classList.contains('still');

final random = math.Random();

T one<T extends Element>(String selector) =>
    document.querySelector(selector)! as T;

List<HTMLElement> all(String selector, [Element? root]) {
  final found =
      root?.querySelectorAll(selector) ?? document.querySelectorAll(selector);
  return [for (var i = 0; i < found.length; i++) found.item(i)! as HTMLElement];
}

double clamp01(num v) => v.clamp(0, 1).toDouble();

/// Smooth step from 0 to 1 as [v] moves from [a] to [b].
double ramp(double v, double a, double b) {
  final t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/// Sizes a canvas for the screen, clears it, and returns it ready to draw on.
(CanvasRenderingContext2D, double, double) prepare(HTMLCanvasElement canvas) {
  final ratio = math.min(window.devicePixelRatio, 2.0);
  final w = canvas.clientWidth, h = canvas.clientHeight;
  final pw = (w * ratio).round(), ph = (h * ratio).round();
  if (canvas.width != pw || canvas.height != ph) {
    canvas
      ..width = pw
      ..height = ph;
  }
  final g = canvas.getContext('2d')! as CanvasRenderingContext2D;
  g
    ..setTransform(ratio.toJS, 0, 0, ratio, 0, 0)
    ..clearRect(0, 0, w, h);
  return (g, w.toDouble(), h.toDouble());
}

extension Draw on CanvasRenderingContext2D {
  void disc(double x, double y, double r, String colour) {
    fillStyle = colour.toJS;
    beginPath();
    arc(x, y, r, 0, tau);
    fill();
  }

  void ring(double rx, double ry, [double from = 0, double to = tau]) {
    beginPath();
    ellipse(0, 0, rx, ry, 0, from, to);
    stroke();
  }
}

/// Runs [frame] on every animation frame, only while [element] is on screen.
void whileVisible(Element element, void Function(double time) frame) {
  var id = 0;
  late final JSFunction tick;
  tick = (double t) {
    frame(t);
    id = window.requestAnimationFrame(tick);
  }.toJS;
  IntersectionObserver(
          (JSArray<IntersectionObserverEntry> entries, IntersectionObserver _) {
    window.cancelAnimationFrame(id);
    if (entries.toDart.last.isIntersecting) {
      id = window.requestAnimationFrame(tick);
    }
  }.toJS)
      .observe(element);
}
