/// Contact links, founder photos, and the two contact forms.
library;

import 'dart:js_interop';

import 'package:web/web.dart';

import '../site_config.dart';
import 'dom.dart';

final _whatsapp = whatsapp.replaceAll(RegExp(r'\D'), '');

void startContact() {
  for (final e in all('[data-name]')) {
    e.textContent = siteName;
  }
  one('#year').textContent = '${DateTime.now().year}';
  _photos();
  _channels();
  all('form').forEach(_form);
  _tabs();
}

void _photos() {
  for (final box in all('[data-photo]')) {
    final src = founderPhotos[box.getAttribute('data-photo')] ?? '';
    if (src.isEmpty) continue;
    final initials = box.firstElementChild!;
    final img = HTMLImageElement()
      ..alt = box.getAttribute('data-alt') ?? ''
      ..src = src;
    // If the photo is missing, go back to the initials.
    img.onError.listen((_) => img.replaceWith(initials));
    initials.replaceWith(img);
  }
}

void _channels() {
  void add(String href, String text, {bool newTab = false}) {
    final a = HTMLAnchorElement()
      ..href = href
      ..textContent = text;
    if (newTab) {
      a
        ..target = '_blank'
        ..rel = 'noopener';
    }
    one('#channels').append(HTMLLIElement()..append(a));
  }

  if (phone.isNotEmpty) {
    add('tel:${phone.replaceAll(RegExp(r'[^\d+]'), '')}', 'Call $phone');
  }
  if (_whatsapp.isNotEmpty) {
    add('https://wa.me/$_whatsapp', 'Message us on WhatsApp', newTab: true);
  }
  if (email.isNotEmpty) add('mailto:$email', email);
  if (facebook.isNotEmpty) {
    add(facebook, 'Visit our Facebook page', newTab: true);
  }
}

/// There is no server: the form opens WhatsApp or the visitor's email app with
/// the message already written, and the visitor presses send there.
void _form(HTMLElement form) {
  final buttons = form.querySelector('.send')!;
  final status = form.querySelector('.status')!;
  var via = '';
  void add(String value, String text) {
    if (via.isEmpty) via = value; // pressing Enter uses the first button
    buttons.append(HTMLButtonElement()
      ..className = 'btn'
      ..value = value
      ..textContent = text);
  }

  if (_whatsapp.isNotEmpty) add('whatsapp', 'Send on WhatsApp');
  if (email.isNotEmpty) add('email', 'Send by email');
  if (via.isEmpty) add('none', 'Send message');
  final fallback = via;

  form.addEventListener(
      'submit',
      (SubmitEvent e) {
        e.preventDefault();
        final pressed = e.submitter as HTMLButtonElement?;
        final subject = form.getAttribute('data-subject')!;
        final lines = [
          for (final field in all('[name]', form))
            if (_value(field) case final v when v.isNotEmpty)
              '${field.getAttribute('name')}: $v',
        ];
        final text = lines.join('\n');
        switch (pressed?.value ?? fallback) {
          case 'whatsapp':
            final body = Uri.encodeComponent('$subject\n\n$text');
            window.open(
                'https://wa.me/$_whatsapp?text=$body', '_blank', 'noopener');
            status.textContent = 'WhatsApp should now be open with your '
                'message. Press send there to finish.';
          case 'email':
            window.location.href = 'mailto:$email'
                '?subject=${Uri.encodeComponent(subject)}'
                '&body=${Uri.encodeComponent(text)}';
            status.textContent = 'Your email app should now be open with your '
                'message. Press send there to finish.';
          default:
            status.textContent = 'Your message was not sent. Online messages '
                'are opening soon, so please check back.';
        }
      }.toJS);
}

String _value(HTMLElement field) => switch (field.tagName) {
      'SELECT' => (field as HTMLSelectElement).value,
      'TEXTAREA' => (field as HTMLTextAreaElement).value,
      _ => (field as HTMLInputElement).value,
    }
        .trim();

void _tabs() {
  final tabs = all('[role=tab]');
  void pick(HTMLElement tab) {
    for (final t in tabs) {
      final on = t == tab;
      t
        ..setAttribute('aria-selected', '$on')
        ..tabIndex = on ? 0 : -1;
      one('#${t.getAttribute('aria-controls')}').toggleAttribute('hidden', !on);
    }
  }

  for (final (i, tab) in tabs.indexed) {
    tab.onClick.listen((_) => pick(tab));
    tab.onKeyDown.listen((e) {
      if (e.key != 'ArrowRight' && e.key != 'ArrowLeft') return;
      final other = tabs[1 - i];
      pick(other);
      other.focus();
    });
  }
  // "Book a session" and "Apply to join" open the matching form.
  for (final link in all('[data-tab]')) {
    link.onClick
        .listen((_) => pick(one('#t-${link.getAttribute('data-tab')}')));
  }
}
