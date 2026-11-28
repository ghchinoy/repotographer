const bt = globalThis, Jt = bt.ShadowRoot && (bt.ShadyCSS === void 0 || bt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Qt = /* @__PURE__ */ Symbol(), ui = /* @__PURE__ */ new WeakMap();
let en = class {
  constructor(e, i, t) {
    if (this._$cssResult$ = !0, t !== Qt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (Jt && e === void 0) {
      const t = i !== void 0 && i.length === 1;
      t && (e = ui.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && ui.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const jn = (r) => new en(typeof r == "string" ? r : r + "", void 0, Qt), Vn = (r, ...e) => {
  const i = r.length === 1 ? r[0] : e.reduce((t, n, s) => t + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[s + 1], r[0]);
  return new en(i, r, Qt);
}, Yn = (r, e) => {
  if (Jt) r.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const t = document.createElement("style"), n = bt.litNonce;
    n !== void 0 && t.setAttribute("nonce", n), t.textContent = i.cssText, r.appendChild(t);
  }
}, li = Jt ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const t of e.cssRules) i += t.cssText;
  return jn(i);
})(r) : r;
const { is: qn, defineProperty: Xn, getOwnPropertyDescriptor: Zn, getOwnPropertyNames: Kn, getOwnPropertySymbols: Jn, getPrototypeOf: Qn } = Object, At = globalThis, ci = At.trustedTypes, er = ci ? ci.emptyScript : "", tr = At.reactiveElementPolyfillSupport, Ke = (r, e) => r, Vt = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? er : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let i = r;
  switch (e) {
    case Boolean:
      i = r !== null;
      break;
    case Number:
      i = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(r);
      } catch {
        i = null;
      }
  }
  return i;
} }, tn = (r, e) => !qn(r, e), fi = { attribute: !0, type: String, converter: Vt, reflect: !1, useDefault: !1, hasChanged: tn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), At.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Le = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = fi) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const t = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, t, i);
      n !== void 0 && Xn(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, i, t) {
    const { get: n, set: s } = Zn(this.prototype, e) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: n, set(o) {
      const a = n?.call(this);
      s?.call(this, o), this.requestUpdate(e, a, t);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? fi;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ke("elementProperties"))) return;
    const e = Qn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ke("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ke("properties"))) {
      const i = this.properties, t = [...Kn(i), ...Jn(i)];
      for (const n of t) this.createProperty(n, i[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [t, n] of i) this.elementProperties.set(t, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, t] of this.elementProperties) {
      const n = this._$Eu(i, t);
      n !== void 0 && this._$Eh.set(n, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const t = new Set(e.flat(1 / 0).reverse());
      for (const n of t) i.unshift(li(n));
    } else e !== void 0 && i.push(li(e));
    return i;
  }
  static _$Eu(e, i) {
    const t = i.attribute;
    return t === !1 ? void 0 : typeof t == "string" ? t : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const t of i.keys()) this.hasOwnProperty(t) && (e.set(t, this[t]), delete this[t]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Yn(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, i, t) {
    this._$AK(e, t);
  }
  _$ET(e, i) {
    const t = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, t);
    if (n !== void 0 && t.reflect === !0) {
      const s = (t.converter?.toAttribute !== void 0 ? t.converter : Vt).toAttribute(i, t.type);
      this._$Em = e, s == null ? this.removeAttribute(n) : this.setAttribute(n, s), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const t = this.constructor, n = t._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const s = t.getPropertyOptions(n), o = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Vt;
      this._$Em = n;
      const a = o.fromAttribute(i, s.type);
      this[n] = a ?? this._$Ej?.get(n) ?? a, this._$Em = null;
    }
  }
  requestUpdate(e, i, t, n = !1, s) {
    if (e !== void 0) {
      const o = this.constructor;
      if (n === !1 && (s = this[e]), t ??= o.getPropertyOptions(e), !((t.hasChanged ?? tn)(s, i) || t.useDefault && t.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, t)))) return;
      this.C(e, i, t);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: t, reflect: n, wrapped: s }, o) {
    t && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? i ?? this[e]), s !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || t || (i = void 0), this._$AL.set(e, i)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [n, s] of this._$Ep) this[n] = s;
        this._$Ep = void 0;
      }
      const t = this.constructor.elementProperties;
      if (t.size > 0) for (const [n, s] of t) {
        const { wrapped: o } = s, a = this[n];
        o !== !0 || this._$AL.has(n) || a === void 0 || this.C(n, void 0, s, a);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), this._$EO?.forEach((t) => t.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (t) {
      throw e = !1, this._$EM(), t;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
Le.elementStyles = [], Le.shadowRootOptions = { mode: "open" }, Le[Ke("elementProperties")] = /* @__PURE__ */ new Map(), Le[Ke("finalized")] = /* @__PURE__ */ new Map(), tr?.({ ReactiveElement: Le }), (At.reactiveElementVersions ??= []).push("2.1.2");
const ei = globalThis, gi = (r) => r, Et = ei.trustedTypes, pi = Et ? Et.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, nn = "$lit$", be = `lit$${Math.random().toFixed(9).slice(2)}$`, rn = "?" + be, ir = `<${rn}>`, Te = document, et = () => Te.createComment(""), tt = (r) => r === null || typeof r != "object" && typeof r != "function", ti = Array.isArray, nr = (r) => ti(r) || typeof r?.[Symbol.iterator] == "function", Rt = `[ 	
\f\r]`, He = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, mi = /-->/g, vi = />/g, Se = RegExp(`>|${Rt}(?:([^\\s"'>=/]+)(${Rt}*=${Rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), yi = /'/g, bi = /"/g, sn = /^(?:script|style|textarea|title)$/i, rr = (r) => (e, ...i) => ({ _$litType$: r, strings: e, values: i }), Dt = rr(1), $e = /* @__PURE__ */ Symbol.for("lit-noChange"), Z = /* @__PURE__ */ Symbol.for("lit-nothing"), wi = /* @__PURE__ */ new WeakMap(), xe = Te.createTreeWalker(Te, 129);
function on(r, e) {
  if (!ti(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return pi !== void 0 ? pi.createHTML(e) : e;
}
const sr = (r, e) => {
  const i = r.length - 1, t = [];
  let n, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = He;
  for (let a = 0; a < i; a++) {
    const h = r[a];
    let d, u, l = -1, c = 0;
    for (; c < h.length && (o.lastIndex = c, u = o.exec(h), u !== null); ) c = o.lastIndex, o === He ? u[1] === "!--" ? o = mi : u[1] !== void 0 ? o = vi : u[2] !== void 0 ? (sn.test(u[2]) && (n = RegExp("</" + u[2], "g")), o = Se) : u[3] !== void 0 && (o = Se) : o === Se ? u[0] === ">" ? (o = n ?? He, l = -1) : u[1] === void 0 ? l = -2 : (l = o.lastIndex - u[2].length, d = u[1], o = u[3] === void 0 ? Se : u[3] === '"' ? bi : yi) : o === bi || o === yi ? o = Se : o === mi || o === vi ? o = He : (o = Se, n = void 0);
    const f = o === Se && r[a + 1].startsWith("/>") ? " " : "";
    s += o === He ? h + ir : l >= 0 ? (t.push(d), h.slice(0, l) + nn + h.slice(l) + be + f) : h + be + (l === -2 ? a : f);
  }
  return [on(r, s + (r[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), t];
};
class it {
  constructor({ strings: e, _$litType$: i }, t) {
    let n;
    this.parts = [];
    let s = 0, o = 0;
    const a = e.length - 1, h = this.parts, [d, u] = sr(e, i);
    if (this.el = it.createElement(d, t), xe.currentNode = this.el.content, i === 2 || i === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (n = xe.nextNode()) !== null && h.length < a; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const l of n.getAttributeNames()) if (l.endsWith(nn)) {
          const c = u[o++], f = n.getAttribute(l).split(be), b = /([.?@])?(.*)/.exec(c);
          h.push({ type: 1, index: s, name: b[2], strings: f, ctor: b[1] === "." ? ar : b[1] === "?" ? hr : b[1] === "@" ? dr : xt }), n.removeAttribute(l);
        } else l.startsWith(be) && (h.push({ type: 6, index: s }), n.removeAttribute(l));
        if (sn.test(n.tagName)) {
          const l = n.textContent.split(be), c = l.length - 1;
          if (c > 0) {
            n.textContent = Et ? Et.emptyScript : "";
            for (let f = 0; f < c; f++) n.append(l[f], et()), xe.nextNode(), h.push({ type: 2, index: ++s });
            n.append(l[c], et());
          }
        }
      } else if (n.nodeType === 8) if (n.data === rn) h.push({ type: 2, index: s });
      else {
        let l = -1;
        for (; (l = n.data.indexOf(be, l + 1)) !== -1; ) h.push({ type: 7, index: s }), l += be.length - 1;
      }
      s++;
    }
  }
  static createElement(e, i) {
    const t = Te.createElement("template");
    return t.innerHTML = e, t;
  }
}
function Pe(r, e, i = r, t) {
  if (e === $e) return e;
  let n = t !== void 0 ? i._$Co?.[t] : i._$Cl;
  const s = tt(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== s && (n?._$AO?.(!1), s === void 0 ? n = void 0 : (n = new s(r), n._$AT(r, i, t)), t !== void 0 ? (i._$Co ??= [])[t] = n : i._$Cl = n), n !== void 0 && (e = Pe(r, n._$AS(r, e.values), n, t)), e;
}
class or {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: t } = this._$AD, n = (e?.creationScope ?? Te).importNode(i, !0);
    xe.currentNode = n;
    let s = xe.nextNode(), o = 0, a = 0, h = t[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let d;
        h.type === 2 ? d = new nt(s, s.nextSibling, this, e) : h.type === 1 ? d = new h.ctor(s, h.name, h.strings, this, e) : h.type === 6 && (d = new ur(s, this, e)), this._$AV.push(d), h = t[++a];
      }
      o !== h?.index && (s = xe.nextNode(), o++);
    }
    return xe.currentNode = Te, n;
  }
  p(e) {
    let i = 0;
    for (const t of this._$AV) t !== void 0 && (t.strings !== void 0 ? (t._$AI(e, t, i), i += t.strings.length - 2) : t._$AI(e[i])), i++;
  }
}
class nt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, t, n) {
    this.type = 2, this._$AH = Z, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = t, this.options = n, this._$Cv = n?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && e?.nodeType === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = Pe(this, e, i), tt(e) ? e === Z || e == null || e === "" ? (this._$AH !== Z && this._$AR(), this._$AH = Z) : e !== this._$AH && e !== $e && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : nr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== Z && tt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Te.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: t } = e, n = typeof t == "number" ? this._$AC(e) : (t.el === void 0 && (t.el = it.createElement(on(t.h, t.h[0]), this.options)), t);
    if (this._$AH?._$AD === n) this._$AH.p(i);
    else {
      const s = new or(n, this), o = s.u(this.options);
      s.p(i), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let i = wi.get(e.strings);
    return i === void 0 && wi.set(e.strings, i = new it(e)), i;
  }
  k(e) {
    ti(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let t, n = 0;
    for (const s of e) n === i.length ? i.push(t = new nt(this.O(et()), this.O(et()), this, this.options)) : t = i[n], t._$AI(s), n++;
    n < i.length && (this._$AR(t && t._$AB.nextSibling, n), i.length = n);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const t = gi(e).nextSibling;
      gi(e).remove(), e = t;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class xt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, t, n, s) {
    this.type = 1, this._$AH = Z, this._$AN = void 0, this.element = e, this.name = i, this._$AM = n, this.options = s, t.length > 2 || t[0] !== "" || t[1] !== "" ? (this._$AH = Array(t.length - 1).fill(new String()), this.strings = t) : this._$AH = Z;
  }
  _$AI(e, i = this, t, n) {
    const s = this.strings;
    let o = !1;
    if (s === void 0) e = Pe(this, e, i, 0), o = !tt(e) || e !== this._$AH && e !== $e, o && (this._$AH = e);
    else {
      const a = e;
      let h, d;
      for (e = s[0], h = 0; h < s.length - 1; h++) d = Pe(this, a[t + h], i, h), d === $e && (d = this._$AH[h]), o ||= !tt(d) || d !== this._$AH[h], d === Z ? e = Z : e !== Z && (e += (d ?? "") + s[h + 1]), this._$AH[h] = d;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === Z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ar extends xt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === Z ? void 0 : e;
  }
}
class hr extends xt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== Z);
  }
}
class dr extends xt {
  constructor(e, i, t, n, s) {
    super(e, i, t, n, s), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = Pe(this, e, i, 0) ?? Z) === $e) return;
    const t = this._$AH, n = e === Z && t !== Z || e.capture !== t.capture || e.once !== t.once || e.passive !== t.passive, s = e !== Z && (t === Z || n);
    n && this.element.removeEventListener(this.name, this, t), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ur {
  constructor(e, i, t) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = t;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Pe(this, e);
  }
}
const lr = ei.litHtmlPolyfillSupport;
lr?.(it, nt), (ei.litHtmlVersions ??= []).push("3.3.3");
const cr = (r, e, i) => {
  const t = i?.renderBefore ?? e;
  let n = t._$litPart$;
  if (n === void 0) {
    const s = i?.renderBefore ?? null;
    t._$litPart$ = n = new nt(e.insertBefore(et(), s), s, void 0, i ?? {});
  }
  return n._$AI(r), n;
};
const ii = globalThis;
class Je extends Le {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = cr(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return $e;
  }
}
Je._$litElement$ = !0, Je.finalized = !0, ii.litElementHydrateSupport?.({ LitElement: Je });
const fr = ii.litElementPolyfillSupport;
fr?.({ LitElement: Je });
(ii.litElementVersions ??= []).push("4.2.2");
function an(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var ct = { exports: {} }, Ei;
function gr() {
  if (Ei) return ct.exports;
  Ei = 1;
  var r = typeof Reflect == "object" ? Reflect : null, e = r && typeof r.apply == "function" ? r.apply : function(w, A, T) {
    return Function.prototype.apply.call(w, A, T);
  }, i;
  r && typeof r.ownKeys == "function" ? i = r.ownKeys : Object.getOwnPropertySymbols ? i = function(w) {
    return Object.getOwnPropertyNames(w).concat(Object.getOwnPropertySymbols(w));
  } : i = function(w) {
    return Object.getOwnPropertyNames(w);
  };
  function t(v) {
    console && console.warn && console.warn(v);
  }
  var n = Number.isNaN || function(w) {
    return w !== w;
  };
  function s() {
    s.init.call(this);
  }
  ct.exports = s, ct.exports.once = g, s.EventEmitter = s, s.prototype._events = void 0, s.prototype._eventsCount = 0, s.prototype._maxListeners = void 0;
  var o = 10;
  function a(v) {
    if (typeof v != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof v);
  }
  Object.defineProperty(s, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return o;
    },
    set: function(v) {
      if (typeof v != "number" || v < 0 || n(v))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + v + ".");
      o = v;
    }
  }), s.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, s.prototype.setMaxListeners = function(w) {
    if (typeof w != "number" || w < 0 || n(w))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + w + ".");
    return this._maxListeners = w, this;
  };
  function h(v) {
    return v._maxListeners === void 0 ? s.defaultMaxListeners : v._maxListeners;
  }
  s.prototype.getMaxListeners = function() {
    return h(this);
  }, s.prototype.emit = function(w) {
    for (var A = [], T = 1; T < arguments.length; T++) A.push(arguments[T]);
    var L = w === "error", G = this._events;
    if (G !== void 0)
      L = L && G.error === void 0;
    else if (!L)
      return !1;
    if (L) {
      var N;
      if (A.length > 0 && (N = A[0]), N instanceof Error)
        throw N;
      var j = new Error("Unhandled error." + (N ? " (" + N.message + ")" : ""));
      throw j.context = N, j;
    }
    var z = G[w];
    if (z === void 0)
      return !1;
    if (typeof z == "function")
      e(z, this, A);
    else
      for (var p = z.length, Y = b(z, p), T = 0; T < p; ++T)
        e(Y[T], this, A);
    return !0;
  };
  function d(v, w, A, T) {
    var L, G, N;
    if (a(A), G = v._events, G === void 0 ? (G = v._events = /* @__PURE__ */ Object.create(null), v._eventsCount = 0) : (G.newListener !== void 0 && (v.emit(
      "newListener",
      w,
      A.listener ? A.listener : A
    ), G = v._events), N = G[w]), N === void 0)
      N = G[w] = A, ++v._eventsCount;
    else if (typeof N == "function" ? N = G[w] = T ? [A, N] : [N, A] : T ? N.unshift(A) : N.push(A), L = h(v), L > 0 && N.length > L && !N.warned) {
      N.warned = !0;
      var j = new Error("Possible EventEmitter memory leak detected. " + N.length + " " + String(w) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      j.name = "MaxListenersExceededWarning", j.emitter = v, j.type = w, j.count = N.length, t(j);
    }
    return v;
  }
  s.prototype.addListener = function(w, A) {
    return d(this, w, A, !1);
  }, s.prototype.on = s.prototype.addListener, s.prototype.prependListener = function(w, A) {
    return d(this, w, A, !0);
  };
  function u() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function l(v, w, A) {
    var T = { fired: !1, wrapFn: void 0, target: v, type: w, listener: A }, L = u.bind(T);
    return L.listener = A, T.wrapFn = L, L;
  }
  s.prototype.once = function(w, A) {
    return a(A), this.on(w, l(this, w, A)), this;
  }, s.prototype.prependOnceListener = function(w, A) {
    return a(A), this.prependListener(w, l(this, w, A)), this;
  }, s.prototype.removeListener = function(w, A) {
    var T, L, G, N, j;
    if (a(A), L = this._events, L === void 0)
      return this;
    if (T = L[w], T === void 0)
      return this;
    if (T === A || T.listener === A)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete L[w], L.removeListener && this.emit("removeListener", w, T.listener || A));
    else if (typeof T != "function") {
      for (G = -1, N = T.length - 1; N >= 0; N--)
        if (T[N] === A || T[N].listener === A) {
          j = T[N].listener, G = N;
          break;
        }
      if (G < 0)
        return this;
      G === 0 ? T.shift() : E(T, G), T.length === 1 && (L[w] = T[0]), L.removeListener !== void 0 && this.emit("removeListener", w, j || A);
    }
    return this;
  }, s.prototype.off = s.prototype.removeListener, s.prototype.removeAllListeners = function(w) {
    var A, T, L;
    if (T = this._events, T === void 0)
      return this;
    if (T.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : T[w] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete T[w]), this;
    if (arguments.length === 0) {
      var G = Object.keys(T), N;
      for (L = 0; L < G.length; ++L)
        N = G[L], N !== "removeListener" && this.removeAllListeners(N);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (A = T[w], typeof A == "function")
      this.removeListener(w, A);
    else if (A !== void 0)
      for (L = A.length - 1; L >= 0; L--)
        this.removeListener(w, A[L]);
    return this;
  };
  function c(v, w, A) {
    var T = v._events;
    if (T === void 0)
      return [];
    var L = T[w];
    return L === void 0 ? [] : typeof L == "function" ? A ? [L.listener || L] : [L] : A ? x(L) : b(L, L.length);
  }
  s.prototype.listeners = function(w) {
    return c(this, w, !0);
  }, s.prototype.rawListeners = function(w) {
    return c(this, w, !1);
  }, s.listenerCount = function(v, w) {
    return typeof v.listenerCount == "function" ? v.listenerCount(w) : f.call(v, w);
  }, s.prototype.listenerCount = f;
  function f(v) {
    var w = this._events;
    if (w !== void 0) {
      var A = w[v];
      if (typeof A == "function")
        return 1;
      if (A !== void 0)
        return A.length;
    }
    return 0;
  }
  s.prototype.eventNames = function() {
    return this._eventsCount > 0 ? i(this._events) : [];
  };
  function b(v, w) {
    for (var A = new Array(w), T = 0; T < w; ++T)
      A[T] = v[T];
    return A;
  }
  function E(v, w) {
    for (; w + 1 < v.length; w++)
      v[w] = v[w + 1];
    v.pop();
  }
  function x(v) {
    for (var w = new Array(v.length), A = 0; A < w.length; ++A)
      w[A] = v[A].listener || v[A];
    return w;
  }
  function g(v, w) {
    return new Promise(function(A, T) {
      function L(N) {
        v.removeListener(w, G), T(N);
      }
      function G() {
        typeof v.removeListener == "function" && v.removeListener("error", L), A([].slice.call(arguments));
      }
      _(v, w, G, { once: !0 }), w !== "error" && m(v, L, { once: !0 });
    });
  }
  function m(v, w, A) {
    typeof v.on == "function" && _(v, "error", w, A);
  }
  function _(v, w, A, T) {
    if (typeof v.on == "function")
      T.once ? v.once(w, A) : v.on(w, A);
    else if (typeof v.addEventListener == "function")
      v.addEventListener(w, function L(G) {
        T.once && v.removeEventListener(w, L), A(G);
      });
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof v);
  }
  return ct.exports;
}
var hn = gr();
function pr() {
  const r = arguments[0];
  for (let e = 1, i = arguments.length; e < i; e++)
    if (arguments[e])
      for (const t in arguments[e]) r[t] = arguments[e][t];
  return r;
}
let X = pr;
typeof Object.assign == "function" && (X = Object.assign);
function oe(r, e, i, t) {
  const n = r._nodes.get(e);
  let s = null;
  return n && (t === "mixed" ? s = n.out && n.out[i] || n.undirected && n.undirected[i] : t === "directed" ? s = n.out && n.out[i] : s = n.undirected && n.undirected[i]), s;
}
function J(r) {
  return typeof r == "object" && r !== null;
}
function dn(r) {
  let e;
  for (e in r) return !1;
  return !0;
}
function se(r, e, i) {
  Object.defineProperty(r, e, {
    enumerable: !1,
    configurable: !1,
    writable: !0,
    value: i
  });
}
function de(r, e, i) {
  const t = {
    enumerable: !0,
    configurable: !0
  };
  typeof i == "function" ? t.get = i : (t.value = i, t.writable = !1), Object.defineProperty(r, e, t);
}
function _i(r) {
  return !(!J(r) || r.attributes && !Array.isArray(r.attributes));
}
function mr() {
  let r = Math.floor(Math.random() * 256) & 255;
  return () => r++;
}
function me() {
  const r = arguments;
  let e = null, i = -1;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let t = null;
      do {
        if (e === null) {
          if (i++, i >= r.length) return { done: !0 };
          e = r[i][Symbol.iterator]();
        }
        if (t = e.next(), t.done) {
          e = null;
          continue;
        }
        break;
      } while (!0);
      return t;
    }
  };
}
function Ie() {
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      return { done: !0 };
    }
  };
}
class ni extends Error {
  constructor(e) {
    super(), this.name = "GraphError", this.message = e;
  }
}
class D extends ni {
  constructor(e) {
    super(e), this.name = "InvalidArgumentsGraphError", typeof Error.captureStackTrace == "function" && Error.captureStackTrace(
      this,
      D.prototype.constructor
    );
  }
}
class R extends ni {
  constructor(e) {
    super(e), this.name = "NotFoundGraphError", typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, R.prototype.constructor);
  }
}
class F extends ni {
  constructor(e) {
    super(e), this.name = "UsageGraphError", typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, F.prototype.constructor);
  }
}
function un(r, e) {
  this.key = r, this.attributes = e, this.clear();
}
un.prototype.clear = function() {
  this.inDegree = 0, this.outDegree = 0, this.undirectedDegree = 0, this.undirectedLoops = 0, this.directedLoops = 0, this.in = {}, this.out = {}, this.undirected = {};
};
function ln(r, e) {
  this.key = r, this.attributes = e, this.clear();
}
ln.prototype.clear = function() {
  this.inDegree = 0, this.outDegree = 0, this.directedLoops = 0, this.in = {}, this.out = {};
};
function cn(r, e) {
  this.key = r, this.attributes = e, this.clear();
}
cn.prototype.clear = function() {
  this.undirectedDegree = 0, this.undirectedLoops = 0, this.undirected = {};
};
function Oe(r, e, i, t, n) {
  this.key = e, this.attributes = n, this.undirected = r, this.source = i, this.target = t;
}
Oe.prototype.attach = function() {
  let r = "out", e = "in";
  this.undirected && (r = e = "undirected");
  const i = this.source.key, t = this.target.key;
  this.source[r][t] = this, !(this.undirected && i === t) && (this.target[e][i] = this);
};
Oe.prototype.attachMulti = function() {
  let r = "out", e = "in";
  const i = this.source.key, t = this.target.key;
  this.undirected && (r = e = "undirected");
  const n = this.source[r], s = n[t];
  if (typeof s > "u") {
    n[t] = this, this.undirected && i === t || (this.target[e][i] = this);
    return;
  }
  s.previous = this, this.next = s, n[t] = this, this.target[e][i] = this;
};
Oe.prototype.detach = function() {
  const r = this.source.key, e = this.target.key;
  let i = "out", t = "in";
  this.undirected && (i = t = "undirected"), delete this.source[i][e], delete this.target[t][r];
};
Oe.prototype.detachMulti = function() {
  const r = this.source.key, e = this.target.key;
  let i = "out", t = "in";
  this.undirected && (i = t = "undirected"), this.previous === void 0 ? this.next === void 0 ? (delete this.source[i][e], delete this.target[t][r]) : (this.next.previous = void 0, this.source[i][e] = this.next, this.target[t][r] = this.next) : (this.previous.next = this.next, this.next !== void 0 && (this.next.previous = this.previous));
};
const fn = 0, gn = 1, vr = 2, pn = 3;
function ve(r, e, i, t, n, s, o) {
  let a, h, d, u;
  if (t = "" + t, i === fn) {
    if (a = r._nodes.get(t), !a)
      throw new R(
        `Graph.${e}: could not find the "${t}" node in the graph.`
      );
    d = n, u = s;
  } else if (i === pn) {
    if (n = "" + n, h = r._edges.get(n), !h)
      throw new R(
        `Graph.${e}: could not find the "${n}" edge in the graph.`
      );
    const l = h.source.key, c = h.target.key;
    if (t === l)
      a = h.target;
    else if (t === c)
      a = h.source;
    else
      throw new R(
        `Graph.${e}: the "${t}" node is not attached to the "${n}" edge (${l}, ${c}).`
      );
    d = s, u = o;
  } else {
    if (h = r._edges.get(t), !h)
      throw new R(
        `Graph.${e}: could not find the "${t}" edge in the graph.`
      );
    i === gn ? a = h.source : a = h.target, d = n, u = s;
  }
  return [a, d, u];
}
function yr(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    const [o, a] = ve(
      this,
      e,
      i,
      t,
      n,
      s
    );
    return o.attributes[a];
  };
}
function br(r, e, i) {
  r.prototype[e] = function(t, n) {
    const [s] = ve(
      this,
      e,
      i,
      t,
      n
    );
    return s.attributes;
  };
}
function wr(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    const [o, a] = ve(
      this,
      e,
      i,
      t,
      n,
      s
    );
    return o.attributes.hasOwnProperty(a);
  };
}
function Er(r, e, i) {
  r.prototype[e] = function(t, n, s, o) {
    const [a, h, d] = ve(
      this,
      e,
      i,
      t,
      n,
      s,
      o
    );
    return a.attributes[h] = d, this.emit("nodeAttributesUpdated", {
      key: a.key,
      type: "set",
      attributes: a.attributes,
      name: h
    }), this;
  };
}
function _r(r, e, i) {
  r.prototype[e] = function(t, n, s, o) {
    const [a, h, d] = ve(
      this,
      e,
      i,
      t,
      n,
      s,
      o
    );
    if (typeof d != "function")
      throw new D(
        `Graph.${e}: updater should be a function.`
      );
    const u = a.attributes, l = d(u[h]);
    return u[h] = l, this.emit("nodeAttributesUpdated", {
      key: a.key,
      type: "set",
      attributes: a.attributes,
      name: h
    }), this;
  };
}
function Sr(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    const [o, a] = ve(
      this,
      e,
      i,
      t,
      n,
      s
    );
    return delete o.attributes[a], this.emit("nodeAttributesUpdated", {
      key: o.key,
      type: "remove",
      attributes: o.attributes,
      name: a
    }), this;
  };
}
function Ar(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    const [o, a] = ve(
      this,
      e,
      i,
      t,
      n,
      s
    );
    if (!J(a))
      throw new D(
        `Graph.${e}: provided attributes are not a plain object.`
      );
    return o.attributes = a, this.emit("nodeAttributesUpdated", {
      key: o.key,
      type: "replace",
      attributes: o.attributes
    }), this;
  };
}
function xr(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    const [o, a] = ve(
      this,
      e,
      i,
      t,
      n,
      s
    );
    if (!J(a))
      throw new D(
        `Graph.${e}: provided attributes are not a plain object.`
      );
    return X(o.attributes, a), this.emit("nodeAttributesUpdated", {
      key: o.key,
      type: "merge",
      attributes: o.attributes,
      data: a
    }), this;
  };
}
function Tr(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    const [o, a] = ve(
      this,
      e,
      i,
      t,
      n,
      s
    );
    if (typeof a != "function")
      throw new D(
        `Graph.${e}: provided updater is not a function.`
      );
    return o.attributes = a(o.attributes), this.emit("nodeAttributesUpdated", {
      key: o.key,
      type: "update",
      attributes: o.attributes
    }), this;
  };
}
const Cr = [
  {
    name: (r) => `get${r}Attribute`,
    attacher: yr
  },
  {
    name: (r) => `get${r}Attributes`,
    attacher: br
  },
  {
    name: (r) => `has${r}Attribute`,
    attacher: wr
  },
  {
    name: (r) => `set${r}Attribute`,
    attacher: Er
  },
  {
    name: (r) => `update${r}Attribute`,
    attacher: _r
  },
  {
    name: (r) => `remove${r}Attribute`,
    attacher: Sr
  },
  {
    name: (r) => `replace${r}Attributes`,
    attacher: Ar
  },
  {
    name: (r) => `merge${r}Attributes`,
    attacher: xr
  },
  {
    name: (r) => `update${r}Attributes`,
    attacher: Tr
  }
];
function kr(r) {
  Cr.forEach(function({ name: e, attacher: i }) {
    i(r, e("Node"), fn), i(r, e("Source"), gn), i(r, e("Target"), vr), i(r, e("Opposite"), pn);
  });
}
function Rr(r, e, i) {
  r.prototype[e] = function(t, n) {
    let s;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 2) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const o = "" + t, a = "" + n;
      if (n = arguments[2], s = oe(this, o, a, i), !s)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${o}" - "${a}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, s = this._edges.get(t), !s)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    return s.attributes[n];
  };
}
function Dr(r, e, i) {
  r.prototype[e] = function(t) {
    let n;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 1) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const s = "" + t, o = "" + arguments[1];
      if (n = oe(this, s, o, i), !n)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${s}" - "${o}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, n = this._edges.get(t), !n)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    return n.attributes;
  };
}
function Lr(r, e, i) {
  r.prototype[e] = function(t, n) {
    let s;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 2) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const o = "" + t, a = "" + n;
      if (n = arguments[2], s = oe(this, o, a, i), !s)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${o}" - "${a}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, s = this._edges.get(t), !s)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    return s.attributes.hasOwnProperty(n);
  };
}
function Gr(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    let o;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 3) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const a = "" + t, h = "" + n;
      if (n = arguments[2], s = arguments[3], o = oe(this, a, h, i), !o)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${a}" - "${h}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, o = this._edges.get(t), !o)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    return o.attributes[n] = s, this.emit("edgeAttributesUpdated", {
      key: o.key,
      type: "set",
      attributes: o.attributes,
      name: n
    }), this;
  };
}
function $r(r, e, i) {
  r.prototype[e] = function(t, n, s) {
    let o;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 3) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const a = "" + t, h = "" + n;
      if (n = arguments[2], s = arguments[3], o = oe(this, a, h, i), !o)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${a}" - "${h}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, o = this._edges.get(t), !o)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    if (typeof s != "function")
      throw new D(
        `Graph.${e}: updater should be a function.`
      );
    return o.attributes[n] = s(o.attributes[n]), this.emit("edgeAttributesUpdated", {
      key: o.key,
      type: "set",
      attributes: o.attributes,
      name: n
    }), this;
  };
}
function Pr(r, e, i) {
  r.prototype[e] = function(t, n) {
    let s;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 2) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const o = "" + t, a = "" + n;
      if (n = arguments[2], s = oe(this, o, a, i), !s)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${o}" - "${a}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, s = this._edges.get(t), !s)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    return delete s.attributes[n], this.emit("edgeAttributesUpdated", {
      key: s.key,
      type: "remove",
      attributes: s.attributes,
      name: n
    }), this;
  };
}
function Nr(r, e, i) {
  r.prototype[e] = function(t, n) {
    let s;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 2) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const o = "" + t, a = "" + n;
      if (n = arguments[2], s = oe(this, o, a, i), !s)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${o}" - "${a}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, s = this._edges.get(t), !s)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    if (!J(n))
      throw new D(
        `Graph.${e}: provided attributes are not a plain object.`
      );
    return s.attributes = n, this.emit("edgeAttributesUpdated", {
      key: s.key,
      type: "replace",
      attributes: s.attributes
    }), this;
  };
}
function Fr(r, e, i) {
  r.prototype[e] = function(t, n) {
    let s;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 2) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const o = "" + t, a = "" + n;
      if (n = arguments[2], s = oe(this, o, a, i), !s)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${o}" - "${a}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, s = this._edges.get(t), !s)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    if (!J(n))
      throw new D(
        `Graph.${e}: provided attributes are not a plain object.`
      );
    return X(s.attributes, n), this.emit("edgeAttributesUpdated", {
      key: s.key,
      type: "merge",
      attributes: s.attributes,
      data: n
    }), this;
  };
}
function Ir(r, e, i) {
  r.prototype[e] = function(t, n) {
    let s;
    if (this.type !== "mixed" && i !== "mixed" && i !== this.type)
      throw new F(
        `Graph.${e}: cannot find this type of edges in your ${this.type} graph.`
      );
    if (arguments.length > 2) {
      if (this.multi)
        throw new F(
          `Graph.${e}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`
        );
      const o = "" + t, a = "" + n;
      if (n = arguments[2], s = oe(this, o, a, i), !s)
        throw new R(
          `Graph.${e}: could not find an edge for the given path ("${o}" - "${a}").`
        );
    } else {
      if (i !== "mixed")
        throw new F(
          `Graph.${e}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`
        );
      if (t = "" + t, s = this._edges.get(t), !s)
        throw new R(
          `Graph.${e}: could not find the "${t}" edge in the graph.`
        );
    }
    if (typeof n != "function")
      throw new D(
        `Graph.${e}: provided updater is not a function.`
      );
    return s.attributes = n(s.attributes), this.emit("edgeAttributesUpdated", {
      key: s.key,
      type: "update",
      attributes: s.attributes
    }), this;
  };
}
const Or = [
  {
    name: (r) => `get${r}Attribute`,
    attacher: Rr
  },
  {
    name: (r) => `get${r}Attributes`,
    attacher: Dr
  },
  {
    name: (r) => `has${r}Attribute`,
    attacher: Lr
  },
  {
    name: (r) => `set${r}Attribute`,
    attacher: Gr
  },
  {
    name: (r) => `update${r}Attribute`,
    attacher: $r
  },
  {
    name: (r) => `remove${r}Attribute`,
    attacher: Pr
  },
  {
    name: (r) => `replace${r}Attributes`,
    attacher: Nr
  },
  {
    name: (r) => `merge${r}Attributes`,
    attacher: Fr
  },
  {
    name: (r) => `update${r}Attributes`,
    attacher: Ir
  }
];
function zr(r) {
  Or.forEach(function({ name: e, attacher: i }) {
    i(r, e("Edge"), "mixed"), i(r, e("DirectedEdge"), "directed"), i(r, e("UndirectedEdge"), "undirected");
  });
}
const Mr = [
  {
    name: "edges",
    type: "mixed"
  },
  {
    name: "inEdges",
    type: "directed",
    direction: "in"
  },
  {
    name: "outEdges",
    type: "directed",
    direction: "out"
  },
  {
    name: "inboundEdges",
    type: "mixed",
    direction: "in"
  },
  {
    name: "outboundEdges",
    type: "mixed",
    direction: "out"
  },
  {
    name: "directedEdges",
    type: "directed"
  },
  {
    name: "undirectedEdges",
    type: "undirected"
  }
];
function Ur(r, e, i, t) {
  let n = !1;
  for (const s in e) {
    if (s === t) continue;
    const o = e[s];
    if (n = i(
      o.key,
      o.attributes,
      o.source.key,
      o.target.key,
      o.source.attributes,
      o.target.attributes,
      o.undirected
    ), r && n) return o.key;
  }
}
function Br(r, e, i, t) {
  let n, s, o, a = !1;
  for (const h in e)
    if (h !== t) {
      n = e[h];
      do {
        if (s = n.source, o = n.target, a = i(
          n.key,
          n.attributes,
          s.key,
          o.key,
          s.attributes,
          o.attributes,
          n.undirected
        ), r && a) return n.key;
        n = n.next;
      } while (n !== void 0);
    }
}
function Lt(r, e) {
  const i = Object.keys(r), t = i.length;
  let n, s = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      do
        if (n)
          n = n.next;
        else {
          if (s >= t) return { done: !0 };
          const o = i[s++];
          if (o === e) {
            n = void 0;
            continue;
          }
          n = r[o];
        }
      while (!n);
      return {
        done: !1,
        value: {
          edge: n.key,
          attributes: n.attributes,
          source: n.source.key,
          target: n.target.key,
          sourceAttributes: n.source.attributes,
          targetAttributes: n.target.attributes,
          undirected: n.undirected
        }
      };
    }
  };
}
function Hr(r, e, i, t) {
  const n = e[i];
  if (!n) return;
  const s = n.source, o = n.target;
  if (t(
    n.key,
    n.attributes,
    s.key,
    o.key,
    s.attributes,
    o.attributes,
    n.undirected
  ) && r)
    return n.key;
}
function Wr(r, e, i, t) {
  let n = e[i];
  if (!n) return;
  let s = !1;
  do {
    if (s = t(
      n.key,
      n.attributes,
      n.source.key,
      n.target.key,
      n.source.attributes,
      n.target.attributes,
      n.undirected
    ), r && s) return n.key;
    n = n.next;
  } while (n !== void 0);
}
function Gt(r, e) {
  let i = r[e];
  if (i.next !== void 0)
    return {
      [Symbol.iterator]() {
        return this;
      },
      next() {
        if (!i) return { done: !0 };
        const n = {
          edge: i.key,
          attributes: i.attributes,
          source: i.source.key,
          target: i.target.key,
          sourceAttributes: i.source.attributes,
          targetAttributes: i.target.attributes,
          undirected: i.undirected
        };
        return i = i.next, {
          done: !1,
          value: n
        };
      }
    };
  let t = !1;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      return t === !0 ? { done: !0 } : (t = !0, {
        done: !1,
        value: {
          edge: i.key,
          attributes: i.attributes,
          source: i.source.key,
          target: i.target.key,
          sourceAttributes: i.source.attributes,
          targetAttributes: i.target.attributes,
          undirected: i.undirected
        }
      });
    }
  };
}
function jr(r, e) {
  if (r.size === 0) return [];
  if (e === "mixed" || e === r.type)
    return Array.from(r._edges.keys());
  const i = e === "undirected" ? r.undirectedSize : r.directedSize, t = new Array(i), n = e === "undirected", s = r._edges.values();
  let o = 0, a, h;
  for (; a = s.next(), a.done !== !0; )
    h = a.value, h.undirected === n && (t[o++] = h.key);
  return t;
}
function mn(r, e, i, t) {
  if (e.size === 0) return;
  const n = i !== "mixed" && i !== e.type, s = i === "undirected";
  let o, a, h = !1;
  const d = e._edges.values();
  for (; o = d.next(), o.done !== !0; ) {
    if (a = o.value, n && a.undirected !== s) continue;
    const { key: u, attributes: l, source: c, target: f } = a;
    if (h = t(
      u,
      l,
      c.key,
      f.key,
      c.attributes,
      f.attributes,
      a.undirected
    ), r && h) return u;
  }
}
function Vr(r, e) {
  if (r.size === 0) return Ie();
  const i = e !== "mixed" && e !== r.type, t = e === "undirected", n = r._edges.values();
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let s, o;
      for (; ; ) {
        if (s = n.next(), s.done) return s;
        if (o = s.value, !(i && o.undirected !== t))
          break;
      }
      return { value: {
        edge: o.key,
        attributes: o.attributes,
        source: o.source.key,
        target: o.target.key,
        sourceAttributes: o.source.attributes,
        targetAttributes: o.target.attributes,
        undirected: o.undirected
      }, done: !1 };
    }
  };
}
function ri(r, e, i, t, n, s) {
  const o = e ? Br : Ur;
  let a;
  if (i !== "undirected" && (t !== "out" && (a = o(r, n.in, s), r && a) || t !== "in" && (a = o(
    r,
    n.out,
    s,
    t ? void 0 : n.key
  ), r && a)) || i !== "directed" && (a = o(r, n.undirected, s), r && a))
    return a;
}
function Yr(r, e, i, t) {
  const n = [];
  return ri(!1, r, e, i, t, function(s) {
    n.push(s);
  }), n;
}
function qr(r, e, i) {
  let t = Ie();
  return r !== "undirected" && (e !== "out" && typeof i.in < "u" && (t = me(t, Lt(i.in))), e !== "in" && typeof i.out < "u" && (t = me(
    t,
    Lt(i.out, e ? void 0 : i.key)
  ))), r !== "directed" && typeof i.undirected < "u" && (t = me(t, Lt(i.undirected))), t;
}
function si(r, e, i, t, n, s, o) {
  const a = i ? Wr : Hr;
  let h;
  if (e !== "undirected" && (typeof n.in < "u" && t !== "out" && (h = a(r, n.in, s, o), r && h) || typeof n.out < "u" && t !== "in" && (t || n.key !== s) && (h = a(r, n.out, s, o), r && h)) || e !== "directed" && typeof n.undirected < "u" && (h = a(r, n.undirected, s, o), r && h))
    return h;
}
function Xr(r, e, i, t, n) {
  const s = [];
  return si(
    !1,
    r,
    e,
    i,
    t,
    n,
    function(o) {
      s.push(o);
    }
  ), s;
}
function Zr(r, e, i, t) {
  let n = Ie();
  return r !== "undirected" && (typeof i.in < "u" && e !== "out" && t in i.in && (n = me(n, Gt(i.in, t))), typeof i.out < "u" && e !== "in" && t in i.out && (e || i.key !== t) && (n = me(n, Gt(i.out, t)))), r !== "directed" && typeof i.undirected < "u" && t in i.undirected && (n = me(
    n,
    Gt(i.undirected, t)
  )), n;
}
function Kr(r, e) {
  const { name: i, type: t, direction: n } = e;
  r.prototype[i] = function(s, o) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type)
      return [];
    if (!arguments.length) return jr(this, t);
    if (arguments.length === 1) {
      s = "" + s;
      const a = this._nodes.get(s);
      if (typeof a > "u")
        throw new R(
          `Graph.${i}: could not find the "${s}" node in the graph.`
        );
      return Yr(
        this.multi,
        t === "mixed" ? this.type : t,
        n,
        a
      );
    }
    if (arguments.length === 2) {
      s = "" + s, o = "" + o;
      const a = this._nodes.get(s);
      if (!a)
        throw new R(
          `Graph.${i}:  could not find the "${s}" source node in the graph.`
        );
      if (!this._nodes.has(o))
        throw new R(
          `Graph.${i}:  could not find the "${o}" target node in the graph.`
        );
      return Xr(
        t,
        this.multi,
        n,
        a,
        o
      );
    }
    throw new D(
      `Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`
    );
  };
}
function Jr(r, e) {
  const { name: i, type: t, direction: n } = e, s = "forEach" + i[0].toUpperCase() + i.slice(1, -1);
  r.prototype[s] = function(d, u, l) {
    if (!(t !== "mixed" && this.type !== "mixed" && t !== this.type)) {
      if (arguments.length === 1)
        return l = d, mn(!1, this, t, l);
      if (arguments.length === 2) {
        d = "" + d, l = u;
        const c = this._nodes.get(d);
        if (typeof c > "u")
          throw new R(
            `Graph.${s}: could not find the "${d}" node in the graph.`
          );
        return ri(
          !1,
          this.multi,
          t === "mixed" ? this.type : t,
          n,
          c,
          l
        );
      }
      if (arguments.length === 3) {
        d = "" + d, u = "" + u;
        const c = this._nodes.get(d);
        if (!c)
          throw new R(
            `Graph.${s}:  could not find the "${d}" source node in the graph.`
          );
        if (!this._nodes.has(u))
          throw new R(
            `Graph.${s}:  could not find the "${u}" target node in the graph.`
          );
        return si(
          !1,
          t,
          this.multi,
          n,
          c,
          u,
          l
        );
      }
      throw new D(
        `Graph.${s}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`
      );
    }
  };
  const o = "map" + i[0].toUpperCase() + i.slice(1);
  r.prototype[o] = function() {
    const d = Array.prototype.slice.call(arguments), u = d.pop();
    let l;
    if (d.length === 0) {
      let c = 0;
      t !== "directed" && (c += this.undirectedSize), t !== "undirected" && (c += this.directedSize), l = new Array(c);
      let f = 0;
      d.push((b, E, x, g, m, _, v) => {
        l[f++] = u(b, E, x, g, m, _, v);
      });
    } else
      l = [], d.push((c, f, b, E, x, g, m) => {
        l.push(u(c, f, b, E, x, g, m));
      });
    return this[s].apply(this, d), l;
  };
  const a = "filter" + i[0].toUpperCase() + i.slice(1);
  r.prototype[a] = function() {
    const d = Array.prototype.slice.call(arguments), u = d.pop(), l = [];
    return d.push((c, f, b, E, x, g, m) => {
      u(c, f, b, E, x, g, m) && l.push(c);
    }), this[s].apply(this, d), l;
  };
  const h = "reduce" + i[0].toUpperCase() + i.slice(1);
  r.prototype[h] = function() {
    let d = Array.prototype.slice.call(arguments);
    if (d.length < 2 || d.length > 4)
      throw new D(
        `Graph.${h}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`
      );
    if (typeof d[d.length - 1] == "function" && typeof d[d.length - 2] != "function")
      throw new D(
        `Graph.${h}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`
      );
    let u, l;
    d.length === 2 ? (u = d[0], l = d[1], d = []) : d.length === 3 ? (u = d[1], l = d[2], d = [d[0]]) : d.length === 4 && (u = d[2], l = d[3], d = [d[0], d[1]]);
    let c = l;
    return d.push((f, b, E, x, g, m, _) => {
      c = u(c, f, b, E, x, g, m, _);
    }), this[s].apply(this, d), c;
  };
}
function Qr(r, e) {
  const { name: i, type: t, direction: n } = e, s = "find" + i[0].toUpperCase() + i.slice(1, -1);
  r.prototype[s] = function(h, d, u) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type)
      return !1;
    if (arguments.length === 1)
      return u = h, mn(!0, this, t, u);
    if (arguments.length === 2) {
      h = "" + h, u = d;
      const l = this._nodes.get(h);
      if (typeof l > "u")
        throw new R(
          `Graph.${s}: could not find the "${h}" node in the graph.`
        );
      return ri(
        !0,
        this.multi,
        t === "mixed" ? this.type : t,
        n,
        l,
        u
      );
    }
    if (arguments.length === 3) {
      h = "" + h, d = "" + d;
      const l = this._nodes.get(h);
      if (!l)
        throw new R(
          `Graph.${s}:  could not find the "${h}" source node in the graph.`
        );
      if (!this._nodes.has(d))
        throw new R(
          `Graph.${s}:  could not find the "${d}" target node in the graph.`
        );
      return si(
        !0,
        t,
        this.multi,
        n,
        l,
        d,
        u
      );
    }
    throw new D(
      `Graph.${s}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`
    );
  };
  const o = "some" + i[0].toUpperCase() + i.slice(1, -1);
  r.prototype[o] = function() {
    const h = Array.prototype.slice.call(arguments), d = h.pop();
    return h.push((l, c, f, b, E, x, g) => d(l, c, f, b, E, x, g)), !!this[s].apply(this, h);
  };
  const a = "every" + i[0].toUpperCase() + i.slice(1, -1);
  r.prototype[a] = function() {
    const h = Array.prototype.slice.call(arguments), d = h.pop();
    return h.push((l, c, f, b, E, x, g) => !d(l, c, f, b, E, x, g)), !this[s].apply(this, h);
  };
}
function es(r, e) {
  const { name: i, type: t, direction: n } = e, s = i.slice(0, -1) + "Entries";
  r.prototype[s] = function(o, a) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type)
      return Ie();
    if (!arguments.length) return Vr(this, t);
    if (arguments.length === 1) {
      o = "" + o;
      const h = this._nodes.get(o);
      if (!h)
        throw new R(
          `Graph.${s}: could not find the "${o}" node in the graph.`
        );
      return qr(t, n, h);
    }
    if (arguments.length === 2) {
      o = "" + o, a = "" + a;
      const h = this._nodes.get(o);
      if (!h)
        throw new R(
          `Graph.${s}:  could not find the "${o}" source node in the graph.`
        );
      if (!this._nodes.has(a))
        throw new R(
          `Graph.${s}:  could not find the "${a}" target node in the graph.`
        );
      return Zr(t, n, h, a);
    }
    throw new D(
      `Graph.${s}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`
    );
  };
}
function ts(r) {
  Mr.forEach((e) => {
    Kr(r, e), Jr(r, e), Qr(r, e), es(r, e);
  });
}
const is = [
  {
    name: "neighbors",
    type: "mixed"
  },
  {
    name: "inNeighbors",
    type: "directed",
    direction: "in"
  },
  {
    name: "outNeighbors",
    type: "directed",
    direction: "out"
  },
  {
    name: "inboundNeighbors",
    type: "mixed",
    direction: "in"
  },
  {
    name: "outboundNeighbors",
    type: "mixed",
    direction: "out"
  },
  {
    name: "directedNeighbors",
    type: "directed"
  },
  {
    name: "undirectedNeighbors",
    type: "undirected"
  }
];
function Tt() {
  this.A = null, this.B = null;
}
Tt.prototype.wrap = function(r) {
  this.A === null ? this.A = r : this.B === null && (this.B = r);
};
Tt.prototype.has = function(r) {
  return this.A !== null && r in this.A || this.B !== null && r in this.B;
};
function We(r, e, i, t, n) {
  for (const s in t) {
    const o = t[s], a = o.source, h = o.target, d = a === i ? h : a;
    if (e && e.has(d.key)) continue;
    const u = n(d.key, d.attributes);
    if (r && u) return d.key;
  }
}
function oi(r, e, i, t, n) {
  if (e !== "mixed") {
    if (e === "undirected")
      return We(
        r,
        null,
        t,
        t.undirected,
        n
      );
    if (typeof i == "string")
      return We(
        r,
        null,
        t,
        t[i],
        n
      );
  }
  const s = new Tt();
  let o;
  if (e !== "undirected") {
    if (i !== "out") {
      if (o = We(
        r,
        null,
        t,
        t.in,
        n
      ), r && o) return o;
      s.wrap(t.in);
    }
    if (i !== "in") {
      if (o = We(
        r,
        s,
        t,
        t.out,
        n
      ), r && o) return o;
      s.wrap(t.out);
    }
  }
  if (e !== "directed" && (o = We(
    r,
    s,
    t,
    t.undirected,
    n
  ), r && o))
    return o;
}
function ns(r, e, i) {
  if (r !== "mixed") {
    if (r === "undirected") return Object.keys(i.undirected);
    if (typeof e == "string") return Object.keys(i[e]);
  }
  const t = [];
  return oi(!1, r, e, i, function(n) {
    t.push(n);
  }), t;
}
function je(r, e, i) {
  const t = Object.keys(i), n = t.length;
  let s = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      let o = null;
      do {
        if (s >= n)
          return r && r.wrap(i), { done: !0 };
        const a = i[t[s++]], h = a.source, d = a.target;
        if (o = h === e ? d : h, r && r.has(o.key)) {
          o = null;
          continue;
        }
      } while (o === null);
      return {
        done: !1,
        value: { neighbor: o.key, attributes: o.attributes }
      };
    }
  };
}
function rs(r, e, i) {
  if (r !== "mixed") {
    if (r === "undirected")
      return je(null, i, i.undirected);
    if (typeof e == "string")
      return je(null, i, i[e]);
  }
  let t = Ie();
  const n = new Tt();
  return r !== "undirected" && (e !== "out" && (t = me(
    t,
    je(n, i, i.in)
  )), e !== "in" && (t = me(
    t,
    je(n, i, i.out)
  ))), r !== "directed" && (t = me(
    t,
    je(n, i, i.undirected)
  )), t;
}
function ss(r, e) {
  const { name: i, type: t, direction: n } = e;
  r.prototype[i] = function(s) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type)
      return [];
    s = "" + s;
    const o = this._nodes.get(s);
    if (typeof o > "u")
      throw new R(
        `Graph.${i}: could not find the "${s}" node in the graph.`
      );
    return ns(
      t === "mixed" ? this.type : t,
      n,
      o
    );
  };
}
function os(r, e) {
  const { name: i, type: t, direction: n } = e, s = "forEach" + i[0].toUpperCase() + i.slice(1, -1);
  r.prototype[s] = function(d, u) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type) return;
    d = "" + d;
    const l = this._nodes.get(d);
    if (typeof l > "u")
      throw new R(
        `Graph.${s}: could not find the "${d}" node in the graph.`
      );
    oi(
      !1,
      t === "mixed" ? this.type : t,
      n,
      l,
      u
    );
  };
  const o = "map" + i[0].toUpperCase() + i.slice(1);
  r.prototype[o] = function(d, u) {
    const l = [];
    return this[s](d, (c, f) => {
      l.push(u(c, f));
    }), l;
  };
  const a = "filter" + i[0].toUpperCase() + i.slice(1);
  r.prototype[a] = function(d, u) {
    const l = [];
    return this[s](d, (c, f) => {
      u(c, f) && l.push(c);
    }), l;
  };
  const h = "reduce" + i[0].toUpperCase() + i.slice(1);
  r.prototype[h] = function(d, u, l) {
    if (arguments.length < 3)
      throw new D(
        `Graph.${h}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`
      );
    let c = l;
    return this[s](d, (f, b) => {
      c = u(c, f, b);
    }), c;
  };
}
function as(r, e) {
  const { name: i, type: t, direction: n } = e, s = i[0].toUpperCase() + i.slice(1, -1), o = "find" + s;
  r.prototype[o] = function(d, u) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type) return;
    d = "" + d;
    const l = this._nodes.get(d);
    if (typeof l > "u")
      throw new R(
        `Graph.${o}: could not find the "${d}" node in the graph.`
      );
    return oi(
      !0,
      t === "mixed" ? this.type : t,
      n,
      l,
      u
    );
  };
  const a = "some" + s;
  r.prototype[a] = function(d, u) {
    return !!this[o](d, u);
  };
  const h = "every" + s;
  r.prototype[h] = function(d, u) {
    return !this[o](d, (c, f) => !u(c, f));
  };
}
function hs(r, e) {
  const { name: i, type: t, direction: n } = e, s = i.slice(0, -1) + "Entries";
  r.prototype[s] = function(o) {
    if (t !== "mixed" && this.type !== "mixed" && t !== this.type)
      return Ie();
    o = "" + o;
    const a = this._nodes.get(o);
    if (typeof a > "u")
      throw new R(
        `Graph.${s}: could not find the "${o}" node in the graph.`
      );
    return rs(
      t === "mixed" ? this.type : t,
      n,
      a
    );
  };
}
function ds(r) {
  is.forEach((e) => {
    ss(r, e), os(r, e), as(r, e), hs(r, e);
  });
}
function ft(r, e, i, t, n) {
  const s = t._nodes.values(), o = t.type;
  let a, h, d, u, l, c;
  for (; a = s.next(), a.done !== !0; ) {
    let f = !1;
    if (h = a.value, o !== "undirected") {
      u = h.out;
      for (d in u) {
        l = u[d];
        do
          c = l.target, f = !0, n(
            h.key,
            c.key,
            h.attributes,
            c.attributes,
            l.key,
            l.attributes,
            l.undirected
          ), l = l.next;
        while (l);
      }
    }
    if (o !== "directed") {
      u = h.undirected;
      for (d in u)
        if (!(e && h.key > d)) {
          l = u[d];
          do
            c = l.target, c.key !== d && (c = l.source), f = !0, n(
              h.key,
              c.key,
              h.attributes,
              c.attributes,
              l.key,
              l.attributes,
              l.undirected
            ), l = l.next;
          while (l);
        }
    }
    i && !f && n(
      h.key,
      null,
      h.attributes,
      null,
      null,
      null,
      null
    );
  }
}
function us(r, e) {
  const i = { key: r };
  return dn(e.attributes) || (i.attributes = X({}, e.attributes)), i;
}
function ls(r, e, i) {
  const t = {
    key: e,
    source: i.source.key,
    target: i.target.key
  };
  return dn(i.attributes) || (t.attributes = X({}, i.attributes)), r === "mixed" && i.undirected && (t.undirected = !0), t;
}
function cs(r) {
  if (!J(r))
    throw new D(
      'Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.'
    );
  if (!("key" in r))
    throw new D(
      "Graph.import: serialized node is missing its key."
    );
  if ("attributes" in r && (!J(r.attributes) || r.attributes === null))
    throw new D(
      "Graph.import: invalid attributes. Attributes should be a plain object, null or omitted."
    );
}
function fs(r) {
  if (!J(r))
    throw new D(
      'Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.'
    );
  if (!("source" in r))
    throw new D(
      "Graph.import: serialized edge is missing its source."
    );
  if (!("target" in r))
    throw new D(
      "Graph.import: serialized edge is missing its target."
    );
  if ("attributes" in r && (!J(r.attributes) || r.attributes === null))
    throw new D(
      "Graph.import: invalid attributes. Attributes should be a plain object, null or omitted."
    );
  if ("undirected" in r && typeof r.undirected != "boolean")
    throw new D(
      "Graph.import: invalid undirectedness information. Undirected should be boolean or omitted."
    );
}
const gs = mr(), ps = /* @__PURE__ */ new Set(["directed", "undirected", "mixed"]), Si = /* @__PURE__ */ new Set([
  "domain",
  "_events",
  "_eventsCount",
  "_maxListeners"
]), ms = [
  {
    name: (r) => `${r}Edge`,
    generateKey: !0
  },
  {
    name: (r) => `${r}DirectedEdge`,
    generateKey: !0,
    type: "directed"
  },
  {
    name: (r) => `${r}UndirectedEdge`,
    generateKey: !0,
    type: "undirected"
  },
  {
    name: (r) => `${r}EdgeWithKey`
  },
  {
    name: (r) => `${r}DirectedEdgeWithKey`,
    type: "directed"
  },
  {
    name: (r) => `${r}UndirectedEdgeWithKey`,
    type: "undirected"
  }
], vs = {
  allowSelfLoops: !0,
  multi: !1,
  type: "mixed"
};
function ys(r, e, i) {
  if (i && !J(i))
    throw new D(
      `Graph.addNode: invalid attributes. Expecting an object but got "${i}"`
    );
  if (e = "" + e, i = i || {}, r._nodes.has(e))
    throw new F(
      `Graph.addNode: the "${e}" node already exist in the graph.`
    );
  const t = new r.NodeDataClass(e, i);
  return r._nodes.set(e, t), r.emit("nodeAdded", {
    key: e,
    attributes: i
  }), t;
}
function Ai(r, e, i) {
  const t = new r.NodeDataClass(e, i);
  return r._nodes.set(e, t), r.emit("nodeAdded", {
    key: e,
    attributes: i
  }), t;
}
function vn(r, e, i, t, n, s, o, a) {
  if (!t && r.type === "undirected")
    throw new F(
      `Graph.${e}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`
    );
  if (t && r.type === "directed")
    throw new F(
      `Graph.${e}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`
    );
  if (a && !J(a))
    throw new D(
      `Graph.${e}: invalid attributes. Expecting an object but got "${a}"`
    );
  if (s = "" + s, o = "" + o, a = a || {}, !r.allowSelfLoops && s === o)
    throw new F(
      `Graph.${e}: source & target are the same ("${s}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`
    );
  const h = r._nodes.get(s), d = r._nodes.get(o);
  if (!h)
    throw new R(
      `Graph.${e}: source node "${s}" not found.`
    );
  if (!d)
    throw new R(
      `Graph.${e}: target node "${o}" not found.`
    );
  const u = {
    key: null,
    undirected: t,
    source: s,
    target: o,
    attributes: a
  };
  if (i)
    n = r._edgeKeyGenerator();
  else if (n = "" + n, r._edges.has(n))
    throw new F(
      `Graph.${e}: the "${n}" edge already exists in the graph.`
    );
  if (!r.multi && (t ? typeof h.undirected[o] < "u" : typeof h.out[o] < "u"))
    throw new F(
      `Graph.${e}: an edge linking "${s}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`
    );
  const l = new Oe(
    t,
    n,
    h,
    d,
    a
  );
  r._edges.set(n, l);
  const c = s === o;
  return t ? (h.undirectedDegree++, d.undirectedDegree++, c && (h.undirectedLoops++, r._undirectedSelfLoopCount++)) : (h.outDegree++, d.inDegree++, c && (h.directedLoops++, r._directedSelfLoopCount++)), r.multi ? l.attachMulti() : l.attach(), t ? r._undirectedSize++ : r._directedSize++, u.key = n, r.emit("edgeAdded", u), n;
}
function bs(r, e, i, t, n, s, o, a, h) {
  if (!t && r.type === "undirected")
    throw new F(
      `Graph.${e}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`
    );
  if (t && r.type === "directed")
    throw new F(
      `Graph.${e}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`
    );
  if (a) {
    if (h) {
      if (typeof a != "function")
        throw new D(
          `Graph.${e}: invalid updater function. Expecting a function but got "${a}"`
        );
    } else if (!J(a))
      throw new D(
        `Graph.${e}: invalid attributes. Expecting an object but got "${a}"`
      );
  }
  s = "" + s, o = "" + o;
  let d;
  if (h && (d = a, a = void 0), !r.allowSelfLoops && s === o)
    throw new F(
      `Graph.${e}: source & target are the same ("${s}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`
    );
  let u = r._nodes.get(s), l = r._nodes.get(o), c, f;
  if (!i && (c = r._edges.get(n), c)) {
    if ((c.source.key !== s || c.target.key !== o) && (!t || c.source.key !== o || c.target.key !== s))
      throw new F(
        `Graph.${e}: inconsistency detected when attempting to merge the "${n}" edge with "${s}" source & "${o}" target vs. ("${c.source.key}", "${c.target.key}").`
      );
    f = c;
  }
  if (!f && !r.multi && u && (f = t ? u.undirected[o] : u.out[o]), f) {
    const m = [f.key, !1, !1, !1];
    if (h ? !d : !a) return m;
    if (h) {
      const _ = f.attributes;
      f.attributes = d(_), r.emit("edgeAttributesUpdated", {
        type: "replace",
        key: f.key,
        attributes: f.attributes
      });
    } else
      X(f.attributes, a), r.emit("edgeAttributesUpdated", {
        type: "merge",
        key: f.key,
        attributes: f.attributes,
        data: a
      });
    return m;
  }
  a = a || {}, h && d && (a = d(a));
  const b = {
    key: null,
    undirected: t,
    source: s,
    target: o,
    attributes: a
  };
  if (i)
    n = r._edgeKeyGenerator();
  else if (n = "" + n, r._edges.has(n))
    throw new F(
      `Graph.${e}: the "${n}" edge already exists in the graph.`
    );
  let E = !1, x = !1;
  u || (u = Ai(r, s, {}), E = !0, s === o && (l = u, x = !0)), l || (l = Ai(r, o, {}), x = !0), c = new Oe(t, n, u, l, a), r._edges.set(n, c);
  const g = s === o;
  return t ? (u.undirectedDegree++, l.undirectedDegree++, g && (u.undirectedLoops++, r._undirectedSelfLoopCount++)) : (u.outDegree++, l.inDegree++, g && (u.directedLoops++, r._directedSelfLoopCount++)), r.multi ? c.attachMulti() : c.attach(), t ? r._undirectedSize++ : r._directedSize++, b.key = n, r.emit("edgeAdded", b), [n, !0, E, x];
}
function De(r, e) {
  r._edges.delete(e.key);
  const { source: i, target: t, attributes: n } = e, s = e.undirected, o = i === t;
  s ? (i.undirectedDegree--, t.undirectedDegree--, o && (i.undirectedLoops--, r._undirectedSelfLoopCount--)) : (i.outDegree--, t.inDegree--, o && (i.directedLoops--, r._directedSelfLoopCount--)), r.multi ? e.detachMulti() : e.detach(), s ? r._undirectedSize-- : r._directedSize--, r.emit("edgeDropped", {
    key: e.key,
    attributes: n,
    source: i.key,
    target: t.key,
    undirected: s
  });
}
class W extends hn.EventEmitter {
  constructor(e) {
    if (super(), e = X({}, vs, e), typeof e.multi != "boolean")
      throw new D(
        `Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${e.multi}".`
      );
    if (!ps.has(e.type))
      throw new D(
        `Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${e.type}".`
      );
    if (typeof e.allowSelfLoops != "boolean")
      throw new D(
        `Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${e.allowSelfLoops}".`
      );
    const i = e.type === "mixed" ? un : e.type === "directed" ? ln : cn;
    se(this, "NodeDataClass", i);
    const t = "geid_" + gs() + "_";
    let n = 0;
    const s = () => {
      let o;
      do
        o = t + n++;
      while (this._edges.has(o));
      return o;
    };
    se(this, "_attributes", {}), se(this, "_nodes", /* @__PURE__ */ new Map()), se(this, "_edges", /* @__PURE__ */ new Map()), se(this, "_directedSize", 0), se(this, "_undirectedSize", 0), se(this, "_directedSelfLoopCount", 0), se(this, "_undirectedSelfLoopCount", 0), se(this, "_edgeKeyGenerator", s), se(this, "_options", e), Si.forEach((o) => se(this, o, this[o])), de(this, "order", () => this._nodes.size), de(this, "size", () => this._edges.size), de(this, "directedSize", () => this._directedSize), de(this, "undirectedSize", () => this._undirectedSize), de(
      this,
      "selfLoopCount",
      () => this._directedSelfLoopCount + this._undirectedSelfLoopCount
    ), de(
      this,
      "directedSelfLoopCount",
      () => this._directedSelfLoopCount
    ), de(
      this,
      "undirectedSelfLoopCount",
      () => this._undirectedSelfLoopCount
    ), de(this, "multi", this._options.multi), de(this, "type", this._options.type), de(this, "allowSelfLoops", this._options.allowSelfLoops), de(this, "implementation", () => "graphology");
  }
  _resetInstanceCounters() {
    this._directedSize = 0, this._undirectedSize = 0, this._directedSelfLoopCount = 0, this._undirectedSelfLoopCount = 0;
  }
  /**---------------------------------------------------------------------------
   * Read
   **---------------------------------------------------------------------------
   */
  /**
   * Method returning whether the given node is found in the graph.
   *
   * @param  {any}     node - The node.
   * @return {boolean}
   */
  hasNode(e) {
    return this._nodes.has("" + e);
  }
  /**
   * Method returning whether the given directed edge is found in the graph.
   *
   * Arity 1:
   * @param  {any}     edge - The edge's key.
   *
   * Arity 2:
   * @param  {any}     source - The edge's source.
   * @param  {any}     target - The edge's target.
   *
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the arguments are invalid.
   */
  hasDirectedEdge(e, i) {
    if (this.type === "undirected") return !1;
    if (arguments.length === 1) {
      const t = "" + e, n = this._edges.get(t);
      return !!n && !n.undirected;
    } else if (arguments.length === 2) {
      e = "" + e, i = "" + i;
      const t = this._nodes.get(e);
      return t ? t.out.hasOwnProperty(i) : !1;
    }
    throw new D(
      `Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`
    );
  }
  /**
   * Method returning whether the given undirected edge is found in the graph.
   *
   * Arity 1:
   * @param  {any}     edge - The edge's key.
   *
   * Arity 2:
   * @param  {any}     source - The edge's source.
   * @param  {any}     target - The edge's target.
   *
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the arguments are invalid.
   */
  hasUndirectedEdge(e, i) {
    if (this.type === "directed") return !1;
    if (arguments.length === 1) {
      const t = "" + e, n = this._edges.get(t);
      return !!n && n.undirected;
    } else if (arguments.length === 2) {
      e = "" + e, i = "" + i;
      const t = this._nodes.get(e);
      return t ? t.undirected.hasOwnProperty(i) : !1;
    }
    throw new D(
      `Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`
    );
  }
  /**
   * Method returning whether the given edge is found in the graph.
   *
   * Arity 1:
   * @param  {any}     edge - The edge's key.
   *
   * Arity 2:
   * @param  {any}     source - The edge's source.
   * @param  {any}     target - The edge's target.
   *
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the arguments are invalid.
   */
  hasEdge(e, i) {
    if (arguments.length === 1) {
      const t = "" + e;
      return this._edges.has(t);
    } else if (arguments.length === 2) {
      e = "" + e, i = "" + i;
      const t = this._nodes.get(e);
      return t ? typeof t.out < "u" && t.out.hasOwnProperty(i) || typeof t.undirected < "u" && t.undirected.hasOwnProperty(i) : !1;
    }
    throw new D(
      `Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`
    );
  }
  /**
   * Method returning the edge matching source & target in a directed fashion.
   *
   * @param  {any} source - The edge's source.
   * @param  {any} target - The edge's target.
   *
   * @return {any|undefined}
   *
   * @throws {Error} - Will throw if the graph is multi.
   * @throws {Error} - Will throw if source or target doesn't exist.
   */
  directedEdge(e, i) {
    if (this.type === "undirected") return;
    if (e = "" + e, i = "" + i, this.multi)
      throw new F(
        "Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead."
      );
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.directedEdge: could not find the "${e}" source node in the graph.`
      );
    if (!this._nodes.has(i))
      throw new R(
        `Graph.directedEdge: could not find the "${i}" target node in the graph.`
      );
    const n = t.out && t.out[i] || void 0;
    if (n) return n.key;
  }
  /**
   * Method returning the edge matching source & target in a undirected fashion.
   *
   * @param  {any} source - The edge's source.
   * @param  {any} target - The edge's target.
   *
   * @return {any|undefined}
   *
   * @throws {Error} - Will throw if the graph is multi.
   * @throws {Error} - Will throw if source or target doesn't exist.
   */
  undirectedEdge(e, i) {
    if (this.type === "directed") return;
    if (e = "" + e, i = "" + i, this.multi)
      throw new F(
        "Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead."
      );
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.undirectedEdge: could not find the "${e}" source node in the graph.`
      );
    if (!this._nodes.has(i))
      throw new R(
        `Graph.undirectedEdge: could not find the "${i}" target node in the graph.`
      );
    const n = t.undirected && t.undirected[i] || void 0;
    if (n) return n.key;
  }
  /**
   * Method returning the edge matching source & target in a mixed fashion.
   *
   * @param  {any} source - The edge's source.
   * @param  {any} target - The edge's target.
   *
   * @return {any|undefined}
   *
   * @throws {Error} - Will throw if the graph is multi.
   * @throws {Error} - Will throw if source or target doesn't exist.
   */
  edge(e, i) {
    if (this.multi)
      throw new F(
        "Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead."
      );
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.edge: could not find the "${e}" source node in the graph.`
      );
    if (!this._nodes.has(i))
      throw new R(
        `Graph.edge: could not find the "${i}" target node in the graph.`
      );
    const n = t.out && t.out[i] || t.undirected && t.undirected[i] || void 0;
    if (n) return n.key;
  }
  /**
   * Method returning whether two nodes are directed neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areDirectedNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areDirectedNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? !1 : i in t.in || i in t.out;
  }
  /**
   * Method returning whether two nodes are out neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areOutNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areOutNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? !1 : i in t.out;
  }
  /**
   * Method returning whether two nodes are in neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areInNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areInNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? !1 : i in t.in;
  }
  /**
   * Method returning whether two nodes are undirected neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areUndirectedNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areUndirectedNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type === "directed" ? !1 : i in t.undirected;
  }
  /**
   * Method returning whether two nodes are neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type !== "undirected" && (i in t.in || i in t.out) || this.type !== "directed" && i in t.undirected;
  }
  /**
   * Method returning whether two nodes are inbound neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areInboundNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areInboundNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type !== "undirected" && i in t.in || this.type !== "directed" && i in t.undirected;
  }
  /**
   * Method returning whether two nodes are outbound neighbors.
   *
   * @param  {any}     node     - The node's key.
   * @param  {any}     neighbor - The neighbor's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  areOutboundNeighbors(e, i) {
    e = "" + e, i = "" + i;
    const t = this._nodes.get(e);
    if (!t)
      throw new R(
        `Graph.areOutboundNeighbors: could not find the "${e}" node in the graph.`
      );
    return this.type !== "undirected" && i in t.out || this.type !== "directed" && i in t.undirected;
  }
  /**
   * Method returning the given node's in degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  inDegree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.inDegree: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? 0 : i.inDegree;
  }
  /**
   * Method returning the given node's out degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  outDegree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.outDegree: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? 0 : i.outDegree;
  }
  /**
   * Method returning the given node's directed degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  directedDegree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.directedDegree: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? 0 : i.inDegree + i.outDegree;
  }
  /**
   * Method returning the given node's undirected degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  undirectedDegree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.undirectedDegree: could not find the "${e}" node in the graph.`
      );
    return this.type === "directed" ? 0 : i.undirectedDegree;
  }
  /**
   * Method returning the given node's inbound degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's inbound degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  inboundDegree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.inboundDegree: could not find the "${e}" node in the graph.`
      );
    let t = 0;
    return this.type !== "directed" && (t += i.undirectedDegree), this.type !== "undirected" && (t += i.inDegree), t;
  }
  /**
   * Method returning the given node's outbound degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's outbound degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  outboundDegree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.outboundDegree: could not find the "${e}" node in the graph.`
      );
    let t = 0;
    return this.type !== "directed" && (t += i.undirectedDegree), this.type !== "undirected" && (t += i.outDegree), t;
  }
  /**
   * Method returning the given node's directed degree.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  degree(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.degree: could not find the "${e}" node in the graph.`
      );
    let t = 0;
    return this.type !== "directed" && (t += i.undirectedDegree), this.type !== "undirected" && (t += i.inDegree + i.outDegree), t;
  }
  /**
   * Method returning the given node's in degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  inDegreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.inDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? 0 : i.inDegree - i.directedLoops;
  }
  /**
   * Method returning the given node's out degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  outDegreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.outDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? 0 : i.outDegree - i.directedLoops;
  }
  /**
   * Method returning the given node's directed degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  directedDegreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.directedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    return this.type === "undirected" ? 0 : i.inDegree + i.outDegree - i.directedLoops * 2;
  }
  /**
   * Method returning the given node's undirected degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's in degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  undirectedDegreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.undirectedDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    return this.type === "directed" ? 0 : i.undirectedDegree - i.undirectedLoops * 2;
  }
  /**
   * Method returning the given node's inbound degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's inbound degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  inboundDegreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.inboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    let t = 0, n = 0;
    return this.type !== "directed" && (t += i.undirectedDegree, n += i.undirectedLoops * 2), this.type !== "undirected" && (t += i.inDegree, n += i.directedLoops), t - n;
  }
  /**
   * Method returning the given node's outbound degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's outbound degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  outboundDegreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.outboundDegreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    let t = 0, n = 0;
    return this.type !== "directed" && (t += i.undirectedDegree, n += i.undirectedLoops * 2), this.type !== "undirected" && (t += i.outDegree, n += i.directedLoops), t - n;
  }
  /**
   * Method returning the given node's directed degree without considering self loops.
   *
   * @param  {any}     node - The node's key.
   * @return {number}       - The node's degree.
   *
   * @throws {Error} - Will throw if the node isn't in the graph.
   */
  degreeWithoutSelfLoops(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.degreeWithoutSelfLoops: could not find the "${e}" node in the graph.`
      );
    let t = 0, n = 0;
    return this.type !== "directed" && (t += i.undirectedDegree, n += i.undirectedLoops * 2), this.type !== "undirected" && (t += i.inDegree + i.outDegree, n += i.directedLoops * 2), t - n;
  }
  /**
   * Method returning the given edge's source.
   *
   * @param  {any} edge - The edge's key.
   * @return {any}      - The edge's source.
   *
   * @throws {Error} - Will throw if the edge isn't in the graph.
   */
  source(e) {
    e = "" + e;
    const i = this._edges.get(e);
    if (!i)
      throw new R(
        `Graph.source: could not find the "${e}" edge in the graph.`
      );
    return i.source.key;
  }
  /**
   * Method returning the given edge's target.
   *
   * @param  {any} edge - The edge's key.
   * @return {any}      - The edge's target.
   *
   * @throws {Error} - Will throw if the edge isn't in the graph.
   */
  target(e) {
    e = "" + e;
    const i = this._edges.get(e);
    if (!i)
      throw new R(
        `Graph.target: could not find the "${e}" edge in the graph.`
      );
    return i.target.key;
  }
  /**
   * Method returning the given edge's extremities.
   *
   * @param  {any}   edge - The edge's key.
   * @return {array}      - The edge's extremities.
   *
   * @throws {Error} - Will throw if the edge isn't in the graph.
   */
  extremities(e) {
    e = "" + e;
    const i = this._edges.get(e);
    if (!i)
      throw new R(
        `Graph.extremities: could not find the "${e}" edge in the graph.`
      );
    return [i.source.key, i.target.key];
  }
  /**
   * Given a node & an edge, returns the other extremity of the edge.
   *
   * @param  {any}   node - The node's key.
   * @param  {any}   edge - The edge's key.
   * @return {any}        - The related node.
   *
   * @throws {Error} - Will throw if the edge isn't in the graph or if the
   *                   edge & node are not related.
   */
  opposite(e, i) {
    e = "" + e, i = "" + i;
    const t = this._edges.get(i);
    if (!t)
      throw new R(
        `Graph.opposite: could not find the "${i}" edge in the graph.`
      );
    const n = t.source.key, s = t.target.key;
    if (e === n) return s;
    if (e === s) return n;
    throw new R(
      `Graph.opposite: the "${e}" node is not attached to the "${i}" edge (${n}, ${s}).`
    );
  }
  /**
   * Returns whether the given edge has the given node as extremity.
   *
   * @param  {any}     edge - The edge's key.
   * @param  {any}     node - The node's key.
   * @return {boolean}      - The related node.
   *
   * @throws {Error} - Will throw if either the node or the edge isn't in the graph.
   */
  hasExtremity(e, i) {
    e = "" + e, i = "" + i;
    const t = this._edges.get(e);
    if (!t)
      throw new R(
        `Graph.hasExtremity: could not find the "${e}" edge in the graph.`
      );
    return t.source.key === i || t.target.key === i;
  }
  /**
   * Method returning whether the given edge is undirected.
   *
   * @param  {any}     edge - The edge's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the edge isn't in the graph.
   */
  isUndirected(e) {
    e = "" + e;
    const i = this._edges.get(e);
    if (!i)
      throw new R(
        `Graph.isUndirected: could not find the "${e}" edge in the graph.`
      );
    return i.undirected;
  }
  /**
   * Method returning whether the given edge is directed.
   *
   * @param  {any}     edge - The edge's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the edge isn't in the graph.
   */
  isDirected(e) {
    e = "" + e;
    const i = this._edges.get(e);
    if (!i)
      throw new R(
        `Graph.isDirected: could not find the "${e}" edge in the graph.`
      );
    return !i.undirected;
  }
  /**
   * Method returning whether the given edge is a self loop.
   *
   * @param  {any}     edge - The edge's key.
   * @return {boolean}
   *
   * @throws {Error} - Will throw if the edge isn't in the graph.
   */
  isSelfLoop(e) {
    e = "" + e;
    const i = this._edges.get(e);
    if (!i)
      throw new R(
        `Graph.isSelfLoop: could not find the "${e}" edge in the graph.`
      );
    return i.source === i.target;
  }
  /**---------------------------------------------------------------------------
   * Mutation
   **---------------------------------------------------------------------------
   */
  /**
   * Method used to add a node to the graph.
   *
   * @param  {any}    node         - The node.
   * @param  {object} [attributes] - Optional attributes.
   * @return {any}                 - The node.
   *
   * @throws {Error} - Will throw if the given node already exist.
   * @throws {Error} - Will throw if the given attributes are not an object.
   */
  addNode(e, i) {
    return ys(this, e, i).key;
  }
  /**
   * Method used to merge a node into the graph.
   *
   * @param  {any}    node         - The node.
   * @param  {object} [attributes] - Optional attributes.
   * @return {any}                 - The node.
   */
  mergeNode(e, i) {
    if (i && !J(i))
      throw new D(
        `Graph.mergeNode: invalid attributes. Expecting an object but got "${i}"`
      );
    e = "" + e, i = i || {};
    let t = this._nodes.get(e);
    return t ? (i && (X(t.attributes, i), this.emit("nodeAttributesUpdated", {
      type: "merge",
      key: e,
      attributes: t.attributes,
      data: i
    })), [e, !1]) : (t = new this.NodeDataClass(e, i), this._nodes.set(e, t), this.emit("nodeAdded", {
      key: e,
      attributes: i
    }), [e, !0]);
  }
  /**
   * Method used to add a node if it does not exist in the graph or else to
   * update its attributes using a function.
   *
   * @param  {any}      node      - The node.
   * @param  {function} [updater] - Optional updater function.
   * @return {any}                - The node.
   */
  updateNode(e, i) {
    if (i && typeof i != "function")
      throw new D(
        `Graph.updateNode: invalid updater function. Expecting a function but got "${i}"`
      );
    e = "" + e;
    let t = this._nodes.get(e);
    if (t) {
      if (i) {
        const s = t.attributes;
        t.attributes = i(s), this.emit("nodeAttributesUpdated", {
          type: "replace",
          key: e,
          attributes: t.attributes
        });
      }
      return [e, !1];
    }
    const n = i ? i({}) : {};
    return t = new this.NodeDataClass(e, n), this._nodes.set(e, t), this.emit("nodeAdded", {
      key: e,
      attributes: n
    }), [e, !0];
  }
  /**
   * Method used to drop a single node & all its attached edges from the graph.
   *
   * @param  {any}    node - The node.
   * @return {Graph}
   *
   * @throws {Error} - Will throw if the node doesn't exist.
   */
  dropNode(e) {
    e = "" + e;
    const i = this._nodes.get(e);
    if (!i)
      throw new R(
        `Graph.dropNode: could not find the "${e}" node in the graph.`
      );
    let t;
    if (this.type !== "undirected") {
      for (const n in i.out) {
        t = i.out[n];
        do
          De(this, t), t = t.next;
        while (t);
      }
      for (const n in i.in) {
        t = i.in[n];
        do
          De(this, t), t = t.next;
        while (t);
      }
    }
    if (this.type !== "directed")
      for (const n in i.undirected) {
        t = i.undirected[n];
        do
          De(this, t), t = t.next;
        while (t);
      }
    this._nodes.delete(e), this.emit("nodeDropped", {
      key: e,
      attributes: i.attributes
    });
  }
  /**
   * Method used to drop a single edge from the graph.
   *
   * Arity 1:
   * @param  {any}    edge - The edge.
   *
   * Arity 2:
   * @param  {any}    source - Source node.
   * @param  {any}    target - Target node.
   *
   * @return {Graph}
   *
   * @throws {Error} - Will throw if the edge doesn't exist.
   */
  dropEdge(e) {
    let i;
    if (arguments.length > 1) {
      const t = "" + arguments[0], n = "" + arguments[1];
      if (i = oe(this, t, n, this.type), !i)
        throw new R(
          `Graph.dropEdge: could not find the "${t}" -> "${n}" edge in the graph.`
        );
    } else if (e = "" + e, i = this._edges.get(e), !i)
      throw new R(
        `Graph.dropEdge: could not find the "${e}" edge in the graph.`
      );
    return De(this, i), this;
  }
  /**
   * Method used to drop a single directed edge from the graph.
   *
   * @param  {any}    source - Source node.
   * @param  {any}    target - Target node.
   *
   * @return {Graph}
   *
   * @throws {Error} - Will throw if the edge doesn't exist.
   */
  dropDirectedEdge(e, i) {
    if (arguments.length < 2)
      throw new F(
        "Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead."
      );
    if (this.multi)
      throw new F(
        "Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones."
      );
    e = "" + e, i = "" + i;
    const t = oe(this, e, i, "directed");
    if (!t)
      throw new R(
        `Graph.dropDirectedEdge: could not find a "${e}" -> "${i}" edge in the graph.`
      );
    return De(this, t), this;
  }
  /**
   * Method used to drop a single undirected edge from the graph.
   *
   * @param  {any}    source - Source node.
   * @param  {any}    target - Target node.
   *
   * @return {Graph}
   *
   * @throws {Error} - Will throw if the edge doesn't exist.
   */
  dropUndirectedEdge(e, i) {
    if (arguments.length < 2)
      throw new F(
        "Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead."
      );
    if (this.multi)
      throw new F(
        "Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones."
      );
    const t = oe(this, e, i, "undirected");
    if (!t)
      throw new R(
        `Graph.dropUndirectedEdge: could not find a "${e}" -> "${i}" edge in the graph.`
      );
    return De(this, t), this;
  }
  /**
   * Method used to remove every edge & every node from the graph.
   *
   * @return {Graph}
   */
  clear() {
    this._edges.clear(), this._nodes.clear(), this._resetInstanceCounters(), this.emit("cleared");
  }
  /**
   * Method used to remove every edge from the graph.
   *
   * @return {Graph}
   */
  clearEdges() {
    const e = this._nodes.values();
    let i;
    for (; i = e.next(), i.done !== !0; )
      i.value.clear();
    this._edges.clear(), this._resetInstanceCounters(), this.emit("edgesCleared");
  }
  /**---------------------------------------------------------------------------
   * Attributes-related methods
   **---------------------------------------------------------------------------
   */
  /**
   * Method returning the desired graph's attribute.
   *
   * @param  {string} name - Name of the attribute.
   * @return {any}
   */
  getAttribute(e) {
    return this._attributes[e];
  }
  /**
   * Method returning the graph's attributes.
   *
   * @return {object}
   */
  getAttributes() {
    return this._attributes;
  }
  /**
   * Method returning whether the graph has the desired attribute.
   *
   * @param  {string}  name - Name of the attribute.
   * @return {boolean}
   */
  hasAttribute(e) {
    return this._attributes.hasOwnProperty(e);
  }
  /**
   * Method setting a value for the desired graph's attribute.
   *
   * @param  {string}  name  - Name of the attribute.
   * @param  {any}     value - Value for the attribute.
   * @return {Graph}
   */
  setAttribute(e, i) {
    return this._attributes[e] = i, this.emit("attributesUpdated", {
      type: "set",
      attributes: this._attributes,
      name: e
    }), this;
  }
  /**
   * Method using a function to update the desired graph's attribute's value.
   *
   * @param  {string}   name    - Name of the attribute.
   * @param  {function} updater - Function use to update the attribute's value.
   * @return {Graph}
   */
  updateAttribute(e, i) {
    if (typeof i != "function")
      throw new D(
        "Graph.updateAttribute: updater should be a function."
      );
    const t = this._attributes[e];
    return this._attributes[e] = i(t), this.emit("attributesUpdated", {
      type: "set",
      attributes: this._attributes,
      name: e
    }), this;
  }
  /**
   * Method removing the desired graph's attribute.
   *
   * @param  {string} name  - Name of the attribute.
   * @return {Graph}
   */
  removeAttribute(e) {
    return delete this._attributes[e], this.emit("attributesUpdated", {
      type: "remove",
      attributes: this._attributes,
      name: e
    }), this;
  }
  /**
   * Method replacing the graph's attributes.
   *
   * @param  {object} attributes - New attributes.
   * @return {Graph}
   *
   * @throws {Error} - Will throw if given attributes are not a plain object.
   */
  replaceAttributes(e) {
    if (!J(e))
      throw new D(
        "Graph.replaceAttributes: provided attributes are not a plain object."
      );
    return this._attributes = e, this.emit("attributesUpdated", {
      type: "replace",
      attributes: this._attributes
    }), this;
  }
  /**
   * Method merging the graph's attributes.
   *
   * @param  {object} attributes - Attributes to merge.
   * @return {Graph}
   *
   * @throws {Error} - Will throw if given attributes are not a plain object.
   */
  mergeAttributes(e) {
    if (!J(e))
      throw new D(
        "Graph.mergeAttributes: provided attributes are not a plain object."
      );
    return X(this._attributes, e), this.emit("attributesUpdated", {
      type: "merge",
      attributes: this._attributes,
      data: e
    }), this;
  }
  /**
   * Method updating the graph's attributes.
   *
   * @param  {function} updater - Function used to update the attributes.
   * @return {Graph}
   *
   * @throws {Error} - Will throw if given updater is not a function.
   */
  updateAttributes(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.updateAttributes: provided updater is not a function."
      );
    return this._attributes = e(this._attributes), this.emit("attributesUpdated", {
      type: "update",
      attributes: this._attributes
    }), this;
  }
  /**
   * Method used to update each node's attributes using the given function.
   *
   * @param {function}  updater - Updater function to use.
   * @param {object}    [hints] - Optional hints.
   */
  updateEachNodeAttributes(e, i) {
    if (typeof e != "function")
      throw new D(
        "Graph.updateEachNodeAttributes: expecting an updater function."
      );
    if (i && !_i(i))
      throw new D(
        "Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}"
      );
    const t = this._nodes.values();
    let n, s;
    for (; n = t.next(), n.done !== !0; )
      s = n.value, s.attributes = e(s.key, s.attributes);
    this.emit("eachNodeAttributesUpdated", {
      hints: i || null
    });
  }
  /**
   * Method used to update each edge's attributes using the given function.
   *
   * @param {function}  updater - Updater function to use.
   * @param {object}    [hints] - Optional hints.
   */
  updateEachEdgeAttributes(e, i) {
    if (typeof e != "function")
      throw new D(
        "Graph.updateEachEdgeAttributes: expecting an updater function."
      );
    if (i && !_i(i))
      throw new D(
        "Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}"
      );
    const t = this._edges.values();
    let n, s, o, a;
    for (; n = t.next(), n.done !== !0; )
      s = n.value, o = s.source, a = s.target, s.attributes = e(
        s.key,
        s.attributes,
        o.key,
        a.key,
        o.attributes,
        a.attributes,
        s.undirected
      );
    this.emit("eachEdgeAttributesUpdated", {
      hints: i || null
    });
  }
  /**---------------------------------------------------------------------------
   * Iteration-related methods
   **---------------------------------------------------------------------------
   */
  /**
   * Method iterating over the graph's adjacency using the given callback.
   *
   * @param  {function}  callback - Callback to use.
   */
  forEachAdjacencyEntry(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.forEachAdjacencyEntry: expecting a callback."
      );
    ft(!1, !1, !1, this, e);
  }
  forEachAdjacencyEntryWithOrphans(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.forEachAdjacencyEntryWithOrphans: expecting a callback."
      );
    ft(!1, !1, !0, this, e);
  }
  /**
   * Method iterating over the graph's assymetric adjacency using the given callback.
   *
   * @param  {function}  callback - Callback to use.
   */
  forEachAssymetricAdjacencyEntry(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.forEachAssymetricAdjacencyEntry: expecting a callback."
      );
    ft(!1, !0, !1, this, e);
  }
  forEachAssymetricAdjacencyEntryWithOrphans(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback."
      );
    ft(!1, !0, !0, this, e);
  }
  /**
   * Method returning the list of the graph's nodes.
   *
   * @return {array} - The nodes.
   */
  nodes() {
    return Array.from(this._nodes.keys());
  }
  /**
   * Method iterating over the graph's nodes using the given callback.
   *
   * @param  {function}  callback - Callback (key, attributes, index).
   */
  forEachNode(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.forEachNode: expecting a callback."
      );
    const i = this._nodes.values();
    let t, n;
    for (; t = i.next(), t.done !== !0; )
      n = t.value, e(n.key, n.attributes);
  }
  /**
   * Method iterating attempting to find a node matching the given predicate
   * function.
   *
   * @param  {function}  callback - Callback (key, attributes).
   */
  findNode(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.findNode: expecting a callback."
      );
    const i = this._nodes.values();
    let t, n;
    for (; t = i.next(), t.done !== !0; )
      if (n = t.value, e(n.key, n.attributes)) return n.key;
  }
  /**
   * Method mapping nodes.
   *
   * @param  {function}  callback - Callback (key, attributes).
   */
  mapNodes(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.mapNode: expecting a callback."
      );
    const i = this._nodes.values();
    let t, n;
    const s = new Array(this.order);
    let o = 0;
    for (; t = i.next(), t.done !== !0; )
      n = t.value, s[o++] = e(n.key, n.attributes);
    return s;
  }
  /**
   * Method returning whether some node verify the given predicate.
   *
   * @param  {function}  callback - Callback (key, attributes).
   */
  someNode(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.someNode: expecting a callback."
      );
    const i = this._nodes.values();
    let t, n;
    for (; t = i.next(), t.done !== !0; )
      if (n = t.value, e(n.key, n.attributes)) return !0;
    return !1;
  }
  /**
   * Method returning whether all node verify the given predicate.
   *
   * @param  {function}  callback - Callback (key, attributes).
   */
  everyNode(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.everyNode: expecting a callback."
      );
    const i = this._nodes.values();
    let t, n;
    for (; t = i.next(), t.done !== !0; )
      if (n = t.value, !e(n.key, n.attributes)) return !1;
    return !0;
  }
  /**
   * Method filtering nodes.
   *
   * @param  {function}  callback - Callback (key, attributes).
   */
  filterNodes(e) {
    if (typeof e != "function")
      throw new D(
        "Graph.filterNodes: expecting a callback."
      );
    const i = this._nodes.values();
    let t, n;
    const s = [];
    for (; t = i.next(), t.done !== !0; )
      n = t.value, e(n.key, n.attributes) && s.push(n.key);
    return s;
  }
  /**
   * Method reducing nodes.
   *
   * @param  {function}  callback - Callback (accumulator, key, attributes).
   */
  reduceNodes(e, i) {
    if (typeof e != "function")
      throw new D(
        "Graph.reduceNodes: expecting a callback."
      );
    if (arguments.length < 2)
      throw new D(
        "Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array."
      );
    let t = i;
    const n = this._nodes.values();
    let s, o;
    for (; s = n.next(), s.done !== !0; )
      o = s.value, t = e(t, o.key, o.attributes);
    return t;
  }
  /**
   * Method returning an iterator over the graph's node entries.
   *
   * @return {Iterator}
   */
  nodeEntries() {
    const e = this._nodes.values();
    return {
      [Symbol.iterator]() {
        return this;
      },
      next() {
        const i = e.next();
        if (i.done) return i;
        const t = i.value;
        return {
          value: { node: t.key, attributes: t.attributes },
          done: !1
        };
      }
    };
  }
  /**---------------------------------------------------------------------------
   * Serialization
   **---------------------------------------------------------------------------
   */
  /**
   * Method used to export the whole graph.
   *
   * @return {object} - The serialized graph.
   */
  export() {
    const e = new Array(this._nodes.size);
    let i = 0;
    this._nodes.forEach((n, s) => {
      e[i++] = us(s, n);
    });
    const t = new Array(this._edges.size);
    return i = 0, this._edges.forEach((n, s) => {
      t[i++] = ls(this.type, s, n);
    }), {
      options: {
        type: this.type,
        multi: this.multi,
        allowSelfLoops: this.allowSelfLoops
      },
      attributes: this.getAttributes(),
      nodes: e,
      edges: t
    };
  }
  /**
   * Method used to import a serialized graph.
   *
   * @param  {object|Graph} data  - The serialized graph.
   * @param  {boolean}      merge - Whether to merge data.
   * @return {Graph}              - Returns itself for chaining.
   */
  import(e, i = !1) {
    if (e instanceof W)
      return e.forEachNode((h, d) => {
        i ? this.mergeNode(h, d) : this.addNode(h, d);
      }), e.forEachEdge((h, d, u, l, c, f, b) => {
        i ? b ? this.mergeUndirectedEdgeWithKey(h, u, l, d) : this.mergeDirectedEdgeWithKey(h, u, l, d) : b ? this.addUndirectedEdgeWithKey(h, u, l, d) : this.addDirectedEdgeWithKey(h, u, l, d);
      }), this;
    if (!J(e))
      throw new D(
        "Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance."
      );
    if (e.attributes) {
      if (!J(e.attributes))
        throw new D(
          "Graph.import: invalid attributes. Expecting a plain object."
        );
      i ? this.mergeAttributes(e.attributes) : this.replaceAttributes(e.attributes);
    }
    let t, n, s, o, a;
    if (e.nodes) {
      if (s = e.nodes, !Array.isArray(s))
        throw new D(
          "Graph.import: invalid nodes. Expecting an array."
        );
      for (t = 0, n = s.length; t < n; t++) {
        o = s[t], cs(o);
        const { key: h, attributes: d } = o;
        i ? this.mergeNode(h, d) : this.addNode(h, d);
      }
    }
    if (e.edges) {
      let h = !1;
      if (this.type === "undirected" && (h = !0), s = e.edges, !Array.isArray(s))
        throw new D(
          "Graph.import: invalid edges. Expecting an array."
        );
      for (t = 0, n = s.length; t < n; t++) {
        a = s[t], fs(a);
        const {
          source: d,
          target: u,
          attributes: l,
          undirected: c = h
        } = a;
        let f;
        "key" in a ? (f = i ? c ? this.mergeUndirectedEdgeWithKey : this.mergeDirectedEdgeWithKey : c ? this.addUndirectedEdgeWithKey : this.addDirectedEdgeWithKey, f.call(this, a.key, d, u, l)) : (f = i ? c ? this.mergeUndirectedEdge : this.mergeDirectedEdge : c ? this.addUndirectedEdge : this.addDirectedEdge, f.call(this, d, u, l));
      }
    }
    return this;
  }
  /**---------------------------------------------------------------------------
   * Utils
   **---------------------------------------------------------------------------
   */
  /**
   * Method returning a null copy of the graph, i.e. a graph without nodes
   * & edges but with the exact same options.
   *
   * @param  {object} options - Options to merge with the current ones.
   * @return {Graph}          - The null copy.
   */
  nullCopy(e) {
    const i = new W(X({}, this._options, e));
    return i.replaceAttributes(X({}, this.getAttributes())), i;
  }
  /**
   * Method returning an empty copy of the graph, i.e. a graph without edges but
   * with the exact same options.
   *
   * @param  {object} options - Options to merge with the current ones.
   * @return {Graph}          - The empty copy.
   */
  emptyCopy(e) {
    const i = this.nullCopy(e);
    return this._nodes.forEach((t, n) => {
      const s = X({}, t.attributes);
      t = new i.NodeDataClass(n, s), i._nodes.set(n, t);
    }), i;
  }
  /**
   * Method returning an exact copy of the graph.
   *
   * @param  {object} options - Upgrade options.
   * @return {Graph}          - The copy.
   */
  copy(e) {
    if (e = e || {}, typeof e.type == "string" && e.type !== this.type && e.type !== "mixed")
      throw new F(
        `Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${e.type}" because this would mean losing information about the current graph.`
      );
    if (typeof e.multi == "boolean" && e.multi !== this.multi && e.multi !== !0)
      throw new F(
        "Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph."
      );
    if (typeof e.allowSelfLoops == "boolean" && e.allowSelfLoops !== this.allowSelfLoops && e.allowSelfLoops !== !0)
      throw new F(
        "Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph."
      );
    const i = this.emptyCopy(e), t = this._edges.values();
    let n, s;
    for (; n = t.next(), n.done !== !0; )
      s = n.value, vn(
        i,
        "copy",
        !1,
        s.undirected,
        s.key,
        s.source.key,
        s.target.key,
        X({}, s.attributes)
      );
    return i;
  }
  /**---------------------------------------------------------------------------
   * Known methods
   **---------------------------------------------------------------------------
   */
  /**
   * Method used by JavaScript to perform JSON serialization.
   *
   * @return {object} - The serialized graph.
   */
  toJSON() {
    return this.export();
  }
  /**
   * Method returning [object Graph].
   */
  toString() {
    return "[object Graph]";
  }
  /**
   * Method used internally by node's console to display a custom object.
   *
   * @return {object} - Formatted object representation of the graph.
   */
  inspect() {
    const e = {};
    this._nodes.forEach((s, o) => {
      e[o] = s.attributes;
    });
    const i = {}, t = {};
    this._edges.forEach((s, o) => {
      const a = s.undirected ? "--" : "->";
      let h = "", d = s.source.key, u = s.target.key, l;
      s.undirected && d > u && (l = d, d = u, u = l);
      const c = `(${d})${a}(${u})`;
      o.startsWith("geid_") ? this.multi && (typeof t[c] > "u" ? t[c] = 0 : t[c]++, h += `${t[c]}. `) : h += `[${o}]: `, h += c, i[h] = s.attributes;
    });
    const n = {};
    for (const s in this)
      this.hasOwnProperty(s) && !Si.has(s) && typeof this[s] != "function" && typeof s != "symbol" && (n[s] = this[s]);
    return n.attributes = this._attributes, n.nodes = e, n.edges = i, se(n, "constructor", this.constructor), n;
  }
}
typeof Symbol < "u" && (W.prototype[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = W.prototype.inspect);
ms.forEach((r) => {
  ["add", "merge", "update"].forEach((e) => {
    const i = r.name(e), t = e === "add" ? vn : bs;
    r.generateKey ? W.prototype[i] = function(n, s, o) {
      return t(
        this,
        i,
        !0,
        (r.type || this.type) === "undirected",
        null,
        n,
        s,
        o,
        e === "update"
      );
    } : W.prototype[i] = function(n, s, o, a) {
      return t(
        this,
        i,
        !1,
        (r.type || this.type) === "undirected",
        n,
        s,
        o,
        a,
        e === "update"
      );
    };
  });
});
kr(W);
zr(W);
ts(W);
ds(W);
class yn extends W {
  constructor(e) {
    const i = X({ type: "directed" }, e);
    if ("multi" in i && i.multi !== !1)
      throw new D(
        "DirectedGraph.from: inconsistent indication that the graph should be multi in given options!"
      );
    if (i.type !== "directed")
      throw new D(
        'DirectedGraph.from: inconsistent "' + i.type + '" type in given options!'
      );
    super(i);
  }
}
class bn extends W {
  constructor(e) {
    const i = X({ type: "undirected" }, e);
    if ("multi" in i && i.multi !== !1)
      throw new D(
        "UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!"
      );
    if (i.type !== "undirected")
      throw new D(
        'UndirectedGraph.from: inconsistent "' + i.type + '" type in given options!'
      );
    super(i);
  }
}
class wn extends W {
  constructor(e) {
    const i = X({ multi: !0 }, e);
    if ("multi" in i && i.multi !== !0)
      throw new D(
        "MultiGraph.from: inconsistent indication that the graph should be simple in given options!"
      );
    super(i);
  }
}
class En extends W {
  constructor(e) {
    const i = X({ type: "directed", multi: !0 }, e);
    if ("multi" in i && i.multi !== !0)
      throw new D(
        "MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!"
      );
    if (i.type !== "directed")
      throw new D(
        'MultiDirectedGraph.from: inconsistent "' + i.type + '" type in given options!'
      );
    super(i);
  }
}
class _n extends W {
  constructor(e) {
    const i = X({ type: "undirected", multi: !0 }, e);
    if ("multi" in i && i.multi !== !0)
      throw new D(
        "MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!"
      );
    if (i.type !== "undirected")
      throw new D(
        'MultiUndirectedGraph.from: inconsistent "' + i.type + '" type in given options!'
      );
    super(i);
  }
}
function ze(r) {
  r.from = function(e, i) {
    const t = X({}, e.options, i), n = new r(t);
    return n.import(e), n;
  };
}
ze(W);
ze(yn);
ze(bn);
ze(wn);
ze(En);
ze(_n);
W.Graph = W;
W.DirectedGraph = yn;
W.UndirectedGraph = bn;
W.MultiGraph = wn;
W.MultiDirectedGraph = En;
W.MultiUndirectedGraph = _n;
W.InvalidArgumentsGraphError = D;
W.NotFoundGraphError = R;
W.UsageGraphError = F;
var $t, xi;
function Sn() {
  return xi || (xi = 1, $t = function(e) {
    return e !== null && typeof e == "object" && typeof e.addUndirectedEdgeWithKey == "function" && typeof e.dropNode == "function" && typeof e.multi == "boolean";
  }), $t;
}
var Ve = {}, Ti;
function ws() {
  if (Ti) return Ve;
  Ti = 1;
  function r(t) {
    return typeof t != "number" || isNaN(t) ? 1 : t;
  }
  function e(t, n) {
    var s = {}, o = function(d) {
      return typeof d > "u" ? n : d;
    };
    typeof n == "function" && (o = n);
    var a = function(d) {
      return o(d[t]);
    }, h = function() {
      return o(void 0);
    };
    return typeof t == "string" ? (s.fromAttributes = a, s.fromGraph = function(d, u) {
      return a(d.getNodeAttributes(u));
    }, s.fromEntry = function(d, u) {
      return a(u);
    }) : typeof t == "function" ? (s.fromAttributes = function() {
      throw new Error(
        "graphology-utils/getters/createNodeValueGetter: irrelevant usage."
      );
    }, s.fromGraph = function(d, u) {
      return o(
        t(u, d.getNodeAttributes(u))
      );
    }, s.fromEntry = function(d, u) {
      return o(t(d, u));
    }) : (s.fromAttributes = h, s.fromGraph = h, s.fromEntry = h), s;
  }
  function i(t, n) {
    var s = {}, o = function(d) {
      return typeof d > "u" ? n : d;
    };
    typeof n == "function" && (o = n);
    var a = function(d) {
      return o(d[t]);
    }, h = function() {
      return o(void 0);
    };
    return typeof t == "string" ? (s.fromAttributes = a, s.fromGraph = function(d, u) {
      return a(d.getEdgeAttributes(u));
    }, s.fromEntry = function(d, u) {
      return a(u);
    }, s.fromPartialEntry = s.fromEntry, s.fromMinimalEntry = s.fromEntry) : typeof t == "function" ? (s.fromAttributes = function() {
      throw new Error(
        "graphology-utils/getters/createEdgeValueGetter: irrelevant usage."
      );
    }, s.fromGraph = function(d, u) {
      var l = d.extremities(u);
      return o(
        t(
          u,
          d.getEdgeAttributes(u),
          l[0],
          l[1],
          d.getNodeAttributes(l[0]),
          d.getNodeAttributes(l[1]),
          d.isUndirected(u)
        )
      );
    }, s.fromEntry = function(d, u, l, c, f, b, E) {
      return o(t(d, u, l, c, f, b, E));
    }, s.fromPartialEntry = function(d, u, l, c) {
      return o(t(d, u, l, c));
    }, s.fromMinimalEntry = function(d, u) {
      return o(t(d, u));
    }) : (s.fromAttributes = h, s.fromGraph = h, s.fromEntry = h, s.fromMinimalEntry = h), s;
  }
  return Ve.createNodeValueGetter = e, Ve.createEdgeValueGetter = i, Ve.createEdgeWeightGetter = function(t) {
    return i(t, r);
  }, Ve;
}
var Pt, Ci;
function Es() {
  if (Ci) return Pt;
  Ci = 1;
  var r = 0, e = 1, i = 2, t = 3, n = 4, s = 5, o = 6, a = 7, h = 8, d = 9, u = 0, l = 1, c = 2, f = 0, b = 1, E = 2, x = 3, g = 4, m = 5, _ = 6, v = 7, w = 8, A = 3, T = 10, L = 3, G = 9, N = 10;
  return Pt = function(z, p, Y) {
    var te, k, y, M, H, K, ie, q, P, Me, ne = p.length, Hn = Y.length, Ue = z.adjustSizes, Wn = z.barnesHutTheta * z.barnesHutTheta, st, V, U, B, ce, O, I, S = [];
    for (y = 0; y < ne; y += T)
      p[y + n] = p[y + i], p[y + s] = p[y + t], p[y + i] = 0, p[y + t] = 0;
    if (z.outboundAttractionDistribution) {
      for (st = 0, y = 0; y < ne; y += T)
        st += p[y + o];
      st /= ne / T;
    }
    if (z.barnesHutOptimize) {
      var we = 1 / 0, Ce = -1 / 0, Ee = 1 / 0, ke = -1 / 0, re, Re, kt;
      for (y = 0; y < ne; y += T)
        we = Math.min(we, p[y + r]), Ce = Math.max(Ce, p[y + r]), Ee = Math.min(Ee, p[y + e]), ke = Math.max(ke, p[y + e]);
      var ot = Ce - we, at = ke - Ee;
      for (ot > at ? (Ee -= (ot - at) / 2, ke = Ee + ot) : (we -= (at - ot) / 2, Ce = we + at), S[0 + f] = -1, S[0 + b] = (we + Ce) / 2, S[0 + E] = (Ee + ke) / 2, S[0 + x] = Math.max(Ce - we, ke - Ee), S[0 + g] = -1, S[0 + m] = -1, S[0 + _] = 0, S[0 + v] = 0, S[0 + w] = 0, te = 1, y = 0; y < ne; y += T)
        for (k = 0, kt = A; ; )
          if (S[k + m] >= 0) {
            p[y + r] < S[k + b] ? p[y + e] < S[k + E] ? re = S[k + m] : re = S[k + m] + G : p[y + e] < S[k + E] ? re = S[k + m] + G * 2 : re = S[k + m] + G * 3, S[k + v] = (S[k + v] * S[k + _] + p[y + r] * p[y + o]) / (S[k + _] + p[y + o]), S[k + w] = (S[k + w] * S[k + _] + p[y + e] * p[y + o]) / (S[k + _] + p[y + o]), S[k + _] += p[y + o], k = re;
            continue;
          } else if (S[k + f] < 0) {
            S[k + f] = y;
            break;
          } else {
            if (S[k + m] = te * G, q = S[k + x] / 2, P = S[k + m], S[P + f] = -1, S[P + b] = S[k + b] - q, S[P + E] = S[k + E] - q, S[P + x] = q, S[P + g] = P + G, S[P + m] = -1, S[P + _] = 0, S[P + v] = 0, S[P + w] = 0, P += G, S[P + f] = -1, S[P + b] = S[k + b] - q, S[P + E] = S[k + E] + q, S[P + x] = q, S[P + g] = P + G, S[P + m] = -1, S[P + _] = 0, S[P + v] = 0, S[P + w] = 0, P += G, S[P + f] = -1, S[P + b] = S[k + b] + q, S[P + E] = S[k + E] - q, S[P + x] = q, S[P + g] = P + G, S[P + m] = -1, S[P + _] = 0, S[P + v] = 0, S[P + w] = 0, P += G, S[P + f] = -1, S[P + b] = S[k + b] + q, S[P + E] = S[k + E] + q, S[P + x] = q, S[P + g] = S[k + g], S[P + m] = -1, S[P + _] = 0, S[P + v] = 0, S[P + w] = 0, te += 4, p[S[k + f] + r] < S[k + b] ? p[S[k + f] + e] < S[k + E] ? re = S[k + m] : re = S[k + m] + G : p[S[k + f] + e] < S[k + E] ? re = S[k + m] + G * 2 : re = S[k + m] + G * 3, S[k + _] = p[S[k + f] + o], S[k + v] = p[S[k + f] + r], S[k + w] = p[S[k + f] + e], S[re + f] = S[k + f], S[k + f] = -1, p[y + r] < S[k + b] ? p[y + e] < S[k + E] ? Re = S[k + m] : Re = S[k + m] + G : p[y + e] < S[k + E] ? Re = S[k + m] + G * 2 : Re = S[k + m] + G * 3, re === Re)
              if (kt--) {
                k = re;
                continue;
              } else {
                kt = A;
                break;
              }
            S[Re + f] = y;
            break;
          }
    }
    if (z.barnesHutOptimize)
      for (V = z.scalingRatio, y = 0; y < ne; y += T)
        for (k = 0; ; )
          if (S[k + m] >= 0)
            if (O = Math.pow(
              p[y + r] - S[k + v],
              2
            ) + Math.pow(
              p[y + e] - S[k + w],
              2
            ), Me = S[k + x], 4 * Me * Me / O < Wn) {
              if (U = p[y + r] - S[k + v], B = p[y + e] - S[k + w], Ue === !0 ? O > 0 ? (I = V * p[y + o] * S[k + _] / O, p[y + i] += U * I, p[y + t] += B * I) : O < 0 && (I = -V * p[y + o] * S[k + _] / Math.sqrt(O), p[y + i] += U * I, p[y + t] += B * I) : O > 0 && (I = V * p[y + o] * S[k + _] / O, p[y + i] += U * I, p[y + t] += B * I), k = S[k + g], k < 0) break;
              continue;
            } else {
              k = S[k + m];
              continue;
            }
          else {
            if (K = S[k + f], K >= 0 && K !== y && (U = p[y + r] - p[K + r], B = p[y + e] - p[K + e], O = U * U + B * B, Ue === !0 ? O > 0 ? (I = V * p[y + o] * p[K + o] / O, p[y + i] += U * I, p[y + t] += B * I) : O < 0 && (I = -V * p[y + o] * p[K + o] / Math.sqrt(O), p[y + i] += U * I, p[y + t] += B * I) : O > 0 && (I = V * p[y + o] * p[K + o] / O, p[y + i] += U * I, p[y + t] += B * I)), k = S[k + g], k < 0) break;
            continue;
          }
    else
      for (V = z.scalingRatio, M = 0; M < ne; M += T)
        for (H = 0; H < M; H += T)
          U = p[M + r] - p[H + r], B = p[M + e] - p[H + e], Ue === !0 ? (O = Math.sqrt(U * U + B * B) - p[M + h] - p[H + h], O > 0 ? (I = V * p[M + o] * p[H + o] / O / O, p[M + i] += U * I, p[M + t] += B * I, p[H + i] -= U * I, p[H + t] -= B * I) : O < 0 && (I = 100 * V * p[M + o] * p[H + o], p[M + i] += U * I, p[M + t] += B * I, p[H + i] -= U * I, p[H + t] -= B * I)) : (O = Math.sqrt(U * U + B * B), O > 0 && (I = V * p[M + o] * p[H + o] / O / O, p[M + i] += U * I, p[M + t] += B * I, p[H + i] -= U * I, p[H + t] -= B * I));
    for (P = z.gravity / z.scalingRatio, V = z.scalingRatio, y = 0; y < ne; y += T)
      I = 0, U = p[y + r], B = p[y + e], O = Math.sqrt(Math.pow(U, 2) + Math.pow(B, 2)), z.strongGravityMode ? O > 0 && (I = V * p[y + o] * P) : O > 0 && (I = V * p[y + o] * P / O), p[y + i] -= U * I, p[y + t] -= B * I;
    for (V = 1 * (z.outboundAttractionDistribution ? st : 1), ie = 0; ie < Hn; ie += L)
      M = Y[ie + u], H = Y[ie + l], q = Y[ie + c], ce = Math.pow(q, z.edgeWeightInfluence), U = p[M + r] - p[H + r], B = p[M + e] - p[H + e], Ue === !0 ? (O = Math.sqrt(U * U + B * B) - p[M + h] - p[H + h], z.linLogMode ? z.outboundAttractionDistribution ? O > 0 && (I = -V * ce * Math.log(1 + O) / O / p[M + o]) : O > 0 && (I = -V * ce * Math.log(1 + O) / O) : z.outboundAttractionDistribution ? O > 0 && (I = -V * ce / p[M + o]) : O > 0 && (I = -V * ce)) : (O = Math.sqrt(Math.pow(U, 2) + Math.pow(B, 2)), z.linLogMode ? z.outboundAttractionDistribution ? O > 0 && (I = -V * ce * Math.log(1 + O) / O / p[M + o]) : O > 0 && (I = -V * ce * Math.log(1 + O) / O) : z.outboundAttractionDistribution ? (O = 1, I = -V * ce / p[M + o]) : (O = 1, I = -V * ce)), O > 0 && (p[M + i] += U * I, p[M + t] += B * I, p[H + i] -= U * I, p[H + t] -= B * I);
    var ht, Be, dt, _e, ut, lt;
    if (Ue === !0)
      for (y = 0; y < ne; y += T)
        p[y + d] !== 1 && (ht = Math.sqrt(
          Math.pow(p[y + i], 2) + Math.pow(p[y + t], 2)
        ), ht > N && (p[y + i] = p[y + i] * N / ht, p[y + t] = p[y + t] * N / ht), Be = p[y + o] * Math.sqrt(
          (p[y + n] - p[y + i]) * (p[y + n] - p[y + i]) + (p[y + s] - p[y + t]) * (p[y + s] - p[y + t])
        ), dt = Math.sqrt(
          (p[y + n] + p[y + i]) * (p[y + n] + p[y + i]) + (p[y + s] + p[y + t]) * (p[y + s] + p[y + t])
        ) / 2, _e = 0.1 * Math.log(1 + dt) / (1 + Math.sqrt(Be)), ut = p[y + r] + p[y + i] * (_e / z.slowDown), p[y + r] = ut, lt = p[y + e] + p[y + t] * (_e / z.slowDown), p[y + e] = lt);
    else
      for (y = 0; y < ne; y += T)
        p[y + d] !== 1 && (Be = p[y + o] * Math.sqrt(
          (p[y + n] - p[y + i]) * (p[y + n] - p[y + i]) + (p[y + s] - p[y + t]) * (p[y + s] - p[y + t])
        ), dt = Math.sqrt(
          (p[y + n] + p[y + i]) * (p[y + n] + p[y + i]) + (p[y + s] + p[y + t]) * (p[y + s] + p[y + t])
        ) / 2, _e = p[y + a] * Math.log(1 + dt) / (1 + Math.sqrt(Be)), p[y + a] = Math.min(
          1,
          Math.sqrt(
            _e * (Math.pow(p[y + i], 2) + Math.pow(p[y + t], 2)) / (1 + Math.sqrt(Be))
          )
        ), ut = p[y + r] + p[y + i] * (_e / z.slowDown), p[y + r] = ut, lt = p[y + e] + p[y + t] * (_e / z.slowDown), p[y + e] = lt);
    return {};
  }, Pt;
}
var fe = {}, ki;
function _s() {
  if (ki) return fe;
  ki = 1;
  var r = 10, e = 3;
  return fe.assign = function(i) {
    i = i || {};
    var t = Array.prototype.slice.call(arguments).slice(1), n, s, o;
    for (n = 0, o = t.length; n < o; n++)
      if (t[n])
        for (s in t[n]) i[s] = t[n][s];
    return i;
  }, fe.validateSettings = function(i) {
    return "linLogMode" in i && typeof i.linLogMode != "boolean" ? { message: "the `linLogMode` setting should be a boolean." } : "outboundAttractionDistribution" in i && typeof i.outboundAttractionDistribution != "boolean" ? {
      message: "the `outboundAttractionDistribution` setting should be a boolean."
    } : "adjustSizes" in i && typeof i.adjustSizes != "boolean" ? { message: "the `adjustSizes` setting should be a boolean." } : "edgeWeightInfluence" in i && typeof i.edgeWeightInfluence != "number" ? {
      message: "the `edgeWeightInfluence` setting should be a number."
    } : "scalingRatio" in i && !(typeof i.scalingRatio == "number" && i.scalingRatio >= 0) ? { message: "the `scalingRatio` setting should be a number >= 0." } : "strongGravityMode" in i && typeof i.strongGravityMode != "boolean" ? { message: "the `strongGravityMode` setting should be a boolean." } : "gravity" in i && !(typeof i.gravity == "number" && i.gravity >= 0) ? { message: "the `gravity` setting should be a number >= 0." } : "slowDown" in i && !(typeof i.slowDown == "number" || i.slowDown >= 0) ? { message: "the `slowDown` setting should be a number >= 0." } : "barnesHutOptimize" in i && typeof i.barnesHutOptimize != "boolean" ? { message: "the `barnesHutOptimize` setting should be a boolean." } : "barnesHutTheta" in i && !(typeof i.barnesHutTheta == "number" && i.barnesHutTheta >= 0) ? { message: "the `barnesHutTheta` setting should be a number >= 0." } : null;
  }, fe.graphToByteArrays = function(i, t) {
    var n = i.order, s = i.size, o = {}, a, h = new Float32Array(n * r), d = new Float32Array(s * e);
    return a = 0, i.forEachNode(function(u, l) {
      o[u] = a, h[a] = l.x, h[a + 1] = l.y, h[a + 2] = 0, h[a + 3] = 0, h[a + 4] = 0, h[a + 5] = 0, h[a + 6] = 1, h[a + 7] = 1, h[a + 8] = l.size || 1, h[a + 9] = l.fixed ? 1 : 0, a += r;
    }), a = 0, i.forEachEdge(function(u, l, c, f, b, E, x) {
      var g = o[c], m = o[f], _ = t(u, l, c, f, b, E, x);
      h[g + 6] += _, h[m + 6] += _, d[a] = g, d[a + 1] = m, d[a + 2] = _, a += e;
    }), {
      nodes: h,
      edges: d
    };
  }, fe.assignLayoutChanges = function(i, t, n) {
    var s = 0;
    i.updateEachNodeAttributes(function(o, a) {
      return a.x = t[s], a.y = t[s + 1], s += r, n ? n(o, a) : a;
    });
  }, fe.readGraphPositions = function(i, t) {
    var n = 0;
    i.forEachNode(function(s, o) {
      t[n] = o.x, t[n + 1] = o.y, n += r;
    });
  }, fe.collectLayoutChanges = function(i, t, n) {
    for (var s = i.nodes(), o = {}, a = 0, h = 0, d = t.length; a < d; a += r) {
      if (n) {
        var u = Object.assign({}, i.getNodeAttributes(s[h]));
        u.x = t[a], u.y = t[a + 1], u = n(s[h], u), o[s[h]] = {
          x: u.x,
          y: u.y
        };
      } else
        o[s[h]] = {
          x: t[a],
          y: t[a + 1]
        };
      h++;
    }
    return o;
  }, fe.createWorker = function(t) {
    var n = window.URL || window.webkitURL, s = t.toString(), o = n.createObjectURL(
      new Blob(["(" + s + ").call(this);"], { type: "text/javascript" })
    ), a = new Worker(o);
    return n.revokeObjectURL(o), a;
  }, fe;
}
var Nt, Ri;
function Ss() {
  return Ri || (Ri = 1, Nt = {
    linLogMode: !1,
    outboundAttractionDistribution: !1,
    adjustSizes: !1,
    edgeWeightInfluence: 1,
    scalingRatio: 1,
    strongGravityMode: !1,
    gravity: 1,
    slowDown: 1,
    barnesHutOptimize: !1,
    barnesHutTheta: 0.5
  }), Nt;
}
var Ft, Di;
function As() {
  if (Di) return Ft;
  Di = 1;
  var r = Sn(), e = ws().createEdgeWeightGetter, i = Es(), t = _s(), n = Ss();
  function s(h, d, u) {
    if (!r(d))
      throw new Error(
        "graphology-layout-forceatlas2: the given graph is not a valid graphology instance."
      );
    typeof u == "number" && (u = { iterations: u });
    var l = u.iterations;
    if (typeof l != "number")
      throw new Error(
        "graphology-layout-forceatlas2: invalid number of iterations."
      );
    if (l <= 0)
      throw new Error(
        "graphology-layout-forceatlas2: you should provide a positive number of iterations."
      );
    var c = e(
      "getEdgeWeight" in u ? u.getEdgeWeight : "weight"
    ).fromEntry, f = typeof u.outputReducer == "function" ? u.outputReducer : null, b = t.assign({}, n, u.settings), E = t.validateSettings(b);
    if (E)
      throw new Error(
        "graphology-layout-forceatlas2: " + E.message
      );
    var x = t.graphToByteArrays(d, c), g;
    for (g = 0; g < l; g++)
      i(b, x.nodes, x.edges);
    if (h) {
      t.assignLayoutChanges(d, x.nodes, f);
      return;
    }
    return t.collectLayoutChanges(d, x.nodes);
  }
  function o(h) {
    var d = typeof h == "number" ? h : h.order;
    return {
      barnesHutOptimize: d > 2e3,
      strongGravityMode: !0,
      gravity: 0.05,
      scalingRatio: 10,
      slowDown: 1 + Math.log(d)
    };
  }
  var a = s.bind(null, !1);
  return a.assign = s.bind(null, !0), a.inferSettings = o, Ft = a, Ft;
}
var xs = As();
const Li = /* @__PURE__ */ an(xs);
function Ts(r, e) {
  if (typeof r != "object" || !r) return r;
  var i = r[Symbol.toPrimitive];
  if (i !== void 0) {
    var t = i.call(r, e);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(r);
}
function Qe(r) {
  var e = Ts(r, "string");
  return typeof e == "symbol" ? e : e + "";
}
function Q(r, e) {
  if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function Gi(r, e) {
  for (var i = 0; i < e.length; i++) {
    var t = e[i];
    t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(r, Qe(t.key), t);
  }
}
function ee(r, e, i) {
  return e && Gi(r.prototype, e), i && Gi(r, i), Object.defineProperty(r, "prototype", {
    writable: !1
  }), r;
}
function Ne(r) {
  return Ne = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, Ne(r);
}
function An() {
  try {
    var r = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (An = function() {
    return !!r;
  })();
}
function Cs(r) {
  if (r === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function ks(r, e) {
  if (e && (typeof e == "object" || typeof e == "function")) return e;
  if (e !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
  return Cs(r);
}
function ae(r, e, i) {
  return e = Ne(e), ks(r, An() ? Reflect.construct(e, i || [], Ne(r).constructor) : e.apply(r, i));
}
function Yt(r, e) {
  return Yt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(i, t) {
    return i.__proto__ = t, i;
  }, Yt(r, e);
}
function he(r, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Super expression must either be null or a function");
  r.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: r,
      writable: !0,
      configurable: !0
    }
  }), Object.defineProperty(r, "prototype", {
    writable: !1
  }), e && Yt(r, e);
}
function Rs(r) {
  if (Array.isArray(r)) return r;
}
function Ds(r, e) {
  var i = r == null ? null : typeof Symbol < "u" && r[Symbol.iterator] || r["@@iterator"];
  if (i != null) {
    var t, n, s, o, a = [], h = !0, d = !1;
    try {
      if (s = (i = i.call(r)).next, e === 0) {
        if (Object(i) !== i) return;
        h = !1;
      } else for (; !(h = (t = s.call(i)).done) && (a.push(t.value), a.length !== e); h = !0) ;
    } catch (u) {
      d = !0, n = u;
    } finally {
      try {
        if (!h && i.return != null && (o = i.return(), Object(o) !== o)) return;
      } finally {
        if (d) throw n;
      }
    }
    return a;
  }
}
function qt(r, e) {
  (e == null || e > r.length) && (e = r.length);
  for (var i = 0, t = Array(e); i < e; i++) t[i] = r[i];
  return t;
}
function xn(r, e) {
  if (r) {
    if (typeof r == "string") return qt(r, e);
    var i = {}.toString.call(r).slice(8, -1);
    return i === "Object" && r.constructor && (i = r.constructor.name), i === "Map" || i === "Set" ? Array.from(r) : i === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? qt(r, e) : void 0;
  }
}
function Ls() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fe(r, e) {
  return Rs(r) || Ds(r, e) || xn(r, e) || Ls();
}
var It = {
  black: "#000000",
  silver: "#C0C0C0",
  gray: "#808080",
  grey: "#808080",
  white: "#FFFFFF",
  maroon: "#800000",
  red: "#FF0000",
  purple: "#800080",
  fuchsia: "#FF00FF",
  green: "#008000",
  lime: "#00FF00",
  olive: "#808000",
  yellow: "#FFFF00",
  navy: "#000080",
  blue: "#0000FF",
  teal: "#008080",
  aqua: "#00FFFF",
  darkblue: "#00008B",
  mediumblue: "#0000CD",
  darkgreen: "#006400",
  darkcyan: "#008B8B",
  deepskyblue: "#00BFFF",
  darkturquoise: "#00CED1",
  mediumspringgreen: "#00FA9A",
  springgreen: "#00FF7F",
  cyan: "#00FFFF",
  midnightblue: "#191970",
  dodgerblue: "#1E90FF",
  lightseagreen: "#20B2AA",
  forestgreen: "#228B22",
  seagreen: "#2E8B57",
  darkslategray: "#2F4F4F",
  darkslategrey: "#2F4F4F",
  limegreen: "#32CD32",
  mediumseagreen: "#3CB371",
  turquoise: "#40E0D0",
  royalblue: "#4169E1",
  steelblue: "#4682B4",
  darkslateblue: "#483D8B",
  mediumturquoise: "#48D1CC",
  indigo: "#4B0082",
  darkolivegreen: "#556B2F",
  cadetblue: "#5F9EA0",
  cornflowerblue: "#6495ED",
  rebeccapurple: "#663399",
  mediumaquamarine: "#66CDAA",
  dimgray: "#696969",
  dimgrey: "#696969",
  slateblue: "#6A5ACD",
  olivedrab: "#6B8E23",
  slategray: "#708090",
  slategrey: "#708090",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  mediumslateblue: "#7B68EE",
  lawngreen: "#7CFC00",
  chartreuse: "#7FFF00",
  aquamarine: "#7FFFD4",
  skyblue: "#87CEEB",
  lightskyblue: "#87CEFA",
  blueviolet: "#8A2BE2",
  darkred: "#8B0000",
  darkmagenta: "#8B008B",
  saddlebrown: "#8B4513",
  darkseagreen: "#8FBC8F",
  lightgreen: "#90EE90",
  mediumpurple: "#9370DB",
  darkviolet: "#9400D3",
  palegreen: "#98FB98",
  darkorchid: "#9932CC",
  yellowgreen: "#9ACD32",
  sienna: "#A0522D",
  brown: "#A52A2A",
  darkgray: "#A9A9A9",
  darkgrey: "#A9A9A9",
  lightblue: "#ADD8E6",
  greenyellow: "#ADFF2F",
  paleturquoise: "#AFEEEE",
  lightsteelblue: "#B0C4DE",
  powderblue: "#B0E0E6",
  firebrick: "#B22222",
  darkgoldenrod: "#B8860B",
  mediumorchid: "#BA55D3",
  rosybrown: "#BC8F8F",
  darkkhaki: "#BDB76B",
  mediumvioletred: "#C71585",
  indianred: "#CD5C5C",
  peru: "#CD853F",
  chocolate: "#D2691E",
  tan: "#D2B48C",
  lightgray: "#D3D3D3",
  lightgrey: "#D3D3D3",
  thistle: "#D8BFD8",
  orchid: "#DA70D6",
  goldenrod: "#DAA520",
  palevioletred: "#DB7093",
  crimson: "#DC143C",
  gainsboro: "#DCDCDC",
  plum: "#DDA0DD",
  burlywood: "#DEB887",
  lightcyan: "#E0FFFF",
  lavender: "#E6E6FA",
  darksalmon: "#E9967A",
  violet: "#EE82EE",
  palegoldenrod: "#EEE8AA",
  lightcoral: "#F08080",
  khaki: "#F0E68C",
  aliceblue: "#F0F8FF",
  honeydew: "#F0FFF0",
  azure: "#F0FFFF",
  sandybrown: "#F4A460",
  wheat: "#F5DEB3",
  beige: "#F5F5DC",
  whitesmoke: "#F5F5F5",
  mintcream: "#F5FFFA",
  ghostwhite: "#F8F8FF",
  salmon: "#FA8072",
  antiquewhite: "#FAEBD7",
  linen: "#FAF0E6",
  lightgoldenrodyellow: "#FAFAD2",
  oldlace: "#FDF5E6",
  magenta: "#FF00FF",
  deeppink: "#FF1493",
  orangered: "#FF4500",
  tomato: "#FF6347",
  hotpink: "#FF69B4",
  coral: "#FF7F50",
  darkorange: "#FF8C00",
  lightsalmon: "#FFA07A",
  orange: "#FFA500",
  lightpink: "#FFB6C1",
  pink: "#FFC0CB",
  gold: "#FFD700",
  peachpuff: "#FFDAB9",
  navajowhite: "#FFDEAD",
  moccasin: "#FFE4B5",
  bisque: "#FFE4C4",
  mistyrose: "#FFE4E1",
  blanchedalmond: "#FFEBCD",
  papayawhip: "#FFEFD5",
  lavenderblush: "#FFF0F5",
  seashell: "#FFF5EE",
  cornsilk: "#FFF8DC",
  lemonchiffon: "#FFFACD",
  floralwhite: "#FFFAF0",
  snow: "#FFFAFA",
  lightyellow: "#FFFFE0",
  ivory: "#FFFFF0"
}, Tn = new Int8Array(4), Ot = new Int32Array(Tn.buffer, 0, 1), Gs = new Float32Array(Tn.buffer, 0, 1), $s = /^\s*rgba?\s*\(/, Ps = /^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;
function Ns(r) {
  var e = 0, i = 0, t = 0, n = 1;
  if (r[0] === "#")
    r.length === 4 ? (e = parseInt(r.charAt(1) + r.charAt(1), 16), i = parseInt(r.charAt(2) + r.charAt(2), 16), t = parseInt(r.charAt(3) + r.charAt(3), 16)) : (e = parseInt(r.charAt(1) + r.charAt(2), 16), i = parseInt(r.charAt(3) + r.charAt(4), 16), t = parseInt(r.charAt(5) + r.charAt(6), 16)), r.length === 9 && (n = parseInt(r.charAt(7) + r.charAt(8), 16) / 255);
  else if ($s.test(r)) {
    var s = r.match(Ps);
    s && (e = +s[1], i = +s[2], t = +s[3], s[4] && (n = +s[4]));
  }
  return {
    r: e,
    g: i,
    b: t,
    a: n
  };
}
var Ge = {};
for (var gt in It)
  Ge[gt] = rt(It[gt]), Ge[It[gt]] = Ge[gt];
function Cn(r, e, i, t, n) {
  return Ot[0] = t << 24 | i << 16 | e << 8 | r, Ot[0] = Ot[0] & 4278190079, Gs[0];
}
function rt(r) {
  if (r = r.toLowerCase(), typeof Ge[r] < "u") return Ge[r];
  var e = Ns(r), i = e.r, t = e.g, n = e.b, s = e.a;
  s = s * 255 | 0;
  var o = Cn(i, t, n, s);
  return Ge[r] = o, o;
}
var zt = {};
function kn(r) {
  if (typeof zt[r] < "u") return zt[r];
  var e = (r & 16711680) >>> 16, i = (r & 65280) >>> 8, t = r & 255, n = 255, s = Cn(e, i, t, n);
  return zt[r] = s, s;
}
function $i(r, e, i, t) {
  return i + (e << 8) + (r << 16);
}
function Pi(r, e, i, t, n, s) {
  var o = Math.floor(i / s * n), a = Math.floor(r.drawingBufferHeight / s - t / s * n), h = new Uint8Array(4);
  r.bindFramebuffer(r.FRAMEBUFFER, e), r.readPixels(o, a, 1, 1, r.RGBA, r.UNSIGNED_BYTE, h);
  var d = Fe(h, 4), u = d[0], l = d[1], c = d[2], f = d[3];
  return [u, l, c, f];
}
function C(r, e, i) {
  return (e = Qe(e)) in r ? Object.defineProperty(r, e, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : r[e] = i, r;
}
function Ni(r, e) {
  var i = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(r);
    e && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(r, n).enumerable;
    })), i.push.apply(i, t);
  }
  return i;
}
function $(r) {
  for (var e = 1; e < arguments.length; e++) {
    var i = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ni(Object(i), !0).forEach(function(t) {
      C(r, t, i[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(i)) : Ni(Object(i)).forEach(function(t) {
      Object.defineProperty(r, t, Object.getOwnPropertyDescriptor(i, t));
    });
  }
  return r;
}
function Fs(r, e) {
  for (; !{}.hasOwnProperty.call(r, e) && (r = Ne(r)) !== null; ) ;
  return r;
}
function Xt() {
  return Xt = typeof Reflect < "u" && Reflect.get ? Reflect.get.bind() : function(r, e, i) {
    var t = Fs(r, e);
    if (t) {
      var n = Object.getOwnPropertyDescriptor(t, e);
      return n.get ? n.get.call(arguments.length < 3 ? r : i) : n.value;
    }
  }, Xt.apply(null, arguments);
}
function Rn(r, e, i, t) {
  var n = Xt(Ne(r.prototype), e, i);
  return typeof n == "function" ? function(s) {
    return n.apply(i, s);
  } : n;
}
function Is(r) {
  return r.normalized ? 1 : r.size;
}
function Mt(r) {
  var e = 0;
  return r.forEach(function(i) {
    return e += Is(i);
  }), e;
}
function Dn(r, e, i) {
  var t = r === "VERTEX" ? e.VERTEX_SHADER : e.FRAGMENT_SHADER, n = e.createShader(t);
  if (n === null)
    throw new Error("loadShader: error while creating the shader");
  e.shaderSource(n, i), e.compileShader(n);
  var s = e.getShaderParameter(n, e.COMPILE_STATUS);
  if (!s) {
    var o = e.getShaderInfoLog(n);
    throw e.deleteShader(n), new Error(`loadShader: error while compiling the shader:
`.concat(o, `
`).concat(i));
  }
  return n;
}
function Os(r, e) {
  return Dn("VERTEX", r, e);
}
function zs(r, e) {
  return Dn("FRAGMENT", r, e);
}
function Ms(r, e) {
  var i = r.createProgram();
  if (i === null)
    throw new Error("loadProgram: error while creating the program.");
  var t, n;
  for (t = 0, n = e.length; t < n; t++) r.attachShader(i, e[t]);
  r.linkProgram(i);
  var s = r.getProgramParameter(i, r.LINK_STATUS);
  if (!s) {
    var o = r.getProgramInfoLog(i);
    throw r.deleteProgram(i), new Error("loadProgram: error while linking the program: ".concat(o));
  }
  return i;
}
function Fi(r) {
  var e = r.gl, i = r.buffer, t = r.program, n = r.vertexShader, s = r.fragmentShader;
  e.deleteShader(n), e.deleteShader(s), e.deleteProgram(t), e.deleteBuffer(i);
}
var Ii = `#define PICKING_MODE
`, Us = C(C(C(C(C(C(C(C({}, WebGL2RenderingContext.BOOL, 1), WebGL2RenderingContext.BYTE, 1), WebGL2RenderingContext.UNSIGNED_BYTE, 1), WebGL2RenderingContext.SHORT, 2), WebGL2RenderingContext.UNSIGNED_SHORT, 2), WebGL2RenderingContext.INT, 4), WebGL2RenderingContext.UNSIGNED_INT, 4), WebGL2RenderingContext.FLOAT, 4), Ln = /* @__PURE__ */ (function() {
  function r(e, i, t) {
    Q(this, r), C(this, "array", new Float32Array()), C(this, "constantArray", new Float32Array()), C(this, "capacity", 0), C(this, "verticesCount", 0);
    var n = this.getDefinition();
    if (this.VERTICES = n.VERTICES, this.VERTEX_SHADER_SOURCE = n.VERTEX_SHADER_SOURCE, this.FRAGMENT_SHADER_SOURCE = n.FRAGMENT_SHADER_SOURCE, this.UNIFORMS = n.UNIFORMS, this.ATTRIBUTES = n.ATTRIBUTES, this.METHOD = n.METHOD, this.CONSTANT_ATTRIBUTES = "CONSTANT_ATTRIBUTES" in n ? n.CONSTANT_ATTRIBUTES : [], this.CONSTANT_DATA = "CONSTANT_DATA" in n ? n.CONSTANT_DATA : [], this.isInstanced = "CONSTANT_ATTRIBUTES" in n, this.ATTRIBUTES_ITEMS_COUNT = Mt(this.ATTRIBUTES), this.STRIDE = this.VERTICES * this.ATTRIBUTES_ITEMS_COUNT, this.renderer = t, this.normalProgram = this.getProgramInfo("normal", e, n.VERTEX_SHADER_SOURCE, n.FRAGMENT_SHADER_SOURCE, null), this.pickProgram = i ? this.getProgramInfo("pick", e, Ii + n.VERTEX_SHADER_SOURCE, Ii + n.FRAGMENT_SHADER_SOURCE, i) : null, this.isInstanced) {
      var s = Mt(this.CONSTANT_ATTRIBUTES);
      if (this.CONSTANT_DATA.length !== this.VERTICES) throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES, " items, received ").concat(this.CONSTANT_DATA.length, " instead)"));
      this.constantArray = new Float32Array(this.CONSTANT_DATA.length * s);
      for (var o = 0; o < this.CONSTANT_DATA.length; o++) {
        var a = this.CONSTANT_DATA[o];
        if (a.length !== s) throw new Error("Program: error while getting constant data (one vector has ".concat(a.length, " items instead of ").concat(s, ")"));
        for (var h = 0; h < a.length; h++) this.constantArray[o * s + h] = a[h];
      }
      this.STRIDE = this.ATTRIBUTES_ITEMS_COUNT;
    }
  }
  return ee(r, [{
    key: "kill",
    value: function() {
      Fi(this.normalProgram), this.pickProgram && (Fi(this.pickProgram), this.pickProgram = null);
    }
  }, {
    key: "getProgramInfo",
    value: function(i, t, n, s, o) {
      var a = this.getDefinition(), h = t.createBuffer();
      if (h === null) throw new Error("Program: error while creating the WebGL buffer.");
      var d = Os(t, n), u = zs(t, s), l = Ms(t, [d, u]), c = {};
      a.UNIFORMS.forEach(function(E) {
        var x = t.getUniformLocation(l, E);
        x && (c[E] = x);
      });
      var f = {};
      a.ATTRIBUTES.forEach(function(E) {
        f[E.name] = t.getAttribLocation(l, E.name);
      });
      var b;
      if ("CONSTANT_ATTRIBUTES" in a && (a.CONSTANT_ATTRIBUTES.forEach(function(E) {
        f[E.name] = t.getAttribLocation(l, E.name);
      }), b = t.createBuffer(), b === null))
        throw new Error("Program: error while creating the WebGL constant buffer.");
      return {
        name: i,
        program: l,
        gl: t,
        frameBuffer: o,
        buffer: h,
        constantBuffer: b || {},
        uniformLocations: c,
        attributeLocations: f,
        isPicking: i === "pick",
        vertexShader: d,
        fragmentShader: u
      };
    }
  }, {
    key: "bindProgram",
    value: function(i) {
      var t = this, n = 0, s = i.gl, o = i.buffer;
      this.isInstanced ? (s.bindBuffer(s.ARRAY_BUFFER, i.constantBuffer), n = 0, this.CONSTANT_ATTRIBUTES.forEach(function(a) {
        return n += t.bindAttribute(a, i, n, !1);
      }), s.bufferData(s.ARRAY_BUFFER, this.constantArray, s.STATIC_DRAW), s.bindBuffer(s.ARRAY_BUFFER, i.buffer), n = 0, this.ATTRIBUTES.forEach(function(a) {
        return n += t.bindAttribute(a, i, n, !0);
      }), s.bufferData(s.ARRAY_BUFFER, this.array, s.DYNAMIC_DRAW)) : (s.bindBuffer(s.ARRAY_BUFFER, o), n = 0, this.ATTRIBUTES.forEach(function(a) {
        return n += t.bindAttribute(a, i, n);
      }), s.bufferData(s.ARRAY_BUFFER, this.array, s.DYNAMIC_DRAW)), s.bindBuffer(s.ARRAY_BUFFER, null);
    }
  }, {
    key: "unbindProgram",
    value: function(i) {
      var t = this;
      this.isInstanced ? (this.CONSTANT_ATTRIBUTES.forEach(function(n) {
        return t.unbindAttribute(n, i, !1);
      }), this.ATTRIBUTES.forEach(function(n) {
        return t.unbindAttribute(n, i, !0);
      })) : this.ATTRIBUTES.forEach(function(n) {
        return t.unbindAttribute(n, i);
      });
    }
  }, {
    key: "bindAttribute",
    value: function(i, t, n, s) {
      var o = Us[i.type];
      if (typeof o != "number") throw new Error('Program.bind: yet unsupported attribute type "'.concat(i.type, '"'));
      var a = t.attributeLocations[i.name], h = t.gl;
      if (a !== -1) {
        h.enableVertexAttribArray(a);
        var d = this.isInstanced ? (s ? this.ATTRIBUTES_ITEMS_COUNT : Mt(this.CONSTANT_ATTRIBUTES)) * Float32Array.BYTES_PER_ELEMENT : this.ATTRIBUTES_ITEMS_COUNT * Float32Array.BYTES_PER_ELEMENT;
        if (h.vertexAttribPointer(a, i.size, i.type, i.normalized || !1, d, n), this.isInstanced && s)
          if (h instanceof WebGL2RenderingContext)
            h.vertexAttribDivisor(a, 1);
          else {
            var u = h.getExtension("ANGLE_instanced_arrays");
            u && u.vertexAttribDivisorANGLE(a, 1);
          }
      }
      return i.size * o;
    }
  }, {
    key: "unbindAttribute",
    value: function(i, t, n) {
      var s = t.attributeLocations[i.name], o = t.gl;
      if (s !== -1 && (o.disableVertexAttribArray(s), this.isInstanced && n))
        if (o instanceof WebGL2RenderingContext)
          o.vertexAttribDivisor(s, 0);
        else {
          var a = o.getExtension("ANGLE_instanced_arrays");
          a && a.vertexAttribDivisorANGLE(s, 0);
        }
    }
  }, {
    key: "reallocate",
    value: function(i) {
      i !== this.capacity && (this.capacity = i, this.verticesCount = this.VERTICES * i, this.array = new Float32Array(this.isInstanced ? this.capacity * this.ATTRIBUTES_ITEMS_COUNT : this.verticesCount * this.ATTRIBUTES_ITEMS_COUNT));
    }
  }, {
    key: "hasNothingToRender",
    value: function() {
      return this.verticesCount === 0;
    }
  }, {
    key: "renderProgram",
    value: function(i, t) {
      var n = t.gl, s = t.program;
      n.enable(n.BLEND), n.useProgram(s), this.setUniforms(i, t), this.drawWebGL(this.METHOD, t);
    }
  }, {
    key: "render",
    value: function(i) {
      this.hasNothingToRender() || (this.pickProgram && (this.pickProgram.gl.viewport(0, 0, i.width * i.pixelRatio / i.downSizingRatio, i.height * i.pixelRatio / i.downSizingRatio), this.bindProgram(this.pickProgram), this.renderProgram($($({}, i), {}, {
        pixelRatio: i.pixelRatio / i.downSizingRatio
      }), this.pickProgram), this.unbindProgram(this.pickProgram)), this.normalProgram.gl.viewport(0, 0, i.width * i.pixelRatio, i.height * i.pixelRatio), this.bindProgram(this.normalProgram), this.renderProgram(i, this.normalProgram), this.unbindProgram(this.normalProgram));
    }
  }, {
    key: "drawWebGL",
    value: function(i, t) {
      var n = t.gl, s = t.frameBuffer;
      if (n.bindFramebuffer(n.FRAMEBUFFER, s), !this.isInstanced)
        n.drawArrays(i, 0, this.verticesCount);
      else if (n instanceof WebGL2RenderingContext)
        n.drawArraysInstanced(i, 0, this.VERTICES, this.capacity);
      else {
        var o = n.getExtension("ANGLE_instanced_arrays");
        o && o.drawArraysInstancedANGLE(i, 0, this.VERTICES, this.capacity);
      }
    }
  }]);
})(), Bs = /* @__PURE__ */ (function(r) {
  function e() {
    return Q(this, e), ae(this, e, arguments);
  }
  return he(e, r), ee(e, [{
    key: "kill",
    value: function() {
      Rn(e, "kill", this)([]);
    }
  }, {
    key: "process",
    value: function(t, n, s) {
      var o = n * this.STRIDE;
      if (s.hidden) {
        for (var a = o + this.STRIDE; o < a; o++)
          this.array[o] = 0;
        return;
      }
      return this.processVisibleItem(kn(t), o, s);
    }
  }]);
})(Ln), ai = /* @__PURE__ */ (function(r) {
  function e() {
    var i;
    Q(this, e);
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++)
      n[s] = arguments[s];
    return i = ae(this, e, [].concat(n)), C(i, "drawLabel", void 0), i;
  }
  return he(e, r), ee(e, [{
    key: "kill",
    value: function() {
      Rn(e, "kill", this)([]);
    }
  }, {
    key: "process",
    value: function(t, n, s, o, a) {
      var h = n * this.STRIDE;
      if (a.hidden || s.hidden || o.hidden) {
        for (var d = h + this.STRIDE; h < d; h++)
          this.array[h] = 0;
        return;
      }
      return this.processVisibleItem(kn(t), h, s, o, a);
    }
  }]);
})(Ln);
function Hs(r, e) {
  return /* @__PURE__ */ (function() {
    function i(t, n, s) {
      Q(this, i), C(this, "drawLabel", e), this.programs = r.map(function(o) {
        return new o(t, n, s);
      });
    }
    return ee(i, [{
      key: "reallocate",
      value: function(n) {
        this.programs.forEach(function(s) {
          return s.reallocate(n);
        });
      }
    }, {
      key: "process",
      value: function(n, s, o, a, h) {
        this.programs.forEach(function(d) {
          return d.process(n, s, o, a, h);
        });
      }
    }, {
      key: "render",
      value: function(n) {
        this.programs.forEach(function(s) {
          return s.render(n);
        });
      }
    }, {
      key: "kill",
      value: function() {
        this.programs.forEach(function(n) {
          return n.kill();
        });
      }
    }]);
  })();
}
function Ws(r, e, i, t, n) {
  var s = n.edgeLabelSize, o = n.edgeLabelFont, a = n.edgeLabelWeight, h = n.edgeLabelColor.attribute ? e[n.edgeLabelColor.attribute] || n.edgeLabelColor.color || "#000" : n.edgeLabelColor.color, d = e.label;
  if (d) {
    r.fillStyle = h, r.font = "".concat(a, " ").concat(s, "px ").concat(o);
    var u = i.size, l = t.size, c = i.x, f = i.y, b = t.x, E = t.y, x = (c + b) / 2, g = (f + E) / 2, m = b - c, _ = E - f, v = Math.sqrt(m * m + _ * _);
    if (!(v < u + l)) {
      c += m * u / v, f += _ * u / v, b -= m * l / v, E -= _ * l / v, x = (c + b) / 2, g = (f + E) / 2, m = b - c, _ = E - f, v = Math.sqrt(m * m + _ * _);
      var w = r.measureText(d).width;
      if (w > v) {
        var A = "…";
        for (d = d + A, w = r.measureText(d).width; w > v && d.length > 1; )
          d = d.slice(0, -2) + A, w = r.measureText(d).width;
        if (d.length < 4) return;
      }
      var T;
      m > 0 ? _ > 0 ? T = Math.acos(m / v) : T = Math.asin(_ / v) : _ > 0 ? T = Math.acos(m / v) + Math.PI : T = Math.asin(m / v) + Math.PI / 2, r.save(), r.translate(x, g), r.rotate(T), r.fillText(d, -w / 2, e.size / 2 + s), r.restore();
    }
  }
}
function Gn(r, e, i) {
  if (e.label) {
    var t = i.labelSize, n = i.labelFont, s = i.labelWeight, o = i.labelColor.attribute ? e[i.labelColor.attribute] || i.labelColor.color || "#000" : i.labelColor.color;
    r.fillStyle = o, r.font = "".concat(s, " ").concat(t, "px ").concat(n), r.fillText(e.label, e.x + e.size + 3, e.y + t / 3);
  }
}
function js(r, e, i) {
  var t = i.labelSize, n = i.labelFont, s = i.labelWeight;
  r.font = "".concat(s, " ").concat(t, "px ").concat(n), r.fillStyle = "#FFF", r.shadowOffsetX = 0, r.shadowOffsetY = 0, r.shadowBlur = 8, r.shadowColor = "#000";
  var o = 2;
  if (typeof e.label == "string") {
    var a = r.measureText(e.label).width, h = Math.round(a + 5), d = Math.round(t + 2 * o), u = Math.max(e.size, t / 2) + o, l = Math.asin(d / 2 / u), c = Math.sqrt(Math.abs(Math.pow(u, 2) - Math.pow(d / 2, 2)));
    r.beginPath(), r.moveTo(e.x + c, e.y + d / 2), r.lineTo(e.x + u + h, e.y + d / 2), r.lineTo(e.x + u + h, e.y - d / 2), r.lineTo(e.x + c, e.y - d / 2), r.arc(e.x, e.y, u, l, -l), r.closePath(), r.fill();
  } else
    r.beginPath(), r.arc(e.x, e.y, e.size + o, 0, Math.PI * 2), r.closePath(), r.fill();
  r.shadowOffsetX = 0, r.shadowOffsetY = 0, r.shadowBlur = 0, Gn(r, e, i);
}
var Vs = (
  /*glsl*/
  `
precision highp float;

varying vec4 v_color;
varying vec2 v_diffVector;
varying float v_radius;

uniform float u_correctionRatio;

const vec4 transparent = vec4(0.0, 0.0, 0.0, 0.0);

void main(void) {
  float border = u_correctionRatio * 2.0;
  float dist = length(v_diffVector) - v_radius + border;

  // No antialiasing for picking mode:
  #ifdef PICKING_MODE
  if (dist > border)
    gl_FragColor = transparent;
  else
    gl_FragColor = v_color;

  #else
  float t = 0.0;
  if (dist > border)
    t = 1.0;
  else if (dist > 0.0)
    t = dist / border;

  gl_FragColor = mix(v_color, transparent, t);
  #endif
}
`
), Ys = Vs, qs = (
  /*glsl*/
  `
attribute vec4 a_id;
attribute vec4 a_color;
attribute vec2 a_position;
attribute float a_size;
attribute float a_angle;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;

varying vec4 v_color;
varying vec2 v_diffVector;
varying float v_radius;
varying float v_border;

const float bias = 255.0 / 254.0;

void main() {
  float size = a_size * u_correctionRatio / u_sizeRatio * 4.0;
  vec2 diffVector = size * vec2(cos(a_angle), sin(a_angle));
  vec2 position = a_position + diffVector;
  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  v_diffVector = diffVector;
  v_radius = size / 2.0;

  #ifdef PICKING_MODE
  // For picking mode, we use the ID as the color:
  v_color = a_id;
  #else
  // For normal mode, we use the color:
  v_color = a_color;
  #endif

  v_color.a *= bias;
}
`
), Xs = qs, $n = WebGLRenderingContext, Oi = $n.UNSIGNED_BYTE, Ut = $n.FLOAT, Zs = ["u_sizeRatio", "u_correctionRatio", "u_matrix"], Ct = /* @__PURE__ */ (function(r) {
  function e() {
    return Q(this, e), ae(this, e, arguments);
  }
  return he(e, r), ee(e, [{
    key: "getDefinition",
    value: function() {
      return {
        VERTICES: 3,
        VERTEX_SHADER_SOURCE: Xs,
        FRAGMENT_SHADER_SOURCE: Ys,
        METHOD: WebGLRenderingContext.TRIANGLES,
        UNIFORMS: Zs,
        ATTRIBUTES: [{
          name: "a_position",
          size: 2,
          type: Ut
        }, {
          name: "a_size",
          size: 1,
          type: Ut
        }, {
          name: "a_color",
          size: 4,
          type: Oi,
          normalized: !0
        }, {
          name: "a_id",
          size: 4,
          type: Oi,
          normalized: !0
        }],
        CONSTANT_ATTRIBUTES: [{
          name: "a_angle",
          size: 1,
          type: Ut
        }],
        CONSTANT_DATA: [[e.ANGLE_1], [e.ANGLE_2], [e.ANGLE_3]]
      };
    }
  }, {
    key: "processVisibleItem",
    value: function(t, n, s) {
      var o = this.array, a = rt(s.color);
      o[n++] = s.x, o[n++] = s.y, o[n++] = s.size, o[n++] = a, o[n++] = t;
    }
  }, {
    key: "setUniforms",
    value: function(t, n) {
      var s = n.gl, o = n.uniformLocations, a = o.u_sizeRatio, h = o.u_correctionRatio, d = o.u_matrix;
      s.uniform1f(h, t.correctionRatio), s.uniform1f(a, t.sizeRatio), s.uniformMatrix3fv(d, !1, t.matrix);
    }
  }]);
})(Bs);
C(Ct, "ANGLE_1", 0);
C(Ct, "ANGLE_2", 2 * Math.PI / 3);
C(Ct, "ANGLE_3", 4 * Math.PI / 3);
var Ks = (
  /*glsl*/
  `
precision mediump float;

varying vec4 v_color;

void main(void) {
  gl_FragColor = v_color;
}
`
), Js = Ks, Qs = (
  /*glsl*/
  `
attribute vec2 a_position;
attribute vec2 a_normal;
attribute float a_radius;
attribute vec3 a_barycentric;

#ifdef PICKING_MODE
attribute vec4 a_id;
#else
attribute vec4 a_color;
#endif

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_minEdgeThickness;
uniform float u_lengthToThicknessRatio;
uniform float u_widenessToThicknessRatio;

varying vec4 v_color;

const float bias = 255.0 / 254.0;

void main() {
  float minThickness = u_minEdgeThickness;

  float normalLength = length(a_normal);
  vec2 unitNormal = a_normal / normalLength;

  // These first computations are taken from edge.vert.glsl and
  // edge.clamped.vert.glsl. Please read it to get better comments on what's
  // happening:
  float pixelsThickness = max(normalLength / u_sizeRatio, minThickness);
  float webGLThickness = pixelsThickness * u_correctionRatio;
  float webGLNodeRadius = a_radius * 2.0 * u_correctionRatio / u_sizeRatio;
  float webGLArrowHeadLength = webGLThickness * u_lengthToThicknessRatio * 2.0;
  float webGLArrowHeadThickness = webGLThickness * u_widenessToThicknessRatio;

  float da = a_barycentric.x;
  float db = a_barycentric.y;
  float dc = a_barycentric.z;

  vec2 delta = vec2(
      da * (webGLNodeRadius * unitNormal.y)
    + db * ((webGLNodeRadius + webGLArrowHeadLength) * unitNormal.y + webGLArrowHeadThickness * unitNormal.x)
    + dc * ((webGLNodeRadius + webGLArrowHeadLength) * unitNormal.y - webGLArrowHeadThickness * unitNormal.x),

      da * (-webGLNodeRadius * unitNormal.x)
    + db * (-(webGLNodeRadius + webGLArrowHeadLength) * unitNormal.x + webGLArrowHeadThickness * unitNormal.y)
    + dc * (-(webGLNodeRadius + webGLArrowHeadLength) * unitNormal.x - webGLArrowHeadThickness * unitNormal.y)
  );

  vec2 position = (u_matrix * vec3(a_position + delta, 1)).xy;

  gl_Position = vec4(position, 0, 1);

  #ifdef PICKING_MODE
  // For picking mode, we use the ID as the color:
  v_color = a_id;
  #else
  // For normal mode, we use the color:
  v_color = a_color;
  #endif

  v_color.a *= bias;
}
`
), eo = Qs, Pn = WebGLRenderingContext, zi = Pn.UNSIGNED_BYTE, pt = Pn.FLOAT, to = ["u_matrix", "u_sizeRatio", "u_correctionRatio", "u_minEdgeThickness", "u_lengthToThicknessRatio", "u_widenessToThicknessRatio"], Nn = {
  extremity: "target",
  lengthToThicknessRatio: 2.5,
  widenessToThicknessRatio: 2
};
function Fn(r) {
  var e = $($({}, Nn), {});
  return /* @__PURE__ */ (function(i) {
    function t() {
      return Q(this, t), ae(this, t, arguments);
    }
    return he(t, i), ee(t, [{
      key: "getDefinition",
      value: function() {
        return {
          VERTICES: 3,
          VERTEX_SHADER_SOURCE: eo,
          FRAGMENT_SHADER_SOURCE: Js,
          METHOD: WebGLRenderingContext.TRIANGLES,
          UNIFORMS: to,
          ATTRIBUTES: [{
            name: "a_position",
            size: 2,
            type: pt
          }, {
            name: "a_normal",
            size: 2,
            type: pt
          }, {
            name: "a_radius",
            size: 1,
            type: pt
          }, {
            name: "a_color",
            size: 4,
            type: zi,
            normalized: !0
          }, {
            name: "a_id",
            size: 4,
            type: zi,
            normalized: !0
          }],
          CONSTANT_ATTRIBUTES: [{
            name: "a_barycentric",
            size: 3,
            type: pt
          }],
          CONSTANT_DATA: [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
        };
      }
    }, {
      key: "processVisibleItem",
      value: function(s, o, a, h, d) {
        if (e.extremity === "source") {
          var u = [h, a];
          a = u[0], h = u[1];
        }
        var l = d.size || 1, c = h.size || 1, f = a.x, b = a.y, E = h.x, x = h.y, g = rt(d.color), m = E - f, _ = x - b, v = m * m + _ * _, w = 0, A = 0;
        v && (v = 1 / Math.sqrt(v), w = -_ * v * l, A = m * v * l);
        var T = this.array;
        T[o++] = E, T[o++] = x, T[o++] = -w, T[o++] = -A, T[o++] = c, T[o++] = g, T[o++] = s;
      }
    }, {
      key: "setUniforms",
      value: function(s, o) {
        var a = o.gl, h = o.uniformLocations, d = h.u_matrix, u = h.u_sizeRatio, l = h.u_correctionRatio, c = h.u_minEdgeThickness, f = h.u_lengthToThicknessRatio, b = h.u_widenessToThicknessRatio;
        a.uniformMatrix3fv(d, !1, s.matrix), a.uniform1f(u, s.sizeRatio), a.uniform1f(l, s.correctionRatio), a.uniform1f(c, s.minEdgeThickness), a.uniform1f(f, e.lengthToThicknessRatio), a.uniform1f(b, e.widenessToThicknessRatio);
      }
    }]);
  })(ai);
}
Fn();
var io = (
  /*glsl*/
  `
precision mediump float;

varying vec4 v_color;
varying vec2 v_normal;
varying float v_thickness;
varying float v_feather;

const vec4 transparent = vec4(0.0, 0.0, 0.0, 0.0);

void main(void) {
  // We only handle antialiasing for normal mode:
  #ifdef PICKING_MODE
  gl_FragColor = v_color;
  #else
  float dist = length(v_normal) * v_thickness;

  float t = smoothstep(
    v_thickness - v_feather,
    v_thickness,
    dist
  );

  gl_FragColor = mix(v_color, transparent, t);
  #endif
}
`
), In = io, no = (
  /*glsl*/
  `
attribute vec4 a_id;
attribute vec4 a_color;
attribute vec2 a_normal;
attribute float a_normalCoef;
attribute vec2 a_positionStart;
attribute vec2 a_positionEnd;
attribute float a_positionCoef;
attribute float a_radius;
attribute float a_radiusCoef;

uniform mat3 u_matrix;
uniform float u_zoomRatio;
uniform float u_sizeRatio;
uniform float u_pixelRatio;
uniform float u_correctionRatio;
uniform float u_minEdgeThickness;
uniform float u_lengthToThicknessRatio;
uniform float u_feather;

varying vec4 v_color;
varying vec2 v_normal;
varying float v_thickness;
varying float v_feather;

const float bias = 255.0 / 254.0;

void main() {
  float minThickness = u_minEdgeThickness;

  float radius = a_radius * a_radiusCoef;
  vec2 normal = a_normal * a_normalCoef;
  vec2 position = a_positionStart * (1.0 - a_positionCoef) + a_positionEnd * a_positionCoef;

  float normalLength = length(normal);
  vec2 unitNormal = normal / normalLength;

  // These first computations are taken from edge.vert.glsl. Please read it to
  // get better comments on what's happening:
  float pixelsThickness = max(normalLength, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Here, we move the point to leave space for the arrow head:
  float direction = sign(radius);
  float webGLNodeRadius = direction * radius * 2.0 * u_correctionRatio / u_sizeRatio;
  float webGLArrowHeadLength = webGLThickness * u_lengthToThicknessRatio * 2.0;

  vec2 compensationVector = vec2(-direction * unitNormal.y, direction * unitNormal.x) * (webGLNodeRadius + webGLArrowHeadLength);

  // Here is the proper position of the vertex
  gl_Position = vec4((u_matrix * vec3(position + unitNormal * webGLThickness + compensationVector, 1)).xy, 0, 1);

  v_thickness = webGLThickness / u_zoomRatio;

  v_normal = unitNormal;

  v_feather = u_feather * u_correctionRatio / u_zoomRatio / u_pixelRatio * 2.0;

  #ifdef PICKING_MODE
  // For picking mode, we use the ID as the color:
  v_color = a_id;
  #else
  // For normal mode, we use the color:
  v_color = a_color;
  #endif

  v_color.a *= bias;
}
`
), ro = no, On = WebGLRenderingContext, Mi = On.UNSIGNED_BYTE, Ae = On.FLOAT, so = ["u_matrix", "u_zoomRatio", "u_sizeRatio", "u_correctionRatio", "u_pixelRatio", "u_feather", "u_minEdgeThickness", "u_lengthToThicknessRatio"], oo = {
  lengthToThicknessRatio: Nn.lengthToThicknessRatio
};
function zn(r) {
  var e = $($({}, oo), {});
  return /* @__PURE__ */ (function(i) {
    function t() {
      return Q(this, t), ae(this, t, arguments);
    }
    return he(t, i), ee(t, [{
      key: "getDefinition",
      value: function() {
        return {
          VERTICES: 6,
          VERTEX_SHADER_SOURCE: ro,
          FRAGMENT_SHADER_SOURCE: In,
          METHOD: WebGLRenderingContext.TRIANGLES,
          UNIFORMS: so,
          ATTRIBUTES: [{
            name: "a_positionStart",
            size: 2,
            type: Ae
          }, {
            name: "a_positionEnd",
            size: 2,
            type: Ae
          }, {
            name: "a_normal",
            size: 2,
            type: Ae
          }, {
            name: "a_color",
            size: 4,
            type: Mi,
            normalized: !0
          }, {
            name: "a_id",
            size: 4,
            type: Mi,
            normalized: !0
          }, {
            name: "a_radius",
            size: 1,
            type: Ae
          }],
          CONSTANT_ATTRIBUTES: [
            // If 0, then position will be a_positionStart
            // If 1, then position will be a_positionEnd
            {
              name: "a_positionCoef",
              size: 1,
              type: Ae
            },
            {
              name: "a_normalCoef",
              size: 1,
              type: Ae
            },
            {
              name: "a_radiusCoef",
              size: 1,
              type: Ae
            }
          ],
          CONSTANT_DATA: [[0, 1, 0], [0, -1, 0], [1, 1, 1], [1, 1, 1], [0, -1, 0], [1, -1, -1]]
        };
      }
    }, {
      key: "processVisibleItem",
      value: function(s, o, a, h, d) {
        var u = d.size || 1, l = a.x, c = a.y, f = h.x, b = h.y, E = rt(d.color), x = f - l, g = b - c, m = h.size || 1, _ = x * x + g * g, v = 0, w = 0;
        _ && (_ = 1 / Math.sqrt(_), v = -g * _ * u, w = x * _ * u);
        var A = this.array;
        A[o++] = l, A[o++] = c, A[o++] = f, A[o++] = b, A[o++] = v, A[o++] = w, A[o++] = E, A[o++] = s, A[o++] = m;
      }
    }, {
      key: "setUniforms",
      value: function(s, o) {
        var a = o.gl, h = o.uniformLocations, d = h.u_matrix, u = h.u_zoomRatio, l = h.u_feather, c = h.u_pixelRatio, f = h.u_correctionRatio, b = h.u_sizeRatio, E = h.u_minEdgeThickness, x = h.u_lengthToThicknessRatio;
        a.uniformMatrix3fv(d, !1, s.matrix), a.uniform1f(u, s.zoomRatio), a.uniform1f(b, s.sizeRatio), a.uniform1f(f, s.correctionRatio), a.uniform1f(c, s.pixelRatio), a.uniform1f(l, s.antiAliasingFeather), a.uniform1f(E, s.minEdgeThickness), a.uniform1f(x, e.lengthToThicknessRatio);
      }
    }]);
  })(ai);
}
zn();
function ao(r) {
  return Hs([zn(), Fn()]);
}
var ho = ao(), uo = ho, lo = (
  /*glsl*/
  `
attribute vec4 a_id;
attribute vec4 a_color;
attribute vec2 a_normal;
attribute float a_normalCoef;
attribute vec2 a_positionStart;
attribute vec2 a_positionEnd;
attribute float a_positionCoef;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_correctionRatio;
uniform float u_minEdgeThickness;
uniform float u_feather;

varying vec4 v_color;
varying vec2 v_normal;
varying float v_thickness;
varying float v_feather;

const float bias = 255.0 / 254.0;

void main() {
  float minThickness = u_minEdgeThickness;

  vec2 normal = a_normal * a_normalCoef;
  vec2 position = a_positionStart * (1.0 - a_positionCoef) + a_positionEnd * a_positionCoef;

  float normalLength = length(normal);
  vec2 unitNormal = normal / normalLength;

  // We require edges to be at least "minThickness" pixels thick *on screen*
  // (so we need to compensate the size ratio):
  float pixelsThickness = max(normalLength, minThickness * u_sizeRatio);

  // Then, we need to retrieve the normalized thickness of the edge in the WebGL
  // referential (in a ([0, 1], [0, 1]) space), using our "magic" correction
  // ratio:
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Here is the proper position of the vertex
  gl_Position = vec4((u_matrix * vec3(position + unitNormal * webGLThickness, 1)).xy, 0, 1);

  // For the fragment shader though, we need a thickness that takes the "magic"
  // correction ratio into account (as in webGLThickness), but so that the
  // antialiasing effect does not depend on the zoom level. So here's yet
  // another thickness version:
  v_thickness = webGLThickness / u_zoomRatio;

  v_normal = unitNormal;

  v_feather = u_feather * u_correctionRatio / u_zoomRatio / u_pixelRatio * 2.0;

  #ifdef PICKING_MODE
  // For picking mode, we use the ID as the color:
  v_color = a_id;
  #else
  // For normal mode, we use the color:
  v_color = a_color;
  #endif

  v_color.a *= bias;
}
`
), co = lo, Mn = WebGLRenderingContext, Ui = Mn.UNSIGNED_BYTE, Ye = Mn.FLOAT, fo = ["u_matrix", "u_zoomRatio", "u_sizeRatio", "u_correctionRatio", "u_pixelRatio", "u_feather", "u_minEdgeThickness"], go = /* @__PURE__ */ (function(r) {
  function e() {
    return Q(this, e), ae(this, e, arguments);
  }
  return he(e, r), ee(e, [{
    key: "getDefinition",
    value: function() {
      return {
        VERTICES: 6,
        VERTEX_SHADER_SOURCE: co,
        FRAGMENT_SHADER_SOURCE: In,
        METHOD: WebGLRenderingContext.TRIANGLES,
        UNIFORMS: fo,
        ATTRIBUTES: [{
          name: "a_positionStart",
          size: 2,
          type: Ye
        }, {
          name: "a_positionEnd",
          size: 2,
          type: Ye
        }, {
          name: "a_normal",
          size: 2,
          type: Ye
        }, {
          name: "a_color",
          size: 4,
          type: Ui,
          normalized: !0
        }, {
          name: "a_id",
          size: 4,
          type: Ui,
          normalized: !0
        }],
        CONSTANT_ATTRIBUTES: [
          // If 0, then position will be a_positionStart
          // If 2, then position will be a_positionEnd
          {
            name: "a_positionCoef",
            size: 1,
            type: Ye
          },
          {
            name: "a_normalCoef",
            size: 1,
            type: Ye
          }
        ],
        CONSTANT_DATA: [[0, 1], [0, -1], [1, 1], [1, 1], [0, -1], [1, -1]]
      };
    }
  }, {
    key: "processVisibleItem",
    value: function(t, n, s, o, a) {
      var h = a.size || 1, d = s.x, u = s.y, l = o.x, c = o.y, f = rt(a.color), b = l - d, E = c - u, x = b * b + E * E, g = 0, m = 0;
      x && (x = 1 / Math.sqrt(x), g = -E * x * h, m = b * x * h);
      var _ = this.array;
      _[n++] = d, _[n++] = u, _[n++] = l, _[n++] = c, _[n++] = g, _[n++] = m, _[n++] = f, _[n++] = t;
    }
  }, {
    key: "setUniforms",
    value: function(t, n) {
      var s = n.gl, o = n.uniformLocations, a = o.u_matrix, h = o.u_zoomRatio, d = o.u_feather, u = o.u_pixelRatio, l = o.u_correctionRatio, c = o.u_sizeRatio, f = o.u_minEdgeThickness;
      s.uniformMatrix3fv(a, !1, t.matrix), s.uniform1f(h, t.zoomRatio), s.uniform1f(c, t.sizeRatio), s.uniform1f(l, t.correctionRatio), s.uniform1f(u, t.pixelRatio), s.uniform1f(d, t.antiAliasingFeather), s.uniform1f(f, t.minEdgeThickness);
    }
  }]);
})(ai), hi = /* @__PURE__ */ (function(r) {
  function e() {
    var i;
    return Q(this, e), i = ae(this, e), i.rawEmitter = i, i;
  }
  return he(e, r), ee(e);
})(hn.EventEmitter), po = Sn();
const mo = /* @__PURE__ */ an(po);
var vo = function(e) {
  return e;
}, yo = function(e) {
  return e * e;
}, bo = function(e) {
  return e * (2 - e);
}, wo = function(e) {
  return (e *= 2) < 1 ? 0.5 * e * e : -0.5 * (--e * (e - 2) - 1);
}, Eo = function(e) {
  return e * e * e;
}, _o = function(e) {
  return --e * e * e + 1;
}, So = function(e) {
  return (e *= 2) < 1 ? 0.5 * e * e * e : 0.5 * ((e -= 2) * e * e + 2);
}, Ao = {
  linear: vo,
  quadraticIn: yo,
  quadraticOut: bo,
  quadraticInOut: wo,
  cubicIn: Eo,
  cubicOut: _o,
  cubicInOut: So
}, xo = {
  easing: "quadraticInOut",
  duration: 150
};
function ue() {
  return Float32Array.of(1, 0, 0, 0, 1, 0, 0, 0, 1);
}
function mt(r, e, i) {
  return r[0] = e, r[4] = typeof i == "number" ? i : e, r;
}
function Bi(r, e) {
  var i = Math.sin(e), t = Math.cos(e);
  return r[0] = t, r[1] = i, r[3] = -i, r[4] = t, r;
}
function Hi(r, e, i) {
  return r[6] = e, r[7] = i, r;
}
function ye(r, e) {
  var i = r[0], t = r[1], n = r[2], s = r[3], o = r[4], a = r[5], h = r[6], d = r[7], u = r[8], l = e[0], c = e[1], f = e[2], b = e[3], E = e[4], x = e[5], g = e[6], m = e[7], _ = e[8];
  return r[0] = l * i + c * s + f * h, r[1] = l * t + c * o + f * d, r[2] = l * n + c * a + f * u, r[3] = b * i + E * s + x * h, r[4] = b * t + E * o + x * d, r[5] = b * n + E * a + x * u, r[6] = g * i + m * s + _ * h, r[7] = g * t + m * o + _ * d, r[8] = g * n + m * a + _ * u, r;
}
function Zt(r, e) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, t = r[0], n = r[1], s = r[3], o = r[4], a = r[6], h = r[7], d = e.x, u = e.y;
  return {
    x: d * t + u * s + a * i,
    y: d * n + u * o + h * i
  };
}
function To(r, e) {
  var i = r.height / r.width, t = e.height / e.width;
  return i < 1 && t > 1 || i > 1 && t < 1 ? 1 : Math.min(Math.max(t, 1 / t), Math.max(1 / i, i));
}
function qe(r, e, i, t, n) {
  var s = r.angle, o = r.ratio, a = r.x, h = r.y, d = e.width, u = e.height, l = ue(), c = Math.min(d, u) - 2 * t, f = To(e, i);
  return n ? (ye(l, Hi(ue(), a, h)), ye(l, mt(ue(), o)), ye(l, Bi(ue(), s)), ye(l, mt(ue(), d / c / 2 / f, u / c / 2 / f))) : (ye(l, mt(ue(), 2 * (c / d) * f, 2 * (c / u) * f)), ye(l, Bi(ue(), -s)), ye(l, mt(ue(), 1 / o)), ye(l, Hi(ue(), -a, -h))), l;
}
function Co(r, e, i) {
  var t = Zt(r, {
    x: Math.cos(e.angle),
    y: Math.sin(e.angle)
  }, 0), n = t.x, s = t.y;
  return 1 / Math.sqrt(Math.pow(n, 2) + Math.pow(s, 2)) / i.width;
}
function ko(r) {
  if (!r.order) return {
    x: [0, 1],
    y: [0, 1]
  };
  var e = 1 / 0, i = -1 / 0, t = 1 / 0, n = -1 / 0;
  return r.forEachNode(function(s, o) {
    var a = o.x, h = o.y;
    a < e && (e = a), a > i && (i = a), h < t && (t = h), h > n && (n = h);
  }), {
    x: [e, i],
    y: [t, n]
  };
}
function Ro(r) {
  if (!mo(r)) throw new Error("Sigma: invalid graph instance.");
  r.forEachNode(function(e, i) {
    if (!Number.isFinite(i.x) || !Number.isFinite(i.y))
      throw new Error("Sigma: Coordinates of node ".concat(e, " are invalid. A node must have a numeric 'x' and 'y' attribute."));
  });
}
function Do(r, e, i) {
  var t = document.createElement(r);
  if (e)
    for (var n in e)
      t.style[n] = e[n];
  if (i)
    for (var s in i)
      t.setAttribute(s, i[s]);
  return t;
}
function Wi() {
  return typeof window.devicePixelRatio < "u" ? window.devicePixelRatio : 1;
}
function ji(r, e, i) {
  return i.sort(function(t, n) {
    var s = e(t) || 0, o = e(n) || 0;
    return s < o ? -1 : s > o ? 1 : 0;
  });
}
function Vi(r) {
  var e = Fe(r.x, 2), i = e[0], t = e[1], n = Fe(r.y, 2), s = n[0], o = n[1], a = Math.max(t - i, o - s), h = (t + i) / 2, d = (o + s) / 2;
  (a === 0 || Math.abs(a) === 1 / 0 || isNaN(a)) && (a = 1), isNaN(h) && (h = 0), isNaN(d) && (d = 0);
  var u = function(c) {
    return {
      x: 0.5 + (c.x - h) / a,
      y: 0.5 + (c.y - d) / a
    };
  };
  return u.applyTo = function(l) {
    l.x = 0.5 + (l.x - h) / a, l.y = 0.5 + (l.y - d) / a;
  }, u.inverse = function(l) {
    return {
      x: h + a * (l.x - 0.5),
      y: d + a * (l.y - 0.5)
    };
  }, u.ratio = a, u;
}
function Kt(r) {
  "@babel/helpers - typeof";
  return Kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Kt(r);
}
function Yi(r, e) {
  var i = e.size;
  if (i !== 0) {
    var t = r.length;
    r.length += i;
    var n = 0;
    e.forEach(function(s) {
      r[t + n] = s, n++;
    });
  }
}
function Bt(r) {
  r = r || {};
  for (var e = 0, i = arguments.length <= 1 ? 0 : arguments.length - 1; e < i; e++) {
    var t = e + 1 < 1 || arguments.length <= e + 1 ? void 0 : arguments[e + 1];
    t && Object.assign(r, t);
  }
  return r;
}
var di = {
  // Performance
  hideEdgesOnMove: !1,
  hideLabelsOnMove: !1,
  renderLabels: !0,
  renderEdgeLabels: !1,
  enableEdgeEvents: !1,
  // Component rendering
  defaultNodeColor: "#999",
  defaultNodeType: "circle",
  defaultEdgeColor: "#ccc",
  defaultEdgeType: "line",
  labelFont: "Arial",
  labelSize: 14,
  labelWeight: "normal",
  labelColor: {
    color: "#000"
  },
  edgeLabelFont: "Arial",
  edgeLabelSize: 14,
  edgeLabelWeight: "normal",
  edgeLabelColor: {
    attribute: "color"
  },
  stagePadding: 30,
  defaultDrawEdgeLabel: Ws,
  defaultDrawNodeLabel: Gn,
  defaultDrawNodeHover: js,
  minEdgeThickness: 1.7,
  antiAliasingFeather: 1,
  // Mouse and touch settings
  dragTimeout: 100,
  draggedEventsTolerance: 3,
  inertiaDuration: 200,
  inertiaRatio: 3,
  zoomDuration: 250,
  zoomingRatio: 1.7,
  doubleClickTimeout: 300,
  doubleClickZoomingRatio: 2.2,
  doubleClickZoomingDuration: 200,
  tapMoveTolerance: 10,
  // Size and scaling
  zoomToSizeRatioFunction: Math.sqrt,
  itemSizesReference: "screen",
  autoRescale: !0,
  autoCenter: !0,
  // Labels
  labelDensity: 1,
  labelGridCellSize: 100,
  labelRenderedSizeThreshold: 6,
  // Reducers
  nodeReducer: null,
  edgeReducer: null,
  // Features
  zIndex: !1,
  minCameraRatio: null,
  maxCameraRatio: null,
  enableCameraZooming: !0,
  enableCameraPanning: !0,
  enableCameraRotation: !0,
  cameraPanBoundaries: null,
  // Lifecycle
  allowInvalidContainer: !1,
  // Program classes
  nodeProgramClasses: {},
  nodeHoverProgramClasses: {},
  edgeProgramClasses: {}
}, Lo = {
  circle: Ct
}, Go = {
  arrow: uo,
  line: go
};
function Ht(r) {
  if (typeof r.labelDensity != "number" || r.labelDensity < 0)
    throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");
  var e = r.minCameraRatio, i = r.maxCameraRatio;
  if (typeof e == "number" && typeof i == "number" && i < e)
    throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.");
}
function $o(r) {
  var e = Bt({}, di, r);
  return e.nodeProgramClasses = Bt({}, Lo, e.nodeProgramClasses), e.edgeProgramClasses = Bt({}, Go, e.edgeProgramClasses), e;
}
var vt = 1.5, qi = /* @__PURE__ */ (function(r) {
  function e() {
    var i;
    return Q(this, e), i = ae(this, e), C(i, "x", 0.5), C(i, "y", 0.5), C(i, "angle", 0), C(i, "ratio", 1), C(i, "minRatio", null), C(i, "maxRatio", null), C(i, "enabledZooming", !0), C(i, "enabledPanning", !0), C(i, "enabledRotation", !0), C(i, "clean", null), C(i, "nextFrame", null), C(i, "previousState", null), C(i, "enabled", !0), i.previousState = i.getState(), i;
  }
  return he(e, r), ee(e, [{
    key: "enable",
    value: (
      /**
       * Method used to enable the camera.
       */
      function() {
        return this.enabled = !0, this;
      }
    )
    /**
     * Method used to disable the camera.
     */
  }, {
    key: "disable",
    value: function() {
      return this.enabled = !1, this;
    }
    /**
     * Method used to retrieve the camera's current state.
     */
  }, {
    key: "getState",
    value: function() {
      return {
        x: this.x,
        y: this.y,
        angle: this.angle,
        ratio: this.ratio
      };
    }
    /**
     * Method used to check whether the camera has the given state.
     */
  }, {
    key: "hasState",
    value: function(t) {
      return this.x === t.x && this.y === t.y && this.ratio === t.ratio && this.angle === t.angle;
    }
    /**
     * Method used to retrieve the camera's previous state.
     */
  }, {
    key: "getPreviousState",
    value: function() {
      var t = this.previousState;
      return t ? {
        x: t.x,
        y: t.y,
        angle: t.angle,
        ratio: t.ratio
      } : null;
    }
    /**
     * Method used to check minRatio and maxRatio values.
     */
  }, {
    key: "getBoundedRatio",
    value: function(t) {
      var n = t;
      return typeof this.minRatio == "number" && (n = Math.max(n, this.minRatio)), typeof this.maxRatio == "number" && (n = Math.min(n, this.maxRatio)), n;
    }
    /**
     * Method used to check various things to return a legit state candidate.
     */
  }, {
    key: "validateState",
    value: function(t) {
      var n = {};
      return this.enabledPanning && typeof t.x == "number" && (n.x = t.x), this.enabledPanning && typeof t.y == "number" && (n.y = t.y), this.enabledZooming && typeof t.ratio == "number" && (n.ratio = this.getBoundedRatio(t.ratio)), this.enabledRotation && typeof t.angle == "number" && (n.angle = t.angle), this.clean ? this.clean($($({}, this.getState()), n)) : n;
    }
    /**
     * Method used to check whether the camera is currently being animated.
     */
  }, {
    key: "isAnimated",
    value: function() {
      return !!this.nextFrame;
    }
    /**
     * Method used to set the camera's state.
     */
  }, {
    key: "setState",
    value: function(t) {
      if (!this.enabled) return this;
      this.previousState = this.getState();
      var n = this.validateState(t);
      return typeof n.x == "number" && (this.x = n.x), typeof n.y == "number" && (this.y = n.y), typeof n.ratio == "number" && (this.ratio = n.ratio), typeof n.angle == "number" && (this.angle = n.angle), this.hasState(this.previousState) || this.emit("updated", this.getState()), this;
    }
    /**
     * Method used to update the camera's state using a function.
     */
  }, {
    key: "updateState",
    value: function(t) {
      return this.setState(t(this.getState())), this;
    }
    /**
     * Method used to animate the camera.
     */
  }, {
    key: "animate",
    value: function(t) {
      var n = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = arguments.length > 2 ? arguments[2] : void 0;
      if (!o) return new Promise(function(f) {
        return n.animate(t, s, f);
      });
      if (this.enabled) {
        var a = $($({}, xo), s), h = this.validateState(t), d = typeof a.easing == "function" ? a.easing : Ao[a.easing], u = Date.now(), l = this.getState(), c = function() {
          var b = (Date.now() - u) / a.duration;
          if (b >= 1) {
            n.nextFrame = null, n.setState(h), n.animationCallback && (n.animationCallback.call(null), n.animationCallback = void 0);
            return;
          }
          var E = d(b), x = {};
          typeof h.x == "number" && (x.x = l.x + (h.x - l.x) * E), typeof h.y == "number" && (x.y = l.y + (h.y - l.y) * E), n.enabledRotation && typeof h.angle == "number" && (x.angle = l.angle + (h.angle - l.angle) * E), typeof h.ratio == "number" && (x.ratio = l.ratio + (h.ratio - l.ratio) * E), n.setState(x), n.nextFrame = requestAnimationFrame(c);
        };
        this.nextFrame ? (cancelAnimationFrame(this.nextFrame), this.animationCallback && this.animationCallback.call(null), this.nextFrame = requestAnimationFrame(c)) : c(), this.animationCallback = o;
      }
    }
    /**
     * Method used to zoom the camera.
     */
  }, {
    key: "animatedZoom",
    value: function(t) {
      return t ? typeof t == "number" ? this.animate({
        ratio: this.ratio / t
      }) : this.animate({
        ratio: this.ratio / (t.factor || vt)
      }, t) : this.animate({
        ratio: this.ratio / vt
      });
    }
    /**
     * Method used to unzoom the camera.
     */
  }, {
    key: "animatedUnzoom",
    value: function(t) {
      return t ? typeof t == "number" ? this.animate({
        ratio: this.ratio * t
      }) : this.animate({
        ratio: this.ratio * (t.factor || vt)
      }, t) : this.animate({
        ratio: this.ratio * vt
      });
    }
    /**
     * Method used to reset the camera.
     */
  }, {
    key: "animatedReset",
    value: function(t) {
      return this.animate({
        x: 0.5,
        y: 0.5,
        ratio: 1,
        angle: 0
      }, t);
    }
    /**
     * Returns a new Camera instance, with the same state as the current camera.
     */
  }, {
    key: "copy",
    value: function() {
      return e.from(this.getState());
    }
  }], [{
    key: "from",
    value: function(t) {
      var n = new e();
      return n.setState(t);
    }
  }]);
})(hi);
function le(r, e) {
  var i = e.getBoundingClientRect();
  return {
    x: r.clientX - i.left,
    y: r.clientY - i.top
  };
}
function ge(r, e) {
  var i = $($({}, le(r, e)), {}, {
    sigmaDefaultPrevented: !1,
    preventSigmaDefault: function() {
      i.sigmaDefaultPrevented = !0;
    },
    original: r
  });
  return i;
}
function Xe(r) {
  var e = "x" in r ? r : $($({}, r.touches[0] || r.previousTouches[0]), {}, {
    original: r.original,
    sigmaDefaultPrevented: r.sigmaDefaultPrevented,
    preventSigmaDefault: function() {
      r.sigmaDefaultPrevented = !0, e.sigmaDefaultPrevented = !0;
    }
  });
  return e;
}
function Po(r, e) {
  return $($({}, ge(r, e)), {}, {
    delta: Un(r)
  });
}
var No = 2;
function wt(r) {
  for (var e = [], i = 0, t = Math.min(r.length, No); i < t; i++) e.push(r[i]);
  return e;
}
function Ze(r, e, i) {
  var t = {
    touches: wt(r.touches).map(function(n) {
      return le(n, i);
    }),
    previousTouches: e.map(function(n) {
      return le(n, i);
    }),
    sigmaDefaultPrevented: !1,
    preventSigmaDefault: function() {
      t.sigmaDefaultPrevented = !0;
    },
    original: r
  };
  return t;
}
function Un(r) {
  if (typeof r.deltaY < "u") return r.deltaY * -3 / 360;
  if (typeof r.detail < "u") return r.detail / -9;
  throw new Error("Captor: could not extract delta from event.");
}
var Bn = /* @__PURE__ */ (function(r) {
  function e(i, t) {
    var n;
    return Q(this, e), n = ae(this, e), n.container = i, n.renderer = t, n;
  }
  return he(e, r), ee(e);
})(hi), Fo = ["doubleClickTimeout", "doubleClickZoomingDuration", "doubleClickZoomingRatio", "dragTimeout", "draggedEventsTolerance", "inertiaDuration", "inertiaRatio", "zoomDuration", "zoomingRatio"], Io = Fo.reduce(function(r, e) {
  return $($({}, r), {}, C({}, e, di[e]));
}, {}), Oo = /* @__PURE__ */ (function(r) {
  function e(i, t) {
    var n;
    return Q(this, e), n = ae(this, e, [i, t]), C(n, "enabled", !0), C(n, "draggedEvents", 0), C(n, "downStartTime", null), C(n, "lastMouseX", null), C(n, "lastMouseY", null), C(n, "isMouseDown", !1), C(n, "isMoving", !1), C(n, "movingTimeout", null), C(n, "startCameraState", null), C(n, "clicks", 0), C(n, "doubleClickTimeout", null), C(n, "currentWheelDirection", 0), C(n, "settings", Io), n.handleClick = n.handleClick.bind(n), n.handleRightClick = n.handleRightClick.bind(n), n.handleDown = n.handleDown.bind(n), n.handleUp = n.handleUp.bind(n), n.handleMove = n.handleMove.bind(n), n.handleWheel = n.handleWheel.bind(n), n.handleLeave = n.handleLeave.bind(n), n.handleEnter = n.handleEnter.bind(n), i.addEventListener("click", n.handleClick, {
      capture: !1
    }), i.addEventListener("contextmenu", n.handleRightClick, {
      capture: !1
    }), i.addEventListener("mousedown", n.handleDown, {
      capture: !1
    }), i.addEventListener("wheel", n.handleWheel, {
      capture: !1
    }), i.addEventListener("mouseleave", n.handleLeave, {
      capture: !1
    }), i.addEventListener("mouseenter", n.handleEnter, {
      capture: !1
    }), document.addEventListener("mousemove", n.handleMove, {
      capture: !1
    }), document.addEventListener("mouseup", n.handleUp, {
      capture: !1
    }), n;
  }
  return he(e, r), ee(e, [{
    key: "kill",
    value: function() {
      var t = this.container;
      t.removeEventListener("click", this.handleClick), t.removeEventListener("contextmenu", this.handleRightClick), t.removeEventListener("mousedown", this.handleDown), t.removeEventListener("wheel", this.handleWheel), t.removeEventListener("mouseleave", this.handleLeave), t.removeEventListener("mouseenter", this.handleEnter), document.removeEventListener("mousemove", this.handleMove), document.removeEventListener("mouseup", this.handleUp);
    }
  }, {
    key: "handleClick",
    value: function(t) {
      var n = this;
      if (this.enabled) {
        if (this.clicks++, this.clicks === 2)
          return this.clicks = 0, typeof this.doubleClickTimeout == "number" && (clearTimeout(this.doubleClickTimeout), this.doubleClickTimeout = null), this.handleDoubleClick(t);
        setTimeout(function() {
          n.clicks = 0, n.doubleClickTimeout = null;
        }, this.settings.doubleClickTimeout), this.draggedEvents < this.settings.draggedEventsTolerance && this.emit("click", ge(t, this.container));
      }
    }
  }, {
    key: "handleRightClick",
    value: function(t) {
      this.enabled && this.emit("rightClick", ge(t, this.container));
    }
  }, {
    key: "handleDoubleClick",
    value: function(t) {
      if (this.enabled) {
        t.preventDefault(), t.stopPropagation();
        var n = ge(t, this.container);
        if (this.emit("doubleClick", n), !n.sigmaDefaultPrevented) {
          var s = this.renderer.getCamera(), o = s.getBoundedRatio(s.getState().ratio / this.settings.doubleClickZoomingRatio);
          s.animate(this.renderer.getViewportZoomedState(le(t, this.container), o), {
            easing: "quadraticInOut",
            duration: this.settings.doubleClickZoomingDuration
          });
        }
      }
    }
  }, {
    key: "handleDown",
    value: function(t) {
      if (this.enabled) {
        if (t.button === 0) {
          this.startCameraState = this.renderer.getCamera().getState();
          var n = le(t, this.container), s = n.x, o = n.y;
          this.lastMouseX = s, this.lastMouseY = o, this.draggedEvents = 0, this.downStartTime = Date.now(), this.isMouseDown = !0;
        }
        this.emit("mousedown", ge(t, this.container));
      }
    }
  }, {
    key: "handleUp",
    value: function(t) {
      var n = this;
      if (!(!this.enabled || !this.isMouseDown)) {
        var s = this.renderer.getCamera();
        this.isMouseDown = !1, typeof this.movingTimeout == "number" && (clearTimeout(this.movingTimeout), this.movingTimeout = null);
        var o = le(t, this.container), a = o.x, h = o.y, d = s.getState(), u = s.getPreviousState() || {
          x: 0,
          y: 0
        };
        this.isMoving ? s.animate({
          x: d.x + this.settings.inertiaRatio * (d.x - u.x),
          y: d.y + this.settings.inertiaRatio * (d.y - u.y)
        }, {
          duration: this.settings.inertiaDuration,
          easing: "quadraticOut"
        }) : (this.lastMouseX !== a || this.lastMouseY !== h) && s.setState({
          x: d.x,
          y: d.y
        }), this.isMoving = !1, setTimeout(function() {
          var l = n.draggedEvents > 0;
          n.draggedEvents = 0, l && n.renderer.getSetting("hideEdgesOnMove") && n.renderer.refresh();
        }, 0), this.emit("mouseup", ge(t, this.container));
      }
    }
  }, {
    key: "handleMove",
    value: function(t) {
      var n = this;
      if (this.enabled) {
        var s = ge(t, this.container);
        if (this.emit("mousemovebody", s), (t.target === this.container || t.composedPath()[0] === this.container) && this.emit("mousemove", s), !s.sigmaDefaultPrevented && this.isMouseDown) {
          this.isMoving = !0, this.draggedEvents++, typeof this.movingTimeout == "number" && clearTimeout(this.movingTimeout), this.movingTimeout = window.setTimeout(function() {
            n.movingTimeout = null, n.isMoving = !1;
          }, this.settings.dragTimeout);
          var o = this.renderer.getCamera(), a = le(t, this.container), h = a.x, d = a.y, u = this.renderer.viewportToFramedGraph({
            x: this.lastMouseX,
            y: this.lastMouseY
          }), l = this.renderer.viewportToFramedGraph({
            x: h,
            y: d
          }), c = u.x - l.x, f = u.y - l.y, b = o.getState(), E = b.x + c, x = b.y + f;
          o.setState({
            x: E,
            y: x
          }), this.lastMouseX = h, this.lastMouseY = d, t.preventDefault(), t.stopPropagation();
        }
      }
    }
  }, {
    key: "handleLeave",
    value: function(t) {
      this.emit("mouseleave", ge(t, this.container));
    }
  }, {
    key: "handleEnter",
    value: function(t) {
      this.emit("mouseenter", ge(t, this.container));
    }
  }, {
    key: "handleWheel",
    value: function(t) {
      var n = this, s = this.renderer.getCamera();
      if (!(!this.enabled || !s.enabledZooming)) {
        var o = Un(t);
        if (o) {
          var a = Po(t, this.container);
          if (this.emit("wheel", a), a.sigmaDefaultPrevented) {
            t.preventDefault(), t.stopPropagation();
            return;
          }
          var h = s.getState().ratio, d = o > 0 ? 1 / this.settings.zoomingRatio : this.settings.zoomingRatio, u = s.getBoundedRatio(h * d), l = o > 0 ? 1 : -1, c = Date.now();
          h !== u && (t.preventDefault(), t.stopPropagation(), !(this.currentWheelDirection === l && this.lastWheelTriggerTime && c - this.lastWheelTriggerTime < this.settings.zoomDuration / 5) && (s.animate(this.renderer.getViewportZoomedState(le(t, this.container), u), {
            easing: "quadraticOut",
            duration: this.settings.zoomDuration
          }, function() {
            n.currentWheelDirection = 0;
          }), this.currentWheelDirection = l, this.lastWheelTriggerTime = c));
        }
      }
    }
  }, {
    key: "setSettings",
    value: function(t) {
      this.settings = t;
    }
  }]);
})(Bn), zo = ["dragTimeout", "inertiaDuration", "inertiaRatio", "doubleClickTimeout", "doubleClickZoomingRatio", "doubleClickZoomingDuration", "tapMoveTolerance"], Mo = zo.reduce(function(r, e) {
  return $($({}, r), {}, C({}, e, di[e]));
}, {}), Uo = /* @__PURE__ */ (function(r) {
  function e(i, t) {
    var n;
    return Q(this, e), n = ae(this, e, [i, t]), C(n, "enabled", !0), C(n, "isMoving", !1), C(n, "hasMoved", !1), C(n, "touchMode", 0), C(n, "startTouchesPositions", []), C(n, "lastTouches", []), C(n, "lastTap", null), C(n, "settings", Mo), n.handleStart = n.handleStart.bind(n), n.handleLeave = n.handleLeave.bind(n), n.handleMove = n.handleMove.bind(n), i.addEventListener("touchstart", n.handleStart, {
      capture: !1
    }), i.addEventListener("touchcancel", n.handleLeave, {
      capture: !1
    }), document.addEventListener("touchend", n.handleLeave, {
      capture: !1,
      passive: !1
    }), document.addEventListener("touchmove", n.handleMove, {
      capture: !1,
      passive: !1
    }), n;
  }
  return he(e, r), ee(e, [{
    key: "kill",
    value: function() {
      var t = this.container;
      t.removeEventListener("touchstart", this.handleStart), t.removeEventListener("touchcancel", this.handleLeave), document.removeEventListener("touchend", this.handleLeave), document.removeEventListener("touchmove", this.handleMove);
    }
  }, {
    key: "getDimensions",
    value: function() {
      return {
        width: this.container.offsetWidth,
        height: this.container.offsetHeight
      };
    }
  }, {
    key: "handleStart",
    value: function(t) {
      var n = this;
      if (this.enabled) {
        t.preventDefault();
        var s = wt(t.touches);
        if (this.touchMode = s.length, this.startCameraState = this.renderer.getCamera().getState(), this.startTouchesPositions = s.map(function(f) {
          return le(f, n.container);
        }), this.touchMode === 2) {
          var o = Fe(this.startTouchesPositions, 2), a = o[0], h = a.x, d = a.y, u = o[1], l = u.x, c = u.y;
          this.startTouchesAngle = Math.atan2(c - d, l - h), this.startTouchesDistance = Math.sqrt(Math.pow(l - h, 2) + Math.pow(c - d, 2));
        }
        this.emit("touchdown", Ze(t, this.lastTouches, this.container)), this.lastTouches = s, this.lastTouchesPositions = this.startTouchesPositions;
      }
    }
  }, {
    key: "handleLeave",
    value: function(t) {
      if (!(!this.enabled || !this.startTouchesPositions.length)) {
        switch (t.cancelable && t.preventDefault(), this.movingTimeout && (this.isMoving = !1, clearTimeout(this.movingTimeout)), this.touchMode) {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          case 2:
            if (t.touches.length === 1) {
              this.handleStart(t), t.preventDefault();
              break;
            }
          /* falls through */
          case 1:
            if (this.isMoving) {
              var n = this.renderer.getCamera(), s = n.getState(), o = n.getPreviousState() || {
                x: 0,
                y: 0
              };
              n.animate({
                x: s.x + this.settings.inertiaRatio * (s.x - o.x),
                y: s.y + this.settings.inertiaRatio * (s.y - o.y)
              }, {
                duration: this.settings.inertiaDuration,
                easing: "quadraticOut"
              });
            }
            this.hasMoved = !1, this.isMoving = !1, this.touchMode = 0;
            break;
        }
        if (this.emit("touchup", Ze(t, this.lastTouches, this.container)), !t.touches.length) {
          var a = le(this.lastTouches[0], this.container), h = this.startTouchesPositions[0], d = Math.pow(a.x - h.x, 2) + Math.pow(a.y - h.y, 2);
          if (!t.touches.length && d < Math.pow(this.settings.tapMoveTolerance, 2))
            if (this.lastTap && Date.now() - this.lastTap.time < this.settings.doubleClickTimeout) {
              var u = Ze(t, this.lastTouches, this.container);
              if (this.emit("doubletap", u), this.lastTap = null, !u.sigmaDefaultPrevented) {
                var l = this.renderer.getCamera(), c = l.getBoundedRatio(l.getState().ratio / this.settings.doubleClickZoomingRatio);
                l.animate(this.renderer.getViewportZoomedState(a, c), {
                  easing: "quadraticInOut",
                  duration: this.settings.doubleClickZoomingDuration
                });
              }
            } else {
              var f = Ze(t, this.lastTouches, this.container);
              this.emit("tap", f), this.lastTap = {
                time: Date.now(),
                position: f.touches[0] || f.previousTouches[0]
              };
            }
        }
        this.lastTouches = wt(t.touches), this.startTouchesPositions = [];
      }
    }
  }, {
    key: "handleMove",
    value: function(t) {
      var n = this;
      if (!(!this.enabled || !this.startTouchesPositions.length)) {
        t.preventDefault();
        var s = wt(t.touches), o = s.map(function(ie) {
          return le(ie, n.container);
        }), a = this.lastTouches;
        this.lastTouches = s, this.lastTouchesPositions = o;
        var h = Ze(t, a, this.container);
        if (this.emit("touchmove", h), !h.sigmaDefaultPrevented && (this.hasMoved || (this.hasMoved = o.some(function(ie, q) {
          var P = n.startTouchesPositions[q];
          return P && (ie.x !== P.x || ie.y !== P.y);
        })), !!this.hasMoved)) {
          this.isMoving = !0, this.movingTimeout && clearTimeout(this.movingTimeout), this.movingTimeout = window.setTimeout(function() {
            n.isMoving = !1;
          }, this.settings.dragTimeout);
          var d = this.renderer.getCamera(), u = this.startCameraState, l = this.renderer.getSetting("stagePadding");
          switch (this.touchMode) {
            case 1: {
              var c = this.renderer.viewportToFramedGraph((this.startTouchesPositions || [])[0]), f = c.x, b = c.y, E = this.renderer.viewportToFramedGraph(o[0]), x = E.x, g = E.y;
              d.setState({
                x: u.x + f - x,
                y: u.y + b - g
              });
              break;
            }
            case 2: {
              var m = {
                x: 0.5,
                y: 0.5,
                angle: 0,
                ratio: 1
              }, _ = o[0], v = _.x, w = _.y, A = o[1], T = A.x, L = A.y, G = Math.atan2(L - w, T - v) - this.startTouchesAngle, N = Math.hypot(L - w, T - v) / this.startTouchesDistance, j = d.getBoundedRatio(u.ratio / N);
              m.ratio = j, m.angle = u.angle + G;
              var z = this.getDimensions(), p = this.renderer.viewportToFramedGraph((this.startTouchesPositions || [])[0], {
                cameraState: u
              }), Y = Math.min(z.width, z.height) - 2 * l, te = Y / z.width, k = Y / z.height, y = j / Y, M = v - Y / 2 / te, H = w - Y / 2 / k, K = [M * Math.cos(-m.angle) - H * Math.sin(-m.angle), H * Math.cos(-m.angle) + M * Math.sin(-m.angle)];
              M = K[0], H = K[1], m.x = p.x - M * y, m.y = p.y + H * y, d.setState(m);
              break;
            }
          }
        }
      }
    }
  }, {
    key: "setSettings",
    value: function(t) {
      this.settings = t;
    }
  }]);
})(Bn);
function Bo(r) {
  if (Array.isArray(r)) return qt(r);
}
function Ho(r) {
  if (typeof Symbol < "u" && r[Symbol.iterator] != null || r["@@iterator"] != null) return Array.from(r);
}
function Wo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Xi(r) {
  return Bo(r) || Ho(r) || xn(r) || Wo();
}
function jo(r, e) {
  if (r == null) return {};
  var i = {};
  for (var t in r) if ({}.hasOwnProperty.call(r, t)) {
    if (e.indexOf(t) !== -1) continue;
    i[t] = r[t];
  }
  return i;
}
function Wt(r, e) {
  if (r == null) return {};
  var i, t, n = jo(r, e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(r);
    for (t = 0; t < s.length; t++) i = s[t], e.indexOf(i) === -1 && {}.propertyIsEnumerable.call(r, i) && (n[i] = r[i]);
  }
  return n;
}
var Zi = /* @__PURE__ */ (function() {
  function r(e, i) {
    Q(this, r), this.key = e, this.size = i;
  }
  return ee(r, null, [{
    key: "compare",
    value: function(i, t) {
      return i.size > t.size ? -1 : i.size < t.size || i.key > t.key ? 1 : -1;
    }
  }]);
})(), Ki = /* @__PURE__ */ (function() {
  function r() {
    Q(this, r), C(this, "width", 0), C(this, "height", 0), C(this, "cellSize", 0), C(this, "columns", 0), C(this, "rows", 0), C(this, "cells", {});
  }
  return ee(r, [{
    key: "resizeAndClear",
    value: function(i, t) {
      this.width = i.width, this.height = i.height, this.cellSize = t, this.columns = Math.ceil(i.width / t), this.rows = Math.ceil(i.height / t), this.cells = {};
    }
  }, {
    key: "getIndex",
    value: function(i) {
      var t = Math.floor(i.x / this.cellSize), n = Math.floor(i.y / this.cellSize);
      return n * this.columns + t;
    }
  }, {
    key: "add",
    value: function(i, t, n) {
      var s = new Zi(i, t), o = this.getIndex(n), a = this.cells[o];
      a || (a = [], this.cells[o] = a), a.push(s);
    }
  }, {
    key: "organize",
    value: function() {
      for (var i in this.cells) {
        var t = this.cells[i];
        t.sort(Zi.compare);
      }
    }
  }, {
    key: "getLabelsToDisplay",
    value: function(i, t) {
      var n = this.cellSize * this.cellSize, s = n / i / i, o = s * t / n, a = Math.ceil(o), h = [];
      for (var d in this.cells)
        for (var u = this.cells[d], l = 0; l < Math.min(a, u.length); l++)
          h.push(u[l].key);
      return h;
    }
  }]);
})();
function Vo(r) {
  var e = r.graph, i = r.hoveredNode, t = r.highlightedNodes, n = r.displayedNodeLabels, s = [];
  return e.forEachEdge(function(o, a, h, d) {
    (h === i || d === i || t.has(h) || t.has(d) || n.has(h) && n.has(d)) && s.push(o);
  }), s;
}
var Ji = 150, Qi = 50, pe = Object.prototype.hasOwnProperty;
function Yo(r, e, i) {
  if (!pe.call(i, "x") || !pe.call(i, "y")) throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(e, '". All your nodes must have a number "x" and "y". Maybe your forgot to apply a layout or your "nodeReducer" is not returning the correct data?'));
  return i.color || (i.color = r.defaultNodeColor), !i.label && i.label !== "" && (i.label = null), i.label !== void 0 && i.label !== null ? i.label = "" + i.label : i.label = null, i.size || (i.size = 2), pe.call(i, "hidden") || (i.hidden = !1), pe.call(i, "highlighted") || (i.highlighted = !1), pe.call(i, "forceLabel") || (i.forceLabel = !1), (!i.type || i.type === "") && (i.type = r.defaultNodeType), i.zIndex || (i.zIndex = 0), i;
}
function qo(r, e, i) {
  return i.color || (i.color = r.defaultEdgeColor), i.label || (i.label = ""), i.size || (i.size = 0.5), pe.call(i, "hidden") || (i.hidden = !1), pe.call(i, "forceLabel") || (i.forceLabel = !1), (!i.type || i.type === "") && (i.type = r.defaultEdgeType), i.zIndex || (i.zIndex = 0), i;
}
var Xo = /* @__PURE__ */ (function(r) {
  function e(i, t) {
    var n, s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    if (Q(this, e), n = ae(this, e), C(n, "elements", {}), C(n, "canvasContexts", {}), C(n, "webGLContexts", {}), C(n, "pickingLayers", /* @__PURE__ */ new Set()), C(n, "textures", {}), C(n, "frameBuffers", {}), C(n, "activeListeners", {}), C(n, "labelGrid", new Ki()), C(n, "nodeDataCache", {}), C(n, "edgeDataCache", {}), C(n, "nodeProgramIndex", {}), C(n, "edgeProgramIndex", {}), C(n, "nodesWithForcedLabels", /* @__PURE__ */ new Set()), C(n, "edgesWithForcedLabels", /* @__PURE__ */ new Set()), C(n, "nodeExtent", {
      x: [0, 1],
      y: [0, 1]
    }), C(n, "nodeZExtent", [1 / 0, -1 / 0]), C(n, "edgeZExtent", [1 / 0, -1 / 0]), C(n, "matrix", ue()), C(n, "invMatrix", ue()), C(n, "correctionRatio", 1), C(n, "customBBox", null), C(n, "normalizationFunction", Vi({
      x: [0, 1],
      y: [0, 1]
    })), C(n, "graphToViewportRatio", 1), C(n, "itemIDsIndex", {}), C(n, "nodeIndices", {}), C(n, "edgeIndices", {}), C(n, "width", 0), C(n, "height", 0), C(n, "pixelRatio", Wi()), C(n, "pickingDownSizingRatio", 2 * n.pixelRatio), C(n, "displayedNodeLabels", /* @__PURE__ */ new Set()), C(n, "displayedEdgeLabels", /* @__PURE__ */ new Set()), C(n, "highlightedNodes", /* @__PURE__ */ new Set()), C(n, "hoveredNode", null), C(n, "hoveredEdge", null), C(n, "renderFrame", null), C(n, "renderHighlightedNodesFrame", null), C(n, "needToProcess", !1), C(n, "checkEdgesEventsFrame", null), C(n, "nodePrograms", {}), C(n, "nodeHoverPrograms", {}), C(n, "edgePrograms", {}), n.settings = $o(s), Ht(n.settings), Ro(i), !(t instanceof HTMLElement)) throw new Error("Sigma: container should be an html element.");
    n.graph = i, n.container = t, n.createWebGLContext("edges", {
      picking: s.enableEdgeEvents
    }), n.createCanvasContext("edgeLabels"), n.createWebGLContext("nodes", {
      picking: !0
    }), n.createCanvasContext("labels"), n.createCanvasContext("hovers"), n.createWebGLContext("hoverNodes"), n.createCanvasContext("mouse", {
      style: {
        touchAction: "none",
        userSelect: "none"
      }
    }), n.resize();
    for (var o in n.settings.nodeProgramClasses)
      n.registerNodeProgram(o, n.settings.nodeProgramClasses[o], n.settings.nodeHoverProgramClasses[o]);
    for (var a in n.settings.edgeProgramClasses)
      n.registerEdgeProgram(a, n.settings.edgeProgramClasses[a]);
    return n.camera = new qi(), n.bindCameraHandlers(), n.mouseCaptor = new Oo(n.elements.mouse, n), n.mouseCaptor.setSettings(n.settings), n.touchCaptor = new Uo(n.elements.mouse, n), n.touchCaptor.setSettings(n.settings), n.bindEventHandlers(), n.bindGraphHandlers(), n.handleSettingsUpdate(), n.refresh(), n;
  }
  return he(e, r), ee(e, [{
    key: "registerNodeProgram",
    value: function(t, n, s) {
      return this.nodePrograms[t] && this.nodePrograms[t].kill(), this.nodeHoverPrograms[t] && this.nodeHoverPrograms[t].kill(), this.nodePrograms[t] = new n(this.webGLContexts.nodes, this.frameBuffers.nodes, this), this.nodeHoverPrograms[t] = new (s || n)(this.webGLContexts.hoverNodes, null, this), this;
    }
    /**
     * Internal function used to register an edge program
     *
     * @param  {string}          key              - The program's key, matching the related edges "type" values.
     * @param  {EdgeProgramType} EdgeProgramClass - An edges program class.
     * @return {Sigma}
     */
  }, {
    key: "registerEdgeProgram",
    value: function(t, n) {
      return this.edgePrograms[t] && this.edgePrograms[t].kill(), this.edgePrograms[t] = new n(this.webGLContexts.edges, this.frameBuffers.edges, this), this;
    }
    /**
     * Internal function used to unregister a node program
     *
     * @param  {string} key - The program's key, matching the related nodes "type" values.
     * @return {Sigma}
     */
  }, {
    key: "unregisterNodeProgram",
    value: function(t) {
      if (this.nodePrograms[t]) {
        var n = this.nodePrograms, s = n[t], o = Wt(n, [t].map(Qe));
        s.kill(), this.nodePrograms = o;
      }
      if (this.nodeHoverPrograms[t]) {
        var a = this.nodeHoverPrograms, h = a[t], d = Wt(a, [t].map(Qe));
        h.kill(), this.nodePrograms = d;
      }
      return this;
    }
    /**
     * Internal function used to unregister an edge program
     *
     * @param  {string} key - The program's key, matching the related edges "type" values.
     * @return {Sigma}
     */
  }, {
    key: "unregisterEdgeProgram",
    value: function(t) {
      if (this.edgePrograms[t]) {
        var n = this.edgePrograms, s = n[t], o = Wt(n, [t].map(Qe));
        s.kill(), this.edgePrograms = o;
      }
      return this;
    }
    /**
     * Method (re)binding WebGL texture (for picking).
     *
     * @return {Sigma}
     */
  }, {
    key: "resetWebGLTexture",
    value: function(t) {
      var n = this.webGLContexts[t], s = this.frameBuffers[t], o = this.textures[t];
      o && n.deleteTexture(o);
      var a = n.createTexture();
      return n.bindFramebuffer(n.FRAMEBUFFER, s), n.bindTexture(n.TEXTURE_2D, a), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, this.width, this.height, 0, n.RGBA, n.UNSIGNED_BYTE, null), n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, a, 0), this.textures[t] = a, this;
    }
    /**
     * Method binding camera handlers.
     *
     * @return {Sigma}
     */
  }, {
    key: "bindCameraHandlers",
    value: function() {
      var t = this;
      return this.activeListeners.camera = function() {
        t.scheduleRender();
      }, this.camera.on("updated", this.activeListeners.camera), this;
    }
    /**
     * Method unbinding camera handlers.
     *
     * @return {Sigma}
     */
  }, {
    key: "unbindCameraHandlers",
    value: function() {
      return this.camera.removeListener("updated", this.activeListeners.camera), this;
    }
    /**
     * Method that returns the closest node to a given position.
     */
  }, {
    key: "getNodeAtPosition",
    value: function(t) {
      var n = t.x, s = t.y, o = Pi(this.webGLContexts.nodes, this.frameBuffers.nodes, n, s, this.pixelRatio, this.pickingDownSizingRatio), a = $i.apply(void 0, Xi(o)), h = this.itemIDsIndex[a];
      return h && h.type === "node" ? h.id : null;
    }
    /**
     * Method binding event handlers.
     *
     * @return {Sigma}
     */
  }, {
    key: "bindEventHandlers",
    value: function() {
      var t = this;
      this.activeListeners.handleResize = function() {
        t.scheduleRefresh();
      }, window.addEventListener("resize", this.activeListeners.handleResize), this.activeListeners.handleMove = function(s) {
        var o = Xe(s), a = {
          event: o,
          preventSigmaDefault: function() {
            o.preventSigmaDefault();
          }
        }, h = t.getNodeAtPosition(o);
        if (h && t.hoveredNode !== h && !t.nodeDataCache[h].hidden) {
          t.hoveredNode && t.emit("leaveNode", $($({}, a), {}, {
            node: t.hoveredNode
          })), t.hoveredNode = h, t.emit("enterNode", $($({}, a), {}, {
            node: h
          })), t.scheduleHighlightedNodesRender();
          return;
        }
        if (t.hoveredNode && t.getNodeAtPosition(o) !== t.hoveredNode) {
          var d = t.hoveredNode;
          t.hoveredNode = null, t.emit("leaveNode", $($({}, a), {}, {
            node: d
          })), t.scheduleHighlightedNodesRender();
          return;
        }
        if (t.settings.enableEdgeEvents) {
          var u = t.hoveredNode ? null : t.getEdgeAtPoint(a.event.x, a.event.y);
          u !== t.hoveredEdge && (t.hoveredEdge && t.emit("leaveEdge", $($({}, a), {}, {
            edge: t.hoveredEdge
          })), u && t.emit("enterEdge", $($({}, a), {}, {
            edge: u
          })), t.hoveredEdge = u);
        }
      }, this.activeListeners.handleMoveBody = function(s) {
        var o = Xe(s);
        t.emit("moveBody", {
          event: o,
          preventSigmaDefault: function() {
            o.preventSigmaDefault();
          }
        });
      }, this.activeListeners.handleLeave = function(s) {
        var o = Xe(s), a = {
          event: o,
          preventSigmaDefault: function() {
            o.preventSigmaDefault();
          }
        };
        t.hoveredNode && (t.emit("leaveNode", $($({}, a), {}, {
          node: t.hoveredNode
        })), t.scheduleHighlightedNodesRender()), t.settings.enableEdgeEvents && t.hoveredEdge && (t.emit("leaveEdge", $($({}, a), {}, {
          edge: t.hoveredEdge
        })), t.scheduleHighlightedNodesRender()), t.emit("leaveStage", $({}, a));
      }, this.activeListeners.handleEnter = function(s) {
        var o = Xe(s), a = {
          event: o,
          preventSigmaDefault: function() {
            o.preventSigmaDefault();
          }
        };
        t.emit("enterStage", $({}, a));
      };
      var n = function(o) {
        return function(a) {
          var h = Xe(a), d = {
            event: h,
            preventSigmaDefault: function() {
              h.preventSigmaDefault();
            }
          }, u = t.getNodeAtPosition(h);
          if (u) return t.emit("".concat(o, "Node"), $($({}, d), {}, {
            node: u
          }));
          if (t.settings.enableEdgeEvents) {
            var l = t.getEdgeAtPoint(h.x, h.y);
            if (l) return t.emit("".concat(o, "Edge"), $($({}, d), {}, {
              edge: l
            }));
          }
          return t.emit("".concat(o, "Stage"), d);
        };
      };
      return this.activeListeners.handleClick = n("click"), this.activeListeners.handleRightClick = n("rightClick"), this.activeListeners.handleDoubleClick = n("doubleClick"), this.activeListeners.handleWheel = n("wheel"), this.activeListeners.handleDown = n("down"), this.activeListeners.handleUp = n("up"), this.mouseCaptor.on("mousemove", this.activeListeners.handleMove), this.mouseCaptor.on("mousemovebody", this.activeListeners.handleMoveBody), this.mouseCaptor.on("click", this.activeListeners.handleClick), this.mouseCaptor.on("rightClick", this.activeListeners.handleRightClick), this.mouseCaptor.on("doubleClick", this.activeListeners.handleDoubleClick), this.mouseCaptor.on("wheel", this.activeListeners.handleWheel), this.mouseCaptor.on("mousedown", this.activeListeners.handleDown), this.mouseCaptor.on("mouseup", this.activeListeners.handleUp), this.mouseCaptor.on("mouseleave", this.activeListeners.handleLeave), this.mouseCaptor.on("mouseenter", this.activeListeners.handleEnter), this.touchCaptor.on("touchdown", this.activeListeners.handleDown), this.touchCaptor.on("touchdown", this.activeListeners.handleMove), this.touchCaptor.on("touchup", this.activeListeners.handleUp), this.touchCaptor.on("touchmove", this.activeListeners.handleMove), this.touchCaptor.on("tap", this.activeListeners.handleClick), this.touchCaptor.on("doubletap", this.activeListeners.handleDoubleClick), this.touchCaptor.on("touchmove", this.activeListeners.handleMoveBody), this;
    }
    /**
     * Method binding graph handlers
     *
     * @return {Sigma}
     */
  }, {
    key: "bindGraphHandlers",
    value: function() {
      var t = this, n = this.graph, s = /* @__PURE__ */ new Set(["x", "y", "zIndex", "type"]);
      return this.activeListeners.eachNodeAttributesUpdatedGraphUpdate = function(o) {
        var a, h = (a = o.hints) === null || a === void 0 ? void 0 : a.attributes;
        t.graph.forEachNode(function(u) {
          return t.updateNode(u);
        });
        var d = !h || h.some(function(u) {
          return s.has(u);
        });
        t.refresh({
          partialGraph: {
            nodes: n.nodes()
          },
          skipIndexation: !d,
          schedule: !0
        });
      }, this.activeListeners.eachEdgeAttributesUpdatedGraphUpdate = function(o) {
        var a, h = (a = o.hints) === null || a === void 0 ? void 0 : a.attributes;
        t.graph.forEachEdge(function(u) {
          return t.updateEdge(u);
        });
        var d = h && ["zIndex", "type"].some(function(u) {
          return h?.includes(u);
        });
        t.refresh({
          partialGraph: {
            edges: n.edges()
          },
          skipIndexation: !d,
          schedule: !0
        });
      }, this.activeListeners.addNodeGraphUpdate = function(o) {
        var a = o.key;
        t.addNode(a), t.refresh({
          partialGraph: {
            nodes: [a]
          },
          skipIndexation: !1,
          schedule: !0
        });
      }, this.activeListeners.updateNodeGraphUpdate = function(o) {
        var a = o.key;
        t.refresh({
          partialGraph: {
            nodes: [a]
          },
          skipIndexation: !1,
          schedule: !0
        });
      }, this.activeListeners.dropNodeGraphUpdate = function(o) {
        var a = o.key;
        t.removeNode(a), t.refresh({
          schedule: !0
        });
      }, this.activeListeners.addEdgeGraphUpdate = function(o) {
        var a = o.key;
        t.addEdge(a), t.refresh({
          partialGraph: {
            edges: [a]
          },
          schedule: !0
        });
      }, this.activeListeners.updateEdgeGraphUpdate = function(o) {
        var a = o.key;
        t.refresh({
          partialGraph: {
            edges: [a]
          },
          skipIndexation: !1,
          schedule: !0
        });
      }, this.activeListeners.dropEdgeGraphUpdate = function(o) {
        var a = o.key;
        t.removeEdge(a), t.refresh({
          schedule: !0
        });
      }, this.activeListeners.clearEdgesGraphUpdate = function() {
        t.clearEdgeState(), t.clearEdgeIndices(), t.refresh({
          schedule: !0
        });
      }, this.activeListeners.clearGraphUpdate = function() {
        t.clearEdgeState(), t.clearNodeState(), t.clearEdgeIndices(), t.clearNodeIndices(), t.refresh({
          schedule: !0
        });
      }, n.on("nodeAdded", this.activeListeners.addNodeGraphUpdate), n.on("nodeDropped", this.activeListeners.dropNodeGraphUpdate), n.on("nodeAttributesUpdated", this.activeListeners.updateNodeGraphUpdate), n.on("eachNodeAttributesUpdated", this.activeListeners.eachNodeAttributesUpdatedGraphUpdate), n.on("edgeAdded", this.activeListeners.addEdgeGraphUpdate), n.on("edgeDropped", this.activeListeners.dropEdgeGraphUpdate), n.on("edgeAttributesUpdated", this.activeListeners.updateEdgeGraphUpdate), n.on("eachEdgeAttributesUpdated", this.activeListeners.eachEdgeAttributesUpdatedGraphUpdate), n.on("edgesCleared", this.activeListeners.clearEdgesGraphUpdate), n.on("cleared", this.activeListeners.clearGraphUpdate), this;
    }
    /**
     * Method used to unbind handlers from the graph.
     *
     * @return {undefined}
     */
  }, {
    key: "unbindGraphHandlers",
    value: function() {
      var t = this.graph;
      t.removeListener("nodeAdded", this.activeListeners.addNodeGraphUpdate), t.removeListener("nodeDropped", this.activeListeners.dropNodeGraphUpdate), t.removeListener("nodeAttributesUpdated", this.activeListeners.updateNodeGraphUpdate), t.removeListener("eachNodeAttributesUpdated", this.activeListeners.eachNodeAttributesUpdatedGraphUpdate), t.removeListener("edgeAdded", this.activeListeners.addEdgeGraphUpdate), t.removeListener("edgeDropped", this.activeListeners.dropEdgeGraphUpdate), t.removeListener("edgeAttributesUpdated", this.activeListeners.updateEdgeGraphUpdate), t.removeListener("eachEdgeAttributesUpdated", this.activeListeners.eachEdgeAttributesUpdatedGraphUpdate), t.removeListener("edgesCleared", this.activeListeners.clearEdgesGraphUpdate), t.removeListener("cleared", this.activeListeners.clearGraphUpdate);
    }
    /**
     * Method looking for an edge colliding with a given point at (x, y). Returns
     * the key of the edge if any, or null else.
     */
  }, {
    key: "getEdgeAtPoint",
    value: function(t, n) {
      var s = Pi(this.webGLContexts.edges, this.frameBuffers.edges, t, n, this.pixelRatio, this.pickingDownSizingRatio), o = $i.apply(void 0, Xi(s)), a = this.itemIDsIndex[o];
      return a && a.type === "edge" ? a.id : null;
    }
    /**
     * Method used to process the whole graph's data.
     *  - extent
     *  - normalizationFunction
     *  - compute node's coordinate
     *  - labelgrid
     *  - program data allocation
     * @return {Sigma}
     */
  }, {
    key: "process",
    value: function() {
      var t = this;
      this.emit("beforeProcess");
      var n = this.graph, s = this.settings, o = this.getDimensions();
      if (this.nodeExtent = ko(this.graph), !this.settings.autoRescale) {
        var a = o.width, h = o.height, d = this.nodeExtent, u = d.x, l = d.y;
        this.nodeExtent = {
          x: [(u[0] + u[1]) / 2 - a / 2, (u[0] + u[1]) / 2 + a / 2],
          y: [(l[0] + l[1]) / 2 - h / 2, (l[0] + l[1]) / 2 + h / 2]
        };
      }
      this.normalizationFunction = Vi(this.customBBox || this.nodeExtent);
      var c = new qi(), f = qe(c.getState(), o, this.getGraphDimensions(), this.getStagePadding());
      this.labelGrid.resizeAndClear(o, s.labelGridCellSize);
      for (var b = {}, E = {}, x = {}, g = {}, m = 1, _ = n.nodes(), v = 0, w = _.length; v < w; v++) {
        var A = _[v], T = this.nodeDataCache[A], L = n.getNodeAttributes(A);
        T.x = L.x, T.y = L.y, this.normalizationFunction.applyTo(T), typeof T.label == "string" && !T.hidden && this.labelGrid.add(A, T.size, this.framedGraphToViewport(T, {
          matrix: f
        })), b[T.type] = (b[T.type] || 0) + 1;
      }
      this.labelGrid.organize();
      for (var G in this.nodePrograms) {
        if (!pe.call(this.nodePrograms, G))
          throw new Error('Sigma: could not find a suitable program for node type "'.concat(G, '"!'));
        this.nodePrograms[G].reallocate(b[G] || 0), b[G] = 0;
      }
      this.settings.zIndex && this.nodeZExtent[0] !== this.nodeZExtent[1] && (_ = ji(this.nodeZExtent, function(ne) {
        return t.nodeDataCache[ne].zIndex;
      }, _));
      for (var N = 0, j = _.length; N < j; N++) {
        var z = _[N];
        E[z] = m, g[E[z]] = {
          type: "node",
          id: z
        }, m++;
        var p = this.nodeDataCache[z];
        this.addNodeToProgram(z, E[z], b[p.type]++);
      }
      for (var Y = {}, te = n.edges(), k = 0, y = te.length; k < y; k++) {
        var M = te[k], H = this.edgeDataCache[M];
        Y[H.type] = (Y[H.type] || 0) + 1;
      }
      this.settings.zIndex && this.edgeZExtent[0] !== this.edgeZExtent[1] && (te = ji(this.edgeZExtent, function(ne) {
        return t.edgeDataCache[ne].zIndex;
      }, te));
      for (var K in this.edgePrograms) {
        if (!pe.call(this.edgePrograms, K))
          throw new Error('Sigma: could not find a suitable program for edge type "'.concat(K, '"!'));
        this.edgePrograms[K].reallocate(Y[K] || 0), Y[K] = 0;
      }
      for (var ie = 0, q = te.length; ie < q; ie++) {
        var P = te[ie];
        x[P] = m, g[x[P]] = {
          type: "edge",
          id: P
        }, m++;
        var Me = this.edgeDataCache[P];
        this.addEdgeToProgram(P, x[P], Y[Me.type]++);
      }
      return this.itemIDsIndex = g, this.nodeIndices = E, this.edgeIndices = x, this.emit("afterProcess"), this;
    }
    /**
     * Method that backports potential settings updates where it's needed.
     * @private
     */
  }, {
    key: "handleSettingsUpdate",
    value: function(t) {
      var n = this, s = this.settings;
      if (this.camera.minRatio = s.minCameraRatio, this.camera.maxRatio = s.maxCameraRatio, this.camera.enabledZooming = s.enableCameraZooming, this.camera.enabledPanning = s.enableCameraPanning, this.camera.enabledRotation = s.enableCameraRotation, s.cameraPanBoundaries ? this.camera.clean = function(u) {
        return n.cleanCameraState(u, s.cameraPanBoundaries && Kt(s.cameraPanBoundaries) === "object" ? s.cameraPanBoundaries : {});
      } : this.camera.clean = null, this.camera.setState(this.camera.validateState(this.camera.getState())), t) {
        if (t.edgeProgramClasses !== s.edgeProgramClasses) {
          for (var o in s.edgeProgramClasses)
            s.edgeProgramClasses[o] !== t.edgeProgramClasses[o] && this.registerEdgeProgram(o, s.edgeProgramClasses[o]);
          for (var a in t.edgeProgramClasses)
            s.edgeProgramClasses[a] || this.unregisterEdgeProgram(a);
        }
        if (t.nodeProgramClasses !== s.nodeProgramClasses || t.nodeHoverProgramClasses !== s.nodeHoverProgramClasses) {
          for (var h in s.nodeProgramClasses)
            (s.nodeProgramClasses[h] !== t.nodeProgramClasses[h] || s.nodeHoverProgramClasses[h] !== t.nodeHoverProgramClasses[h]) && this.registerNodeProgram(h, s.nodeProgramClasses[h], s.nodeHoverProgramClasses[h]);
          for (var d in t.nodeProgramClasses)
            s.nodeProgramClasses[d] || this.unregisterNodeProgram(d);
        }
      }
      return this.mouseCaptor.setSettings(this.settings), this.touchCaptor.setSettings(this.settings), this;
    }
  }, {
    key: "cleanCameraState",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, s = n.tolerance, o = s === void 0 ? 0 : s, a = n.boundaries, h = $({}, t), d = a || this.nodeExtent, u = Fe(d.x, 2), l = u[0], c = u[1], f = Fe(d.y, 2), b = f[0], E = f[1], x = [this.graphToViewport({
        x: l,
        y: b
      }, {
        cameraState: t
      }), this.graphToViewport({
        x: c,
        y: b
      }, {
        cameraState: t
      }), this.graphToViewport({
        x: l,
        y: E
      }, {
        cameraState: t
      }), this.graphToViewport({
        x: c,
        y: E
      }, {
        cameraState: t
      })], g = 1 / 0, m = -1 / 0, _ = 1 / 0, v = -1 / 0;
      x.forEach(function(Y) {
        var te = Y.x, k = Y.y;
        g = Math.min(g, te), m = Math.max(m, te), _ = Math.min(_, k), v = Math.max(v, k);
      });
      var w = m - g, A = v - _, T = this.getDimensions(), L = T.width, G = T.height, N = 0, j = 0;
      if (w >= L ? m < L - o ? N = m - (L - o) : g > o && (N = g - o) : m > L + o ? N = m - (L + o) : g < -o && (N = g + o), A >= G ? v < G - o ? j = v - (G - o) : _ > o && (j = _ - o) : v > G + o ? j = v - (G + o) : _ < -o && (j = _ + o), N || j) {
        var z = this.viewportToFramedGraph({
          x: 0,
          y: 0
        }, {
          cameraState: t
        }), p = this.viewportToFramedGraph({
          x: N,
          y: j
        }, {
          cameraState: t
        });
        N = p.x - z.x, j = p.y - z.y, h.x += N, h.y += j;
      }
      return h;
    }
    /**
     * Method used to render labels.
     *
     * @return {Sigma}
     */
  }, {
    key: "renderLabels",
    value: function() {
      if (!this.settings.renderLabels) return this;
      var t = this.camera.getState(), n = this.labelGrid.getLabelsToDisplay(t.ratio, this.settings.labelDensity);
      Yi(n, this.nodesWithForcedLabels), this.displayedNodeLabels = /* @__PURE__ */ new Set();
      for (var s = this.canvasContexts.labels, o = 0, a = n.length; o < a; o++) {
        var h = n[o], d = this.nodeDataCache[h];
        if (!this.displayedNodeLabels.has(h) && !d.hidden) {
          var u = this.framedGraphToViewport(d), l = u.x, c = u.y, f = this.scaleSize(d.size);
          if (!(!d.forceLabel && f < this.settings.labelRenderedSizeThreshold) && !(l < -Ji || l > this.width + Ji || c < -Qi || c > this.height + Qi)) {
            this.displayedNodeLabels.add(h);
            var b = this.settings.defaultDrawNodeLabel, E = this.nodePrograms[d.type], x = E?.drawLabel || b;
            x(s, $($({
              key: h
            }, d), {}, {
              size: f,
              x: l,
              y: c
            }), this.settings);
          }
        }
      }
      return this;
    }
    /**
     * Method used to render edge labels, based on which node labels were
     * rendered.
     *
     * @return {Sigma}
     */
  }, {
    key: "renderEdgeLabels",
    value: function() {
      if (!this.settings.renderEdgeLabels) return this;
      var t = this.canvasContexts.edgeLabels;
      t.clearRect(0, 0, this.width, this.height);
      var n = Vo({
        graph: this.graph,
        hoveredNode: this.hoveredNode,
        displayedNodeLabels: this.displayedNodeLabels,
        highlightedNodes: this.highlightedNodes
      });
      Yi(n, this.edgesWithForcedLabels);
      for (var s = /* @__PURE__ */ new Set(), o = 0, a = n.length; o < a; o++) {
        var h = n[o], d = this.graph.extremities(h), u = this.nodeDataCache[d[0]], l = this.nodeDataCache[d[1]], c = this.edgeDataCache[h];
        if (!s.has(h) && !(c.hidden || u.hidden || l.hidden)) {
          var f = this.settings.defaultDrawEdgeLabel, b = this.edgePrograms[c.type], E = b?.drawLabel || f;
          E(t, $($({
            key: h
          }, c), {}, {
            size: this.scaleSize(c.size)
          }), $($($({
            key: d[0]
          }, u), this.framedGraphToViewport(u)), {}, {
            size: this.scaleSize(u.size)
          }), $($($({
            key: d[1]
          }, l), this.framedGraphToViewport(l)), {}, {
            size: this.scaleSize(l.size)
          }), this.settings), s.add(h);
        }
      }
      return this.displayedEdgeLabels = s, this;
    }
    /**
     * Method used to render the highlighted nodes.
     *
     * @return {Sigma}
     */
  }, {
    key: "renderHighlightedNodes",
    value: function() {
      var t = this, n = this.canvasContexts.hovers;
      n.clearRect(0, 0, this.width, this.height);
      var s = function(f) {
        var b = t.nodeDataCache[f], E = t.framedGraphToViewport(b), x = E.x, g = E.y, m = t.scaleSize(b.size), _ = t.settings.defaultDrawNodeHover, v = t.nodePrograms[b.type], w = v?.drawHover || _;
        w(n, $($({
          key: f
        }, b), {}, {
          size: m,
          x,
          y: g
        }), t.settings);
      }, o = [];
      this.hoveredNode && !this.nodeDataCache[this.hoveredNode].hidden && o.push(this.hoveredNode), this.highlightedNodes.forEach(function(c) {
        c !== t.hoveredNode && o.push(c);
      }), o.forEach(function(c) {
        return s(c);
      });
      var a = {};
      o.forEach(function(c) {
        var f = t.nodeDataCache[c].type;
        a[f] = (a[f] || 0) + 1;
      });
      for (var h in this.nodeHoverPrograms)
        this.nodeHoverPrograms[h].reallocate(a[h] || 0), a[h] = 0;
      o.forEach(function(c) {
        var f = t.nodeDataCache[c];
        t.nodeHoverPrograms[f.type].process(0, a[f.type]++, f);
      }), this.webGLContexts.hoverNodes.clear(this.webGLContexts.hoverNodes.COLOR_BUFFER_BIT);
      var d = this.getRenderParams();
      for (var u in this.nodeHoverPrograms) {
        var l = this.nodeHoverPrograms[u];
        l.render(d);
      }
    }
    /**
     * Method used to schedule a hover render.
     *
     */
  }, {
    key: "scheduleHighlightedNodesRender",
    value: function() {
      var t = this;
      this.renderHighlightedNodesFrame || this.renderFrame || (this.renderHighlightedNodesFrame = requestAnimationFrame(function() {
        t.renderHighlightedNodesFrame = null, t.renderHighlightedNodes(), t.renderEdgeLabels();
      }));
    }
    /**
     * Method used to render.
     *
     * @return {Sigma}
     */
  }, {
    key: "render",
    value: function() {
      var t = this;
      this.emit("beforeRender");
      var n = function() {
        return t.emit("afterRender"), t;
      };
      if (this.renderFrame && (cancelAnimationFrame(this.renderFrame), this.renderFrame = null), this.resize(), this.needToProcess && this.process(), this.needToProcess = !1, this.clear(), this.pickingLayers.forEach(function(x) {
        return t.resetWebGLTexture(x);
      }), !this.graph.order) return n();
      var s = this.mouseCaptor, o = this.camera.isAnimated() || s.isMoving || s.draggedEvents || s.currentWheelDirection, a = this.camera.getState(), h = this.getDimensions(), d = this.getGraphDimensions(), u = this.getStagePadding();
      this.matrix = qe(a, h, d, u), this.invMatrix = qe(a, h, d, u, !0), this.correctionRatio = Co(this.matrix, a, h), this.graphToViewportRatio = this.getGraphToViewportRatio();
      var l = this.getRenderParams();
      for (var c in this.nodePrograms) {
        var f = this.nodePrograms[c];
        f.render(l);
      }
      if (!this.settings.hideEdgesOnMove || !o)
        for (var b in this.edgePrograms) {
          var E = this.edgePrograms[b];
          E.render(l);
        }
      return this.settings.hideLabelsOnMove && o || (this.renderLabels(), this.renderEdgeLabels(), this.renderHighlightedNodes()), n();
    }
    /**
     * Add a node in the internal data structures.
     * @private
     * @param key The node's graphology ID
     */
  }, {
    key: "addNode",
    value: function(t) {
      var n = Object.assign({}, this.graph.getNodeAttributes(t));
      this.settings.nodeReducer && (n = this.settings.nodeReducer(t, n));
      var s = Yo(this.settings, t, n);
      this.nodeDataCache[t] = s, this.nodesWithForcedLabels.delete(t), s.forceLabel && !s.hidden && this.nodesWithForcedLabels.add(t), this.highlightedNodes.delete(t), s.highlighted && !s.hidden && this.highlightedNodes.add(t), this.settings.zIndex && (s.zIndex < this.nodeZExtent[0] && (this.nodeZExtent[0] = s.zIndex), s.zIndex > this.nodeZExtent[1] && (this.nodeZExtent[1] = s.zIndex));
    }
    /**
     * Update a node the internal data structures.
     * @private
     * @param key The node's graphology ID
     */
  }, {
    key: "updateNode",
    value: function(t) {
      this.addNode(t);
      var n = this.nodeDataCache[t];
      this.normalizationFunction.applyTo(n);
    }
    /**
     * Remove a node from the internal data structures.
     * @private
     * @param key The node's graphology ID
     */
  }, {
    key: "removeNode",
    value: function(t) {
      delete this.nodeDataCache[t], delete this.nodeProgramIndex[t], this.highlightedNodes.delete(t), this.hoveredNode === t && (this.hoveredNode = null), this.nodesWithForcedLabels.delete(t);
    }
    /**
     * Add an edge into the internal data structures.
     * @private
     * @param key The edge's graphology ID
     */
  }, {
    key: "addEdge",
    value: function(t) {
      var n = Object.assign({}, this.graph.getEdgeAttributes(t));
      this.settings.edgeReducer && (n = this.settings.edgeReducer(t, n));
      var s = qo(this.settings, t, n);
      this.edgeDataCache[t] = s, this.edgesWithForcedLabels.delete(t), s.forceLabel && !s.hidden && this.edgesWithForcedLabels.add(t), this.settings.zIndex && (s.zIndex < this.edgeZExtent[0] && (this.edgeZExtent[0] = s.zIndex), s.zIndex > this.edgeZExtent[1] && (this.edgeZExtent[1] = s.zIndex));
    }
    /**
     * Update an edge in the internal data structures.
     * @private
     * @param key The edge's graphology ID
     */
  }, {
    key: "updateEdge",
    value: function(t) {
      this.addEdge(t);
    }
    /**
     * Remove an edge from the internal data structures.
     * @private
     * @param key The edge's graphology ID
     */
  }, {
    key: "removeEdge",
    value: function(t) {
      delete this.edgeDataCache[t], delete this.edgeProgramIndex[t], this.hoveredEdge === t && (this.hoveredEdge = null), this.edgesWithForcedLabels.delete(t);
    }
    /**
     * Clear all indices related to nodes.
     * @private
     */
  }, {
    key: "clearNodeIndices",
    value: function() {
      this.labelGrid = new Ki(), this.nodeExtent = {
        x: [0, 1],
        y: [0, 1]
      }, this.nodeDataCache = {}, this.edgeProgramIndex = {}, this.nodesWithForcedLabels = /* @__PURE__ */ new Set(), this.nodeZExtent = [1 / 0, -1 / 0], this.highlightedNodes = /* @__PURE__ */ new Set();
    }
    /**
     * Clear all indices related to edges.
     * @private
     */
  }, {
    key: "clearEdgeIndices",
    value: function() {
      this.edgeDataCache = {}, this.edgeProgramIndex = {}, this.edgesWithForcedLabels = /* @__PURE__ */ new Set(), this.edgeZExtent = [1 / 0, -1 / 0];
    }
    /**
     * Clear all indices.
     * @private
     */
  }, {
    key: "clearIndices",
    value: function() {
      this.clearEdgeIndices(), this.clearNodeIndices();
    }
    /**
     * Clear all graph state related to nodes.
     * @private
     */
  }, {
    key: "clearNodeState",
    value: function() {
      this.displayedNodeLabels = /* @__PURE__ */ new Set(), this.highlightedNodes = /* @__PURE__ */ new Set(), this.hoveredNode = null;
    }
    /**
     * Clear all graph state related to edges.
     * @private
     */
  }, {
    key: "clearEdgeState",
    value: function() {
      this.displayedEdgeLabels = /* @__PURE__ */ new Set(), this.highlightedNodes = /* @__PURE__ */ new Set(), this.hoveredEdge = null;
    }
    /**
     * Clear all graph state.
     * @private
     */
  }, {
    key: "clearState",
    value: function() {
      this.clearEdgeState(), this.clearNodeState();
    }
    /**
     * Add the node data to its program.
     * @private
     * @param node The node's graphology ID
     * @param fingerprint A fingerprint used to identity the node with picking
     * @param position The index where to place the node in the program
     */
  }, {
    key: "addNodeToProgram",
    value: function(t, n, s) {
      var o = this.nodeDataCache[t], a = this.nodePrograms[o.type];
      if (!a) throw new Error('Sigma: could not find a suitable program for node type "'.concat(o.type, '"!'));
      a.process(n, s, o), this.nodeProgramIndex[t] = s;
    }
    /**
     * Add the edge data to its program.
     * @private
     * @param edge The edge's graphology ID
     * @param fingerprint A fingerprint used to identity the edge with picking
     * @param position The index where to place the edge in the program
     */
  }, {
    key: "addEdgeToProgram",
    value: function(t, n, s) {
      var o = this.edgeDataCache[t], a = this.edgePrograms[o.type];
      if (!a) throw new Error('Sigma: could not find a suitable program for edge type "'.concat(o.type, '"!'));
      var h = this.graph.extremities(t), d = this.nodeDataCache[h[0]], u = this.nodeDataCache[h[1]];
      a.process(n, s, d, u, o), this.edgeProgramIndex[t] = s;
    }
    /**---------------------------------------------------------------------------
     * Public API.
     **---------------------------------------------------------------------------
     */
    /**
     * Function used to get the render params.
     *
     * @return {RenderParams}
     */
  }, {
    key: "getRenderParams",
    value: function() {
      return {
        matrix: this.matrix,
        invMatrix: this.invMatrix,
        width: this.width,
        height: this.height,
        pixelRatio: this.pixelRatio,
        zoomRatio: this.camera.ratio,
        cameraAngle: this.camera.angle,
        sizeRatio: 1 / this.scaleSize(),
        correctionRatio: this.correctionRatio,
        downSizingRatio: this.pickingDownSizingRatio,
        minEdgeThickness: this.settings.minEdgeThickness,
        antiAliasingFeather: this.settings.antiAliasingFeather
      };
    }
    /**
     * Function used to retrieve the actual stage padding value.
     *
     * @return {number}
     */
  }, {
    key: "getStagePadding",
    value: function() {
      var t = this.settings, n = t.stagePadding, s = t.autoRescale;
      return s && n || 0;
    }
    /**
     * Function used to create a layer element.
     *
     * @param {string} id - Context's id.
     * @param {string} tag - The HTML tag to use.
     * @param options
     * @return {Sigma}
     */
  }, {
    key: "createLayer",
    value: function(t, n) {
      var s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      if (this.elements[t]) throw new Error('Sigma: a layer named "'.concat(t, '" already exists'));
      var o = Do(n, {
        position: "absolute"
      }, {
        class: "sigma-".concat(t)
      });
      return s.style && Object.assign(o.style, s.style), this.elements[t] = o, "beforeLayer" in s && s.beforeLayer ? this.elements[s.beforeLayer].before(o) : "afterLayer" in s && s.afterLayer ? this.elements[s.afterLayer].after(o) : this.container.appendChild(o), o;
    }
    /**
     * Function used to create a canvas element.
     *
     * @param {string} id - Context's id.
     * @param options
     * @return {Sigma}
     */
  }, {
    key: "createCanvas",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return this.createLayer(t, "canvas", n);
    }
    /**
     * Function used to create a canvas context and add the relevant DOM elements.
     *
     * @param  {string} id - Context's id.
     * @param  options
     * @return {Sigma}
     */
  }, {
    key: "createCanvasContext",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, s = this.createCanvas(t, n), o = {
        preserveDrawingBuffer: !1,
        antialias: !1
      };
      return this.canvasContexts[t] = s.getContext("2d", o), this;
    }
    /**
     * Function used to create a WebGL context and add the relevant DOM
     * elements.
     *
     * @param  {string}  id      - Context's id.
     * @param  {object?} options - #getContext params to override (optional)
     * @return {WebGLRenderingContext}
     */
  }, {
    key: "createWebGLContext",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, s = n?.canvas || this.createCanvas(t, n);
      n.hidden && s.remove();
      var o = $({
        preserveDrawingBuffer: !1,
        antialias: !1
      }, n), a;
      a = s.getContext("webgl2", o), a || (a = s.getContext("webgl", o)), a || (a = s.getContext("experimental-webgl", o));
      var h = a;
      if (this.webGLContexts[t] = h, h.blendFunc(h.ONE, h.ONE_MINUS_SRC_ALPHA), n.picking) {
        this.pickingLayers.add(t);
        var d = h.createFramebuffer();
        if (!d) throw new Error("Sigma: cannot create a new frame buffer for layer ".concat(t));
        this.frameBuffers[t] = d;
      }
      return h;
    }
    /**
     * Function used to properly kill a layer.
     *
     * @param  {string} id - Layer id.
     * @return {Sigma}
     */
  }, {
    key: "killLayer",
    value: function(t) {
      var n = this.elements[t];
      if (!n) throw new Error("Sigma: cannot kill layer ".concat(t, ", which does not exist"));
      if (this.webGLContexts[t]) {
        var s, o = this.webGLContexts[t];
        (s = o.getExtension("WEBGL_lose_context")) === null || s === void 0 || s.loseContext(), delete this.webGLContexts[t];
      } else this.canvasContexts[t] && delete this.canvasContexts[t];
      return n.remove(), delete this.elements[t], this;
    }
    /**
     * Method returning the renderer's camera.
     *
     * @return {Camera}
     */
  }, {
    key: "getCamera",
    value: function() {
      return this.camera;
    }
    /**
     * Method setting the renderer's camera.
     *
     * @param  {Camera} camera - New camera.
     * @return {Sigma}
     */
  }, {
    key: "setCamera",
    value: function(t) {
      this.unbindCameraHandlers(), this.camera = t, this.bindCameraHandlers();
    }
    /**
     * Method returning the container DOM element.
     *
     * @return {HTMLElement}
     */
  }, {
    key: "getContainer",
    value: function() {
      return this.container;
    }
    /**
     * Method returning the renderer's graph.
     *
     * @return {Graph}
     */
  }, {
    key: "getGraph",
    value: function() {
      return this.graph;
    }
    /**
     * Method used to set the renderer's graph.
     *
     * @return {Graph}
     */
  }, {
    key: "setGraph",
    value: function(t) {
      t !== this.graph && (this.hoveredNode && !t.hasNode(this.hoveredNode) && (this.hoveredNode = null), this.hoveredEdge && !t.hasEdge(this.hoveredEdge) && (this.hoveredEdge = null), this.unbindGraphHandlers(), this.checkEdgesEventsFrame !== null && (cancelAnimationFrame(this.checkEdgesEventsFrame), this.checkEdgesEventsFrame = null), this.graph = t, this.bindGraphHandlers(), this.refresh());
    }
    /**
     * Method returning the mouse captor.
     *
     * @return {MouseCaptor}
     */
  }, {
    key: "getMouseCaptor",
    value: function() {
      return this.mouseCaptor;
    }
    /**
     * Method returning the touch captor.
     *
     * @return {TouchCaptor}
     */
  }, {
    key: "getTouchCaptor",
    value: function() {
      return this.touchCaptor;
    }
    /**
     * Method returning the current renderer's dimensions.
     *
     * @return {Dimensions}
     */
  }, {
    key: "getDimensions",
    value: function() {
      return {
        width: this.width,
        height: this.height
      };
    }
    /**
     * Method returning the current graph's dimensions.
     *
     * @return {Dimensions}
     */
  }, {
    key: "getGraphDimensions",
    value: function() {
      var t = this.customBBox || this.nodeExtent;
      return {
        width: t.x[1] - t.x[0] || 1,
        height: t.y[1] - t.y[0] || 1
      };
    }
    /**
     * Method used to get all the sigma node attributes.
     * It's useful for example to get the position of a node
     * and to get values that are set by the nodeReducer
     *
     * @param  {string} key - The node's key.
     * @return {NodeDisplayData | undefined} A copy of the desired node's attribute or undefined if not found
     */
  }, {
    key: "getNodeDisplayData",
    value: function(t) {
      var n = this.nodeDataCache[t];
      return n ? Object.assign({}, n) : void 0;
    }
    /**
     * Method used to get all the sigma edge attributes.
     * It's useful for example to get values that are set by the edgeReducer.
     *
     * @param  {string} key - The edge's key.
     * @return {EdgeDisplayData | undefined} A copy of the desired edge's attribute or undefined if not found
     */
  }, {
    key: "getEdgeDisplayData",
    value: function(t) {
      var n = this.edgeDataCache[t];
      return n ? Object.assign({}, n) : void 0;
    }
    /**
     * Method used to get the set of currently displayed node labels.
     *
     * @return {Set<string>} A set of node keys whose label is displayed.
     */
  }, {
    key: "getNodeDisplayedLabels",
    value: function() {
      return new Set(this.displayedNodeLabels);
    }
    /**
     * Method used to get the set of currently displayed edge labels.
     *
     * @return {Set<string>} A set of edge keys whose label is displayed.
     */
  }, {
    key: "getEdgeDisplayedLabels",
    value: function() {
      return new Set(this.displayedEdgeLabels);
    }
    /**
     * Method returning a copy of the settings collection.
     *
     * @return {Settings} A copy of the settings collection.
     */
  }, {
    key: "getSettings",
    value: function() {
      return $({}, this.settings);
    }
    /**
     * Method returning the current value for a given setting key.
     *
     * @param  {string} key - The setting key to get.
     * @return {any} The value attached to this setting key or undefined if not found
     */
  }, {
    key: "getSetting",
    value: function(t) {
      return this.settings[t];
    }
    /**
     * Method setting the value of a given setting key. Note that this will schedule
     * a new render next frame.
     *
     * @param  {string} key - The setting key to set.
     * @param  {any}    value - The value to set.
     * @return {Sigma}
     */
  }, {
    key: "setSetting",
    value: function(t, n) {
      var s = $({}, this.settings);
      return this.settings[t] = n, Ht(this.settings), this.handleSettingsUpdate(s), this.scheduleRefresh(), this;
    }
    /**
     * Method updating the value of a given setting key using the provided function.
     * Note that this will schedule a new render next frame.
     *
     * @param  {string}   key     - The setting key to set.
     * @param  {function} updater - The update function.
     * @return {Sigma}
     */
  }, {
    key: "updateSetting",
    value: function(t, n) {
      return this.setSetting(t, n(this.settings[t])), this;
    }
    /**
     * Method setting multiple settings at once.
     *
     * @param  {Partial<Settings>} settings - The settings to set.
     * @return {Sigma}
     */
  }, {
    key: "setSettings",
    value: function(t) {
      var n = $({}, this.settings);
      return this.settings = $($({}, this.settings), t), Ht(this.settings), this.handleSettingsUpdate(n), this.scheduleRefresh(), this;
    }
    /**
     * Method used to resize the renderer.
     *
     * @param  {boolean} force - If true, then resize is processed even if size is unchanged (optional).
     * @return {Sigma}
     */
  }, {
    key: "resize",
    value: function(t) {
      var n = this.width, s = this.height;
      if (this.width = this.container.offsetWidth, this.height = this.container.offsetHeight, this.pixelRatio = Wi(), this.width === 0)
        if (this.settings.allowInvalidContainer) this.width = 1;
        else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");
      if (this.height === 0)
        if (this.settings.allowInvalidContainer) this.height = 1;
        else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");
      if (!t && n === this.width && s === this.height) return this;
      for (var o in this.elements) {
        var a = this.elements[o];
        a.style.width = this.width + "px", a.style.height = this.height + "px";
      }
      for (var h in this.canvasContexts)
        this.elements[h].setAttribute("width", this.width * this.pixelRatio + "px"), this.elements[h].setAttribute("height", this.height * this.pixelRatio + "px"), this.pixelRatio !== 1 && this.canvasContexts[h].scale(this.pixelRatio, this.pixelRatio);
      for (var d in this.webGLContexts) {
        this.elements[d].setAttribute("width", this.width * this.pixelRatio + "px"), this.elements[d].setAttribute("height", this.height * this.pixelRatio + "px");
        var u = this.webGLContexts[d];
        if (u.viewport(0, 0, this.width * this.pixelRatio, this.height * this.pixelRatio), this.pickingLayers.has(d)) {
          var l = this.textures[d];
          l && u.deleteTexture(l);
        }
      }
      return this.emit("resize"), this;
    }
    /**
     * Method used to clear all the canvases.
     *
     * @return {Sigma}
     */
  }, {
    key: "clear",
    value: function() {
      return this.emit("beforeClear"), this.webGLContexts.nodes.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER, null), this.webGLContexts.nodes.clear(WebGLRenderingContext.COLOR_BUFFER_BIT), this.webGLContexts.edges.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER, null), this.webGLContexts.edges.clear(WebGLRenderingContext.COLOR_BUFFER_BIT), this.webGLContexts.hoverNodes.clear(WebGLRenderingContext.COLOR_BUFFER_BIT), this.canvasContexts.labels.clearRect(0, 0, this.width, this.height), this.canvasContexts.hovers.clearRect(0, 0, this.width, this.height), this.canvasContexts.edgeLabels.clearRect(0, 0, this.width, this.height), this.emit("afterClear"), this;
    }
    /**
     * Method used to refresh, i.e. force the renderer to reprocess graph
     * data and render, but keep the state.
     * - if a partialGraph is provided, we only reprocess those nodes & edges.
     * - if schedule is TRUE, we schedule a render instead of sync render
     * - if skipIndexation is TRUE, then labelGrid & program indexation are skipped (can be used if you haven't modify x, y, zIndex & size)
     *
     * @return {Sigma}
     */
  }, {
    key: "refresh",
    value: function(t) {
      var n = this, s = t?.skipIndexation !== void 0 ? t?.skipIndexation : !1, o = t?.schedule !== void 0 ? t.schedule : !1, a = !t || !t.partialGraph;
      if (a)
        this.clearEdgeIndices(), this.clearNodeIndices(), this.graph.forEachNode(function(v) {
          return n.addNode(v);
        }), this.graph.forEachEdge(function(v) {
          return n.addEdge(v);
        });
      else {
        for (var h, d, u = ((h = t.partialGraph) === null || h === void 0 ? void 0 : h.nodes) || [], l = 0, c = u?.length || 0; l < c; l++) {
          var f = u[l];
          if (this.updateNode(f), s) {
            var b = this.nodeProgramIndex[f];
            if (b === void 0) throw new Error('Sigma: node "'.concat(f, `" can't be repaint`));
            this.addNodeToProgram(f, this.nodeIndices[f], b);
          }
        }
        for (var E = (t == null || (d = t.partialGraph) === null || d === void 0 ? void 0 : d.edges) || [], x = 0, g = E.length; x < g; x++) {
          var m = E[x];
          if (this.updateEdge(m), s) {
            var _ = this.edgeProgramIndex[m];
            if (_ === void 0) throw new Error('Sigma: edge "'.concat(m, `" can't be repaint`));
            this.addEdgeToProgram(m, this.edgeIndices[m], _);
          }
        }
      }
      return (a || !s) && (this.needToProcess = !0), o ? this.scheduleRender() : this.render(), this;
    }
    /**
     * Method used to schedule a render at the next available frame.
     * This method can be safely called on a same frame because it basically
     * debounces refresh to the next frame.
     *
     * @return {Sigma}
     */
  }, {
    key: "scheduleRender",
    value: function() {
      var t = this;
      return this.renderFrame || (this.renderFrame = requestAnimationFrame(function() {
        t.render();
      })), this;
    }
    /**
     * Method used to schedule a refresh (i.e. fully reprocess graph data and render)
     * at the next available frame.
     * This method can be safely called on a same frame because it basically
     * debounces refresh to the next frame.
     *
     * @return {Sigma}
     */
  }, {
    key: "scheduleRefresh",
    value: function(t) {
      return this.refresh($($({}, t), {}, {
        schedule: !0
      }));
    }
    /**
     * Method used to (un)zoom, while preserving the position of a viewport point.
     * Used for instance to zoom "on the mouse cursor".
     *
     * @param viewportTarget
     * @param newRatio
     * @return {CameraState}
     */
  }, {
    key: "getViewportZoomedState",
    value: function(t, n) {
      var s = this.camera.getState(), o = s.ratio, a = s.angle, h = s.x, d = s.y, u = this.settings, l = u.minCameraRatio, c = u.maxCameraRatio;
      typeof c == "number" && (n = Math.min(n, c)), typeof l == "number" && (n = Math.max(n, l));
      var f = n / o, b = {
        x: this.width / 2,
        y: this.height / 2
      }, E = this.viewportToFramedGraph(t), x = this.viewportToFramedGraph(b);
      return {
        angle: a,
        x: (E.x - x.x) * (1 - f) + h,
        y: (E.y - x.y) * (1 - f) + d,
        ratio: n
      };
    }
    /**
     * Method returning the abstract rectangle containing the graph according
     * to the camera's state.
     *
     * @return {object} - The view's rectangle.
     */
  }, {
    key: "viewRectangle",
    value: function() {
      var t = this.viewportToFramedGraph({
        x: 0,
        y: 0
      }), n = this.viewportToFramedGraph({
        x: this.width,
        y: 0
      }), s = this.viewportToFramedGraph({
        x: 0,
        y: this.height
      });
      return {
        x1: t.x,
        y1: t.y,
        x2: n.x,
        y2: n.y,
        height: n.y - s.y
      };
    }
    /**
     * Method returning the coordinates of a point from the framed graph system to the viewport system. It allows
     * overriding anything that is used to get the translation matrix, or even the matrix itself.
     *
     * Be careful if overriding dimensions, padding or cameraState, as the computation of the matrix is not the lightest
     * of computations.
     */
  }, {
    key: "framedGraphToViewport",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, s = !!n.cameraState || !!n.viewportDimensions || !!n.graphDimensions, o = n.matrix ? n.matrix : s ? qe(n.cameraState || this.camera.getState(), n.viewportDimensions || this.getDimensions(), n.graphDimensions || this.getGraphDimensions(), n.padding || this.getStagePadding()) : this.matrix, a = Zt(o, t);
      return {
        x: (1 + a.x) * this.width / 2,
        y: (1 - a.y) * this.height / 2
      };
    }
    /**
     * Method returning the coordinates of a point from the viewport system to the framed graph system. It allows
     * overriding anything that is used to get the translation matrix, or even the matrix itself.
     *
     * Be careful if overriding dimensions, padding or cameraState, as the computation of the matrix is not the lightest
     * of computations.
     */
  }, {
    key: "viewportToFramedGraph",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, s = !!n.cameraState || !!n.viewportDimensions || !n.graphDimensions, o = n.matrix ? n.matrix : s ? qe(n.cameraState || this.camera.getState(), n.viewportDimensions || this.getDimensions(), n.graphDimensions || this.getGraphDimensions(), n.padding || this.getStagePadding(), !0) : this.invMatrix, a = Zt(o, {
        x: t.x / this.width * 2 - 1,
        y: 1 - t.y / this.height * 2
      });
      return isNaN(a.x) && (a.x = 0), isNaN(a.y) && (a.y = 0), a;
    }
    /**
     * Method used to translate a point's coordinates from the viewport system (pixel distance from the top-left of the
     * stage) to the graph system (the reference system of data as they are in the given graph instance).
     *
     * This method accepts an optional camera which can be useful if you need to translate coordinates
     * based on a different view than the one being currently being displayed on screen.
     *
     * @param {Coordinates}                  viewportPoint
     * @param {CoordinateConversionOverride} override
     */
  }, {
    key: "viewportToGraph",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return this.normalizationFunction.inverse(this.viewportToFramedGraph(t, n));
    }
    /**
     * Method used to translate a point's coordinates from the graph system (the reference system of data as they are in
     * the given graph instance) to the viewport system (pixel distance from the top-left of the stage).
     *
     * This method accepts an optional camera which can be useful if you need to translate coordinates
     * based on a different view than the one being currently being displayed on screen.
     *
     * @param {Coordinates}                  graphPoint
     * @param {CoordinateConversionOverride} override
     */
  }, {
    key: "graphToViewport",
    value: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return this.framedGraphToViewport(this.normalizationFunction(t), n);
    }
    /**
     * Method returning the distance multiplier between the graph system and the
     * viewport system.
     */
  }, {
    key: "getGraphToViewportRatio",
    value: function() {
      var t = {
        x: 0,
        y: 0
      }, n = {
        x: 1,
        y: 1
      }, s = Math.sqrt(Math.pow(t.x - n.x, 2) + Math.pow(t.y - n.y, 2)), o = this.graphToViewport(t), a = this.graphToViewport(n), h = Math.sqrt(Math.pow(o.x - a.x, 2) + Math.pow(o.y - a.y, 2));
      return h / s;
    }
    /**
     * Method returning the graph's bounding box.
     *
     * @return {{ x: Extent, y: Extent }}
     */
  }, {
    key: "getBBox",
    value: function() {
      return this.nodeExtent;
    }
    /**
     * Method returning the graph's custom bounding box, if any.
     *
     * @return {{ x: Extent, y: Extent } | null}
     */
  }, {
    key: "getCustomBBox",
    value: function() {
      return this.customBBox;
    }
    /**
     * Method used to override the graph's bounding box with a custom one. Give `null` as the argument to stop overriding.
     *
     * @return {Sigma}
     */
  }, {
    key: "setCustomBBox",
    value: function(t) {
      return this.customBBox = t, this.scheduleRender(), this;
    }
    /**
     * Method used to shut the container & release event listeners.
     *
     * @return {undefined}
     */
  }, {
    key: "kill",
    value: function() {
      this.emit("kill"), this.removeAllListeners(), this.unbindCameraHandlers(), window.removeEventListener("resize", this.activeListeners.handleResize), this.mouseCaptor.kill(), this.touchCaptor.kill(), this.unbindGraphHandlers(), this.clearIndices(), this.clearState(), this.nodeDataCache = {}, this.edgeDataCache = {}, this.highlightedNodes.clear(), this.renderFrame && (cancelAnimationFrame(this.renderFrame), this.renderFrame = null), this.renderHighlightedNodesFrame && (cancelAnimationFrame(this.renderHighlightedNodesFrame), this.renderHighlightedNodesFrame = null);
      for (var t = this.container; t.firstChild; ) t.removeChild(t.firstChild);
      for (var n in this.nodePrograms)
        this.nodePrograms[n].kill();
      for (var s in this.nodeHoverPrograms)
        this.nodeHoverPrograms[s].kill();
      for (var o in this.edgePrograms)
        this.edgePrograms[o].kill();
      this.nodePrograms = {}, this.nodeHoverPrograms = {}, this.edgePrograms = {};
      for (var a in this.elements)
        this.killLayer(a);
      this.canvasContexts = {}, this.webGLContexts = {}, this.elements = {};
    }
    /**
     * Method used to scale the given size according to the camera's ratio, i.e.
     * zooming state.
     *
     * @param  {number?} size -        The size to scale (node size, edge thickness etc.).
     * @param  {number?} cameraRatio - A camera ratio (defaults to the actual camera ratio).
     * @return {number}              - The scaled size.
     */
  }, {
    key: "scaleSize",
    value: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 1, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.camera.ratio;
      return t / this.settings.zoomToSizeRatioFunction(n) * (this.getSetting("itemSizesReference") === "positions" ? n * this.graphToViewportRatio : 1);
    }
    /**
     * Method that returns the collection of all used canvases.
     * At the moment, the instantiated canvases are the following, and in the
     * following order in the DOM:
     * - `edges`
     * - `nodes`
     * - `edgeLabels`
     * - `labels`
     * - `hovers`
     * - `hoverNodes`
     * - `mouse`
     *
     * @return {PlainObject<HTMLCanvasElement>} - The collection of canvases.
     */
  }, {
    key: "getCanvases",
    value: function() {
      var t = {};
      for (var n in this.elements) this.elements[n] instanceof HTMLCanvasElement && (t[n] = this.elements[n]);
      return t;
    }
  }]);
})(hi), Zo = Xo;
const Ko = [
  "#2563eb",
  // blue
  "#059669",
  // emerald
  "#d97706",
  // amber
  "#7c3aed",
  // violet
  "#e11d48",
  // rose
  "#0891b2",
  // cyan
  "#4f46e5",
  // indigo
  "#65a30d",
  // lime
  "#ea580c",
  // orange
  "#0d9488"
  // teal
], Jo = [
  "#38bdf8",
  // sky
  "#34d399",
  // emerald
  "#fbbf24",
  // amber
  "#a78bfa",
  // violet
  "#fb7185",
  // rose
  "#22d3ee",
  // cyan
  "#818cf8",
  // indigo
  "#a3e635",
  // lime
  "#fb923c",
  // orange
  "#2dd4bf"
  // teal
];
function yt(r) {
  const e = document.documentElement, i = document.body, t = e.getAttribute("data-theme") || i?.getAttribute("data-theme") || "", n = e.classList.contains("dark") || i?.classList.contains("dark");
  let s = t === "dark" || n;
  if (!t && !n) {
    const a = getComputedStyle(r).backgroundColor.match(/\d+/g)?.map(Number);
    a && a.length >= 3 ? s = (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) / 255 < 0.45 : s = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? !1;
  }
  return s ? {
    isDark: !0,
    bg: "#0b1120",
    surface: "#111827",
    text: "#f8fafc",
    textMuted: "#94a3b8",
    border: "#1e293b",
    techNode: "#38bdf8",
    articleNode: "#fbbf24",
    standaloneNode: "#64748b",
    edgeDefault: "rgba(148, 163, 184, 0.24)",
    edgeDepends: "#34d399",
    edgeReferences: "#fbbf24",
    edgeSemantic: "rgba(167, 139, 250, 0.22)",
    dimNode: "rgba(51, 65, 85, 0.35)",
    dimEdge: "rgba(30, 41, 59, 0.14)",
    domainColors: Jo
  } : {
    isDark: !1,
    bg: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    textMuted: "#64748b",
    border: "#e2e8f0",
    techNode: "#0284c7",
    articleNode: "#d97706",
    standaloneNode: "#94a3b8",
    edgeDefault: "rgba(100, 116, 139, 0.22)",
    edgeDepends: "#059669",
    edgeReferences: "#d97706",
    edgeSemantic: "rgba(124, 58, 237, 0.18)",
    dimNode: "rgba(203, 213, 225, 0.55)",
    dimEdge: "rgba(203, 213, 225, 0.15)",
    domainColors: Ko
  };
}
function jt(r) {
  return r.kind ? r.kind : r.label === "depends on" ? "depends_on" : r.label === "references project" ? "references" : r.label === "related to" ? "related_to" : "implements";
}
class Qo {
  constructor(e, i, t, n) {
    this.nodes = [], this.nodeMap = /* @__PURE__ */ new Map(), this.edges = [], this.contours = [], this.adj = /* @__PURE__ */ new Map(), this.camX = 0, this.camY = 0, this.targetCamX = 0, this.targetCamY = 0, this.zoom = 1, this.targetZoom = 1, this.hoveredId = null, this.selectedId = null, this.dragging = !1, this.dragMoved = !1, this.lastPointerX = 0, this.lastPointerY = 0, this.rafId = null, this.dirty = !0, this._onPointerDown = (o) => {
      this.dragging = !0, this.dragMoved = !1, this.lastPointerX = o.clientX, this.lastPointerY = o.clientY, this.canvas.style.cursor = "grabbing";
    }, this._onPointerMove = (o) => {
      const a = this.canvas.getBoundingClientRect(), h = o.clientX - a.left, d = o.clientY - a.top;
      if (this.dragging) {
        const u = o.clientX - this.lastPointerX, l = o.clientY - this.lastPointerY;
        Math.hypot(u, l) > 2 && (this.dragMoved = !0);
        const c = this.canvas.clientWidth || 800, f = this.canvas.clientHeight || 600, b = Math.min(c, f) * 0.4 * this.zoom;
        this.camX -= u / b, this.camY -= l / b, this.targetCamX = this.camX, this.targetCamY = this.camY, this.lastPointerX = o.clientX, this.lastPointerY = o.clientY, this.dirty = !0;
        return;
      }
      if (h >= 0 && d >= 0 && h <= a.width && d <= a.height) {
        const u = this._hitTest(h, d), l = u ? u.data.id : null;
        l !== this.hoveredId && (this.hoveredId = l, this.canvas.style.cursor = u ? "pointer" : "grab", this.onHover?.(u ? u.data : null), this.dirty = !0);
      }
    }, this._onPointerUp = (o) => {
      if (this.dragging && (this.dragging = !1, this.canvas.style.cursor = this.hoveredId ? "pointer" : "grab", !this.dragMoved)) {
        const a = this.canvas.getBoundingClientRect(), h = this._hitTest(o.clientX - a.left, o.clientY - a.top);
        this.selectedId = h ? h.data.id : null, this.onSelect(h ? h.data : null), this.dirty = !0;
      }
    }, this._onWheel = (o) => {
      o.preventDefault();
      const a = this.canvas.getBoundingClientRect(), h = o.clientX - a.left, d = o.clientY - a.top, [u, l] = this._screenToWorld(h, d), c = o.deltaY < 0 ? 1.14 : 1 / 1.14;
      this.targetZoom = Math.min(8, Math.max(0.45, this.targetZoom * c)), this.zoom = this.targetZoom;
      const [f, b] = this._screenToWorld(h, d);
      this.camX += u - f, this.camY += l - b, this.targetCamX = this.camX, this.targetCamY = this.camY, this.dirty = !0;
    }, this.canvas = e;
    const s = e.getContext("2d");
    if (!s) throw new Error("2D context unavailable");
    this.ctx = s, this.palette = i, this.onSelect = t, this.onHover = n, this._bindEvents(), this.resize(), this._startLoop();
  }
  setPalette(e) {
    this.palette = e, this.dirty = !0;
  }
  setData(e, i, t, n) {
    this.nodes = e, this.edges = i, this.nodeMap.clear(), this.adj.clear();
    for (const s of e)
      this.nodeMap.set(s.data.id, s), this.adj.set(s.data.id, /* @__PURE__ */ new Set());
    for (const s of i)
      this.adj.get(s.source.data.id)?.add(s.target.data.id), this.adj.get(s.target.data.id)?.add(s.source.data.id);
    this.contours = this._computeTopographicContours(e, t, n), this.fitView(!0), this.dirty = !0;
  }
  setSelected(e) {
    this.selectedId = e, this.dirty = !0;
  }
  focusNode(e) {
    const i = this.nodeMap.get(e);
    i && (this.selectedId = e, this.targetCamX = i.x, this.targetCamY = i.y, this.targetZoom = Math.max(this.targetZoom, 2.6), this.dirty = !0);
  }
  focusDomain(e) {
    const i = this.nodes.filter((h) => h.data.parent === e);
    if (i.length === 0) return;
    let t = 1 / 0, n = -1 / 0, s = 1 / 0, o = -1 / 0;
    for (const h of i)
      h.x < t && (t = h.x), h.x > n && (n = h.x), h.y < s && (s = h.y), h.y > o && (o = h.y);
    this.targetCamX = (t + n) / 2, this.targetCamY = (s + o) / 2;
    const a = Math.max(n - t, o - s, 0.35);
    this.targetZoom = Math.min(4, Math.max(1.2, 1.5 / a)), this.dirty = !0;
  }
  fitView(e = !1) {
    if (this.nodes.length === 0) return;
    let i = 1 / 0, t = -1 / 0, n = 1 / 0, s = -1 / 0;
    for (const u of this.nodes)
      u.x < i && (i = u.x), u.x > t && (t = u.x), u.y < n && (n = u.y), u.y > s && (s = u.y);
    const o = (i + t) / 2, a = (n + s) / 2, h = Math.max(t - i, s - n, 0.6), d = Math.min(2.2, Math.max(0.65, 1.85 / h));
    this.targetCamX = o, this.targetCamY = a, this.targetZoom = d, e && (this.camX = o, this.camY = a, this.zoom = d), this.dirty = !0;
  }
  zoomBy(e) {
    this.targetZoom = Math.min(8, Math.max(0.45, this.targetZoom * e)), this.dirty = !0;
  }
  resize() {
    const e = this.canvas.parentElement?.getBoundingClientRect();
    if (!e || e.width === 0 || e.height === 0) return;
    const i = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(e.width * i), this.canvas.height = Math.floor(e.height * i), this.canvas.style.width = `${e.width}px`, this.canvas.style.height = `${e.height}px`, this.ctx.setTransform(i, 0, 0, i, 0, 0), this.dirty = !0;
  }
  destroy() {
    this.rafId !== null && cancelAnimationFrame(this.rafId), this.canvas.removeEventListener("pointerdown", this._onPointerDown), window.removeEventListener("pointermove", this._onPointerMove), window.removeEventListener("pointerup", this._onPointerUp), this.canvas.removeEventListener("wheel", this._onWheel);
  }
  _worldToScreen(e, i) {
    const t = this.canvas.clientWidth || 800, n = this.canvas.clientHeight || 600, s = Math.min(t, n) * 0.4 * this.zoom;
    return [t / 2 + (e - this.camX) * s, n / 2 + (i - this.camY) * s];
  }
  _screenToWorld(e, i) {
    const t = this.canvas.clientWidth || 800, n = this.canvas.clientHeight || 600, s = Math.min(t, n) * 0.4 * this.zoom;
    return [this.camX + (e - t / 2) / s, this.camY + (i - n / 2) / s];
  }
  _hitTest(e, i) {
    let t = null, n = 1 / 0;
    for (const s of this.nodes) {
      const [o, a] = this._worldToScreen(s.x, s.y), h = Math.max(s.radius + 5, 10), d = Math.hypot(e - o, i - a);
      d <= h && d < n && (n = d, t = s);
    }
    return t;
  }
  _bindEvents() {
    this.canvas.addEventListener("pointerdown", this._onPointerDown), window.addEventListener("pointermove", this._onPointerMove), window.addEventListener("pointerup", this._onPointerUp), this.canvas.addEventListener("wheel", this._onWheel, { passive: !1 });
  }
  _startLoop() {
    const e = () => {
      const i = this.targetCamX - this.camX, t = this.targetCamY - this.camY, n = this.targetZoom - this.zoom;
      (Math.abs(i) > 1e-4 || Math.abs(t) > 1e-4 || Math.abs(n) > 1e-4) && (this.camX += i * 0.16, this.camY += t * 0.16, this.zoom += n * 0.16, this.dirty = !0), this.dirty && (this._draw(), this.dirty = !1), this.rafId = requestAnimationFrame(e);
    };
    this.rafId = requestAnimationFrame(e);
  }
  _draw() {
    const e = this.ctx, i = this.canvas.clientWidth || 800, t = this.canvas.clientHeight || 600, n = this.palette;
    e.clearRect(0, 0, i, t), e.fillStyle = n.bg, e.fillRect(0, 0, i, t), this._drawCartographicGrid(e, i, t);
    for (const d of this.contours)
      d.levels.forEach((u, l) => {
        e.beginPath(), e.strokeStyle = d.color, e.globalAlpha = n.isDark ? 0.14 + l * 0.08 : 0.12 + l * 0.07, e.lineWidth = l === 0 ? 1 : 1.35;
        for (const c of u) {
          const [f, b] = this._worldToScreen(c.x1, c.y1), [E, x] = this._worldToScreen(c.x2, c.y2);
          e.moveTo(f, b), e.lineTo(E, x);
        }
        e.stroke();
      });
    e.globalAlpha = 1;
    const s = this.hoveredId || this.selectedId, o = s ? this.adj.get(s) : null;
    for (const d of this.edges) {
      const u = s !== null && (d.source.data.id === s || d.target.data.id === s);
      if (!u && d.kind === "related_to" && this.zoom < 1.35)
        continue;
      const [l, c] = this._worldToScreen(d.source.x, d.source.y), [f, b] = this._worldToScreen(d.target.x, d.target.y), E = (l + f) / 2 - (b - c) * 0.1, x = (c + b) / 2 + (f - l) * 0.1;
      e.beginPath(), e.moveTo(l, c), e.quadraticCurveTo(E, x, f, b), s && !u ? (e.strokeStyle = n.dimEdge, e.lineWidth = 0.7, e.setLineDash([])) : d.kind === "depends_on" ? (e.strokeStyle = n.edgeDepends, e.lineWidth = u ? 2.2 : 1.5, e.setLineDash([])) : d.kind === "references" ? (e.strokeStyle = n.edgeReferences, e.lineWidth = u ? 2 : 1.3, e.setLineDash([4, 3])) : d.kind === "related_to" ? (e.strokeStyle = u ? n.domainColors[3] : n.edgeSemantic, e.lineWidth = u ? 1.5 : 0.9, e.setLineDash([2, 3])) : (e.strokeStyle = u ? n.techNode : n.edgeDefault, e.lineWidth = u ? 1.6 : 0.9, e.setLineDash([])), e.stroke();
    }
    e.setLineDash([]);
    for (const d of this.nodes) {
      const [u, l] = this._worldToScreen(d.x, d.y);
      if (u < -40 || u > i + 40 || l < -40 || l > t + 40) continue;
      const c = d.data.id === s, f = o?.has(d.data.id) ?? !1, b = s !== null && !c && !f, E = d.radius * Math.min(1.45, Math.max(0.85, Math.sqrt(this.zoom)));
      e.beginPath(), d.data.type === "tech" ? (e.moveTo(u, l - E * 1.25), e.lineTo(u + E * 1.25, l), e.lineTo(u, l + E * 1.25), e.lineTo(u - E * 1.25, l), e.closePath()) : d.data.type === "article" ? e.roundRect(u - E, l - E, E * 2, E * 2, 3) : e.arc(u, l, E, 0, Math.PI * 2), e.fillStyle = b ? n.dimNode : d.color, e.fill(), (c || f || d.data.type === "tech") && (e.lineWidth = c ? 2.5 : 1.2, e.strokeStyle = c ? n.text : n.bg, e.stroke());
    }
    e.textAlign = "center", e.textBaseline = "middle";
    for (const d of this.contours) {
      const [u, l] = this._worldToScreen(d.cx, d.cy);
      u < -120 || u > i + 120 || l < -60 || l > t + 60 || (e.font = `700 ${this.zoom < 1.3 ? 12 : 11}px system-ui, -apple-system, sans-serif`, e.globalAlpha = s ? 0.25 : this.zoom < 1.6 ? 0.85 : 0.35, e.fillStyle = d.color, e.fillText(d.domain.label.toUpperCase(), u, l - 14));
    }
    e.globalAlpha = 1;
    const a = [], h = [...this.nodes].sort((d, u) => d.data.id === s ? -1 : u.data.id === s ? 1 : o?.has(d.data.id) && !o?.has(u.data.id) ? -1 : !o?.has(d.data.id) && o?.has(u.data.id) ? 1 : u.degree - d.degree);
    for (const d of h) {
      const u = d.data.id === s, l = o?.has(d.data.id) ?? !1;
      if (!(u || l || d.data.type === "tech" || this.zoom >= 1.9 || this.zoom >= 1.2 && d.degree >= 5)) continue;
      const [f, b] = this._worldToScreen(d.x, d.y);
      if (f < 20 || f > i - 20 || b < 20 || b > t - 20) continue;
      const E = d.data.label.length > 26 ? d.data.label.slice(0, 25) + "…" : d.data.label;
      e.font = `${u ? "600 12px" : "500 10.5px"} system-ui, -apple-system, sans-serif`;
      const x = e.measureText(E).width + 10, g = 16, m = f - x / 2, _ = b + d.radius + 5;
      !u && a.some(
        ([w, A, T, L]) => m < w + T && m + x > w && _ < A + L && _ + g > A
      ) || (a.push([m, _, x, g]), e.fillStyle = n.isDark ? "rgba(11, 17, 32, 0.82)" : "rgba(248, 250, 252, 0.88)", e.beginPath(), e.roundRect(m, _, x, g, 4), e.fill(), e.fillStyle = u ? n.text : n.textMuted, e.fillText(E, f, _ + g / 2));
    }
  }
  _drawCartographicGrid(e, i, t) {
    e.strokeStyle = this.palette.isDark ? "rgba(148, 163, 184, 0.06)" : "rgba(15, 23, 42, 0.05)", e.lineWidth = 1;
    const n = 0.25;
    for (let s = -2; s <= 2; s += n) {
      const [o] = this._worldToScreen(s, 0);
      o < 0 || o > i || (e.beginPath(), e.moveTo(o, 0), e.lineTo(o, t), e.stroke());
    }
    for (let s = -2; s <= 2; s += n) {
      const [, o] = this._worldToScreen(0, s);
      o < 0 || o > t || (e.beginPath(), e.moveTo(0, o), e.lineTo(i, o), e.stroke());
    }
  }
  // Compute Gaussian KDE marching-squares contour rings per domain
  _computeTopographicContours(e, i, t) {
    const a = 0.06136363636363637, h = 0.22, d = 1 / (2 * h * h), u = [];
    for (const l of i) {
      const c = e.filter((_) => _.data.parent === l.id);
      if (c.length === 0) continue;
      let f = 0, b = 0;
      for (const _ of c)
        f += _.x, b += _.y;
      f /= c.length, b /= c.length;
      const E = Array.from({ length: 45 }, () => new Array(45).fill(0));
      let x = 0;
      for (let _ = 0; _ <= 44; _++) {
        const v = -1.35 + _ * a;
        for (let w = 0; w <= 44; w++) {
          const A = -1.35 + w * a;
          let T = 0;
          for (const L of c) {
            const G = (A - L.x) ** 2 + (v - L.y) ** 2;
            T += Math.exp(-G * d);
          }
          E[_][w] = T, T > x && (x = T);
        }
      }
      if (x <= 0) continue;
      const m = [x * 0.24, x * 0.48, x * 0.74].map((_) => ea(E, 44, -1.35, a, _));
      u.push({
        domain: l,
        color: t.get(l.id) || this.palette.domainColors[0],
        cx: f,
        cy: b,
        count: c.length,
        levels: m
      });
    }
    return u;
  }
}
function ea(r, e, i, t, n) {
  const s = [], o = (a, h, d, u) => {
    const l = u - d;
    return Math.abs(l) < 1e-9 ? (a + h) / 2 : a + (n - d) / l * (h - a);
  };
  for (let a = 0; a < e; a++) {
    const h = i + a * t, d = h + t;
    for (let u = 0; u < e; u++) {
      const l = i + u * t, c = l + t, f = r[a][u], b = r[a][u + 1], E = r[a + 1][u + 1], x = r[a + 1][u], g = [];
      f >= n != b >= n && g.push([o(l, c, f, b), h]), b >= n != E >= n && g.push([c, o(h, d, b, E)]), E >= n != x >= n && g.push([o(c, l, E, x), d]), x >= n != f >= n && g.push([l, o(d, h, x, f)]), g.length === 2 ? s.push({ x1: g[0][0], y1: g[0][1], x2: g[1][0], y2: g[1][1] }) : g.length === 4 && (s.push({ x1: g[0][0], y1: g[0][1], x2: g[1][0], y2: g[1][1] }), s.push({ x1: g[2][0], y1: g[2][1], x2: g[3][0], y2: g[3][1] }));
    }
  }
  return s;
}
const St = class St extends Je {
  constructor() {
    super(...arguments), this.activeFilter = "all", this.hideStandalone = !1, this.defaultHideStandalone = !1, this.viewMode = "atlas", this.edgeMode = "all", this.showLegend = !1, this.hoveredLabel = "", this.sigma = null, this.graph = null, this.atlas = null, this.palette = yt(this), this.domainColorMap = /* @__PURE__ */ new Map(), this.nodeById = /* @__PURE__ */ new Map(), this.visibleEdges = [], this.selectedNodeId = null, this.hoveredNodeId = null, this.resizeObserver = null, this.themeObserver = null;
  }
  get _data() {
    return this.dataset || null;
  }
  firstUpdated() {
    this.palette = yt(this), this._setupObservers(), this.dataset && this._rebuild();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._destroyRenderers(), this.resizeObserver?.disconnect(), this.themeObserver?.disconnect();
  }
  updated(e) {
    e.has("dataset") || e.has("activeFilter") || e.has("hideStandalone") || e.has("edgeMode") ? this._rebuild() : e.has("viewMode") && this._syncActiveView();
  }
  // --- Public API (100% compatible with concept-graph-init.js) ---
  applyFilter(e) {
    this.activeFilter = e || "all";
  }
  setHideStandalone(e) {
    this.hideStandalone = !!e;
  }
  setViewMode(e) {
    if (!(e !== "network" && e !== "atlas")) {
      this.viewMode = e;
      try {
        const i = new URL(window.location.href);
        i.searchParams.set("view", e), window.history.replaceState({}, "", i.toString());
      } catch {
      }
    }
  }
  setEdgeMode(e) {
    this.edgeMode = e;
  }
  fitView() {
    this.viewMode === "network" && this.sigma ? this.sigma.getCamera().animatedReset({ duration: 350 }) : this.atlas && this.atlas.fitView();
  }
  zoomIn() {
    this.viewMode === "network" && this.sigma ? this.sigma.getCamera().animatedZoom({ factor: 1.35, duration: 220 }) : this.atlas && this.atlas.zoomBy(1.35);
  }
  zoomOut() {
    this.viewMode === "network" && this.sigma ? this.sigma.getCamera().animatedUnzoom({ factor: 1.35, duration: 220 }) : this.atlas && this.atlas.zoomBy(1 / 1.35);
  }
  clearSelection() {
    this.selectedNodeId = null, this.atlas?.setSelected(null), this.sigma?.refresh();
  }
  focusNode(e) {
    const i = this.nodeById.get(e);
    if (i) {
      if (this.selectedNodeId = e, this.viewMode === "network" && this.sigma && this.graph?.hasNode(e)) {
        const t = this.sigma.getNodeDisplayData(e);
        t && this.sigma.getCamera().animate({ x: t.x, y: t.y, ratio: 0.35 }, { duration: 400 }), this.sigma.refresh();
      } else this.atlas && this.atlas.focusNode(e);
      this._emitSelect(i);
    }
  }
  focusDomain(e) {
    if (this.viewMode === "atlas" && this.atlas) {
      this.atlas.focusDomain(e);
      return;
    }
    if (!this.sigma || !this.graph) return;
    let i = 0, t = 0, n = 0;
    this.graph.forEachNode((s, o) => {
      if (o.nodeData?.parent === e) {
        const a = this.sigma?.getNodeDisplayData(s);
        a && (i += a.x, t += a.y, n++);
      }
    }), n > 0 && this.sigma.getCamera().animate({ x: i / n, y: t / n, ratio: 0.5 }, { duration: 400 });
  }
  getConnectedNeighbors(e) {
    const i = /* @__PURE__ */ new Set();
    for (const n of this.visibleEdges)
      n.source === e ? i.add(n.target) : n.target === e && i.add(n.source);
    const t = [];
    for (const n of i) {
      const s = this.nodeById.get(n);
      s && t.push(s);
    }
    return t;
  }
  getSearchIndex() {
    const e = (this._data?.domains || []).map((n) => ({
      id: n.id,
      label: n.label,
      desc: n.blurb || ""
    })), i = [], t = [];
    for (const n of this.nodeById.values())
      n.type === "tech" ? i.push({ id: n.id, label: n.label, desc: (n.stack || []).join(", ") }) : t.push({
        id: n.id,
        label: n.label,
        desc: n.desc || "",
        type: n.type,
        stack: n.stack || []
      });
    return { items: t, domains: e, techHubs: i };
  }
  resetView() {
    this.activeFilter = "all", this.hideStandalone = this.defaultHideStandalone, this.selectedNodeId = null, this.fitView(), this.dispatchEvent(
      new CustomEvent("view-reset", {
        detail: { hideStandalone: this.hideStandalone },
        bubbles: !0,
        composed: !0
      })
    );
  }
  refreshBounds() {
    this.sigma?.resize(), this.atlas?.resize();
  }
  // --- Internal Pipeline ---
  _setupObservers() {
    this.resizeObserver = new ResizeObserver(() => this.refreshBounds()), this.resizeObserver.observe(this), this.themeObserver = new MutationObserver(() => {
      this.palette = yt(this), this.atlas?.setPalette(this.palette), this._rebuild();
    }), this.themeObserver.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme", "class"]
    });
    try {
      const e = new URLSearchParams(window.location.search).get("view");
      (e === "atlas" || e === "network") && (this.viewMode = e);
    } catch {
    }
  }
  _destroyRenderers() {
    this.sigma && (this.sigma.kill(), this.sigma = null), this.atlas && (this.atlas.destroy(), this.atlas = null);
  }
  _rebuild() {
    const e = this._data;
    if (!e) return;
    const i = this.shadowRoot?.querySelector("#sigma-stage"), t = this.shadowRoot?.querySelector("#atlas-canvas");
    if (!i || !t) return;
    this.palette = yt(this);
    const n = e.domains || [];
    this.domainColorMap.clear(), n.forEach((g, m) => {
      this.domainColorMap.set(g.id, this.palette.domainColors[m % this.palette.domainColors.length]);
    });
    const s = (e.nodes || []).filter((g) => g.status !== "draft"), a = (e.edges || []).filter((g) => {
      const m = jt(g);
      return this.edgeMode === "structural" ? m !== "related_to" : this.edgeMode === "semantic" ? m === "related_to" || m === "depends_on" || m === "references" : !0;
    }), h = /* @__PURE__ */ new Map();
    for (const g of a)
      h.set(g.source, (h.get(g.source) || 0) + 1), h.set(g.target, (h.get(g.target) || 0) + 1);
    const d = s.filter((g) => this.hideStandalone && g.type !== "tech" && (h.get(g.id) || 0) === 0 && g.connectivity !== "connected" ? !1 : this.activeFilter !== "all" ? (g.stack || []).map((_) => _.toLowerCase()).includes(this.activeFilter.toLowerCase()) : !0);
    this.nodeById.clear();
    for (const g of d) this.nodeById.set(g.id, g);
    this.visibleEdges = a.filter((g) => this.nodeById.has(g.source) && this.nodeById.has(g.target));
    const u = /* @__PURE__ */ new Map();
    for (const g of this.visibleEdges)
      u.set(g.source, (u.get(g.source) || 0) + 1), u.set(g.target, (u.get(g.target) || 0) + 1);
    const l = /* @__PURE__ */ new Map();
    n.forEach((g, m) => {
      const _ = m / Math.max(n.length, 1) * Math.PI * 2 - Math.PI / 2;
      l.set(g.id, [Math.cos(_) * 0.65, Math.sin(_) * 0.65]);
    });
    const c = /* @__PURE__ */ new Map();
    for (const g of d)
      typeof g.x == "number" && typeof g.y == "number" && c.set(g.id, [g.x, g.y]);
    d.forEach((g, m) => {
      if (c.has(g.id)) return;
      let _ = 0, v = 0, w = 0;
      for (const A of this.visibleEdges) {
        const T = A.source === g.id ? A.target : A.target === g.id ? A.source : null;
        if (T && c.has(T)) {
          const [L, G] = c.get(T);
          _ += L, v += G, w++;
        }
      }
      if (w > 0) {
        const A = m * 137.5 % 360 * (Math.PI / 180);
        c.set(g.id, [_ / w + Math.cos(A) * 0.08, v / w + Math.sin(A) * 0.08]);
      } else {
        const [A, T] = l.get(g.parent || "") || [0, 0], L = m * 137.508 % 360 * (Math.PI / 180), G = 0.12 + m % 7 / 7 * 0.28;
        c.set(g.id, [A + Math.cos(L) * G, T + Math.sin(L) * G]);
      }
    });
    const f = new W({ multi: !1, allowSelfLoops: !1 });
    for (const g of d) {
      const m = u.get(g.id) || 0, [_, v] = c.get(g.id) || [0, 0], w = this._nodeColor(g), A = g.type === "tech" ? Math.min(18, 9 + Math.sqrt(m) * 1.4) : Math.min(13, 4.5 + Math.sqrt(m) * 1.2 + Math.min(3, (g.stars || 0) * 0.15));
      f.addNode(g.id, {
        label: g.label,
        x: _ * 100,
        y: v * 100,
        size: A,
        color: w,
        nodeData: g
      });
    }
    for (const g of this.visibleEdges) {
      if (g.source === g.target || f.hasEdge(g.source, g.target)) continue;
      const m = jt(g), _ = m === "depends_on" ? this.palette.edgeDepends : m === "references" ? this.palette.edgeReferences : m === "related_to" ? this.palette.edgeSemantic : this.palette.edgeDefault, v = m === "depends_on" ? 2.2 : m === "references" ? 1.8 : 0.8;
      f.addEdge(g.source, g.target, {
        color: _,
        size: v,
        kind: m,
        edgeData: g
      });
    }
    if (f.order > 1 && f.size > 0) {
      const g = Li.inferSettings(f);
      Li.assign(f, {
        iterations: 60,
        settings: {
          ...g,
          gravity: 0.8,
          scalingRatio: 4,
          barnesHutOptimize: f.order > 100
        }
      });
    }
    this.graph = f, this.sigma && (this.sigma.kill(), this.sigma = null), this.sigma = new Zo(f, i, {
      renderEdgeLabels: !1,
      labelColor: { color: this.palette.text },
      labelDensity: 0.12,
      labelGridCellSize: 70,
      labelRenderedSizeThreshold: 6,
      defaultEdgeType: "line",
      zIndex: !0,
      nodeReducer: (g, m) => {
        const _ = this.hoveredNodeId || this.selectedNodeId;
        return _ ? g === _ || f.areNeighbors(g, _) ? { ...m, highlighted: g === _, zIndex: 2 } : { ...m, color: this.palette.dimNode, label: "", zIndex: 0 } : m;
      },
      edgeReducer: (g, m) => {
        const _ = this.hoveredNodeId || this.selectedNodeId;
        return _ ? f.hasExtremity(g, _) ? { ...m, size: Math.max(m.size || 1, 2), zIndex: 2 } : { ...m, hidden: !0 } : m;
      }
    }), this.sigma.on("clickNode", ({ node: g }) => {
      this.selectedNodeId = g, this.atlas?.setSelected(g), this.sigma?.refresh();
      const m = this.nodeById.get(g);
      m && this._emitSelect(m);
    }), this.sigma.on("clickStage", () => {
      this.selectedNodeId = null, this.atlas?.setSelected(null), this.sigma?.refresh(), this._emitDeselect();
    }), this.sigma.on("enterNode", ({ node: g }) => {
      this.hoveredNodeId = g;
      const m = this.nodeById.get(g);
      this.hoveredLabel = m ? `${m.label}${m.desc ? " · " + m.desc : ""}` : "", this.sigma?.refresh();
    }), this.sigma.on("leaveNode", () => {
      this.hoveredNodeId = null, this.hoveredLabel = "", this.sigma?.refresh();
    }), this.atlas ? this.atlas.setPalette(this.palette) : this.atlas = new Qo(
      t,
      this.palette,
      (g) => {
        this.selectedNodeId = g ? g.id : null, this.sigma?.refresh(), g ? this._emitSelect(g) : this._emitDeselect();
      },
      (g) => {
        this.hoveredLabel = g ? `${g.label}${g.desc ? " · " + g.desc : ""}` : "";
      }
    );
    const b = /* @__PURE__ */ new Map(), E = d.map((g) => {
      const m = u.get(g.id) || 0, [_, v] = c.get(g.id) || [0, 0], w = {
        data: g,
        x: _,
        y: v,
        radius: g.type === "tech" ? 8 : Math.min(9.5, 4 + Math.sqrt(m) * 0.9),
        color: this._nodeColor(g),
        degree: m
      };
      return b.set(g.id, w), w;
    }), x = [];
    for (const g of this.visibleEdges) {
      const m = b.get(g.source), _ = b.get(g.target);
      m && _ && x.push({ data: g, kind: jt(g), source: m, target: _ });
    }
    this.atlas.setData(E, x, n, this.domainColorMap), this._syncActiveView();
  }
  _nodeColor(e) {
    return e.type === "tech" ? this.palette.techNode : e.parent && this.domainColorMap.has(e.parent) ? this.domainColorMap.get(e.parent) : e.type === "article" ? this.palette.articleNode : this.palette.standaloneNode;
  }
  _syncActiveView() {
    requestAnimationFrame(() => {
      this.refreshBounds();
    });
  }
  _emitSelect(e) {
    this.dispatchEvent(
      new CustomEvent("node-selected", { detail: e, bubbles: !0, composed: !0 })
    );
  }
  _emitDeselect() {
    this.dispatchEvent(new CustomEvent("node-deselected", { bubbles: !0, composed: !0 }));
  }
  render() {
    return Dt`
      <div id="sigma-stage" class="stage ${this.viewMode !== "network" ? "hidden" : ""}"></div>
      <div class="stage ${this.viewMode !== "atlas" ? "hidden" : ""}">
        <canvas id="atlas-canvas" style="width:100%;height:100%;display:block;cursor:grab;"></canvas>
      </div>

      <div class="top-bar">
        <div class="pill-group" role="tablist" aria-label="Graph Visualization Mode">
          <button
            class="mode-btn ${this.viewMode === "atlas" ? "active" : ""}"
            @click=${() => this.setViewMode("atlas")}
            title="Semantic 2D Topographic Atlas with KDE Domain Contours"
          >
            <span>🗺️ Topographic Atlas</span>
          </button>
          <button
            class="mode-btn ${this.viewMode === "network" ? "active" : ""}"
            @click=${() => this.setViewMode("network")}
            title="GPU-accelerated WebGL2 ForceAtlas2 Network (Sigma.js v3)"
          >
            <span>🕸️ Network</span>
          </button>
        </div>

        <div class="pill-group" role="group" aria-label="Edge Layer Filter">
          <button
            class="mode-btn ${this.edgeMode === "all" ? "active" : ""}"
            @click=${() => this.setEdgeMode("all")}
          >All Links</button>
          <button
            class="mode-btn ${this.edgeMode === "structural" ? "active" : ""}"
            @click=${() => this.setEdgeMode("structural")}
          >Deps & Tech</button>
          <button
            class="mode-btn ${this.edgeMode === "semantic" ? "active" : ""}"
            @click=${() => this.setEdgeMode("semantic")}
          >Semantic</button>
        </div>
      </div>

      ${this.hoveredLabel ? Dt`<div class="hover-pill">${this.hoveredLabel}</div>` : ""}

      <div class="legend-container">
        ${this.showLegend ? Dt`
              <div class="legend-popover">
                <div class="legend-item"><span class="swatch" style="background:#38bdf8;border-radius:2px;transform:rotate(45deg)"></span> Tech Hub</div>
                <div class="legend-item"><span class="swatch" style="background:#2563eb"></span> Repository (by Domain)</div>
                <div class="legend-item"><span class="swatch" style="background:#d97706;border-radius:3px"></span> Article / Essay</div>
                <div class="legend-item"><span class="swatch-line" style="background:#059669"></span> Manifest Dependency</div>
                <div class="legend-item"><span class="swatch-line" style="background:#d97706"></span> Article → Repo Link</div>
                <div class="legend-item"><span class="swatch-line" style="background:#7c3aed"></span> Semantic Similarity</div>
              </div>
            ` : ""}
        <button class="legend-toggle-btn" @click=${() => this.showLegend = !this.showLegend}>
          <span>${this.showLegend ? "✕ Legend" : "ⓘ Legend"}</span>
        </button>
      </div>

      <div class="controls-overlay">
        <button class="ctrl-btn" title="Zoom In" @click=${() => this.zoomIn()}>+</button>
        <button class="ctrl-btn" title="Zoom Out" @click=${() => this.zoomOut()}>−</button>
        <button class="ctrl-btn" title="Fit to View" @click=${() => this.fitView()}>⊡</button>
        <button class="ctrl-btn" title="Reset Filters" @click=${() => this.resetView()}>↺</button>
      </div>
    `;
  }
};
St.properties = {
  dataset: { type: Object },
  activeFilter: { type: String },
  hideStandalone: { type: Boolean },
  defaultHideStandalone: { type: Boolean },
  viewMode: { type: String },
  edgeMode: { type: String },
  showLegend: { type: Boolean, state: !0 },
  hoveredLabel: { type: String, state: !0 }
}, St.styles = Vn`
    :host {
      display: block;
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 580px;
      background: var(--bg-surface, #f8fafc);
      border-radius: var(--radius-3, 12px);
      overflow: hidden;
      box-sizing: border-box;
      font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
    }

    .stage {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      isolation: isolate;
    }

    .stage.hidden {
      visibility: hidden;
      pointer-events: none;
    }

    .top-bar {
      position: absolute;
      top: 14px;
      left: 16px;
      right: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      pointer-events: none;
      z-index: 50;
      flex-wrap: wrap;
    }

    .pill-group {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      background: var(--bg-main, rgba(255, 255, 255, 0.92));
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid var(--border-main, #e2e8f0);
      border-radius: 10px;
      padding: 3px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      gap: 2px;
    }

    .mode-btn {
      border: none;
      background: transparent;
      color: var(--text-muted, #64748b);
      font-size: 11.5px;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: 7px;
      cursor: pointer;
      transition: all 0.15s ease;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }

    .mode-btn:hover {
      color: var(--text-main, #0f172a);
    }

    .mode-btn.active {
      background: var(--brand-primary, #2563eb);
      color: #ffffff;
    }

    .controls-overlay {
      position: absolute;
      bottom: 16px;
      right: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 50;
    }

    .ctrl-btn {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-main, #ffffff);
      color: var(--text-main, #18181b);
      border: 1px solid var(--border-main, #e4e4e7);
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      font-size: 14px;
      font-weight: 600;
      transition: all 0.15s ease;
      user-select: none;
    }

    .ctrl-btn:hover {
      border-color: var(--brand-primary, #3b82f6);
    }

    .legend-container {
      position: absolute;
      bottom: 16px;
      left: 16px;
      z-index: 50;
    }

    .legend-toggle-btn {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 10px;
      background: var(--bg-main, #ffffff);
      color: var(--text-muted, #64748b);
      border: 1px solid var(--border-main, #e2e8f0);
      border-radius: 8px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
    }

    .legend-popover {
      position: absolute;
      bottom: 38px;
      left: 0;
      background: var(--bg-main, #ffffff);
      border: 1px solid var(--border-main, #e2e8f0);
      border-radius: 10px;
      padding: 10px 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
      display: flex;
      flex-direction: column;
      gap: 6px;
      width: 195px;
      font-size: 11px;
      color: var(--text-main, #0f172a);
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .swatch-line {
      width: 16px;
      height: 2px;
      flex-shrink: 0;
    }

    .hover-pill {
      position: absolute;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.88);
      color: #f8fafc;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 500;
      pointer-events: none;
      z-index: 20;
      white-space: nowrap;
      max-width: 70%;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `;
let _t = St;
customElements.get("repotographer-graph") || customElements.define("repotographer-graph", _t);
customElements.get("ghc-concept-graph") || customElements.define("ghc-concept-graph", class extends _t {
});
export {
  _t as RepotographerGraph
};
