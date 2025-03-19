!function(){function t(t,e,i,n){Object.defineProperty(t,e,{get:i,set:n,enumerable:!0,configurable:!0})}var e,i,n,r,s,o,l,a="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},u={},h={},d=a.parcelRequire94c2;null==d&&((d=function(t){if(t in u)return u[t].exports;if(t in h){var e=h[t];delete h[t];var i={id:t,exports:{}};return u[t]=i,e.call(i.exports,i,i.exports),i.exports}var n=Error("Cannot find module '"+t+"'");throw n.code="MODULE_NOT_FOUND",n}).register=function(t,e){h[t]=e},a.parcelRequire94c2=d);var c=d.register;c("2iyuA",function(e,i){t(e.exports,"css",function(){return d("5GFGm").css}),t(e.exports,"html",function(){return d("ixjY2").html}),t(e.exports,"LitElement",function(){return d("3CXJB").LitElement}),t(e.exports,"nothing",function(){return d("ixjY2").nothing}),t(e.exports,"isServer",function(){return d("5RAL7").isServer}),d("kX2el"),d("ixjY2"),d("3CXJB"),d("5RAL7")}),c("kX2el",function(e,i){t(e.exports,"defaultConverter",function(){return x}),t(e.exports,"notEqual",function(){return b}),t(e.exports,"ReactiveElement",function(){return w}),t(e.exports,"css",function(){return d("5GFGm").css});var n,r,s,o,l=d("aZ6XD"),a=d("5GFGm");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let{is:u,defineProperty:h,getOwnPropertyDescriptor:c,getOwnPropertyNames:p,getOwnPropertySymbols:f,getPrototypeOf:v}=Object,g=globalThis,m=g.trustedTypes,y=m?m.emptyScript:"",$=g.reactiveElementPolyfillSupport,_=(t,e)=>t,x={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!u(t,e),A={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:b};null!==(r=(n=Symbol).metadata)&&void 0!==r||(n.metadata=Symbol("metadata")),null!==(s=g.litPropertyMetadata)&&void 0!==s||(g.litPropertyMetadata=new WeakMap);class w extends HTMLElement{static addInitializer(t){var e;this._$Ei(),(null!==(e=this.l)&&void 0!==e?e:this.l=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=A){if(e.state&&(e.attribute=!1),this._$Ei(),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&h(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){var n;let{get:r,set:s}=null!==(n=c(this.prototype,t))&&void 0!==n?n:{get(){return this[e]},set(t){this[e]=t}};return{get(){return null==r?void 0:r.call(this)},set(e){let n=null==r?void 0:r.call(this);s.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){var e;return null!==(e=this.elementProperties.get(t))&&void 0!==e?e:A}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;let t=v(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){let t=this.properties;for(let e of[...p(t),...f(t)])this.createProperty(e,t[e])}let t=this[Symbol.metadata];if(null!==t){let e=litPropertyMetadata.get(t);if(void 0!==e)for(let[t,i]of e)this.elementProperties.set(t,i)}for(let[t,e]of(this._$Eh=new Map,this.elementProperties)){let i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t))for(let i of new Set(t.flat(1/0).reverse()))e.unshift((0,a.getCompatibleStyle)(i));else void 0!==t&&e.push((0,a.getCompatibleStyle)(t));return e}static _$Eu(t,e){let i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}_$Ev(){var t;this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),null===(t=this.constructor.l)||void 0===t||t.forEach(t=>t(this))}addController(t){var e,i;(null!==(i=this._$EO)&&void 0!==i?i:this._$EO=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&(null===(e=t.hostConnected)||void 0===e||e.call(t))}removeController(t){var e;null===(e=this._$EO)||void 0===e||e.delete(t)}_$E_(){let t=new Map;for(let e of this.constructor.elementProperties.keys())this.hasOwnProperty(e)&&(t.set(e,this[e]),delete this[e]);t.size>0&&(this._$Ep=t)}createRenderRoot(){var t;let e=null!==(t=this.shadowRoot)&&void 0!==t?t:this.attachShadow(this.constructor.shadowRootOptions);return(0,a.adoptStyles)(e,this.constructor.elementStyles),e}connectedCallback(){var t,e;null!==(e=this.renderRoot)&&void 0!==e||(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(t=this._$EO)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostConnected)||void 0===e?void 0:e.call(t)})}enableUpdating(t){}disconnectedCallback(){var t;null===(t=this._$EO)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostDisconnected)||void 0===e?void 0:e.call(t)})}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$EC(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){var r;let s=(void 0!==(null===(r=i.converter)||void 0===r?void 0:r.toAttribute)?i.converter:x).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){var r;let t=i.getPropertyOptions(n),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==(null===(r=t.converter)||void 0===r?void 0:r.fromAttribute)?t.converter:x;this._$Em=n,this[n]=s.fromAttribute(e,t.type),this._$Em=null}}requestUpdate(t,e,i){if(void 0!==t){var n;if(null!=i||(i=this.constructor.getPropertyOptions(t)),!(null!==(n=i.hasChanged)&&void 0!==n?n:b)(this[t],e))return;this.P(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$ET())}P(t,e,i){var n;this._$AL.has(t)||this._$AL.set(t,e),!0===i.reflect&&this._$Em!==t&&(null!==(n=this._$Ej)&&void 0!==n?n:this._$Ej=new Set).add(t)}_$ET(){var t=this;return(0,l._)(function*(){t.isUpdatePending=!0;try{yield t._$ES}catch(t){Promise.reject(t)}let e=t.scheduleUpdate();return null!=e&&(yield e),!t.isUpdatePending})()}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t,e;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(null!==(t=this.renderRoot)&&void 0!==t||(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,i]of e)!0!==i.wrapped||this._$AL.has(t)||void 0===this[t]||this.P(t,this[t],i)}let i=!1,n=this._$AL;try{(i=this.shouldUpdate(n))?(this.willUpdate(n),null===(e=this._$EO)||void 0===e||e.forEach(t=>{var e;return null===(e=t.hostUpdate)||void 0===e?void 0:e.call(t)}),this.update(n)):this._$EU()}catch(t){throw i=!1,this._$EU(),t}i&&this._$AE(n)}willUpdate(t){}_$AE(t){var e;null===(e=this._$EO)||void 0===e||e.forEach(t=>{var e;return null===(e=t.hostUpdated)||void 0===e?void 0:e.call(t)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EU(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Ej&&(this._$Ej=this._$Ej.forEach(t=>this._$EC(t,this[t]))),this._$EU()}updated(t){}firstUpdated(t){}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}}w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[_("elementProperties")]=new Map,w[_("finalized")]=new Map,null==$||$({ReactiveElement:w}),(null!==(o=g.reactiveElementVersions)&&void 0!==o?o:g.reactiveElementVersions=[]).push("2.0.4")}),c("aZ6XD",function(e,i){function n(t,e,i,n,r,s,o){try{var l=t[s](o),a=l.value}catch(t){i(t);return}l.done?e(a):Promise.resolve(a).then(n,r)}function r(t){return function(){var e=this,i=arguments;return new Promise(function(r,s){var o=t.apply(e,i);function l(t){n(o,r,s,l,a,"next",t)}function a(t){n(o,r,s,l,a,"throw",t)}l(void 0)})}}t(e.exports,"_",function(){return r})}),c("5GFGm",function(e,i){t(e.exports,"css",function(){return u}),t(e.exports,"adoptStyles",function(){return h}),t(e.exports,"getCompatibleStyle",function(){return d});/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let n=globalThis,r=n.ShadowRoot&&(void 0===n.ShadyCSS||n.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;class l{get styleSheet(){let t=this.o,e=this.t;if(r&&void 0===t){let i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}}let a=t=>new l("string"==typeof t?t:t+"",void 0,s),u=(t,...e)=>new l(1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]),t,s),h=(t,e)=>{if(r)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let i of e){let e=document.createElement("style"),r=n.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=i.cssText,t.appendChild(e)}},d=r?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return a(e)})(t):t}),c("ixjY2",function(e,i){var n;t(e.exports,"html",function(){return C}),t(e.exports,"svg",function(){return E}),t(e.exports,"mathml",function(){return S}),t(e.exports,"noChange",function(){return P}),t(e.exports,"nothing",function(){return O}),t(e.exports,"render",function(){return z});let r=globalThis,s=r.trustedTypes,o=s?s.createPolicy("lit-html",{createHTML:t=>t}):void 0,l="$lit$",a=`lit$${Math.random().toFixed(9).slice(2)}$`,u="?"+a,h=`<${u}>`,d=document,c=()=>d.createComment(""),p=t=>null===t||"object"!=typeof t&&"function"!=typeof t,f=Array.isArray,v=t=>f(t)||"function"==typeof(null==t?void 0:t[Symbol.iterator]),g="[ 	\n\f\r]",m=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,y=/-->/g,$=/>/g,_=RegExp(`>|${g}(?:([^\\s"'>=/]+)(${g}*=${g}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),x=/'/g,b=/"/g,A=/^(?:script|style|textarea|title)$/i,w=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),C=w(1),E=w(2),S=w(3),P=Symbol.for("lit-noChange"),O=Symbol.for("lit-nothing"),U=new WeakMap,L=d.createTreeWalker(d,129);function H(t,e){if(!f(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==o?o.createHTML(e):e}let j=(t,e)=>{let i=t.length-1,n=[],r,s=2===e?"<svg>":3===e?"<math>":"",o=m;for(let e=0;e<i;e++){let i=t[e],u,d,c=-1,p=0;for(;p<i.length&&(o.lastIndex=p,null!==(d=o.exec(i)));)p=o.lastIndex,o===m?"!--"===d[1]?o=y:void 0!==d[1]?o=$:void 0!==d[2]?(A.test(d[2])&&(r=RegExp("</"+d[2],"g")),o=_):void 0!==d[3]&&(o=_):o===_?">"===d[0]?(o=null!=r?r:m,c=-1):void 0===d[1]?c=-2:(c=o.lastIndex-d[2].length,u=d[1],o=void 0===d[3]?_:'"'===d[3]?b:x):o===b||o===x?o=_:o===y||o===$?o=m:(o=_,r=void 0);let f=o===_&&t[e+1].startsWith("/>")?" ":"";s+=o===m?i+h:c>=0?(n.push(u),i.slice(0,c)+l+i.slice(c)+a+f):i+a+(-2===c?e:f)}return[H(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class R{static createElement(t,e){let i=d.createElement("template");return i.innerHTML=t,i}constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let r=0,o=0,h=t.length-1,d=this.parts,[p,f]=j(t,e);if(this.el=R.createElement(p,i),L.currentNode=this.el.content,2===e||3===e){let t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=L.nextNode())&&d.length<h;){if(1===n.nodeType){if(n.hasAttributes())for(let t of n.getAttributeNames())if(t.endsWith(l)){let e=f[o++],i=n.getAttribute(t).split(a),s=/([.?@])?(.*)/.exec(e);d.push({type:1,index:r,name:s[2],strings:i,ctor:"."===s[1]?V:"?"===s[1]?B:"@"===s[1]?q:T}),n.removeAttribute(t)}else t.startsWith(a)&&(d.push({type:6,index:r}),n.removeAttribute(t));if(A.test(n.tagName)){let t=n.textContent.split(a),e=t.length-1;if(e>0){n.textContent=s?s.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],c()),L.nextNode(),d.push({type:2,index:++r});n.append(t[e],c())}}}else if(8===n.nodeType){if(n.data===u)d.push({type:2,index:r});else{let t=-1;for(;-1!==(t=n.data.indexOf(a,t+1));)d.push({type:7,index:r}),t+=a.length-1}}r++}}}function M(t,e,i=t,n){var r,s,o;if(e===P)return e;let l=void 0!==n?null===(r=i._$Co)||void 0===r?void 0:r[n]:i._$Cl,a=p(e)?void 0:e._$litDirective$;return(null==l?void 0:l.constructor)!==a&&(null==l||null===(s=l._$AO)||void 0===s||s.call(l,!1),void 0===a?l=void 0:(l=new a(t))._$AT(t,i,n),void 0!==n?(null!==(o=i._$Co)&&void 0!==o?o:i._$Co=[])[n]=l:i._$Cl=l),void 0!==l&&(e=M(t,l._$AS(t,e.values),l,n)),e}class k{get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){var e;let{el:{content:i},parts:n}=this._$AD,r=(null!==(e=null==t?void 0:t.creationScope)&&void 0!==e?e:d).importNode(i,!0);L.currentNode=r;let s=L.nextNode(),o=0,l=0,a=n[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new N(s,s.nextSibling,this,t):1===a.type?e=new a.ctor(s,a.name,a.strings,this,t):6===a.type&&(e=new D(s,this,t)),this._$AV.push(e),a=n[++l]}o!==(null==a?void 0:a.index)&&(s=L.nextNode(),o++)}return L.currentNode=d,r}p(t){let e=0;for(let i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}}class N{get _$AU(){var t,e;return null!==(e=null===(t=this._$AM)||void 0===t?void 0:t._$AU)&&void 0!==e?e:this._$Cv}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return void 0!==e&&11===(null==t?void 0:t.nodeType)&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){p(t=M(this,t,e))?t===O||null==t||""===t?(this._$AH!==O&&this._$AR(),this._$AH=O):t!==this._$AH&&t!==P&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):v(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==O&&p(this._$AH)?this._$AA.nextSibling.data=t:this.T(d.createTextNode(t)),this._$AH=t}$(t){var e;let{values:i,_$litType$:n}=t,r="number"==typeof n?this._$AC(t):(void 0===n.el&&(n.el=R.createElement(H(n.h,n.h[0]),this.options)),n);if((null===(e=this._$AH)||void 0===e?void 0:e._$AD)===r)this._$AH.p(i);else{let t=new k(r,this),e=t.u(this.options);t.p(i),this.T(e),this._$AH=t}}_$AC(t){let e=U.get(t.strings);return void 0===e&&U.set(t.strings,e=new R(t)),e}k(t){f(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let r of t)n===e.length?e.push(i=new N(this.O(c()),this.O(c()),this,this.options)):i=e[n],i._$AI(r),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){var i;for(null===(i=this._$AP)||void 0===i||i.call(this,!1,!0,e);t&&t!==this._$AB;){let e=t.nextSibling;t.remove(),t=e}}setConnected(t){var e;void 0===this._$AM&&(this._$Cv=t,null===(e=this._$AP)||void 0===e||e.call(this,t))}constructor(t,e,i,n){var r;this.type=2,this._$AH=O,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=null===(r=null==n?void 0:n.isConnected)||void 0===r||r}}class T{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(t,e=this,i,n){let r=this.strings,s=!1;if(void 0===r)(s=!p(t=M(this,t,e,0))||t!==this._$AH&&t!==P)&&(this._$AH=t);else{let n,o;let l=t;for(t=r[0],n=0;n<r.length-1;n++)(o=M(this,l[i+n],e,n))===P&&(o=this._$AH[n]),s||(s=!p(o)||o!==this._$AH[n]),o===O?t=O:t!==O&&(t+=(null!=o?o:"")+r[n+1]),this._$AH[n]=o}s&&!n&&this.j(t)}j(t){t===O?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=t?t:"")}constructor(t,e,i,n,r){this.type=1,this._$AH=O,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=O}}class V extends T{j(t){this.element[this.name]=t===O?void 0:t}constructor(){super(...arguments),this.type=3}}class B extends T{j(t){this.element.toggleAttribute(this.name,!!t&&t!==O)}constructor(){super(...arguments),this.type=4}}class q extends T{_$AI(t,e=this){var i;if((t=null!==(i=M(this,t,e,0))&&void 0!==i?i:O)===P)return;let n=this._$AH,r=t===O&&n!==O||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,s=t!==O&&(n===O||r);r&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e,i;"function"==typeof this._$AH?this._$AH.call(null!==(i=null===(e=this.options)||void 0===e?void 0:e.host)&&void 0!==i?i:this.element,t):this._$AH.handleEvent(t)}constructor(t,e,i,n,r){super(t,e,i,n,r),this.type=5}}class D{get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t)}constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}}let I=r.litHtmlPolyfillSupport;null==I||I(R,N),(null!==(n=r.litHtmlVersions)&&void 0!==n?n:r.litHtmlVersions=[]).push("3.2.1");let z=(t,e,i)=>{var n,r;let s=null!==(n=null==i?void 0:i.renderBefore)&&void 0!==n?n:e,o=s._$litPart$;if(void 0===o){let t=null!==(r=null==i?void 0:i.renderBefore)&&void 0!==r?r:null;s._$litPart$=o=new N(e.insertBefore(c(),t),t,void 0,null!=i?i:{})}return o._$AI(t),o}}),c("3CXJB",function(e,i){t(e.exports,"css",function(){return d("5GFGm").css}),t(e.exports,"ReactiveElement",function(){return d("kX2el").ReactiveElement}),t(e.exports,"html",function(){return d("ixjY2").html}),t(e.exports,"noChange",function(){return d("ixjY2").noChange}),t(e.exports,"nothing",function(){return d("ixjY2").nothing}),t(e.exports,"render",function(){return d("ixjY2").render}),t(e.exports,"LitElement",function(){return u});var n,r,s,o,l=d("kX2el"),a=d("ixjY2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class u extends l.ReactiveElement{createRenderRoot(){var t,e;let i=super.createRenderRoot();return null!==(e=(t=this.renderOptions).renderBefore)&&void 0!==e||(t.renderBefore=i.firstChild),i}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=(0,a.render)(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),null===(t=this._$Do)||void 0===t||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),null===(t=this._$Do)||void 0===t||t.setConnected(!1)}render(){return a.noChange}constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}}u._$litElement$=!0,u.finalized=!0,null===(n=(r=globalThis).litElementHydrateSupport)||void 0===n||n.call(r,{LitElement:u});let h=globalThis.litElementPolyfillSupport;null==h||h({LitElement:u}),(null!==(o=(s=globalThis).litElementVersions)&&void 0!==o?o:s.litElementVersions=[]).push("4.1.1")}),c("5RAL7",function(e,i){t(e.exports,"isServer",function(){return n});/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let n=!1}),c("c5ICv",function(e,i){t(e.exports,"customElement",function(){return d("4eRc2").customElement}),t(e.exports,"property",function(){return d("1vUG2").property}),t(e.exports,"state",function(){return d("gk2CI").state}),t(e.exports,"query",function(){return d("iN6Si").query}),t(e.exports,"queryAll",function(){return d("9cy3p").queryAll}),t(e.exports,"queryAssignedElements",function(){return d("52JU5").queryAssignedElements}),t(e.exports,"queryAssignedNodes",function(){return d("gxVWI").queryAssignedNodes}),d("4eRc2"),d("1vUG2"),d("gk2CI"),d("iwQ2V"),d("iN6Si"),d("9cy3p"),d("1Sug9"),d("52JU5"),d("gxVWI")}),c("4eRc2",function(e,i){t(e.exports,"customElement",function(){return n});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let n=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)}}),c("1vUG2",function(e,i){t(e.exports,"property",function(){return a});var n=d("ey9PZ"),r=d("fum1I"),s=d("kX2el");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let o={attribute:!0,type:String,converter:s.defaultConverter,reflect:!1,hasChanged:s.notEqual},l=(t=o,e,i)=>{let{kind:n,metadata:r}=i,s=globalThis.litPropertyMetadata.get(r);if(void 0===s&&globalThis.litPropertyMetadata.set(r,s=new Map),s.set(i.name,t),"accessor"===n){let{name:n}=i;return{set(i){let r=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,r,t)},init(e){return void 0!==e&&this.P(n,void 0,t),e}}}if("setter"===n){let{name:n}=i;return function(i){let r=this[n];e.call(this,i),this.requestUpdate(n,r,t)}}throw Error("Unsupported decorator location: "+n)};function a(t){return(e,i)=>"object"==typeof i?l(t,e,i):((t,e,i)=>{let s=e.hasOwnProperty(i);return e.constructor.createProperty(i,s?(0,r._)((0,n._)({},t),{wrapped:!0}):t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}}),c("ey9PZ",function(e,i){t(e.exports,"_",function(){return r});var n=d("5Hgck");function r(t){for(var e=1;e<arguments.length;e++){var i=null!=arguments[e]?arguments[e]:{},r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(t){return Object.getOwnPropertyDescriptor(i,t).enumerable}))),r.forEach(function(e){(0,n._)(t,e,i[e])})}return t}}),c("5Hgck",function(e,i){t(e.exports,"_",function(){return n});function n(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}}),c("fum1I",function(e,i){t(e.exports,"_",function(){return n});function n(t,e){return e=null!=e?e:{},Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):(function(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);i.push.apply(i,n)}return i})(Object(e)).forEach(function(i){Object.defineProperty(t,i,Object.getOwnPropertyDescriptor(e,i))}),t}}),c("gk2CI",function(e,i){t(e.exports,"state",function(){return o});var n=d("ey9PZ"),r=d("fum1I"),s=d("1vUG2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function o(t){return(0,s.property)((0,r._)((0,n._)({},t),{state:!0,attribute:!1}))}}),c("iwQ2V",function(t,e){}),c("iN6Si",function(e,i){t(e.exports,"query",function(){return r});var n=d("Q6VgF");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(t,e){return(i,r,s)=>{let o=e=>{var i,n;return null!==(n=null===(i=e.renderRoot)||void 0===i?void 0:i.querySelector(t))&&void 0!==n?n:null};if(e){let{get:t,set:e}="object"==typeof r?i:null!=s?s:(()=>{let t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return(0,n.desc)(i,r,{get(){let i=t.call(this);return void 0===i&&(null!==(i=o(this))||this.hasUpdated)&&e.call(this,i),i}})}return(0,n.desc)(i,r,{get(){return o(this)}})}}}),c("Q6VgF",function(e,i){t(e.exports,"desc",function(){return n});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let n=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i)}),c("9cy3p",function(e,i){let n;t(e.exports,"queryAll",function(){return s});var r=d("Q6VgF");function s(t){return(e,i)=>(0,r.desc)(e,i,{get(){var e;return(null!==(e=this.renderRoot)&&void 0!==e?e:null!=n?n:n=document.createDocumentFragment()).querySelectorAll(t)}})}}),c("1Sug9",function(t,e){d("aZ6XD"),d("Q6VgF")}),c("52JU5",function(e,i){t(e.exports,"queryAssignedElements",function(){return r});var n=d("Q6VgF");/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(t){return(e,i)=>{let{slot:r,selector:s}=null!=t?t:{},o="slot"+(r?`[name=${r}]`:":not([name])");return(0,n.desc)(e,i,{get(){var e,i;let n=null===(e=this.renderRoot)||void 0===e?void 0:e.querySelector(o),r=null!==(i=null==n?void 0:n.assignedElements(t))&&void 0!==i?i:[];return void 0===s?r:r.filter(t=>t.matches(s))}})}}}),c("gxVWI",function(e,i){t(e.exports,"queryAssignedNodes",function(){return r});var n=d("Q6VgF");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(t){return(e,i)=>{let{slot:r}=null!=t?t:{},s="slot"+(r?`[name=${r}]`:":not([name])");return(0,n.desc)(e,i,{get(){var e,i;let n=null===(e=this.renderRoot)||void 0===e?void 0:e.querySelector(s);return null!==(i=null==n?void 0:n.assignedNodes(t))&&void 0!==i?i:[]}})}}}),d("2iyuA");var p=d("5GFGm"),f=d("ixjY2"),v=d("3CXJB");d("c5ICv");var g=d("gk2CI");let m=t=>t,y,$,_,x,b,A,w=(s=(0,g.state)(),(l=class extends v.LitElement{toggleSidebar(){this.expanded=!this.expanded,this.requestUpdate("expanded")}render(){return(0,f.html)(b||(b=m`
            <div class="sidebar ${0}">
                <div class="header">
                    ${0}

                    <button class="toggle-button" @click=${0}>
                        ${0}
                    </button>
                </div>

                <div class="sidebar-content ${0}">
                    <a href="#" class="menu-item">
                        <div class="menu-item-icon">
                            <svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3.12496 13.4532L0.166626 10.4949L1.33329 9.32822L3.10413 11.0991L6.64579 7.55738L7.81246 8.74488L3.12496 13.4532ZM3.12496 6.78655L0.166626 3.82822L1.33329 2.66155L3.10413 4.43238L6.64579 0.890717L7.81246 2.07822L3.12496 6.78655ZM9.33329 11.7866V10.1199H16.8333V11.7866H9.33329ZM9.33329 5.11988V3.45322H16.8333V5.11988H9.33329Z" fill="#001D34"/>
                            </svg>

                        </div>
                        <span class="menu-item-text">Je suis créancier</span>
                    </a>

                    <a href="#" class="menu-item">
                        <div class="menu-item-icon">
                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M4.32284 17.8437C4.64922 18.1701 5.04159 18.3333 5.49992 18.3333H15.4999C15.9583 18.3333 16.3506 18.1701 16.677 17.8437C17.0034 17.5174 17.1666 17.125 17.1666 16.6667V6.66666L12.1666 1.66666H5.49992C5.04159 1.66666 4.64922 1.82985 4.32284 2.15624C3.99645 2.48263 3.83325 2.87499 3.83325 3.33332V16.6667C3.83325 17.125 3.99645 17.5174 4.32284 17.8437ZM11.3333 3.33332V6.66666H15.4999V16.6667H5.49992V3.33332H11.3333ZM7.83325 11.3333V9.99999H13.1666V11.3333H7.83325ZM6.49992 9.33332C6.49992 8.96513 6.7984 8.66666 7.16659 8.66666H13.8333C14.2014 8.66666 14.4999 8.96513 14.4999 9.33332V12C14.4999 12.3682 14.2014 12.6667 13.8333 12.6667H7.16659C6.7984 12.6667 6.49992 12.3682 6.49992 12V9.33332ZM6.49992 5.33332C6.49992 4.96513 6.7984 4.66666 7.16659 4.66666H9.83325C10.2014 4.66666 10.4999 4.96513 10.4999 5.33332C10.4999 5.70151 10.2014 5.99999 9.83325 5.99999H7.16659C6.7984 5.99999 6.49992 5.70151 6.49992 5.33332ZM7.16659 14C6.7984 14 6.49992 14.2985 6.49992 14.6667C6.49992 15.0348 6.7984 15.3333 7.16659 15.3333H13.8333C14.2014 15.3333 14.4999 15.0348 14.4999 14.6667C14.4999 14.2985 14.2014 14 13.8333 14H7.16659Z" fill="#555E66"/>
                            </svg>

                        </div>
                        <span class="menu-item-text">Factures et frais</span>
                    </a>
                </div>
            </div>
        `),this.expanded?"expanded":"collapsed",this.expanded?(0,f.html)(y||(y=m`
            <div class="header-title">Mon espace Créancier</div>
          `)):(0,f.html)($||($=m``)),this.toggleSidebar,this.expanded?(0,f.html)(_||(_=m`
                            <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.9056 8.02223C0.3648 8.56303 0.3648 9.4413 0.9056 9.9821L7.82784 16.9043C8.36864 17.4451 9.2469 17.4451 9.7877 16.9043C10.3285 16.3635 10.3285 15.4853 9.7877 14.9445L3.84323 9L9.78338 3.05552C10.3242 2.51472 10.3242 1.63646 9.78338 1.09566C9.24258 0.554863 8.36432 0.554863 7.82352 1.09566L0.901274 8.01791L0.9056 8.02223ZM16.1345 1.09999L9.21229 8.02223C8.67149 8.56303 8.67149 9.4413 9.21229 9.9821L16.1345 16.9043C16.6753 17.4451 17.5536 17.4451 18.0944 16.9043C18.6352 16.3635 18.6352 15.4853 18.0944 14.9445L12.1499 9L18.0901 3.05552C18.6309 2.51472 18.6309 1.63646 18.0901 1.09566C17.5493 0.554863 16.671 0.554863 16.1302 1.09566L16.1345 1.09999Z" fill="#001B2B"/>
                            </svg>

                        `)):(0,f.html)(x||(x=m`
                            <svg width="19" height="17" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18.0944 9.2877C18.6352 8.7469 18.6352 7.86864 18.0944 7.32784L11.1722 0.405596C10.6314 -0.135204 9.7531 -0.135204 9.2123 0.405596C8.6715 0.946396 8.6715 1.82466 9.2123 2.36546L15.1568 8.30993L9.21662 14.2544C8.67582 14.7952 8.67582 15.6735 9.21662 16.2143C9.75742 16.7551 10.6357 16.7551 11.1765 16.2143L18.0987 9.29203L18.0944 9.2877ZM2.86546 16.2099L9.78771 9.2877C10.3285 8.7469 10.3285 7.86864 9.78771 7.32784L2.86546 0.405596C2.32466 -0.135204 1.4464 -0.135204 0.905602 0.405596C0.364801 0.946396 0.364801 1.82466 0.905602 2.36546L6.85008 8.30993L0.909927 14.2544C0.369127 14.7952 0.369127 15.6735 0.909927 16.2143C1.45073 16.7551 2.32899 16.7551 2.86979 16.2143L2.86546 16.2099Z" fill="#001B2B"/>
                            </svg>

                        `)),this.expanded?"":"icons-only")}constructor(...t){var e;super(...t),(e=o)&&Object.defineProperty(this,"expanded",{enumerable:e.enumerable,configurable:e.configurable,writable:e.writable,value:e.initializer?e.initializer.call(this):void 0})}}).styles=(0,p.css)(A||(A=m`
        :host {
            display: block;
            height: 100%;
            font-family: Arial, sans-serif;
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1000;
            transition: width 0.3s ease;
        }

        .sidebar {
            height: 100%;
            background-color: #F3F6FC;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            transition: width 0.3s ease;
            box-shadow: 1px 1px 1px var(--md-sys-color-surface-5);
        }

        .expanded {
            width: 280px;
        }

        .collapsed {
            width: 60px;
        }

        .header {
            display: flex;
            align-items: center;
            padding: 16px;
            background-color: #f5f7fa;
        }

        .header-title {
            font-weight: 600;
            font-size: 20px;
            flex: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .toggle-button {
            background: none;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 28px;
            height: 28px;
            border-radius: 50px;
        }

        .toggle-button:hover {
            background-color: #004A7814;
        }

        .sidebar-content {
            flex: 1;
            overflow-y: auto;
            padding: 16px 0;
        }

        .menu-item {
            display: flex;
            align-items: center;
            padding: 12px 16px;
            color: #555E66;
            text-decoration: none;
            border-radius: 50px;
            margin: 0 8px 4px 8px;
        }

        .menu-item:hover {
            background-color: #004A7814;
            color: #001B2B;
            font-weight: 600;
        }

        .menu-item svg,
        .menu-item-icon {
            margin-right: 12px;
            color: #555;
            min-width: 20px;
            width: 20px;
            height: 20px;
        }

        .menu-item-text {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .icons-only .menu-item-text {
            display: none;
        }

        .icons-only .menu-item {
            justify-content: center;
        }

        .icons-only .menu-item svg,
        .icons-only .menu-item-icon {
            margin-right: 0;
        }
    `)),e=l.prototype,i="expanded",r={},Object.keys(n={configurable:!0,enumerable:!0,writable:!0,initializer:function(){return!0}}).forEach(function(t){r[t]=n[t]}),r.enumerable=!!r.enumerable,r.configurable=!!r.configurable,("value"in r||r.initializer)&&(r.writable=!0),o=void 0===(r=[s].reverse().reduce(function(t,n){return n(e,i,t)||t},r)).initializer?(Object.defineProperty(e,i,r),null):r,l);customElements.define("ge-menu",w)}();