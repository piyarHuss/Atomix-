/* only_code.js : assets/ ki koi bhi image load nahi hogi, sirf code_art.js wali dikhegi.
   index.html me <script src="code_art.js"></script> ke THEEK BAAD lagao. */
(() => {
  const RE = /(^|[\s"'()=<>,;])[^\s"'()=<>,;]*?assets\/([\w-]+)\.(?:png|jpe?g|webp|gif)(?:\?[^\s"'()<>;]*)?/gi;
  const NONE = 'data:,';   /* code image na ho to emoji / gradient dikhega */

  const get = n => { try { return CA.url(n); } catch (e) { return ''; } };
  const code = n => {
    const u = get(n) || (n === 'avatar' ? get('av1') : '');
    if (!u) return NONE;
    /* quote, bracket, space se HTML/CSS na toote */
    return String(u).replace(/["'() \n]/g, c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase());
  };
  const fix = v => typeof v === 'string' && v.includes('assets/') ? v.replace(RE, (m, b, n) => b + code(n)) : v;

  /* setter ke aage filter lagane ke liye */
  const wrap = (proto, prop, ok) => {
    const d = Object.getOwnPropertyDescriptor(proto, prop);
    Object.defineProperty(proto, prop, {
      configurable: true, enumerable: d.enumerable, get: d.get,
      set(v) { d.set.call(this, !ok || ok(this) ? fix(v) : v); }
    });
  };
  wrap(HTMLImageElement.prototype, 'src');                              /* new Image().src */
  wrap(Element.prototype, 'innerHTML');                                 /* saare pages */
  wrap(Node.prototype, 'textContent', el => el.nodeName === 'STYLE');    /* JS wala CSS */

  const sa = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (n, v) { return sa.call(this, n, fix(v)); };
  const ih = Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML = function (p, h) { return ih.call(this, p, fix(h)); };
  const sp = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function (n, v, p) { return sp.call(this, n, fix(v), p || ''); };

  /* index.html ka pehle se likha CSS */
  document.querySelectorAll('style').forEach(s => { s.textContent = s.textContent; });
})();
