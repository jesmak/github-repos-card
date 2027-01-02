/*! github-repos-card 2.0.0 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key2, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key2) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
      result = (kind ? decorator(target, key2, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key2, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t4, e5, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t4, this.t = e5;
  }
  get styleSheet() {
    let t4 = this.o;
    const s4 = this.t;
    if (e && void 0 === t4) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t4 = o.get(s4)), void 0 === t4 && ((this.o = t4 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t4));
    }
    return t4;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t4) => new n("string" == typeof t4 ? t4 : t4 + "", void 0, s);
var i = (t4, ...e5) => {
  const o6 = 1 === t4.length ? t4[0] : e5.reduce((e6, s4, o7) => e6 + ((t5) => {
    if (true === t5._$cssResult$) return t5.cssText;
    if ("number" == typeof t5) return t5;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t5 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t4[o7 + 1], t4[0]);
  return new n(o6, t4, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t4) => t4 instanceof CSSStyleSheet ? t4 : t4.styleSheet);
  else for (const e5 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t4) => t4 : (t4) => t4 instanceof CSSStyleSheet ? ((t5) => {
  let e5 = "";
  for (const s4 of t5.cssRules) e5 += s4.cssText;
  return r(e5);
})(t4) : t4;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t4, s4) => t4;
var u = { toAttribute(t4, s4) {
  switch (s4) {
    case Boolean:
      t4 = t4 ? l : null;
      break;
    case Object:
    case Array:
      t4 = null == t4 ? t4 : JSON.stringify(t4);
  }
  return t4;
}, fromAttribute(t4, s4) {
  let i5 = t4;
  switch (s4) {
    case Boolean:
      i5 = null !== t4;
      break;
    case Number:
      i5 = null === t4 ? null : Number(t4);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t4);
      } catch (t5) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t4, s4) => !i2(t4, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t4) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t4);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t4, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t4) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t4, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t4, i5, s4);
      void 0 !== h3 && e2(this.prototype, t4, h3);
    }
  }
  static getPropertyDescriptor(t4, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t4) ?? { get() {
      return this[s4];
    }, set(t5) {
      this[s4] = t5;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t4, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t4) {
    return this.elementProperties.get(t4) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t4 = n2(this);
    t4.finalize(), void 0 !== t4.l && (this.l = [...t4.l]), this.elementProperties = new Map(t4.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t5 = this.properties, s4 = [...r2(t5), ...o2(t5)];
      for (const i5 of s4) this.createProperty(i5, t5[i5]);
    }
    const t4 = this[Symbol.metadata];
    if (null !== t4) {
      const s4 = litPropertyMetadata.get(t4);
      if (void 0 !== s4) for (const [t5, i5] of s4) this.elementProperties.set(t5, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t5, s4] of this.elementProperties) {
      const i5 = this._$Eu(t5, s4);
      void 0 !== i5 && this._$Eh.set(i5, t5);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t4, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t4 ? t4.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t4) => this.enableUpdating = t4), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t4) => t4(this));
  }
  addController(t4) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t4), void 0 !== this.renderRoot && this.isConnected && t4.hostConnected?.();
  }
  removeController(t4) {
    this._$EO?.delete(t4);
  }
  _$E_() {
    const t4 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t4.set(i5, this[i5]), delete this[i5]);
    t4.size > 0 && (this._$Ep = t4);
  }
  createRenderRoot() {
    const t4 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t4, this.constructor.elementStyles), t4;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t4) => t4.hostConnected?.());
  }
  enableUpdating(t4) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t4) => t4.hostDisconnected?.());
  }
  attributeChangedCallback(t4, s4, i5) {
    this._$AK(t4, i5);
  }
  _$ET(t4, s4) {
    const i5 = this.constructor.elementProperties.get(t4), e5 = this.constructor._$Eu(t4, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t4, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t4, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t4);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t5 = i5.getPropertyOptions(e5), h3 = "function" == typeof t5.converter ? { fromAttribute: t5.converter } : void 0 !== t5.converter?.fromAttribute ? t5.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t5.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t4, s4, i5, e5 = false, h3) {
    if (void 0 !== t4) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t4]), i5 ?? (i5 = r6.getPropertyOptions(t4)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t4) && !this.hasAttribute(r6._$Eu(t4, i5)))) return;
      this.C(t4, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t4, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t4) && (this._$Ej.set(t4, r6 ?? s4 ?? this[t4]), true !== h3 || void 0 !== r6) || (this._$AL.has(t4) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t4, s4)), true === e5 && this._$Em !== t4 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t4));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t5) {
      Promise.reject(t5);
    }
    const t4 = this.scheduleUpdate();
    return null != t4 && await t4, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t6, s5] of this._$Ep) this[t6] = s5;
        this._$Ep = void 0;
      }
      const t5 = this.constructor.elementProperties;
      if (t5.size > 0) for (const [s5, i5] of t5) {
        const { wrapped: t6 } = i5, e5 = this[s5];
        true !== t6 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t4 = false;
    const s4 = this._$AL;
    try {
      t4 = this.shouldUpdate(s4), t4 ? (this.willUpdate(s4), this._$EO?.forEach((t5) => t5.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t4 = false, this._$EM(), s5;
    }
    t4 && this._$AE(s4);
  }
  willUpdate(t4) {
  }
  _$AE(t4) {
    this._$EO?.forEach((t5) => t5.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t4)), this.updated(t4);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t4) {
    return true;
  }
  update(t4) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t5) => this._$ET(t5, this[t5]))), this._$EM();
  }
  updated(t4) {
  }
  firstUpdated(t4) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t4) => t4;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t4) => t4 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t4) => null === t4 || "object" != typeof t4 && "function" != typeof t4;
var u2 = Array.isArray;
var d2 = (t4) => u2(t4) || "function" == typeof t4?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t4) => (i5, ...s4) => ({ _$litType$: t4, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t4, i5) {
  if (!u2(t4) || !t4.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t4, i5) => {
  const s4 = t4.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t4[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t4[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t4, l3 + (t4[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t4, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t4.length - 1, d3 = this.parts, [f3, v2] = N(t4, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t5 = this.el.content.firstChild;
      t5.replaceWith(...t5.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t5 of r6.getAttributeNames()) if (t5.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t5).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t5);
        } else t5.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t5));
        if (y2.test(r6.tagName)) {
          const t5 = r6.textContent.split(o3), i6 = t5.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t5[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t5[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t5 = -1;
        for (; -1 !== (t5 = r6.data.indexOf(o3, t5 + 1)); ) d3.push({ type: 7, index: l3 }), t5 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t4, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t4, s4;
  }
};
function M(t4, i5, s4 = t4, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o6 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t4), h3._$AT(t4, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t4, h3._$AS(t4, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t4, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t4, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t4) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t4?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t4) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t4) : 6 === r6.type && (i6 = new Z(h3, this, t4)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e5;
  }
  p(t4) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t4, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t4[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t4, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t4, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t4 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t4?.nodeType && (t4 = i5.parentNode), t4;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t4, i5 = this) {
    t4 = M(this, t4, i5), a2(t4) ? t4 === A || null == t4 || "" === t4 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t4 !== this._$AH && t4 !== E && this._(t4) : void 0 !== t4._$litType$ ? this.$(t4) : void 0 !== t4.nodeType ? this.T(t4) : d2(t4) ? this.k(t4) : this._(t4);
  }
  O(t4) {
    return this._$AA.parentNode.insertBefore(t4, this._$AB);
  }
  T(t4) {
    this._$AH !== t4 && (this._$AR(), this._$AH = this.O(t4));
  }
  _(t4) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t4 : this.T(l2.createTextNode(t4)), this._$AH = t4;
  }
  $(t4) {
    const { values: i5, _$litType$: s4 } = t4, e5 = "number" == typeof s4 ? this._$AC(t4) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t5 = new R(e5, this), s5 = t5.u(this.options);
      t5.p(i5), this.T(s5), this._$AH = t5;
    }
  }
  _$AC(t4) {
    let i5 = C.get(t4.strings);
    return void 0 === i5 && C.set(t4.strings, i5 = new S2(t4)), i5;
  }
  k(t4) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t4) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t4 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t4 !== this._$AB; ) {
      const s5 = i3(t4).nextSibling;
      i3(t4).remove(), t4 = s5;
    }
  }
  setConnected(t4) {
    void 0 === this._$AM && (this._$Cv = t4, this._$AP?.(t4));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t4, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t4, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t4, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t4 = M(this, t4, i5, 0), o6 = !a2(t4) || t4 !== this._$AH && t4 !== E, o6 && (this._$AH = t4);
    else {
      const e6 = t4;
      let n5, r6;
      for (t4 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t4 = A : t4 !== A && (t4 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e5 && this.j(t4);
  }
  j(t4) {
    t4 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t4 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t4) {
    this.element[this.name] = t4 === A ? void 0 : t4;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t4) {
    this.element.toggleAttribute(this.name, !!t4 && t4 !== A);
  }
};
var z = class extends H {
  constructor(t4, i5, s4, e5, h3) {
    super(t4, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t4, i5 = this) {
    if ((t4 = M(this, t4, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t4 === A && s4 !== A || t4.capture !== s4.capture || t4.once !== s4.once || t4.passive !== s4.passive, h3 = t4 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t4), this._$AH = t4;
  }
  handleEvent(t4) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t4) : this._$AH.handleEvent(t4);
  }
};
var Z = class {
  constructor(t4, i5, s4) {
    this.element = t4, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t4) {
    M(this, t4);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t4, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t5 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t5), t5, void 0, s4 ?? {});
  }
  return h3._$AI(t4), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t4 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t4.firstChild), t4;
  }
  update(t4) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t4), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/custom-element.js
var t3 = (t4) => (e5, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t4, e5);
  }) : customElements.define(t4, e5);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t4 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t4 = Object.create(t4)).wrapped = true), s4.set(r6.name, t4), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o6, void 0, t4, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e5.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t4) {
  return (e5, o6) => "object" == typeof o6 ? r4(t4, e5, o6) : ((t5, e6, o7) => {
    const r6 = e6.hasOwnProperty(o7);
    return e6.constructor.createProperty(o7, t5), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
  })(t4, e5, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// src/actions.ts
var HOLD_MS = 500;
var DOUBLE_TAP_MS = 250;
function hasAction(action) {
  return action !== void 0 && action.action !== "none";
}
function hasGestures(config) {
  return config.tap_action === void 0 || [config.tap_action, config.hold_action, config.double_tap_action].some(hasAction);
}
var GestureDetector = class {
  constructor(config, fire) {
    this.config = config;
    this.fire = fire;
    this.held = false;
  }
  pointerDown(event) {
    this.held = false;
    clearTimeout(this.holdTimer);
    if (event.button === 0 && hasAction(this.config()?.hold_action)) {
      this.holdTimer = setTimeout(() => {
        this.held = true;
        this.fire("hold");
      }, HOLD_MS);
    }
  }
  pointerUp() {
    clearTimeout(this.holdTimer);
  }
  click() {
    if (this.held) {
      this.held = false;
      return;
    }
    if (!hasAction(this.config()?.double_tap_action)) {
      this.fire("tap");
      return;
    }
    if (this.tapTimer !== void 0) {
      clearTimeout(this.tapTimer);
      this.tapTimer = void 0;
      this.fire("double_tap");
      return;
    }
    this.tapTimer = setTimeout(() => {
      this.tapTimer = void 0;
      this.fire("tap");
    }, DOUBLE_TAP_MS);
  }
  dispose() {
    clearTimeout(this.holdTimer);
    clearTimeout(this.tapTimer);
    this.tapTimer = void 0;
  }
};

// src/const.ts
var CARD_VERSION = "2.0.0";
var NUMBERS = [
  { option: "show_issues", key: "issues_count", icon: "mdi:alert-circle-outline", shown: true },
  { option: "show_pull_requests", key: "pulls_count", icon: "mdi:source-pull", shown: true },
  { option: "show_merged_pull_requests", key: "merged_pulls_count", icon: "mdi:source-merge", shown: false },
  { option: "show_discussions", key: "discussions_count", icon: "mdi:forum-outline", shown: false },
  { option: "show_stars", key: "stargazers_count", icon: "mdi:star-outline", shown: true },
  { option: "show_forks", key: "forks_count", icon: "mdi:source-fork", shown: true },
  { option: "show_watchers", key: "subscribers_count", icon: "mdi:eye-outline", shown: true },
  { option: "show_downloads", key: "latest_release_downloads", icon: "mdi:download-outline", shown: false }
];
var TODOS = ["todo_issues", "todo_pull_requests", "todo_unreleased"];
var TAPS = ["github", "more_info"];
var DEFAULT_TAP = "github";
var NUMBERS_LOOKS = ["plain", "rules", "tiles"];
var DEFAULT_NUMBERS_LOOK = "plain";

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key2 = `editor.${name}_helper`;
  const helper = text(key2);
  return helper === key2 ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function listRowsField(held) {
  return held ? [] : [{ name: "list_rows", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } }];
}
function interactionsSection() {
  return {
    type: "expandable",
    name: "interactions",
    flatten: true,
    schema: [
      { name: "tap_action", selector: { ui_action: { default_action: "more-info" } } },
      { name: "hold_action", selector: { ui_action: { default_action: "none" } } },
      { name: "double_tap_action", selector: { ui_action: { default_action: "none" } } }
    ]
  };
}

// src/list-size.ts
var ROW_PX = 56;
var ROW_GAP_PX = 8;
var DEFAULT_LIST_ROWS = 4;
var REMOVED_OPTIONS = ["height_mode", "max_height", "row_step", "scroll_indicator"];
function removedOptions(config) {
  return REMOVED_OPTIONS.filter((name) => name in config);
}
function rowsHeight(rows) {
  return rows * (ROW_PX + ROW_GAP_PX) - ROW_GAP_PX;
}
function rowsOf(height) {
  return Math.max(1, Math.ceil((height + ROW_GAP_PX) / (ROW_PX + ROW_GAP_PX)));
}
function validRows(config, minRows) {
  const rows = config.rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= minRows;
}
function validHeight(config, minRows) {
  const height = config.height;
  return height === void 0 || height === null || typeof height === "number" && height >= rowsHeight(minRows);
}
function validListRows(config) {
  const rows = config.list_rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= 1;
}
function layoutRows(config) {
  return config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
}
function wholeRows(height) {
  return rowsHeight(rowsOf(height));
}
function listHeight(config) {
  return (config.list_rows ?? DEFAULT_LIST_ROWS) * (ROW_PX + ROW_GAP_PX);
}
function ownHeight(config) {
  if (typeof config.rows === "number") {
    return rowsHeight(config.rows);
  }
  return typeof config.height === "number" ? config.height : void 0;
}
function gridRows(config) {
  const height = ownHeight(config);
  return height === void 0 ? void 0 : rowsOf(height);
}
function heightStyle(config, layout) {
  if (layout === "grid" && typeof layoutRows(config) === "number") {
    return "height: 100%";
  }
  const height = ownHeight(config);
  return height === void 0 ? "" : `height: ${height}px`;
}
function cardSize(config, rest = 2) {
  const set = layoutRows(config);
  const held = typeof set === "number" ? rowsHeight(set) : ownHeight(config);
  return Math.ceil((held ?? wholeRows(listHeight(config) + rest * (ROW_PX + ROW_GAP_PX))) / 50);
}
function filledHeights(rest, list, most) {
  const content = rest + Math.min(list, most);
  const card = wholeRows(content - 0.01);
  return list > most ? { card, list: most + card - content } : { card };
}

// src/localize/languages/de.json
var de_default = {
  common: {
    name: "GitHub-Repos-Karte",
    description: "Die Repositorys, denen die GitHub-Integration folgt, mit ihren Versionen, Issues, Pull Requests und unver\xF6ffentlichten Commits",
    invalid_configuration: "Ung\xFCltige Konfiguration. repos und exclude sind Listen mit Namen der Form owner/repo.",
    invalid_type: "Ung\xFCltige Konfiguration. Der Wert von {option} hat den falschen Typ.",
    removed_options: "Diese Optionen werden nicht mehr verwendet: {options}. Entferne sie. Mehr dazu steht im Abschnitt zum Aktualisieren in der README.",
    invalid_rows: "Ung\xFCltiger Wert f\xFCr rows. Es muss eine ganze Zahl sein, mindestens {min}.",
    invalid_height: "Ung\xFCltiger Wert f\xFCr height. Es muss eine Anzahl von Pixeln sein, mindestens {min}.",
    invalid_list_rows: "Ung\xFCltiger Wert f\xFCr list_rows. Es muss eine ganze Zahl sein, mindestens 1.",
    invalid_numbers_look: "Ung\xFCltiger Wert f\xFCr numbers_look. M\xF6glich sind plain, rules oder tiles.",
    invalid_tap: "Ung\xFCltiger Wert f\xFCr tap. M\xF6glich sind github oder more_info.",
    no_repos: "F\xFCge die Repositorys zur GitHub-Integration hinzu",
    none_shown: "Keine Repositorys zum Anzeigen",
    missing_one: "Repository in der GitHub-Integration nicht gefunden",
    missing_other: "{count} Repositorys in der GitHub-Integration nicht gefunden",
    unreleased_missing: "Sensor f\xFCr Unver\xF6ffentlichtes nicht gefunden",
    unreleased_unread: "Unver\xF6ffentlichte Commits k\xF6nnen nicht gelesen werden",
    latest_release: "Neuestes Release",
    unreleased: "Commits nach diesem Release",
    unreleased_count_one: "{count} Commit nach diesem Release",
    unreleased_count_other: "{count} Commits nach diesem Release",
    quiet_one: "{count} Repo ohne offene Punkte",
    quiet_other: "{count} Repos ohne offene Punkte",
    owner_repos_one: "{count} Repo",
    owner_repos_other: "{count} Repos"
  },
  numbers: {
    issues_count: "Offene Issues",
    pulls_count: "Offene Pull Requests",
    merged_pulls_count: "\xDCbernommene Pull Requests",
    discussions_count: "Diskussionen",
    stargazers_count: "Sterne",
    forks_count: "Forks",
    subscribers_count: "Beobachter",
    latest_release_downloads: "Downloads des neuesten Releases"
  },
  editor: {
    title: "Titel",
    title_helper: "Ohne Titel und Symbol wird die ganze Kopfzeile ausgeblendet",
    icon: "Symbol",
    repos: "Repositorys",
    repos_helper: "Nur diese, in der Form owner/repo. Bleibt das Feld leer, werden alle Repositorys der Integration angezeigt.",
    exclude: "Auslassen",
    exclude_helper: "Repositorys, die die Karte nicht anzeigt",
    numbers: "Zahlen",
    show_issues: "Offene Issues",
    show_pull_requests: "Offene Pull Requests",
    show_merged_pull_requests: "\xDCbernommene Pull Requests",
    show_discussions: "Diskussionen",
    show_stars: "Sterne",
    show_forks: "Forks",
    show_watchers: "Beobachter",
    show_downloads: "Downloads des neuesten Releases",
    numbers_look: "Aussehen der Zahlen",
    numbers_look_plain: "Nur zentriert",
    numbers_look_rules: "Mit Trennlinien",
    numbers_look_tiles: "Kacheln",
    folding: "Einklappen",
    fold_quiet: "Repositorys ohne offene Punkte einklappen",
    fold_quiet_helper: "Repositorys mit offenen Punkten stehen oben, die \xFCbrigen werden zu einer Zeile zusammengefasst, die sich beim Antippen \xF6ffnet",
    todo_issues: "Ein offenes Issue z\xE4hlt als offener Punkt",
    todo_pull_requests: "Ein offener Pull Request z\xE4hlt als offener Punkt",
    todo_unreleased: "Commits nach dem neuesten Release z\xE4hlen als offener Punkt",
    unreleased_entity: "Sensor f\xFCr Unver\xF6ffentlichtes",
    unreleased_entity_helper: "F\xFCr Repositorys, deren Standard-Branch sich nur bei einem Release \xE4ndert",
    tap: "Tippen",
    tap_github: "Repository auf GitHub \xF6ffnen",
    tap_more_info: "Weitere Informationen anzeigen",
    open_github: "Antippen \xF6ffnet das Repository auf GitHub",
    interactions: "Interaktionen",
    tap_action: "Tippen",
    hold_action: "Halten",
    double_tap_action: "Doppeltippen",
    list_rows: "Maximale H\xF6he der Liste in Zeilen",
    list_rows_helper: "Gemeint sind die Zeilen einer Abschnittsansicht. Ist die Liste l\xE4nger, l\xE4sst sie sich scrollen."
  }
};

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "GitHub repos card",
    description: "The repositories the GitHub integration follows, with their versions, issues, pull requests and unreleased commits",
    invalid_configuration: "Invalid configuration. repos and exclude are lists of owner/repo names.",
    invalid_type: "Invalid configuration. {option} has a value of the wrong kind.",
    removed_options: "These options are no longer in use, {options}. Remove them. The README's section on upgrading tells more.",
    invalid_rows: "Invalid rows. It must be a whole number of at least {min}.",
    invalid_height: "Invalid height. It must be a number of pixels, at least {min}.",
    invalid_list_rows: "Invalid list_rows. It must be a whole number of at least 1.",
    invalid_numbers_look: "Invalid numbers_look. It must be plain, rules or tiles.",
    invalid_tap: "Invalid tap. It must be github or more_info.",
    no_repos: "Add the repositories to the GitHub integration",
    none_shown: "No repositories to show",
    missing_one: "Repository not found in the GitHub integration",
    missing_other: "{count} repositories not found in the GitHub integration",
    unreleased_missing: "Sensor of unreleased work not found",
    unreleased_unread: "Unreleased commits can't be read",
    latest_release: "Latest release",
    unreleased: "Commits after this release",
    unreleased_count_one: "{count} commit after this release",
    unreleased_count_other: "{count} commits after this release",
    quiet_one: "{count} repo with nothing to do",
    quiet_other: "{count} repos with nothing to do",
    owner_repos_one: "{count} repo",
    owner_repos_other: "{count} repos"
  },
  numbers: {
    issues_count: "Open issues",
    pulls_count: "Open pull requests",
    merged_pulls_count: "Merged pull requests",
    discussions_count: "Discussions",
    stargazers_count: "Stars",
    forks_count: "Forks",
    subscribers_count: "Watchers",
    latest_release_downloads: "Downloads of the latest release"
  },
  editor: {
    title: "Title",
    title_helper: "With no title and no icon the whole header is hidden",
    icon: "Icon",
    repos: "Repositories",
    repos_helper: "Only these, as owner/repo. All followed repositories when left empty.",
    exclude: "Leave out",
    exclude_helper: "Repositories the card doesn't show",
    numbers: "Numbers",
    show_issues: "Open issues",
    show_pull_requests: "Open pull requests",
    show_merged_pull_requests: "Merged pull requests",
    show_discussions: "Discussions",
    show_stars: "Stars",
    show_forks: "Forks",
    show_watchers: "Watchers",
    show_downloads: "Downloads of the latest release",
    numbers_look: "Look of the numbers",
    numbers_look_plain: "Centred only",
    numbers_look_rules: "Rules between them",
    numbers_look_tiles: "Tiles",
    folding: "Folding",
    fold_quiet: "Fold the repositories with nothing to do",
    fold_quiet_helper: "Those with something to do come first, and the rest fold into one line that opens on a tap",
    todo_issues: "An open issue is something to do",
    todo_pull_requests: "An open pull request is something to do",
    todo_unreleased: "Commits after the latest release are something to do",
    unreleased_entity: "Sensor of unreleased work",
    unreleased_entity_helper: "For repositories whose default branch only moves at a release",
    tap: "Tap",
    tap_github: "Open the repository on GitHub",
    tap_more_info: "Show more info",
    open_github: "A tap opens the repository on GitHub",
    interactions: "Interactions",
    tap_action: "Tap",
    hold_action: "Hold",
    double_tap_action: "Double tap",
    list_rows: "Greatest height of the list, in rows",
    list_rows_helper: "Rows mean the rows of a sections view. A list longer than this scrolls."
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "GitHub-repokortti",
    description: "GitHub-integraation seuraamat repot, niiden versiot, seikat, vetopyynn\xF6t ja julkaisemattomat muutokset",
    invalid_configuration: "Virheelliset asetukset. repos ja exclude ovat listoja muodossa omistaja/repo.",
    invalid_type: "Virheelliset asetukset. Asetuksen {option} arvo on v\xE4\xE4r\xE4\xE4 tyyppi\xE4.",
    removed_options: "N\xE4m\xE4 asetukset eiv\xE4t ole en\xE4\xE4 k\xE4yt\xF6ss\xE4, {options}. Poista ne. Lis\xE4tietoja README:n p\xE4ivitysosiosta.",
    invalid_rows: "Virheellinen rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n {min}.",
    invalid_height: "Virheellinen height. Sen on oltava luku pikselein\xE4, v\xE4hint\xE4\xE4n {min}.",
    invalid_list_rows: "Virheellinen list_rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n 1.",
    invalid_numbers_look: "Virheellinen numbers_look. Sen on oltava plain, rules tai tiles.",
    invalid_tap: "Virheellinen tap. Sen on oltava github tai more_info.",
    no_repos: "Lis\xE4\xE4 repot GitHub-integraatioon",
    none_shown: "Ei n\xE4ytett\xE4vi\xE4 repoja",
    missing_one: "Repoa ei l\xF6ydy GitHub-integraatiosta",
    missing_other: "{count} repoa ei l\xF6ydy GitHub-integraatiosta",
    unreleased_missing: "Julkaisemattomien muutosten anturia ei l\xF6ydy",
    unreleased_unread: "Julkaisemattomia muutoksia ei voi lukea",
    latest_release: "Viimeisin julkaisu",
    unreleased: "Muutoksia t\xE4m\xE4n julkaisun j\xE4lkeen",
    unreleased_count_one: "{count} muutos t\xE4m\xE4n julkaisun j\xE4lkeen",
    unreleased_count_other: "{count} muutosta t\xE4m\xE4n julkaisun j\xE4lkeen",
    quiet_one: "{count} repo ilman teht\xE4v\xE4\xE4",
    quiet_other: "{count} repoa ilman teht\xE4v\xE4\xE4",
    owner_repos_one: "{count} repo",
    owner_repos_other: "{count} repoa"
  },
  numbers: {
    issues_count: "Avoimet seikat",
    pulls_count: "Avoimet vetopyynn\xF6t",
    merged_pulls_count: "Yhdistetyt vetopyynn\xF6t",
    discussions_count: "Keskustelut",
    stargazers_count: "T\xE4hdet",
    forks_count: "Haaraumat",
    subscribers_count: "Seuraajat",
    latest_release_downloads: "Viimeisimm\xE4n julkaisun lataukset"
  },
  editor: {
    title: "Otsikko",
    title_helper: "Ilman otsikkoa ja kuvaketta koko otsikkorivi piilotetaan",
    icon: "Kuvake",
    repos: "Repot",
    repos_helper: "Vain n\xE4m\xE4, muodossa omistaja/repo. Tyhj\xE4n\xE4 kaikki seuratut repot.",
    exclude: "J\xE4t\xE4 pois",
    exclude_helper: "Repot, joita kortti ei n\xE4yt\xE4",
    numbers: "Luvut",
    show_issues: "Avoimet seikat",
    show_pull_requests: "Avoimet vetopyynn\xF6t",
    show_merged_pull_requests: "Yhdistetyt vetopyynn\xF6t",
    show_discussions: "Keskustelut",
    show_stars: "T\xE4hdet",
    show_forks: "Haaraumat",
    show_watchers: "Seuraajat",
    show_downloads: "Viimeisimm\xE4n julkaisun lataukset",
    numbers_look: "Lukujen ulkoasu",
    numbers_look_plain: "Vain keskitetty",
    numbers_look_rules: "Pystyviivat v\xE4liss\xE4",
    numbers_look_tiles: "Laatat",
    folding: "Taitto",
    fold_quiet: "Taita repot, joilla ei ole teht\xE4v\xE4\xE4",
    fold_quiet_helper: "Repot, joilla on teht\xE4v\xE4\xE4, tulevat ensin, ja muut taittuvat yhdeksi riviksi, joka avautuu napautuksella",
    todo_issues: "Avoin seikka on teht\xE4v\xE4",
    todo_pull_requests: "Avoin vetopyynt\xF6 on teht\xE4v\xE4",
    todo_unreleased: "Muutokset viimeisimm\xE4n julkaisun j\xE4lkeen ovat teht\xE4v\xE4",
    unreleased_entity: "Julkaisemattomien muutosten anturi",
    unreleased_entity_helper: "Repoille, joiden oletushaara liikkuu vain julkaisun yhteydess\xE4",
    tap: "Napautus",
    tap_github: "Avaa repo GitHubissa",
    tap_more_info: "N\xE4yt\xE4 lis\xE4tiedot",
    open_github: "Napautus avaa repon GitHubissa",
    interactions: "Toiminnot",
    tap_action: "Napautus",
    hold_action: "Pitk\xE4 painallus",
    double_tap_action: "Kaksoisnapautus",
    list_rows: "Listan suurin korkeus rivein\xE4",
    list_rows_helper: "Riveill\xE4 tarkoitetaan osiot-n\xE4kym\xE4n rivej\xE4. T\xE4t\xE4 pidempi lista vierii."
  }
};

// src/localize/localize.ts
var FILES = { "./languages/de.json": de_default, "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key2) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key2);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key2) ?? key2;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key2) {
  let value = table;
  for (const part of key2.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/repos.ts
var FULL_NAME = /^([^/\s]+)\/([^/\s]+)$/;
var COMMIT_URL = /\/commit\/([0-9a-f]{40})$/i;
function githubSensors(hass) {
  const devices = /* @__PURE__ */ new Map();
  for (const entry of Object.values(hass.entities ?? {})) {
    if (!entry || entry.platform !== "github" || !entry.device_id || !entry.translation_key) {
      continue;
    }
    const keys = devices.get(entry.device_id) ?? /* @__PURE__ */ new Map();
    keys.set(entry.translation_key, entry.entity_id);
    devices.set(entry.device_id, keys);
  }
  return devices;
}
function reposOf(hass, unreleasedEntity) {
  const repos = [];
  const ahead = commitsAhead(known(hass.states[unreleasedEntity ?? ""]));
  for (const [deviceId, keys] of githubSensors(hass)) {
    const match = FULL_NAME.exec(hass.devices?.[deviceId]?.name ?? "");
    if (!match) {
      continue;
    }
    const [fullName, owner, name] = match;
    const state = (key2) => known(hass.states[keys.get(key2) ?? ""]);
    const numbers = {};
    for (const { key: key2 } of NUMBERS) {
      const value = Number(state(key2)?.state);
      if (state(key2) && Number.isFinite(value)) {
        numbers[key2] = value;
      }
    }
    const release = state("latest_release");
    const version = typeof release?.attributes.tag === "string" ? release.attributes.tag : void 0;
    const commits = ahead.get(key(fullName));
    repos.push({
      owner,
      name,
      fullName,
      url: `https://github.com/${fullName}`,
      version,
      unreleased: !!version && (commits !== void 0 ? commits > 0 : hasUnreleased(state("latest_tag"), state("latest_commit"))),
      commits,
      numbers,
      // A repo with no release would open on a sensor that only says it is unavailable.
      entity: (release ? keys.get("latest_release") : void 0) ?? keys.get("latest_commit") ?? [...keys.values()][0]
    });
  }
  return sortRepos(repos);
}
function hasUnreleased(tag, commit) {
  const tagCommit = COMMIT_URL.exec(String(tag?.attributes.url ?? ""))?.[1];
  const head = commit?.attributes.sha;
  return !!tagCommit && typeof head === "string" && tagCommit.toLowerCase() !== head.toLowerCase();
}
function knowsUnreleased(entity) {
  return Array.isArray(known(entity)?.attributes.nodes);
}
function commitsAhead(entity) {
  const ahead = /* @__PURE__ */ new Map();
  const nodes = entity?.attributes.nodes;
  for (const node of Array.isArray(nodes) ? nodes : []) {
    const commits = node?.defaultBranchRef?.compare?.aheadBy;
    if (typeof node?.nameWithOwner === "string" && typeof commits === "number") {
      ahead.set(key(node.nameWithOwner), commits);
    }
  }
  return ahead;
}
var key = (name) => name.trim().toLowerCase();
var compare = (a3, b3) => a3.localeCompare(b3, "en", { sensitivity: "base", numeric: true });
function sortRepos(repos) {
  return [...repos].sort((a3, b3) => compare(a3.name, b3.name) || compare(a3.owner, b3.owner));
}
function byOwner(repos) {
  const groups = /* @__PURE__ */ new Map();
  for (const repo of repos) {
    const owner = repo.owner.toLowerCase();
    groups.set(owner, [...groups.get(owner) ?? [], repo]);
  }
  return [...groups.values()].map((group) => ({ owner: group[0].owner, repos: group })).sort((a3, b3) => compare(a3.owner, b3.owner));
}
function selectRepos(repos, config) {
  const excluded = new Set((config.exclude ?? []).map(key));
  let shown = repos;
  let missing = [];
  if (config.repos?.length) {
    const wanted = new Set(config.repos.map(key));
    shown = repos.filter((repo) => wanted.has(key(repo.fullName)));
    const found = new Set(shown.map((repo) => key(repo.fullName)));
    missing = config.repos.filter((name) => !found.has(key(name)) && !excluded.has(key(name)));
  }
  return { shown: shown.filter((repo) => !excluded.has(key(repo.fullName))), missing };
}
function hasTodo(repo, config) {
  if (!Object.keys(repo.numbers).length) {
    return true;
  }
  return config.todo_issues !== false && (repo.numbers.issues_count ?? 0) > 0 || config.todo_pull_requests !== false && (repo.numbers.pulls_count ?? 0) > 0 || config.todo_unreleased !== false && repo.unreleased;
}
function isSingle(config) {
  return config.repos?.length === 1;
}
function shownNumbers(config) {
  return NUMBERS.filter(({ option, shown }) => config[option] ?? shown);
}
var formatters = /* @__PURE__ */ new Map();
function formatNumber(value, language) {
  const short = value >= 1e3;
  const key2 = `${language} ${short}`;
  const formatter = formatters.get(key2) ?? numberFormat(language, short ? { notation: "compact", maximumFractionDigits: 1 } : {});
  formatters.set(key2, formatter);
  return formatter.format(value);
}
function numberFormat(language, options) {
  try {
    return new Intl.NumberFormat(language.replace(/_/g, "-"), options);
  } catch {
    return new Intl.NumberFormat(void 0, options);
  }
}
function known(entity) {
  return entity && entity.state !== "unavailable" && entity.state !== "unknown" ? entity : void 0;
}

// src/editor.ts
var DEFAULTS = {
  ...Object.fromEntries(NUMBERS.map(({ option, shown }) => [option, shown])),
  fold_quiet: false,
  ...Object.fromEntries(TODOS.map((option) => [option, true])),
  tap: DEFAULT_TAP,
  numbers_look: DEFAULT_NUMBERS_LOOK,
  list_rows: DEFAULT_LIST_ROWS
};
var opensGithub = (config) => (config.tap ?? DEFAULT_TAP) === "github";
function schema(followed, config, text) {
  const repos = { select: { multiple: true, custom_value: true, options: followed } };
  const booleans = (names) => names.map((name) => ({ name, selector: { boolean: {} } }));
  return [
    { name: "title", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } },
    { name: "repos", selector: repos },
    { name: "exclude", selector: repos },
    {
      type: "expandable",
      name: "numbers",
      flatten: true,
      schema: [
        ...booleans(NUMBERS.map(({ option }) => option)),
        ...shownNumbers(config).length ? [dropdown("numbers_look", NUMBERS_LOOKS, text)] : []
      ]
    },
    { type: "expandable", name: "folding", flatten: true, schema: booleans(["fold_quiet", ...config.fold_quiet ? TODOS : []]) },
    { name: "unreleased_entity", selector: { entity: { domain: "sensor" } } },
    ...listRowsField(heightStyle(config, "grid") !== ""),
    // One repo has a switch for its own page, and while that is off the standard actions. Several have one choice for all.
    ...isSingle(config) ? [{ name: "open_github", selector: { boolean: {} } }, ...opensGithub(config) ? [] : [interactionsSection()]] : [dropdown("tap", TAPS, text)]
  ];
}
var GithubReposCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:github-repos-card" };
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass) {
      return A;
    }
    return b2`
            <ha-form
                .hass=${this.hass}
                .data=${{ ...DEFAULTS, ...this.config, open_github: opensGithub(this.config) }}
                .schema=${schema(this.followedRepos(this.hass), this.config, (key2) => this.text(key2))}
                .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>
        `;
  }
  /** The followed repos' names, looked up again only when the registries change, not on every state change. */
  followedRepos(hass) {
    let followed = this.followed;
    if (!followed || followed.entities !== hass.entities || followed.devices !== hass.devices) {
      followed = { entities: hass.entities, devices: hass.devices, names: reposOf(hass).map((repo) => repo.fullName) };
      this.followed = followed;
    }
    return followed.names;
  }
  valueChanged(event) {
    const { open_github: opens, ...config } = event.detail.value;
    if (isSingle(this.config)) {
      config.tap = opens === false ? "more_info" : "github";
    }
    if (!isSingle(config)) {
      delete config.tap_action;
      delete config.hold_action;
      delete config.double_tap_action;
    }
    for (const key2 of Object.keys(config)) {
      const value = config[key2];
      if (value === DEFAULTS[key2] || value === void 0 || value === null || value === "" || Array.isArray(value) && !value.length) {
        delete config[key2];
      }
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  text(key2) {
    return translate(this.language(), key2);
  }
  helper(name) {
    return helperOf((key2) => this.text(key2), name);
  }
  language() {
    return this.hass?.locale?.language || this.hass?.language || browserLanguage();
  }
};
__decorateClass([
  n4({ attribute: false })
], GithubReposCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], GithubReposCardEditor.prototype, "config", 2);
GithubReposCardEditor = __decorateClass([
  t3("github-repos-card-editor")
], GithubReposCardEditor);

// src/fade.ts
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
            ),
            linear-gradient(#000, #000);
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px)), linear-gradient(#000, #000);
    }

    .fade-top.fade-bottom {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
                #000 calc(100% - var(--fade-length, 24px)),
                transparent
            ),
            linear-gradient(#000, #000);
    }

    /*
     * The fade stops short of the part's own scrollbar, which a second layer keeps whole. --look-bar is what the bar
     * takes, from look.ts, and nothing in a card without it.
     */
    .fade-top,
    .fade-bottom {
        mask-size:
            calc(100% - var(--look-bar, 0px)) 100%,
            var(--look-bar, 0px) 100%;
        mask-position:
            0 0,
            100% 0;
        mask-repeat: no-repeat;
    }

    /* Over the card's own scrollbar style, whatever its selector. */
    .scroll-hidden {
        scrollbar-width: none !important;
    }

    .scroll-hidden::-webkit-scrollbar {
        display: none;
    }
`;
function markFade(part) {
  const hidden = part.scrollHeight - part.clientHeight;
  part.classList.toggle("fade-top", hidden > 1 && part.scrollTop > 1);
  part.classList.toggle("fade-bottom", hidden > 1 && hidden - part.scrollTop > 1);
}
var onScroll = (event) => markFade(event.currentTarget);
var ScrollFade = class {
  constructor(host, parts, hidesBar = () => false) {
    this.host = host;
    this.parts = parts;
    this.hidesBar = hidesBar;
    /** Each followed part with the children whose size it watches. */
    this.followed = /* @__PURE__ */ new Map();
    this.resized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const part = this.followed.has(target) ? target : target.parentElement;
        if (part && this.followed.has(part)) {
          markFade(part);
        }
      }
    });
    host.addController(this);
  }
  hostConnected() {
    if (this.host.hasUpdated) {
      this.follow();
    }
  }
  hostUpdated() {
    if (this.host.isConnected) {
      this.follow();
    }
  }
  hostDisconnected() {
    for (const part of [...this.followed.keys()]) {
      this.forget(part);
    }
  }
  follow() {
    const hidesBar = this.hidesBar();
    const now = new Set(this.parts());
    for (const part of [...this.followed.keys()]) {
      if (!now.has(part)) {
        this.forget(part);
      }
    }
    for (const part of now) {
      if (!this.followed.has(part)) {
        part.addEventListener("scroll", onScroll, { passive: true });
        this.resized?.observe(part);
      }
      part.classList.add("fades");
      part.classList.toggle("scroll-hidden", hidesBar);
      const before = this.followed.get(part) ?? [];
      const children = [...part.children];
      before.filter((child) => !children.includes(child)).forEach((child) => this.resized?.unobserve(child));
      children.filter((child) => !before.includes(child)).forEach((child) => this.resized?.observe(child));
      this.followed.set(part, children);
      markFade(part);
    }
  }
  forget(part) {
    this.followed.get(part)?.forEach((child) => this.resized?.unobserve(child));
    this.followed.delete(part);
    part.removeEventListener("scroll", onScroll);
    this.resized?.unobserve(part);
    part.classList.remove("fades", "fade-top", "fade-bottom", "scroll-hidden");
  }
};

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookScroll = /* @__PURE__ */ (() => i`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        --look-before-bar: max(4px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
        margin-inline-end: calc(-1 * (var(--look-before-bar) + var(--look-bar, 0px)));
        padding-inline-end: var(--look-before-bar);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();
function markBar(host, scroller) {
  host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}
function revealIn(scroller, first, last) {
  const box = scroller.getBoundingClientRect();
  const down = Math.min(last.getBoundingClientRect().bottom - box.bottom, first.getBoundingClientRect().top - box.top);
  if (down > 0) {
    scroller.scrollBy({ top: down, behavior: "smooth" });
  }
}
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
function nothingToShow(icon, text, { middle = false, beside = false } = {}) {
  return message(`${middle ? "look-middle" : ""} ${middle && beside ? "look-beside" : ""}`.trim(), icon, text, []);
}

// src/github-repos-card.ts
console.info(
  `%c  GITHUB-REPOS-CARD 
%c  ${CARD_VERSION}    `,
  "color: orange; font-weight: bold; background: black",
  "color: white; font-weight: bold; background: dimgray"
);
var MIN_COLUMNS = 9;
var MIN_ROWS = 2;
var NARROW_PX = 400;
var PART_GAP_PX = 10;
var SLACK_PX = 0.01;
var COLOURED = { stargazers_count: "stars", issues_count: "issues", pulls_count: "pulls" };
var px = (value) => parseFloat(value) || 0;
var layoutWidth = (part) => px(getComputedStyle(part).width);
function slideLeft(list) {
  const fold = list.querySelector(".fold");
  if (!fold) {
    return 0;
  }
  const full = fold.classList.contains("open") ? fold.firstElementChild?.scrollHeight ?? 0 : 0;
  return full - fold.getBoundingClientRect().height;
}
var registry = window;
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
  type: "github-repos-card",
  name: translate(browserLanguage(), "common.name"),
  description: translate(browserLanguage(), "common.description"),
  documentationURL: "https://github.com/jesmak/github-repos-card",
  preview: true
});
var GithubReposCard = class extends i4 {
  constructor() {
    super();
    this.open = false;
    this.sliding = false;
    this.oneLine = false;
    this.narrow = false;
    /** Whether any shown repo has a version, so one without keeps the version's place on one line. */
    this.versions = false;
    this.sensors = [];
    /** The longest version and the longest number shown, in characters, which size their columns. */
    this.chars = { version: 0, number: 1 };
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measureSoon());
    /** Whether the card's size is followed, until it leaves the page. */
    this.observing = false;
    /** The standard actions of a card of one repo. */
    this.gestures = new GestureDetector(
      () => this.config,
      (gesture) => this.act(gesture)
    );
    this.toggle = () => {
      this.open = !this.open;
      this.sliding = true;
      window.clearTimeout(this.slideTimer);
      this.slideTimer = window.setTimeout(() => this.sliding = false, 1e3);
    };
    /** The quiet repos that have slid open are scrolled into view, with the line that opened them. */
    this.slid = (event) => {
      const fold = event.target;
      if (event.propertyName !== "grid-template-rows" || !fold.classList?.contains("fold")) {
        return;
      }
      window.clearTimeout(this.slideTimer);
      this.sliding = false;
      const line = fold.previousElementSibling;
      if (this.open && line instanceof HTMLElement && event.currentTarget instanceof HTMLElement) {
        revealIn(event.currentTarget, line, fold);
      }
    };
    new ScrollFade(
      this,
      () => this.renderRoot.querySelectorAll(".list"),
      () => this.config?.hide_scrollbar === true
    );
  }
  static getConfigElement() {
    return document.createElement("github-repos-card-editor");
  }
  /** Every followed repo, so the card shows something the moment it is added from the picker. */
  static getStubConfig() {
    return {};
  }
  setConfig(config) {
    const error = (key2, values = {}) => new Error(
      Object.entries(values).reduce(
        (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
        translate(browserLanguage(), key2)
      )
    );
    const lists = [config?.repos, config?.exclude];
    if (!config || config.unreleased_entity !== void 0 && typeof config.unreleased_entity !== "string" || lists.some((list) => list !== void 0 && (!Array.isArray(list) || list.some((name) => typeof name !== "string")))) {
      throw error("common.invalid_configuration");
    }
    const typed = (key2, type) => config[key2] == null || typeof config[key2] === type;
    const wrong = ["title", "icon"].find((key2) => !typed(key2, "string")) ?? [...NUMBERS.map(({ option }) => option), ...TODOS, "fold_quiet", "hide_scrollbar"].find((key2) => !typed(key2, "boolean"));
    if (wrong) {
      throw error("common.invalid_type", { option: wrong });
    }
    const removed = removedOptions(config);
    if (removed.length > 0) {
      throw error("common.removed_options", { options: removed.join(", ") });
    }
    if (config.numbers_look != null && !NUMBERS_LOOKS.includes(config.numbers_look)) {
      throw error("common.invalid_numbers_look");
    }
    if (config.tap != null && !TAPS.includes(config.tap)) {
      throw error("common.invalid_tap");
    }
    if (!validRows(config, MIN_ROWS)) {
      throw error("common.invalid_rows", { min: MIN_ROWS });
    }
    if (!validHeight(config, MIN_ROWS)) {
      throw error("common.invalid_height", { min: rowsHeight(MIN_ROWS) });
    }
    if (!validListRows(config)) {
      throw error("common.invalid_list_rows");
    }
    this.config = { ...config };
  }
  getCardSize() {
    return cardSize(this.config ?? {});
  }
  /**
   * In a sections view the card takes a whole section by default, never more, and no less than three quarters of one.
   * With no rows or height of its own it follows its content, which the layout tab calls automatic.
   */
  getGridOptions() {
    const rows = gridRows(this.config ?? {});
    return { columns: 12, min_columns: MIN_COLUMNS, max_columns: 12, min_rows: MIN_ROWS, ...rows === void 0 ? {} : { rows } };
  }
  /** Back on the page, such as from another view, the card is followed and measured again without waiting for its data. */
  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) {
      this.requestUpdate();
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.resizes?.disconnect();
    this.observing = false;
    cancelAnimationFrame(this.frame ?? 0);
    window.clearTimeout(this.slideTimer);
    this.sliding = false;
    this.gestures.dispose();
  }
  updated() {
    if (!this.isConnected) {
      return;
    }
    const card = this.renderRoot.querySelector("ha-card");
    if (card) {
      this.resizes?.observe(card);
      this.observing = true;
    }
    this.style.setProperty("--version-chars", String(this.chars.version));
    this.style.setProperty("--number-chars", String(this.chars.number));
    this.measureSoon();
  }
  measureSoon() {
    cancelAnimationFrame(this.frame ?? 0);
    this.frame = requestAnimationFrame(() => {
      markBar(this, this.renderRoot.querySelector(".look-scroll"));
      const width = this.renderRoot.querySelector("ha-card")?.offsetWidth ?? 0;
      if (width > 0 && width < NARROW_PX !== this.narrow) {
        this.narrow = !this.narrow;
        return;
      }
      if (this.measure()) {
        this.fillRows();
      }
    });
  }
  /**
   * Following its content in a sections view, the card ends on a whole row, so the cards under it stay on the rows. What
   * that leaves over goes to a list that scrolls, and otherwise is under the list. The height is the one the card comes
   * to once its fold has slid, so the card slides there with it rather than a row at a time.
   */
  fillRows() {
    const card = this.renderRoot.querySelector("ha-card");
    const list = card?.querySelector(":scope > .list");
    if (!card) {
      return;
    }
    if (this.layout !== "grid" || heightStyle(this.config ?? {}, this.layout) !== "") {
      card.style.minHeight = "";
      list?.style.removeProperty("max-height");
      return;
    }
    if (!list) {
      card.style.minHeight = "";
      card.style.minHeight = `${wholeRows(card.getBoundingClientRect().height - SLACK_PX)}px`;
      return;
    }
    const box = card.getBoundingClientRect();
    const style = getComputedStyle(card);
    const foot = px(style.paddingBottom) + px(style.borderBottomWidth);
    const listBox = list.getBoundingClientRect();
    const tall = (list.scrollHeight > list.clientHeight ? list.scrollHeight : listBox.height) + slideLeft(list);
    const fill = filledHeights(listBox.top - box.top + foot, tall, listHeight(this.config ?? {}));
    card.style.minHeight = `${fill.card}px`;
    if (fill.list === void 0) {
      list.style.removeProperty("max-height");
    } else {
      list.style.maxHeight = `${fill.list}px`;
    }
  }
  /**
   * Every repo on one line when every one of them fits, its full name at its own width with the numbers and the version
   * beside it, and otherwise every repo on two, so the rows are all of a height. Measured with the parts laid out as on
   * one line, whichever layout is drawn, so the choice doesn't flip back and forth, and with the list's scroll put back,
   * as a list laid out lower for a moment loses its place. A hidden card measures nothing. Returns false when the
   * layout changed, as the one drawn is then about to be redrawn.
   */
  measure() {
    const list = this.renderRoot.querySelector(".list");
    const repos = [...list?.querySelectorAll(".repo") ?? []];
    if (!list || !repos.length || !list.clientWidth) {
      return true;
    }
    const scrolled = list.scrollTop;
    const names = repos.map((repo) => repo.querySelector(".name"));
    const wraps = names.map((name) => name?.style.cssText ?? "");
    names.forEach((name) => name && (name.style.cssText = "white-space: nowrap; max-width: none"));
    list.classList.add("as-one");
    const fits = repos.every((repo, index) => {
      const style = getComputedStyle(repo);
      const room = px(style.width) - px(style.paddingLeft) - px(style.paddingRight);
      const parts = [names[index], repo.querySelector(".numbers"), repo.querySelector(".version")].filter((part) => part !== null);
      const need = parts.reduce((sum, part) => sum + layoutWidth(part), 0) + PART_GAP_PX * (parts.length - 1);
      return need <= room + SLACK_PX;
    });
    list.classList.remove("as-one");
    names.forEach((name, index) => name && (name.style.cssText = wraps[index]));
    list.scrollTop = scrolled;
    if (fits !== this.oneLine) {
      this.oneLine = fits;
      return false;
    }
    return true;
  }
  /** The card's inline style: the height it is held to, or the most its list takes while it follows its content. */
  cardStyle() {
    return heightStyle(this.config ?? {}, this.layout) || `--github-repos-list: ${listHeight(this.config ?? {})}px`;
  }
  shouldUpdate(changed) {
    const previous = changed.get("hass");
    if (!this.observing) {
      return true;
    }
    if (!changed.has("hass") || changed.size > 1 || !previous || !this.hass) {
      return true;
    }
    if (previous.entities !== this.hass.entities || previous.devices !== this.hass.devices || previous.locale !== this.hass.locale) {
      return true;
    }
    if (this.sensorsOf !== this.hass.entities) {
      this.sensorsOf = this.hass.entities;
      this.sensors = [...githubSensors(this.hass).values()].flatMap((keys) => [...keys.values()]);
    }
    const watched = this.config?.unreleased_entity ? [...this.sensors, this.config.unreleased_entity] : this.sensors;
    return watched.some((entity) => previous.states[entity] !== this.hass?.states[entity]);
  }
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    const followed = reposOf(this.hass, this.config.unreleased_entity);
    const { shown, missing } = selectRepos(followed, this.config);
    const config = this.config;
    const busy = config.fold_quiet ? shown.filter((repo) => hasTodo(repo, config)) : shown;
    const quiet = config.fold_quiet ? shown.filter((repo) => !hasTodo(repo, config)) : [];
    const columns = this.columns(shown);
    this.versions = shown.some((repo) => repo.version);
    const classes = [
      heightStyle(config, this.layout) ? "held" : "follows",
      `numbers-${config.numbers_look ?? DEFAULT_NUMBERS_LOOK}`,
      this.oneLine && "one-line",
      !columns.length && "bare",
      this.narrow && "narrow",
      this.sliding && "look-sliding"
    ];
    this.chars = {
      version: Math.max(0, ...shown.map((repo) => repo.version?.length ?? 0)),
      number: Math.max(1, ...columns.map((column) => column.chars))
    };
    return b2`
            <ha-card class="${classes.filter(Boolean).join(" ")}" style=${this.cardStyle()}>
                ${// An icon alone is a header too, as on the other cards.
    config.title?.trim() || config.icon ? b2`<div class="look-header">
                              ${config.icon ? b2`<span class="look-disc"><ha-icon icon=${config.icon}></ha-icon></span>` : A}
                              ${config.title?.trim() ? b2`<div class="look-title" title=${config.title}>${config.title}</div>` : A}
                          </div>` : A}
                ${shown.length ? [this.missingLine(missing), this.unreleasedLine()] : this.noRepos(missing, followed.length > 0)}
                ${shown.length ? b2`<div class="list look-scroll" @transitionend=${this.slid}>
                              ${this.group(busy, shown, columns)} ${quiet.length ? this.quietLine(quiet.length) : A}
                              ${quiet.length ? this.fold(this.group(quiet, shown, columns)) : A}
                          </div>` : A}
            </ha-card>
        `;
  }
  missingText(missing) {
    return this.text(missing.length === 1 ? "common.missing_one" : "common.missing_other", { count: String(missing.length) });
  }
  /** Over the repos: how many of those listed aren't followed, with their names behind the line's button. */
  missingLine(missing) {
    return missing.length ? this.line("mdi:help-circle-outline", this.missingText(missing), missing) : A;
  }
  /** Over the repos: that the sensor of unreleased work can't be read, as the versions then look released when they may not be. */
  unreleasedLine() {
    const entity = this.config?.unreleased_entity;
    const sensor = this.hass?.states[entity ?? ""];
    if (!entity || knowsUnreleased(sensor)) {
      return A;
    }
    return sensor ? this.line("mdi:cloud-off-outline", this.text("common.unreleased_unread"), [entity]) : this.line("mdi:help-circle-outline", this.text("common.unreleased_missing"), [entity]);
  }
  line(icon, text, ids) {
    return b2`<div class="look-message">
            <ha-icon icon=${icon}></ha-icon>
            <div class="look-message-text"><span class="look-message-words">${text}</span> ${idsInfo(ids)}</div>
        </div>`;
  }
  /** In place of the repos: none of those listed is followed, nothing is, or the card's own options leave all of them out. */
  noRepos(missing, followed) {
    if (missing.length) {
      return problem("missing", this.missingText(missing), { ids: missing });
    }
    return followed ? nothingToShow("mdi:source-repository", this.text("common.none_shown")) : problem("setup", this.text("common.no_repos"));
  }
  /**
   * Repos in a panel for each owner when the card shows more than one, and otherwise as they are: an owner the same
   * on every line tells nothing, so it is left to the tooltip.
   */
  group(repos, shown, columns) {
    if (new Set(shown.map((repo) => repo.owner.toLowerCase())).size < 2) {
      return repos.map((repo) => this.repo(repo, columns));
    }
    return byOwner(repos).map(({ owner, repos: own }) => {
      const count = this.text(own.length === 1 ? "common.owner_repos_one" : "common.owner_repos_other", {
        count: String(own.length)
      });
      return b2`
                <div class="panel">
                    <div class="owner">
                        <span class="owner-name">${owner}</span><span class="count" title=${count} aria-label=${count}>${own.length}</span>
                    </div>
                    ${own.map((repo) => this.repo(repo, columns))}
                </div>
            `;
    });
  }
  /** One repo: its name with the version on the right, and its numbers under them, or between them on one line. */
  repo(repo, columns) {
    const body = b2`
            <span class="top">
                <span class="full-name" title=${repo.fullName}>
                    <span class="name">${repo.name}</span>
                </span>
                ${repo.version ? b2`<span class="version ${repo.unreleased ? "unreleased" : ""}" title=${this.versionTitle(repo)}
                              >${repo.version}</span
                          >` : this.versions ? b2`<span class="version empty"></span>` : A}
            </span>
            ${columns.length ? b2`<span class="numbers">${columns.map((column) => this.number(repo, column))}</span>` : A}
        `;
    if (this.config && (this.config.tap ?? DEFAULT_TAP) === "more_info") {
      if (isSingle(this.config)) {
        if (!hasGestures(this.config)) {
          return b2`<div class="repo">${body}</div>`;
        }
        this.actsOn = repo.entity;
        return b2`<button
                    class="repo"
                    @pointerdown=${(event) => this.gestures.pointerDown(event)}
                    @pointerup=${() => this.gestures.pointerUp()}
                    @pointercancel=${() => this.gestures.pointerUp()}
                    @pointerleave=${() => this.gestures.pointerUp()}
                    @click=${() => this.gestures.click()}
                >
                    ${body}
                </button>`;
      }
      return b2`<button class="repo" @click=${() => this.moreInfo(repo.entity)}>${body}</button>`;
    }
    return b2`<a class="repo" href=${repo.url} target="_blank" rel="noopener noreferrer">${body}</a>`;
  }
  /** What a version's pill says of it: the latest release, or commits after it, with their number where it is known. */
  versionTitle(repo) {
    if (!repo.unreleased) {
      return this.text("common.latest_release");
    }
    if (!repo.commits) {
      return this.text("common.unreleased");
    }
    return this.text(repo.commits === 1 ? "common.unreleased_count_one" : "common.unreleased_count_other", {
      count: String(repo.commits)
    });
  }
  /** A number in its column. Stars, issues and pull requests are coloured when there are some; a missing number is a dash. */
  number(repo, column) {
    const value = repo.numbers[column.key];
    const kind = COLOURED[column.key] ?? "";
    return b2`<span class="number ${value ? kind : "zero"}" title=${this.text(`numbers.${column.key}`)}>
            <ha-icon icon=${column.icon}></ha-icon>${value === void 0 ? "\u2013" : formatNumber(value, this.language())}
        </span>`;
  }
  /** The line that stands for the quiet repos and folds them open and shut. */
  quietLine(count) {
    return b2`<button class="quiet" aria-expanded=${this.open} @click=${this.toggle}>
            <ha-icon class="tick" icon="mdi:check"></ha-icon>
            <span class="quiet-text">${this.text(count === 1 ? "common.quiet_one" : "common.quiet_other", { count: String(count) })}</span>
            <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
        </button>`;
  }
  /** The quiet repos, which slide open and shut. Shut, they stay in the page, so the change can be animated. */
  fold(content) {
    return b2`<div class="fold ${this.open ? "open" : ""}" ?inert=${!this.open}>
            <div class="fold-in">${content}</div>
        </div>`;
  }
  /** The shown numbers' columns, each with the length of its widest number. The columns are as wide as the widest of all. */
  columns(repos) {
    const language = this.language();
    return shownNumbers(this.config ?? { type: "" }).map(({ key: key2, icon }) => {
      return { key: key2, icon, chars: Math.max(1, ...repos.map((repo) => formatNumber(repo.numbers[key2] ?? 0, language).length)) };
    });
  }
  /** Home Assistant's own handler runs the action, for the repo's sensor. */
  act(action) {
    const { tap_action, hold_action, double_tap_action } = this.config ?? {};
    const config = { entity: this.actsOn, tap_action, hold_action, double_tap_action };
    this.dispatchEvent(new CustomEvent("hass-action", { detail: { config, action }, bubbles: true, composed: true }));
  }
  moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  /** A text in the viewer's language, with `{name}` in it replaced, so a translation can put the value where it reads right. */
  text(key2, values = {}) {
    return translate(this.language(), key2).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }
  language() {
    return this.hass?.locale?.language || this.hass?.language || browserLanguage();
  }
  static get styles() {
    return [
      lookHeader,
      lookMessage,
      lookScroll,
      i`
                /* A column, so that held to a height the title and the messages stay put and the list scrolls. */
                ha-card {
                    box-sizing: border-box;
                    /* ha-card's own transition covers every property, so a change of its height would animate. */
                    transition: none;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    padding: 16px;
                    font-variant-numeric: tabular-nums;
                    /* How far a row reaches past its text. Its hover reaches 4 px. */
                    --github-repos-tint: 6px;
                    --github-repos-stars: var(--github-repos-stars-color, #bf8700);
                    --github-repos-issues: var(--github-repos-issues-color, #2da44e);
                    --github-repos-pulls: var(--github-repos-pulls-color, #8957e5);
                    --github-repos-unreleased: var(--github-repos-unreleased-color, var(--warning-color, #ffa600));
                }

                /* Under 400 px the card's padding is 12 px. A row still reaches 4 px past its text. */
                ha-card.narrow {
                    padding: 12px;
                    --look-pad: 12px;
                    --github-repos-tint: 4px;
                }

                /* The scrollbar is 1 px out of the padding's middle, so it stays off a row's hover. */
                .narrow .list {
                    --look-before-bar: 5px;
                }

                /* Named, as card-mod may put an element of its own first in the card. */
                .look-header ~ *,
                .look-message ~ .list {
                    margin-top: 8px;
                }

                /* A row reaches past its text at both ends, for its hover and its focus ring: the list makes room for it at its start, and at its end it is the room the scrollbar leaves. */
                .list {
                    flex: 1 1 auto;
                    min-height: 0;
                    margin-inline-start: calc(-1 * var(--github-repos-tint));
                    padding-inline-start: var(--github-repos-tint);
                }

                /* Following its content, the list is as tall as its repos, up to the height the config gives it. */
                .follows > .list {
                    flex: 0 1 auto;
                    max-height: var(--github-repos-list);
                }

                /*
                 * The bar starts and ends where the rows' text does: inside a repo's padding, or the quiet line's while
                 * the fold is shut, and level with the edge of an owner's panel where one starts or ends the list.
                 */
                .list {
                    --github-repos-track: 10px;
                }

                .numbers-tiles .list {
                    --github-repos-track: 8px;
                }

                .one-line .list,
                .bare .list {
                    --github-repos-track: 6px;
                }

                .list::-webkit-scrollbar-track {
                    margin-block: var(--github-repos-track);
                }

                .list:has(> .quiet):not(:has(> .fold.open))::-webkit-scrollbar-track {
                    margin-bottom: 6px;
                }

                .list:has(> .panel:first-child)::-webkit-scrollbar-track {
                    margin-top: 0;
                }

                .list:has(> .panel:last-child)::-webkit-scrollbar-track,
                .list:has(> .fold.open > .fold-in > .panel:last-child)::-webkit-scrollbar-track {
                    margin-bottom: 0;
                }

                /* The card slides to its new height with the fold that changes it. */
                ha-card.look-sliding {
                    transition: min-height var(--ha-animation-duration-normal, 250ms) ease;
                }

                /* A repo on two lines: its name and version, and its numbers under them. */
                .repo,
                .quiet {
                    position: relative;
                    display: block;
                    box-sizing: border-box;
                    width: calc(100% + 2 * var(--github-repos-tint));
                    min-height: 64px;
                    margin: 0 calc(-1 * var(--github-repos-tint));
                    padding: 10px var(--github-repos-tint);
                    border: none;
                    border-radius: 8px;
                    background: none;
                    color: inherit;
                    font: inherit;
                    text-align: left;
                    text-decoration: none;
                    cursor: pointer;
                    /* Keeps the lit area behind the row's own content and in front of what is behind the row. */
                    isolation: isolate;
                }

                /* A long press is the repo's own action, not the start of a text selection. */
                button.repo {
                    user-select: none;
                    -webkit-touch-callout: none;
                }

                div.repo {
                    cursor: default;
                }

                /*
                 * What lights on hover is drawn inside the row and reaches 4 px past the row's text at both ends, which
                 * keeps it off the scrollbar. It is 2 px off the rule above the row and the one under it.
                 */
                .repo::after {
                    content: "";
                    position: absolute;
                    inset: 3px calc(var(--github-repos-tint) - 4px) 2px;
                    z-index: -1;
                    border-radius: 8px;
                }

                /* A rule above each row but the first. It is a line of its own, as wide as the row's text, as one drawn by the row would bend with its corners. */
                .repo::before,
                .quiet::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: var(--github-repos-tint);
                    right: var(--github-repos-tint);
                    border-top: 1px solid var(--divider-color);
                }

                .list > :first-child::before,
                .owner + .repo::before,
                .panel + .quiet::before {
                    content: none;
                }

                /* Inside the row, as the list scrolls and so clips whatever is drawn outside it. */
                .repo:focus-visible,
                .quiet:focus-visible {
                    outline: 2px solid var(--primary-color);
                    outline-offset: -2px;
                }

                .top {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    line-height: 20px;
                }

                /* The name wraps rather than being cut: a name cut short is another repo. */
                .full-name {
                    flex: 1;
                    min-width: 0;
                    display: flex;
                    font-size: 14px;
                }

                .name {
                    flex: none;
                    max-width: 100%;
                    font-weight: var(--ha-font-weight-medium, 500);
                    overflow-wrap: anywhere;
                }

                .version {
                    flex: none;
                    min-width: 44px;
                    box-sizing: border-box;
                    padding: 0 8px;
                    border-radius: 999px;
                    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    color: var(--secondary-text-color);
                    font-size: 12px;
                    line-height: 18px;
                    text-align: center;
                    white-space: nowrap;
                    /* Its width on one line, where every version is as wide as the widest. */
                    --one-line-version: max(44px, calc(var(--version-chars) * 1ch + 16px));
                }

                .version.unreleased {
                    background: color-mix(in srgb, var(--github-repos-unreleased) 15%, transparent);
                    color: var(--github-repos-unreleased);
                }

                .version.empty {
                    display: none;
                }

                /*
                 * The numbers in columns of one width, each number centred in its own. On two lines the columns share the
                 * row, and go to a line more only when a column would be narrower than its widest number.
                 */
                .numbers {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(calc(var(--number-chars) * 1ch + 20px), 1fr));
                    margin-top: 3px;
                    line-height: 20px;
                }

                .number {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 3px;
                    box-sizing: border-box;
                    min-width: 0;
                    font-size: 13px;
                    white-space: nowrap;
                    color: var(--secondary-text-color);
                }

                .number ha-icon,
                .quiet .tick {
                    --mdc-icon-size: 16px;
                    width: 16px;
                    height: 16px;
                    display: inline-flex;
                    flex: none;
                }

                .number.zero {
                    opacity: 0.6;
                }

                .number.stars {
                    color: var(--github-repos-stars);
                }

                .number.issues {
                    color: var(--github-repos-issues);
                }

                .number.pulls {
                    color: var(--github-repos-pulls);
                }

                .numbers-rules .number + .number {
                    border-left: 1px solid color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
                }

                .numbers-tiles .repo {
                    padding-top: 8px;
                    padding-bottom: 8px;
                }

                .numbers-tiles .numbers {
                    gap: 4px;
                    margin-top: 4px;
                }

                .numbers-tiles .number {
                    padding: 2px 0;
                    border-radius: 6px;
                    background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
                }

                /* Every repo on one line, the name, the numbers and the version at the end, when all of them fit.
                   With no numbers shown a repo is one line anyway. */
                .one-line .repo,
                .bare .repo,
                .quiet {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    min-height: 32px;
                    padding-top: 0;
                    padding-bottom: 0;
                }

                .one-line .top {
                    display: contents;
                }

                .one-line .full-name {
                    flex: 1 1 auto;
                }

                /*
                 * As on one line, which measure() lays the parts out as in either layout: every version as wide as the
                 * widest, an empty one keeping its room, and the numbers' columns as wide as the widest number of all.
                 */
                .one-line .version,
                .as-one .version {
                    order: 1;
                    display: block;
                    width: var(--one-line-version);
                }

                .one-line .version.empty,
                .as-one .version.empty {
                    visibility: hidden;
                }

                .one-line .numbers,
                .as-one .numbers {
                    display: flex;
                    flex: none;
                    width: max-content;
                    margin-top: 0;
                }

                /* The icon, its gap and 5 px of air. */
                .one-line .number,
                .as-one .number {
                    width: calc(var(--number-chars) * 1ch + 24px);
                }

                /* Between rules a number keeps 3 px at each end, beside the rule's own pixel. */
                .numbers-rules.one-line .number,
                .numbers-rules .as-one .number {
                    width: calc(var(--number-chars) * 1ch + 26px);
                }

                /* A tile keeps 3 px inside each end, on one line and as the least its column gets on two. */
                .numbers-tiles.one-line .number,
                .numbers-tiles .as-one .number {
                    width: calc(var(--number-chars) * 1ch + 25px);
                }

                .numbers-tiles .numbers {
                    grid-template-columns: repeat(auto-fit, minmax(calc(var(--number-chars) * 1ch + 25px), 1fr));
                }

                .quiet {
                    gap: 8px;
                    font-size: 13px;
                    color: var(--secondary-text-color);
                }

                /*
                 * The chevron stands where the line's content ends. The arrow is narrower than its 20 px icon, so the icon
                 * is in a box that shows 15 px of it and clips, and the icon's corners reach nowhere as it turns.
                 */
                .chev-end {
                    flex: none;
                    width: 15px;
                    height: 20px;
                    margin-left: auto;
                    overflow: hidden;
                }

                /* Points right while the fold is shut and turns down as it opens. */
                .chev {
                    display: flex;
                    width: 20px;
                    --mdc-icon-size: 20px;
                    transition: transform var(--ha-animation-duration-normal, 250ms) ease;
                }

                .quiet[aria-expanded="true"] .chev {
                    transform: rotate(90deg);
                }

                /* An owner's repos are a panel, the owner its first line, when the card shows more than one owner. A lit row keeps 4 px off its every side. */
                .panel {
                    padding: 4px calc(var(--github-repos-tint) + 4px);
                    border-radius: 10px;
                    background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
                }

                .panel + .panel,
                .panel + .quiet,
                .fold-in > .panel:first-child {
                    margin-top: 10px;
                }

                .owner {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 6px 0;
                    font-size: 14px;
                    font-weight: 600;
                    line-height: 18px;
                }

                .owner-name {
                    min-width: 0;
                    overflow-wrap: anywhere;
                }

                .owner .count {
                    flex: none;
                    margin-left: auto;
                    padding: 0 8px;
                    border-radius: 999px;
                    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    color: var(--secondary-text-color);
                    font-size: 12px;
                    font-weight: 400;
                }

                .fold {
                    display: grid;
                    grid-template-rows: 0fr;
                    transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
                }

                .fold.open {
                    grid-template-rows: 1fr;
                }

                /* It clips while it slides, so it reaches as far as a row's hover does. */
                .fold-in {
                    min-height: 0;
                    overflow: hidden;
                    margin: 0 calc(-1 * var(--github-repos-tint));
                    padding: 0 var(--github-repos-tint);
                }

                /* A touch leaves nothing lit, and nothing lights in the primary colour, which is for what is chosen. */
                @media (hover: hover) {
                    :is(a, button).repo:hover::after {
                        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    }

                    .quiet:hover .chev {
                        color: var(--primary-text-color);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .fold,
                    .chev,
                    ha-card.look-sliding {
                        transition: none;
                    }
                }
            `,
      fadeStyles
    ];
  }
};
__decorateClass([
  n4({ attribute: false })
], GithubReposCard.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], GithubReposCard.prototype, "layout", 2);
__decorateClass([
  r5()
], GithubReposCard.prototype, "config", 2);
__decorateClass([
  r5()
], GithubReposCard.prototype, "open", 2);
__decorateClass([
  r5()
], GithubReposCard.prototype, "sliding", 2);
__decorateClass([
  r5()
], GithubReposCard.prototype, "oneLine", 2);
__decorateClass([
  r5()
], GithubReposCard.prototype, "narrow", 2);
GithubReposCard = __decorateClass([
  t3("github-repos-card")
], GithubReposCard);
export {
  GithubReposCard
};
