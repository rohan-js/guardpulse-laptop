(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const af=!1;var Pi=Array.isArray,bm=Array.prototype.indexOf,dr=Array.prototype.includes,La=Array.from,lf=Object.defineProperty,ds=Object.getOwnPropertyDescriptor,cf=Object.getOwnPropertyDescriptors,Sd=Object.prototype,Em=Array.prototype,Sc=Object.getPrototypeOf,Ol=Object.isExtensible,Im=Object.prototype.hasOwnProperty;const Sm=()=>{};function Cm(t){return t()}function Ll(t){for(var e=0;e<t.length;e++)t[e]()}function km(){var t,e,n=new Promise((s,i)=>{t=s,e=i});return{promise:n,resolve:t,reject:e}}function jr(t,e){if(Array.isArray(t))return t;if(e===void 0)return Array.from(t);if(!(Symbol.iterator in Object(t))){const s=Math.min(e,t.length);return Array.from({length:s},(i,r)=>t[r])}const n=[];for(const s of t)if(n.push(s),n.length===e)break;return n}const Ue=2,wi=4,Tm=1<<24,jn=16,wn=32,gn=64,uf=128,Zo=256,yn=512,rt=2048,nn=4096,Jt=8192,Nt=16384,ti=32768,ea=1<<25,Ji=65536,Fl=1<<17,lo=1<<19,St=1<<28,Am=1<<20,zr=1<<21,Xi=1<<22,Rn=1<<23,Nm=1<<27,xn=1<<26,mi=Symbol("$state"),df=Symbol("component"),hf=Symbol("attributes"),Ul=Symbol("class"),Rm=Symbol("style"),Bl=Symbol("text"),$o=Symbol("form reset"),yA=Symbol("hmr anchor"),xm=1,Pm=2,ff=4,Mm=8,Dm=16,pf=1,vf={},Qt=Symbol("uninitialized"),Om="http://www.w3.org/1999/xhtml";function Lm(t){console.warn("https://svelte.dev/e/derived_inert")}function Fm(t){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Um(t){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function _f(t){return t===this.v}function Bm(t,e){return t!=t?e==e:t!==e||t!==null&&typeof t=="object"||typeof t=="function"}function mf(t){return!Bm(t,this.v)}function gf(t){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Wm(t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function $m(t){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Hm(t){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Vm(t){throw new Error("https://svelte.dev/e/effect_orphan")}function jm(t){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function yf(t){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function zm(t){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function qm(t){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Gm(t){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Km(t){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let Zi=!1,co=!1,Ym=!1,wf=!1;function Qm(){co=!0}let vi=[];function bf(){var t=vi;vi=[],Ll(t)}function Cc(t){if(vi.length===0&&!Dr){var e=vi;queueMicrotask(()=>{e===vi&&bf()})}vi.push(t)}function Jm(){for(;vi.length>0;)bf()}const Xm=-6145;function sn(t,e){t.f=t.f&Xm|e}function uo(t){(t.f&yn)!==0||t.edges===null?sn(t,0):sn(t,nn)}let at=null;function ta(t){at=t}function bn(t,e=!1,n){at={p:at,i:!1,c:null,e:null,s:t,x:null,r:Ve,l:co&&!e?{s:null,u:null,$:[]}:null}}function En(t){var e=at,n=e.e;if(n!==null){e.e=null;for(var s of n)Bf(s)}return e.i=!0,at=e.p,Ef(t)}function Ef(t={}){return lf(t,df,{value:!0}),t}function ho(){return!co||at!==null&&at.l===null}let If=null;function Zm(t,e,n,s){var i=e.map(ho()?Fa:bi);{s(i);return}}function eg(t){for(;t.merged!==null;)t=t.merged;return t}function Fa(t){var e=Ue|rt;return Ve!==null&&(Ve.f|=lo),{ctx:at,deps:null,dv:null,edges:null,effects:null,equals:_f,f:e,fn:t,reactions:null,mv:0,rv:0,v:Qt,wv:0,parent:Ve,ac:null}}function X(t){const e=Fa(t);return Yf(e),e}function bi(t){const e=Fa(t);return e.equals=mf,e}function tg(t){var e=t.effects;if(e!==null){t.effects=null;for(var n=0;n<e.length;n+=1)zn(e[n])}}function kc(t){var e=Ve,n=t.parent;if(!as&&n!==null&&t.v!==Qt&&(n.f&(Nt|Jt))!==0)return Lm(),uo(t),t.v;ni(n);try{return tg(t),sp(t)}finally{ni(e)}}function na(t){var e=t;if(Fc(e)){var n=Rt?.records,s=n?.get(e),i=s===void 0?null:tp(e);if(s!==void 0&&zl(s.deps,s.dv,i)){if(Ii(i))return;n.delete(e),rp(e,s)}else kc(e)}}function ng(t){if(t.effects!==null)for(const e of t.effects)(e.teardown||(e.f&Nm)!==0)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Sm),Uc(e),Pc(e))}function Sf(t){if(t.effects!==null)for(const e of t.effects)e.teardown&&e.fn!==null&&Yr(e)}let Ei=null,Ui=null,Ze=null,Mo=null,_t=null;function Wl(t){_t=t}function sa(t){var e=_t={reverted_values:new Map(_t?.reverted_values),derived_cache:null,parent:_t};for(const[n,s]of t??[])e.reverted_values.set(n,s);return e}function Tc(t,e){for(var n=_t;n!==null;n=n.parent){var s=n.reverted_values;if(e!==void 0){var i=s.get(t);if(i===void 0||i.v===Ar(t))continue;s.set(e,{v:e.v,wv:Lc(),e:!1,assigned:!1})}s.delete(t),n.derived_cache?.clear()}}let is=null;function Ar(t){return t.v}let Rt=null,$l=null;var sg=new Set;let Dr=!1,Or=null,Ho=null;var Cd=0,Vo=0;function Ac(){return++Vo}let ig=1,dl=null,rg=0;const Hl=[],ia=[];function og(t){for(let e=ia.length-1;e>=0;e--)t.wv>=ia[e]&&Hl[e].push(t)}class rs{id=ig++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#n=null;#l=null;#e=null;#s=[];#i=null;#r=null;#t=[];#o=null;#a=null;is_fork=!1;merged=null;merge_requests=null;#C=!1;#u=!1;constructor(){Ui===null?Ei=Ui=this:(Ui.next=this,this.prev=Ui),Ui=this}#y(){return!1}#d(e){if(this.#o?.has(e))return!0;if(this.#a?.has(e))return!1;if((e.f&St)!==0)return!0;for(var n=this.folded.length-1;n>=0;n--){var s=this.folded[n];if(s.#o?.has(e))return!0;if(s.#a?.has(e))return!1}return!1}is_skipped(e){for(var n=e;n!==null;n=n.parent)if(this.#d(n))return!0;return!1}is_blocked_by(e,n=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#o??=new Set).add(e),this.#a?.delete(e)}unskip_effect(e){(this.#o?.delete(e)||!this.#a?.has(e)&&((e.f&St)!==0||Zi))&&this.revalidate_branch(e),(this.#a??=new Set).add(e)}get has_skipped_branches(){return this.#o!==null&&this.#o.size>0}unskip_new_effect(e){(this.#a??=new Set).add(e)}revalidate_branch(e){for(var n=e.first;n!==null;n=n.next){var s=n.f;(s&(Nt|Jt))===0&&!this.#d(n)&&((s&(wn|gn|Fl))===0&&n.fn!==null&&this.schedule(n,nn),this.revalidate_branch(n))}}#p(e){var n=[];for(const o of this.#t)if(!((o.f&(Nt|Jt))!==0||(o.f&(rt|nn))===0)){for(var s=o,i=!1;s.parent!==null;){s=s.parent;var r=s.f;if((r&(gn|wn))!==0){if(s.wv===e){i=!0;break}s.wv=e}}i||n.push(s)}return this.#t=[],n}#h(){for(var e=this;e!==null;)e=e.#w()}#w(){if(Ze=Mo=this,this.#e!==null&&this.#s.length>0){for(const A of this.#s){var e=this.#e.get(A)??0;e<=1?this.#e.delete(A):this.#e.set(A,e-1)}this.#s.length=0}if(_t?.derived_cache?.clear(),this.started=!0,dl=this.id,this.#r!==null){for(const[A,N]of this.#r)this.#g(A,N);this.#r.clear()}this.activate();for(var n=Or=[],s=[],i=Ho=[];this.#t.length>0;){Cd++>1e3&&(this.#f(),ug());var r=++rg,o=this.#p(r);Hl.push(o),ia.push(r);try{for(let A=0;A<o.length;A++){var a=o[A];(a.f&Nt)===0&&this.#_(a,n,s,r)}}catch(A){const N=this.#y();if(N)this.#c(s),this.#c(n),this.#c(this.#t),this.#c(i);else{for(const F of this.#t)sn(F,0);for(const F of i)sn(F,0)}this.#t=[];for(const F of o)Cf(F);throw N||this.discard(),A}finally{Hl.pop(),ia.pop()}if(this.#t.length>0){for(const A of s)this.#t.push(A);for(const A of n)this.#t.push(A);s.length=0,n.length=0}}if(Ze=null,i.length>0){var l=rs.ensure();for(const A of i)(A.f&(rt|nn))!==0&&l.schedule(A,nn)}if(Or=null,Ho=null,this.merge_requests!==null&&this.merge_requests.size>0){const A=Array.from(this.merge_requests,eg).filter(N=>N!==this&&N.linked&&!N.is_fork).sort((N,F)=>N.id-F.id);if(this.merge_requests.clear(),A.length>0){this.#c(s),this.#c(n);for(var u=this,d=A.length;d--;){var f=A[d];f!==u&&(f.#E(u),u=f)}return u}}const v=this.#b();if(v)return this.#c(s),this.#c(n),v.#E(this),v;this.#S(!0),this.#I(this.#n);var g=Do,w=ji;try{Do=!0;var x=kd(s);kd(n,x)}finally{Do=g,ji=w}this.#i?.resolve();var I=Ze;if(!this.#e?.size&&(this.#t.length===0||I!==null)&&this.#f(),I!==null&&_t!==null)for(const[A,N]of _t.reverted_values)I.previous.get(A)?.wv!==N.wv&&_t.reverted_values.delete(A);return I}#v(e){}#_(e,n,s,i){e.wv=i-1;for(var r=e.first;r!==null;){var o=r.f,a=(o&(wn|gn))!==0,l=a&&r.wv<i,u=l||(o&(Jt|Fl))!==0||this.#d(r);if(!u&&r.fn!==null){a?(o&gn)!==0&&(r.wv=i-1):(o&wi)!==0?n.push(r):(o&Am)!==0?s.push(r):Fc(r)&&Yr(r);var d=r.first;if(d!==null){r=d;continue}}for(;r!==null;){var f=r.next;if(f!==null){r=f;break}r=r.parent}}}#b(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#k(e))return e;return null}#k(e){for(const n of this.current.keys())if(e.current.has(n))return!0;return!1}#E(e){if(e.merge_requests!==null){for(const s of e.merge_requests)(this.merge_requests??=new Set).add(s);e.merge_requests.clear()}for(const[s,i]of e.current){if(!this.previous.has(s)){const r=e.previous.get(s);r&&this.previous.set(s,r)}this.current.set(s,i)}for(const[s,i]of e.records??[])(s.f&jn)===0&&(this.records?.get(s),(this.records??=new Map).set(s,i),e.records?.delete(s));if(e.#s.length>0){for(const s of e.#s)this.#s.push(s);e.#s.length=0}if(e.#r!==null){for(const[s,i]of e.#r)this.#m(s,i);e.#r.clear()}const n=()=>e.discard();this.oncommit(n),this.ondiscard(n),e.merged=this,e.#f()}#m(e,n){(n===rt||this.#r?.get(e)!==rt)&&(this.#r??=new Map).set(e,n)}#c(e){for(var n=0;n<e.length;n+=1){var s=e[n],i=s.f&(rt|nn);i!==0&&(this.#m(s,s.dv===null?nn:i),sn(s,0))}}capture(e,n,s,i=!1,r=null){var o=this.previous.get(e),a=hg(this,e);o===void 0&&(o=a?.previous.get(e),o===void 0&&(e.v!==Qt||(e.f&(Ue|Xi))===0)&&(o={v:e.v,wv:e.wv,e:(e.f&Rn)!==0,assigned:(e.f&xn)!==0}),o!==void 0&&this.previous.set(e,o)),as?Tc(e):o!==void 0&&(_t?.reverted_values.set(e,o),_t?.derived_cache?.clear());var l={v:n,wv:s?e.wv:Lc(),e:i,assigned:(e.f&Ue)!==0,async:(e.f&Xi)!==0};this.current.set(e,l),Do&&(ji??=new Set).add(e),s&&Oc(),!this.is_fork&&a!==null&&a.previous.set(e,l),!this.is_fork&&!s&&a===null&&fg(e,l),s||(Vo++,this.mark(e,rt,r))}deactivate(){Ze=Mo=Rt=null}flush(){var e=sa(this.previous);try{this.#h(),Zi&&sg.size>0}finally{Cd=0,$l=null,Or=null,Ho=null,_t=e.parent,this.deactivate()}}discard(){this.#I(this.#l),this.#f(),this.#i?.resolve()}#T(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,zs?.size?zs:null)}ondiscard(e){(this.#l??=new Map).set(e,zs?.size?zs:null)}#I(e){e===null||e.size===0||(hr(()=>{for(const[s,i]of e){if(i===null){s(this);continue}var n=sa();for(const[r,o]of i)n.reverted_values.has(r)&&n.reverted_values.set(r,o);try{s(this)}finally{_t=n.parent}}}),e.clear())}settled(){return(this.#i??=km()).promise}static ensure(){if(Ze===null){const e=Ze=new rs;Mo===null&&!Dr&&Cc(()=>{e.started||e.flush()})}return Ze}activate(){Ze=this,Rt=this,dl!==this.id&&(dl=null)}with_view(e){return Rt===this?e():vg(()=>(this.activate(),e()))}get_record(e){var n=this.records?.get(e);return n}mark(e,n,s=null){var i=e.reactions;if(i!==null)for(var r=ho(),o=i.length,a=0;a<o;a++){var l=i[a],u=l.f;if(!(!r&&l===Ve)){var d=(u&rt)===0;if((u&Ue)!==0){d&&sn(l,n);var f=l;f.mv!==Vo&&(f.mv=Vo,this.mark(f,nn,s))}else if(d){var v=l;(u&jn)!==0&&hs!==null&&(sn(v,n),hs.add(v)),s!==null?(sn(v,n),s.push(v)):this.schedule(v,n)}}}}schedule(e,n){if($l=e,Mo===this||!this.started&&!this.is_fork&&e===Pe){this.#g(e,n);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&Rt===null){this.#g(e,n);return}(e.f&zr)===0&&(n=nn),this.#m(e,n)}#g(e,n){(e.f&rt)===0&&sn(e,n),this.#t.push(e)}#S(e=!1){var n=this.records;if(n!==null){this.records=null;for(const[i,r]of n)if((i.f&(Ue|Nt))===0){var s=!1;e&&!s&&rp(i,r),Kg(i)}}}#A(){}#f(){if(this.linked){var e=this.prev,n=this.next;e===null?Ei=n:e.next=n,n===null?Ui=e:n.prev=e,this.linked=!1,this.#S()}}}let ag=null;function lg(t){return cg(t)}function cg(t){var e=Dr,n=Rt!==Ze?Rt:null;Dr=!0;try{for(var s;;){if(Jm(),Ze===null)return s;Ze.flush()}}finally{Dr=e,Rt=n}}function ug(){try{jm()}catch(t){Ba(t,$l)}}var Do=!1,ji=null;let hs=null,zs=null;function dg(t){if((t.f&(wi|ti))!==wi)return!1;for(var e=t.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(t),!0;return!1}function kd(t,e=null){var n=t.length;if(n===0)return e;for(var s=0;s<n;){var i=t[s++];if((i.f&(Nt|Jt))===0&&!Ze?.is_skipped(i)&&!dg(i)&&Fc(i)){hs=new Set;var r=Gr;if(Yr(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&Wa(i),hs?.size>0){var o=_t;e!==null&&sa(e);var a=zs;zs=new Map(e);try{for(const u of hs){if((u.f&(Nt|Jt))!==0||Ze?.is_skipped(u))continue;const d=[u];let f=u.parent;for(;f!==null;)hs.has(f)&&(hs.delete(f),d.push(f)),f=f.parent;for(let v=d.length-1;v>=0;v--){const g=d[v];(g.f&(Nt|Jt))!==0||Ze?.is_skipped(g)||Yr(g)}}}finally{zs=a,hs?.clear(),_t=o}}if(Gr!==r&&Ze!==null&&ji!==null)for(const u of ji){var l=Ze.current.get(u);l!==void 0&&l.wv>r&&(e??=new Map).set(u,l)}}ji?.clear()}return hs=null,e}function hg(t,e){for(var n=t.next;n!==null&&(n.is_fork||!n.current.has(e));)n=n.next;return n}function fg(t,e){Oc(),t.v=e.v,t.wv=e.wv,t.f=e.e?t.f|Rn:t.f&~Rn,(t.f&Ue)!==0&&(t.f|=xn,uo(t))}let pg=!1;function vg(t){var e=Rt;Rt=null;try{return t()}finally{Rt=e}}function Cf(t,e){sn(t,0);for(var n=t.first;n!==null;)Cf(n),n=n.next}function ra(t,e){var n={f:0,v:t,reactions:null,equals:_f,rv:0,wv:0};return n}function Y(t,e){const n=ra(t);return Yf(n),n}function _g(t,e=!1,n=!0){const s=ra(t);return e||(s.equals=mf),co&&n&&at!==null&&at.l!==null&&(at.l.s??=[]).push(s),s}function jo(t){if(Pe!==null){var e=Pe.f;((e&Fl)!==0||!Zn&&(e&(Ue|jn|Xi))!==0)&&ho()&&(ts===null||!ts.has(t))&&Gm()}}function S(t,e,n=!1){return jo(t),Bs(t,e,n)}function Bs(t,e,n=!1){let s=n?$t(e):e;return Vl(t,s,Ho)}function Vl(t,e,n=null){var s=t.equals(e)&&(t.f&Rn)===0,i=is?.get(t);if(!s||i!==void 0){var r=rs.ensure();(t.f&(Ue|rt|xn))===(Ue|rt)&&kc(t),r.capture(t,e,s,!1,n),ho()&&Ve!==null&&(Ve.f&(rt|nn|wn|gn))===0&&$g(t)}else as&&Tc(t);return e}function Td(t){Bs(t,t.v+1)}function Ad(t){var e=as&&t.wv<=$a?_t?.reverted_values.get(t):void 0;return(e??is?.get(t)??t).v}function $t(t){if(typeof t!="object"||t===null||mi in t||df in t)return t;const e=Sc(t);if(e!==Sd&&e!==Em)return t;var n=new Map,s=Pi(t),i=Y(0),r=gi,o=u=>{if(gi===r)return u();var d=Pe,f=gi;os(null),xd(r);var v=u();return os(d),xd(f),v},a=t;s&&n.set("length",Y(t.length));var l=(u,d)=>o(()=>{var f=d?.writable?d.value:Qt,v=Y(f);try{v.v=$t(f)}catch{}return v});return new Proxy(a,{defineProperty(u,d,f){(!("value"in f)||f.configurable===!1||f.enumerable===!1||f.writable===!1)&&zm(),jo(i);var v=n.get(d);return v===void 0?o(()=>{var g=Y(f.value);return n.set(d,g),g}):Bs(v,f.value,!0),!0},deleteProperty(u,d){jo(i);var f=n.get(d);if(f===void 0){var v=ds(u,d);if(v===void 0)return!0;f=l(d,v),n.set(d,f)}else if(Ar(f)===Qt)return as&&Tc(f,i),!0;return Bs(f,Qt),Td(i),!0},get(u,d,f){if(d===mi)return t;var v=n.get(d);if(v===void 0){var g=d in u,w=g?ds(u,d):void 0;(!g||w?.writable||!w&&Pe!==null)&&(v=o(()=>{var I=w?$t(u[d]):Qt,A=Y(I);return A}),n.set(d,v))}if(v!==void 0){var x=c(v);return x!==Qt?x:Reflect.get(e,d,f)}return Reflect.get(u,d,f)},getOwnPropertyDescriptor(u,d){this.has?.(u,d);var f=Reflect.getOwnPropertyDescriptor(u,d),v=n.get(d);if(v===void 0&&f===void 0&&Pe!==null&&(v=l(d,f),n.set(d,v)),v!==void 0){var g=c(v);if(g===Qt)return;if(f&&"value"in f)f.value=g;else return{enumerable:!0,configurable:!0,value:g,writable:!0}}return f},has(u,d){if(d===mi)return!0;var f=n.get(d),v=f===void 0&&Reflect.has(u,d);if(f!==void 0||(Ve!==null||Pe!==null)&&(!v||ds(u,d)?.writable)){f===void 0&&(f=o(()=>{var w=v?$t(u[d]):Qt,x=Y(w);return x}),n.set(d,f));var g=c(f);return g!==Qt||d in e}return v},set(u,d,f,v){jo(i);var g=n.get(d),w=ds(u,d),x=g===void 0?w!==void 0:Ar(g)!==Qt;if(!x&&w===void 0&&d in u){var I=ds(e,d)??ds(Sd,d);if(!I?.writable||!Ol(u))return!0}if(s&&d==="length")for(var A=f;A<Ar(g);A+=1){var N=n.get(A+"");N===void 0&&A in u&&(N=l(A+"",ds(u,A)),n.set(A+"",N)),N!==void 0&&Bs(N,Qt)}if(g===void 0)(!x||w?.writable)&&(g=l(d,w),Bs(g,$t(f)),n.set(d,g));else{var F=o(()=>$t(f));Bs(g,F)}if(w?.set&&w.set.call(v,f),!x){if(s&&typeof d=="string"){var H=n.get("length"),E=Number(d);Number.isInteger(E)&&E>=Ar(H)&&Bs(H,E+1)}Td(i)}return!0},ownKeys(u){c(i);var d=Reflect.ownKeys(u).filter(g=>{var w=n.get(g);return w===void 0||Ad(w)!==Qt});for(var[f,v]of n)Ad(v)!==Qt&&!Im.call(u,f)&&d.push(f);return d},setPrototypeOf(){qm()}})}function oa(t){try{if(t!==null&&typeof t=="object"&&mi in t)return t[mi]}catch{}return t}function kf(t,e){return Object.is(oa(t),oa(e))}var jl,Tf=yf,Af=yf;function mg(){if(jl===void 0){jl=window;var t=Element.prototype,e=Node.prototype,n=Text.prototype;Tf=ds(e,"firstChild").get,Af=ds(e,"nextSibling").get,Ol(t)&&(t[Ul]=void 0,t[hf]=null,t[Rm]=void 0,t.__e=void 0),Ol(n)&&(n[Bl]=void 0)}}function gg(t){return document.createTextNode(t)}function er(){return document.createTextNode("")}function Xn(t){return Tf.call(t)}function fo(t){return Af.call(t)}function _(t,e){return Xn(t)}function mt(t,e=!1){{var n=Xn(t);return Eg(n)&&Df(n)===""?fo(n):n}}function D(t,e=!1){return Xn(t)}function p(t,e=1,n=!1){let s=t;for(;e--;)s=fo(s);return s}function yg(t){t.textContent=""}function Nf(){if(zs===null)return!1;var t=Ve.f;return(t&ti)!==0}function wg(t,e,n){return n?document.createElement(t,{is:n}):document.createElement(t)}function qr(){return document.createDocumentFragment()}function bg(t=""){return document.createComment(t)}function Rf(t,e,n=""){if(e.startsWith("xlink:")){t.setAttributeNS("http://www.w3.org/1999/xlink",e,n);return}return t.setAttribute(e,n)}function Eg(t){return t instanceof Comment}function xf(t){return t.nodeName}function Nc(t){return t.lastChild}function Pf(t){return t.parentNode}function ys(t,e){return t.appendChild(e)}function Ua(t,e){t.before(e)}function Mf(t){t.remove()}function Ig(t,e){return t.removeChild(e)}function Sg(t,e){t.nodeValue=e}function Df(t){return t.nodeValue}function Cg(t,e){t.value=e??""}function kg(t,e){t.checked=e}function Tg(t,e){return t.getAttribute(e)}function Rc(t,e){t.removeAttribute(e)}function Ag(t,e){return t.hasAttribute(e)}function Ng(t,e){t.innerHTML=e}function Of(t,e){return document.importNode(t,e)}function Lf(t,e,n,s){t.addEventListener(e,n,s)}function Rg(t,e,n,s){t.removeEventListener(e,n,s)}function xg(t,e,n){t.classList.toggle(e,n)}function Pg(t){var e=Ve;if(e===null)return t;if((e.f&ti)===0&&(e.f&wi)===0)throw t;Ba(t,e)}function Ba(t,e){if(t===vf)throw t;if(!(e!==null&&(e.f&Nt)!==0)){for(;e!==null;){if((e.f&uf)!==0&&(e.f&(Nt|ea))===0){if((e.f&ti)===0)throw t;try{e.b.error(t);return}catch(n){t=n}}e=e.parent}throw t}}function Ff(t){Ve===null&&(Pe===null&&Vm(),Hm()),as&&$m()}function Mg(t,e){var n=e.last;n===null?e.last=e.first=t:(n.next=t,t.prev=n,e.last=t)}function Ss(t,e){var n=Ve;n!==null&&(n.f&Jt)!==0&&(t|=Jt);var s={ctx:at,deps:null,dv:null,edges:null,nodes:null,f:t|rt|yn,first:null,fn:e,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:If},i=s;if((t&wi)!==0)Or!==null?Or.push(s):rs.ensure().schedule(s,rt);else if(e!==null){try{Yr(s)}catch(o){throw zn(s),o}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&lo)===0&&(i=i.first,(t&jn)!==0&&(t&Ji)!==0&&i!==null&&(i.f|=Ji))}if(i!==null&&(i.parent=n,n!==null&&Mg(i,n),Pe!==null&&(Pe.f&Ue)!==0&&(t&gn)===0)){var r=Pe;(r.effects??=[]).push(i)}return s}function Dg(){return Pe!==null&&!Zn}function Uf(t){const e=Ss(0,null);return sn(e,0),e.teardown=t,e}function tr(t){Ff();var e=Ve.f,n=!Pe&&(e&wn)!==0&&at!==null&&!at.i;if(n){var s=at;(s.e??=[]).push(t)}else return Bf(t)}function Bf(t){return Ss(wi,t)}function Og(t){return Ff(),Ss(0,t)}function Lg(t){rs.ensure();const e=Ss(gn|lo,t);return(n={})=>new Promise(s=>{n.outro?nr(e,()=>{zn(e),s(void 0)}):(zn(e),s(void 0))})}function Fg(t){return Ss(wi,t)}function Wf(t,e=0){return Ss(e,t)}function q(t,e=[],n=[],s=[]){Zm(s,e,n,i=>{Ss(0,()=>{t(...i.map(c))})})}function xc(t,e=0){var n=Ss(jn|e,t);return n}function Gs(t){return Ss(wn|lo,t)}function $f(t){var e=t.teardown;if(e!==null){t.teardown=null;const n=as,s=$a,i=_t,r=Pe;Rd(!0),os(null);try{e.call(null)}catch(o){Ba(o,t.parent)}finally{Rd(n,s),Wl(i),os(r)}}}function Pc(t,e=!1,n=null){var s=n===null?t.first:n.next;for(n===null&&(t.first=t.last=null);s!==null;){var i=s.next;(s.f&gn)!==0?(n!==null&&Wa(s),Hf(s)):zn(s,e),s=i}}function Ug(t){for(var e=t.first;e!==null;){var n=e.next;(e.f&gn)!==0?(Wa(e),Hf(e)):(e.f&wn)===0&&zn(e),e=n}}function Hf(t){t.parent=t.prev=t.next=null,og(t)}function zn(t,e=!0){var n=!1;try{e&&t.nodes!==null&&t.nodes.end!==null&&(Bg(t.nodes.start,t.nodes.end),n=!0),t.f|=ea,Pc(t,e&&!n),Uc(t);var s=t.nodes&&t.nodes.t;if(s!==null)for(const r of s)r.stop();$f(t)}finally{}t.f^=ea,t.f|=Nt;var i=t.parent;i!==null&&i.first!==null&&Wa(t),t.next=t.prev=t.teardown=t.ctx=t.deps=t.dv=t.edges=t.fn=t.nodes=t.ac=t.b=t.r=null}function Bg(t,e){for(;t!==null;){var n=t===e?null:fo(t);Mf(t),t=n}}function Wa(t){var e=t.parent,n=t.prev,s=t.next;n!==null&&(n.next=s),s!==null&&(s.prev=n),e!==null&&(e.first===t&&(e.first=s),e.last===t&&(e.last=n))}function nr(t,e,n=!0){var s=[];t.f|=Zo,Vf(t,s,!0);var i=()=>{n&&zn(t),e&&e()},r=s.length;if(r>0){var o=_t,a=()=>{if(!--r){var u=_t;try{o&&(o.derived_cache?.clear(),Wl(o)),i()}finally{o&&Wl(u)}}};for(var l of s)l.out(a)}else i()}function Vf(t,e,n){if((t.f&Jt)===0){t.f^=Jt;var s=t.nodes&&t.nodes.t;if(s!==null)for(const a of s)(a.is_global||n)&&e.push(a);for(var i=t.first;i!==null;){var r=i.next;if((i.f&(gn|St))===0){var o=(i.f&Ji)!==0||(i.f&wn)!==0&&(t.f&jn)!==0;Vf(i,e,o?n:!1)}i=r}}}function Ks(t){if((t.f&(Zo|Jt))!==0){var e=(t.f&St)===0;e&&(t.f&=~Zo),jf(t,!0,e)}}function jf(t,e,n){t.f&=~Jt;var s=Zi;((t.f&(rt|nn))!==0||s)&&rs.ensure().schedule(t,nn);for(var i=t.first;i!==null;){var r=i.next,o=(i.f&Ji)!==0||(i.f&wn)!==0;(i.f&(Zo|gn|St))===0&&jf(i,o?e:!1,n),i=r}var a=t.nodes&&t.nodes.t;if(n&&a!==null)for(const l of a)(l.is_global||e)&&l.in()}function zf(t,e){if(t.nodes)try{for(var n=t.nodes.start,s=t.nodes.end;n!==null;){var i=n===s?null:fo(n);ys(e,n),n=i}}finally{}}let Nd=!1;function Wg(){Nd||(Nd=!0,Lf(document,"reset",t=>{if(!(t.target instanceof HTMLFormElement))return;const e=t.target;Promise.resolve().then(function n(){if(t.eventPhase!==Event.NONE){setTimeout(n);return}if(!t.defaultPrevented){var s=Reflect.get(HTMLFormElement.prototype,"elements",e);for(const i of s)i[$o]?.()}})},{capture:!0}))}function qf(t){var e=Pe,n=Ve;os(null),ni(null);try{return t()}finally{os(e),ni(n)}}function Mc(t,e,n,s=n){t.addEventListener(e,()=>qf(n));const i=t[$o];i?t[$o]=()=>{i(),s(!0)}:t[$o]=()=>s(!0),Wg()}function Gf(t,e){return e!==null&&typeof e=="object"?t.some(n=>n===e||oa(n)===e):t.includes(e)}function hl(t,e){if(Pi(t)&&e.some(o=>o!==null&&typeof o=="object")){var n=new Map;for(var s of t){var i=oa(s);i!==s&&n.set(i,s)}for(var r=0;r<e.length;r++)e[r]=n.get(e[r])??e[r]}return $t(e)}let as=!1,$a=0;function Rd(t,e=Gr){as=t,$a=e}let Kf={v:void 0,wv:0,e:!1,assigned:!1},Pe=null,zo=null,Zn=!1;function os(t){Pe=t}let Ve=null;function ni(t){Ve=t}let ts=null;function Yf(t){Pe!==null&&((Pe.f&zr)!==0||(Pe.f&Ue)!==0)&&(ts??=new Set).add(t)}let ut=null,Lr=null,Jn=null;function $g(t){zo!==null&&(Jn??=[]).push(t)}let Gr=1;const Qf=[];let kn=1,zi=1;function Dc(){return zi-kn-(ut===null?0:ut.length)}let Hg=0,gi=0;function xd(t){gi=t}let Kr=0,Jf=null,aa=0;function Oc(){(Kr!==0||is!==null)&&(Jf?.clear(),aa=Ac())}function Vg(){Kr=0,Jf=null}function Lc(t=!1){return t||Oc(),++Gr}function Xf(t){return na(t),t.wv}function zl(t,e,n=null){if(t!==null)for(var s=0;s<e.length;s++){var i=Xf(t[s]);if(Ii(n))return!0;if(i!==e[s])return!1}return!0}function Zf(t,e,n=null,s=null){if(t!==null)for(var i=0;i<t.length;i++){if(Ii(n))return!1;var r=t[i];if((r.f&Ue)===0){if(Xf(r)>e)return!0;continue}var o=r;if(na(r),Ii(n))return!1;if(o.wv>e){var a=o===r?(r.f&xn)!==0:!("dv"in o);if(a)return!0;if(s===null)s=new Set;else if(s.has(o))continue;if(Zf(o.deps,e,n,s))return!0;s.add(o)}}return!1}function ep(t){return(t.f&(jn|Xi))!==0&&Rt?.get_record(t)||t}function tp(t){var e=(t.f&Ue)!==0?t.parent:t;return Ii(e)?null:e}function Ii(t){return t!==null&&(t.f&Nt)!==0}function Fc(t){var e=t.f;if((e&(rt|nn))===0)return!1;if((e&(rt|xn))===rt)return!0;var n=tp(t);if((e&xn)!==0){if(Zf(t.deps,t.wv,n))return!0}else{var s=ep(t),i=s.deps,r=s.dv;if(r===null)return!0;if(Kr!==0&&(e&(yn|Ue))===Ue&&is===null){var o=t,a=aa;if(o.mv===a)return!1;if(!zl(i,r,n))return!0;a===aa&&!Ii(n)&&(o.mv=a)}else if(!zl(i,r,n))return!0}return Ii(n)||(e&yn)!==0&&sn(t,0),!1}function np(t,e,n,s=rt){var i=t.reactions;if(i!==null&&!(ts!==null&&ts.has(t)))for(var r=0;r<i.length;r++){var o=i[r];if((o.f&Ue)!==0){var a=o;if(a.mv===n)continue;a.mv=n,np(a,e,n,nn)}else e===o&&rs.ensure().schedule(e,s)}}let $i=null;function jg(t){return(t&Xi)===0&&(t&(jn|ti))!==(jn|ti)?!1:Rt!==null&&Rt===Ze}function sp(t){var e=ut,n=kn,s=Lr,i=Jn,r=Pe,o=zo,a=ts,l=at,u=Zn,d=gi,f=t.f,v=t.deps;kn=zi,ut=null,Lr=null,Jn=null,Pe=(f&(wn|gn))===0?t:null,ts=null,zo=t,ta(t.ctx),Zn=!1,gi=++Hg;var g=$i;$i=null;try{t.f|=zr;var w=t.fn,x=w();if(t.f|=ti,Md(t,f,x,!1),Jn!==null&&ho()&&!Zn&&zi>kn&&(t.f&(Ue|nn|rt))===0)for(var I=Ac(),A=0;A<Jn.length;A++)np(Jn[A],t,I);return Jn!==null&&r!==null&&r===o&&r!==t&&(i===null?i=Jn:i.push(...Jn)),x}catch(F){var N=F;try{pg&&f&Ue,N=Pg(F)}finally{Md(t,f,N,N===F)}return N}finally{$i?.signal,ut!==null&&Pd(ut,ut.length),v!==null&&Pd(v,Dc()),t.f^=zr,zi=kn,kn=n,ut=e,Lr=s,Jn=i,Pe=r,zo=o,ts=a,ta(l),Zn=u,gi=d,$i=g}}function Pd(t,e){if(kn===1)for(let n=0;n<e;n++)t[n].rv=0;else for(let n=e-1;n>=0;n--)t[n].rv=Qf.pop()}function Md(t,e,n,s){var i=t.deps,r=zi-kn,o=t.dv;if((t.f&Nt)===0){if((e&Ue)!==0&&as){Jg(i,r,e,n,s);return}if((e&Ue)!==0&&is===null&&Ei!==null&&Ei.next!==null&&qg(t,e),ut===null&&is===null&&o!==null&&r===i?.length&&t.edges===i&&(e&(jn|Xi))===0){for(var a=0;a<r;a++)o[a]=i[a].wv;o.length!==r&&(o.length=r),(e&Ue)!==0&&ip(t,n,s);return}zg(t,e,r,n,s)}}function ip(t,e,n){var s=t.f&~xn;(n||(s&Rn)!==0||!t.equals(e))&&(t.v=e,t.wv=Lc(!0),s=n?s|Rn:s&~Rn),t.f=s,uo(t)}function zg(t,e,n,s,i){var r=jg(e),o=t.deps,a=o,l=Dc();(ut!==null||l!==o?.length)&&(a=l===0?ut:o.slice(0,l).concat(ut??[]));for(var u=(!r&&is===null?t.dv:Lr)??[],d,f=0;f<n;f++)u[f]=a[f].wv;u.length!==n&&(u.length=n);var v=r||op(t),g=Dg()&&(t.f&yn)!==0,w=t.edges;if(r&&w!==null){if(ut!==null){t.edges=w=w.slice();for(d of ut)dr.call(w,d)||(w.push(d),g&&(d.reactions??=[]).push(t))}}else if(!v&&w===o){if(w!==null)for(f=l;f<w.length;f++)la(t,w[f]);if(g&&ut!==null)for(d of ut)(d.reactions??=[]).push(t);t.edges=a}else{var x=new Set(a);if(v)for(var I=Ei;I!==null;I=I.next)for(d of I.records?.get(t)?.deps??[])x.add(d);var A=v?Array.from(x):a;for(d of w??[])x.delete(d)||la(t,d);if(g)for(d of x)(d.reactions??=[]).push(t);t.edges=A}if(r){var N=Rt;(N.records??=new Map).set(t,(e&Ue)!==0?{deps:a,dv:u,v:s,e:i,wv:Gg(t),ac:$i}:{deps:a,dv:u,ac:$i})}else t.deps=a,t.dv=u,(e&Ue)!==0&&(ip(t,s,i),Rt?.records?.delete(t))}function qg(t,e){var n=t.dv;if(!(n===null||n.length===0||(e&xn)!==0))for(var s,i=Ei;i!==null;i=i.next)i!==Rt&&!i.records?.has(t)&&(s??={deps:t.deps,dv:n.slice(),v:t.v,wv:t.wv,e:(e&Rn)!==0},(i.records??=new Map).set(t,s))}function Gg(t,e,n,s){return t.wv}function rp(t,e){if(t.deps=e.deps,t.dv=(t.f&Ue)!==0?e.dv.slice():e.dv,(t.f&Ue)!==0){var n=t;n.v=e.v,n.wv=e.wv,n.f=(e.e?n.f|Rn:n.f&~Rn)&~xn,uo(n)}t.ac=e.ac??null,e.ac=null}function op(t){for(var e=Ei;e!==null;e=e.next)if(e.records?.has(t))return!0;return!1}function Kg(t){var e=t.edges,n=t.deps;if(!(e===n||op(t))){for(var s of e)(n===null||!dr.call(n,s))&&la(t,s);t.edges=n}}function ap(t,e){var n=t.reactions??=[];dr.call(n,e)||n.push(e)}function la(t,e){let n=e.reactions;if(n!==null){var s=bm.call(n,t);if(s!==-1){var i=n.length-1;i===0?n=e.reactions=null:(n[s]=n[i],n.pop())}}if(n===null&&(e.f&Ue)!==0&&(ut===null||!dr.call(ut,e))){var r=e;(r.f&yn)!==0&&(r.f^=yn),r.v!==Qt&&uo(r),ng(r),Uc(r)}}function Uc(t){var e=t.edges;if(e!==null)for(var n=0;n<e.length;n++)la(t,e[n])}function Yr(t){var e=t.f;if((e&Nt)===0){sn(t,0);var n=Ve;Ve=t;try{if((e&(jn|Tm))!==0?Ug(t):Pc(t),$f(t),(t.f&Nt)!==0)return;var s=sp(t);t.teardown=typeof s=="function"?s:null,(e&(wn|gn))===0&&(t.wv=Gr);var i;af&&Ym&&(t.f&rt)!==0&&t.edges}finally{Ve=n}}}async function Yg(){await Promise.resolve(),lg()}function c(t){var e=t.f,n=(e&Ue)!==0,s=!1,i=null,r=!1;if(Pe!==null&&!Zn){var o=Ve!==null&&(Ve.f&Nt)!==0;if(!o&&(ts===null||!ts.has(t))){s=n&&(t.f&yn)===0&&(Pe.f&yn)!==0;var a=Pe.deps;if((Pe.f&zr)!==0)t.rv<kn&&(kn!==1&&Qf.push(t.rv),t.rv=zi++,ut!==null?ut.push(t):(a===null||a[t.rv-kn]!==t)&&(ut=[t])),r=!0;else{i=Pe;var l=Pe.edges;(l===null||!dr.call(l,t))&&(Pe.edges=l===null?[t]:[...l,t]),ap(t,Pe)}}}if(as){var u=cp(t);if(u!==void 0){if(u.e)throw u.v;return u.v}}var d;if(n){var f=t,v=(e&ti)===0&&f.edges===null;if(s&&(f.f|=yn),(e&yn)===0&&!v){var g=Kr===0;g&&(Kr=1,aa=Ac());try{is===null&&na(f)}finally{g&&Vg(),s&&(Sf(f),lp(f))}}else na(f);if(d!==void 0&&r){var w=t.rv-kn,x=Lr??=new Array(w+1),I=x[w];I===void 0?x[w]=d.wv:I!==d.wv&&(x[w]=-1)}}if(i!==null&&Qg(i,t,d===void 0?t.wv:d.wv),d!==void 0&&d!==t){if(d.e)throw d.v;return d.v}if((t.f&Rn)!==0)throw t.v;return t.v}function Qg(t,e,n){var s=ep(t),i=s.deps;s.dv!==null&&(i===null||!dr.call(i,e))&&(s.deps=i===null?[e]:[...i,e],s.dv.push(n))}function lp(t){if(t.f|=yn,t.edges!==null)for(const e of t.edges)ap(e,t),(e.f&Ue)!==0&&(e.f&yn)===0&&(Sf(e),lp(e))}function Jg(t,e,n,s,i){for(var r=0,o=Dc(),a=0;a<e;a++){var l=a<o?t[a]:ut[a-o];r=Math.max(r,up(l))}Kf={v:s,wv:r,e:i,assigned:(n&xn)!==0}}function cp(t){var e=t.wv>$a?void 0:_t?.reverted_values.get(t);if((t.f&Ue)===0)return e;var n=t,s=(_t??sa()).derived_cache??=new Map,i=s.get(n);if(i!==void 0)return i;var r=e??is?.get(n),o=r===void 0?(n.f&xn)!==0:r.assigned,a=r===void 0&&!o?n.dv:null,l=n.deps??[],u=o||a!==null,d=a?.length??l.length;r??={v:n.v,wv:n.wv,e:(n.f&Rn)!==0,assigned:(n.f&xn)!==0};for(var f=0;u&&f<d;f++){var v=up(l[f]);u=a===null?v<=r.wv:v===a[f]}return u?i=r:(kc(n),i=Kf,r.wv<i.wv&&!r.e&&!i.e&&n.equals.call(r,i.v)&&(i.wv=r.wv)),s.set(n,i),i}function up(t){return(cp(t)??is?.get(t)??t).wv}function hr(t){var e=Zn;try{return Zn=!0,t()}finally{Zn=e}}function Xg(t){if(!(typeof t!="object"||!t||t instanceof EventTarget)){if(mi in t)ql(t);else if(!Array.isArray(t))for(let e in t){const n=t[e];typeof n=="object"&&n&&mi in n&&ql(n)}}}function ql(t,e=new Set){if(typeof t=="object"&&t!==null&&!(t instanceof EventTarget)&&!e.has(t)){e.add(t),t instanceof Date&&t.getTime();for(let s in t)try{ql(t[s],e)}catch{}const n=Sc(t);if(n!==Object.prototype&&n!==Array.prototype&&n!==Map.prototype&&n!==Set.prototype&&n!==Date.prototype){const s=cf(n);for(let i in s){const r=s[i].get;if(r)try{r.call(t)}catch{}}}}}const Zg=["touchstart","touchmove"];function ey(t){return Zg.includes(t)}const Nr=Symbol("events"),qo=Symbol("propagation stopped at"),dp=new Set,Gl=new Set;function ty(t,e,n,s={}){function i(...r){var o=r[0];if(s.capture||Kl.call(e,o),s.capture||o[qo]!==e)return qf(()=>n?.call(this,o))}return Lf(e,t,i,s),i}function hp(t,e,n,s,i){var r={capture:s,passive:i},o=ty(t,e,n,r);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&Uf(()=>{Rg(e,t,o,r)})}function z(t,e,n){(e[Nr]??={})[t]=n}function Gn(t){for(var e=0;e<t.length;e++)dp.add(t[e]);for(var n of Gl)n(t)}const Oo=new Map;function ny(t){var e=new Set,n=s=>{for(var i=0;i<s.length;i++){var r=s[i];if(!e.has(r)){e.add(r);var o=ey(r);for(const u of[t,document]){var a=Oo.get(u);a===void 0&&(a=new Map,Oo.set(u,a));var l=a.get(r);l===void 0?(u.addEventListener(r,Kl,{passive:o}),a.set(r,1)):a.set(r,l+1)}}}};return n(La(dp)),Gl.add(n),()=>{for(var s of e)for(const o of[t,document]){var i=Oo.get(o),r=i.get(s);--r==0?(o.removeEventListener(s,Kl),i.delete(s),i.size===0&&Oo.delete(o)):i.set(s,r)}Gl.delete(n)}}let fl=null,pl=!1;function Kl(t){var e=this,n=t.cancelBubble;if(!(n&&t[qo]===e)){n||delete t[qo];var s=e.ownerDocument,i=t.type,r=t.composedPath?.()||[],o=r[0]||t.target;fl=t,pl||(pl=!0,setTimeout(()=>{pl=!1,fl=null}));var a=0,l=fl===t&&t[Nr];if(l){var u=r.indexOf(l);if(u!==-1&&(e===document||e===window)){t[Nr]=e;return}var d=r.indexOf(e);if(d===-1)return;u<=d&&(a=u)}if(o=r[a]||t.target,o!==e){lf(t,"currentTarget",{configurable:!0,get(){return o||s}});var f=Pe,v=Ve;os(null),ni(null);try{for(var g,w=[];o!==null&&o!==e;){try{var x=o[Nr]?.[i];x!=null&&(!o.disabled||t.target===o)&&x.call(o,t)}catch(I){g?w.push(I):g=I}if(t.cancelBubble){n||(t[qo]=e);break}a++,o=a<r.length?r[a]:null}if(g){for(let I of w)queueMicrotask(()=>{throw I});throw g}}finally{o=null,t[Nr]=e,delete t.currentTarget,os(f),ni(v)}}}}const sy=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:t=>t});function iy(t){return sy?.createHTML(t)??t}function fp(t){var e=wg("template");return Ng(e,iy(t.replaceAll("<!>","<!---->"))),e.content}function sr(t,e){var n=Ve;n.nodes===null&&(n.nodes={start:t,end:e,a:null,t:null})}function T(t,e){var n=(e&pf)!==0,s,i=!t.startsWith("<!>");return()=>{s===void 0&&(s=fp(i?t:"<!>"+t),n||(s=Xn(s)));var r=Of(s,!0);if(n){var o=Xn(r),a=Nc(r);sr(o,a)}else sr(r,r);return r}}function ry(t,e,n="svg"){var s=!t.startsWith("<!>"),i=(e&pf)!==0,r=`<${n}>${s?t:"<!>"+t}</${n}>`,o;return()=>{if(!o){var a=fp(r),l=Xn(a);if(i)for(o=qr();Xn(l);)ys(o,Xn(l));else o=Xn(l)}var u=Of(o,!0);if(i){var d=Xn(u),f=Nc(u);sr(d,f)}else sr(u,u);return u}}function Ft(t,e){return ry(t,e,"svg")}function oy(t=""){{var e=gg(t+"");return sr(e,e),e}}function es(){var t=qr(),e=bg(""),n=er();return ys(t,e),ys(t,n),sr(e,n),t}function y(t,e){t!==null&&Ua(t,e)}var ay=Ji|lo;class ly{parent;is_pending=!1;transform_error;#n;#l=null;#e;#s;#i;#r=null;#t=null;#o=null;#a=null;local_pending_count=0;#C=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,n,s,i){this.#n=e,this.#e=n,this.#s=r=>{var o=Ve;o.b=this,o.f|=uf,s(r)},this.parent=Ve.b,this.transform_error=i??this.parent?.transform_error??(r=>r),this.#i=xc(()=>{this.#v()},ay)}#y(){try{this.#r=Gs(()=>this.#s(this.#n))}catch(e){this.error(e)}}#d(e){const n=this.#e.failed,{reset:s,invoke_onerror:i}=this.#p(e);Cc(i),n&&(this.#o=Gs(()=>{n(this.#n,()=>e,()=>s)}))}#p(e){var n=!1,s=!1;const i=()=>{if(!this.#h()){if(n){Um();return}n=!0,s&&Km(),this.#o!==null&&nr(this.#o,()=>{this.#o=null}),this.#_(()=>{this.#v()})}};return{reset:i,invoke_onerror:()=>{if(!this.#h())try{s=!0,this.#e.onerror?.(e,i),s=!1}catch(o){Ba(o,this.#i&&this.#i.parent)}}}}#h(){return(this.#i.f&(Nt|ea))!==0}#w(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#r=Gs(()=>{this.#s(this.#n)});const s=Zi?this.#e.pending:void 0;var e=rs.ensure(),n;s&&this.is_ready(e)}catch(s){this.error(s)}}defer_effect(e){this.#u.push(e)}#_(e){var n=Ve,s=Pe,i=at;ni(this.#i),os(this.#i),ta(this.#i.ctx);try{return rs.ensure().with_view(e)}finally{ni(n),os(s),ta(i)}}is_ready(e){return e.is_boundary_ready(this.#r)}reveal(){if(this.is_pending=!1,this.#t&&nr(this.#t,()=>{this.#t=null}),this.#a)try{Ua(this.#n,this.#a),this.#a=null}finally{}}queue_effects(e){for(const n of this.#u)sn(n,rt),e.push(n);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#b(e){}}function C(t,e){var n=e==null?"":typeof e=="object"?`${e}`:e;n!==(t[Bl]??=Df(t))&&(t[Bl]=n,Sg(t,`${n}`))}function cy(t,e){return uy(t,e)}function uy(t,e){try{return dy(t,e)}finally{}}function dy(t,{target:e,anchor:n,props:s={},events:i,context:r,intro:o=!0,transformError:a,renderer:l}){var u=void 0,d=Lg(()=>{var f=n??ys(e,er());new ly(f,{pending:()=>{}},g=>{bn({});var w=at;r&&(w.c=r),i&&(s.$$events=i),u=t(g,s)||Ef(),En()},a);var v=l?null:ny(e);return()=>{if(v?.(),f!==n){var g=Pf(f);g&&Ig(g,f)}}});return hy.set(u,d),u}let hy=new WeakMap;class fy{anchor;#n=new Map;#l=new Map;#e=new Map;#s=new Set;#i=!0;#r=null;#t=null;constructor(e,n=!0){this.anchor=e,this.#i=n,this.#r=If}#o(e,n){if(this.#n.has(n)){if(e&&n.is_skipped(e)){sn(e,rt),this.#a(n);return}try{var s=this.#n.get(n),i=this.#l.get(s);if(i)Ks(i),this.#s.delete(s);else{var r=this.#e.get(s);r&&(this.#l.set(s,r.effect),this.#e.delete(s),Mf(Nc(r.fragment)),Ua(this.anchor,r.fragment),i=r.effect,i.f&=~St,Ks(i))}this.#a(n);for(const[o,a]of this.#l){if(o===s||this.#s.has(o))continue;const l=()=>{if(Array.from(this.#n.values()).includes(o)){var d=qr();zf(a,d),a.f|=St,Ks(a),ys(d,er()),this.#e.set(o,{effect:a,fragment:d})}else zn(a);this.#s.delete(o),this.#l.delete(o)};this.#i||!i?(this.#s.add(o),nr(a,l,!1)):l()}}finally{}}}#a=e=>{for(const s of this.#n.keys())(s===e||!s.linked)&&this.#n.delete(s);const n=Array.from(this.#n.values());for(const[s,i]of this.#e)n.includes(s)||(zn(i.effect),this.#e.delete(s))};ensure(e,n){var s=Ze,i=Nf();if(n&&!this.#l.has(e)&&!this.#e.has(e))if(i){var r=qr(),o=er();ys(r,o);var a=Gs(()=>n(o));a.f|=St,s.unskip_new_effect(a),this.#e.set(e,{effect:a,fragment:r})}else this.#l.set(e,Gs(()=>n(this.anchor)));if(this.#n.set(s,e),i||Zi){for(const[u,d]of this.#l)u===e?s.unskip_effect(d):s.skip_effect(d);for(const[u,d]of this.#e)u===e?s.unskip_effect(d.effect):s.skip_effect(d.effect);this.#t??=this.#o.bind(this,Ve),s.oncommit(this.#t),s.ondiscard(this.#a)}else if(this.#o(null,s),s!==null&&s.has_skipped_branches){var l=this.#l.get(e);l!==void 0&&s.unskip_effect(l)}}}function J(t,e,n=!1){var s=new fy(t),i=n?Ji:0;function r(o,a){s.ensure(o,a)}xc(()=>{var o=!1;e((a,l=0)=>{o=!0,r(l,a)}),o||r(-1,null)},i)}function py(t){return typeof t=="object"?vy(t):t??""}const ca=/[ \t\n\r\f\v\u00a0\ufeff]+/;function vy(t){var e=[],n=new Map;function s(o){var a=e.length;if(e.push(o),!ca.test(o)){var l=n.get(o);l?l.push(a):n.set(o,[a])}}function i(){for(e.pop();e[e.length-1]==="";)e.pop()}function r(o){if(o){if(typeof o=="string"||typeof o=="number"){e.length&&s(" ");for(var a of(""+o).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])s(a)}else if(Pi(o))for(var l=0;l<o.length;l++)r(o[l]);else if(typeof o=="object")for(var u in o){var d=o[u];if(d&&u)r(u);else if(d===!1)for(var f of u.split(ca)){var v=n.get(f);if(v){n.delete(f);for(var g of v)g<e.length-2?e[g]=e[g+1]="":(i(),i())}}}}}return r(t),e.join("")}function _y(t,e){for(var n=0;(n=t.indexOf(e,n))>=0;){var s=n+e.length;if((n===0||ca.test(t[n-1]))&&(s===t.length||ca.test(t[s]))){if(s===t.length)return t.substring(0,n-1);t=t.substring(0,n)+t.substring(s+1)}else n=s}return t}function my(t,e,n){var s=t==null?"":""+t;if(e&&(s=s?s+" "+e:e),n)for(var i of Object.keys(n))n[i]?s=s?s+" "+i:i:s.length&&(s=_y(s,i));return s===""?null:s}function mn(t,e){return e}function gy(t,e,n){for(var s=[],i=e.length,r,o=0;o<i;o++){let d=e[o];nr(d,()=>{if(r){if(r.pending.delete(d),r.done.add(d),r.pending.size===0){var f=t.outrogroups;Yl(t,La(r.done)),f.delete(r),f.size===0&&(t.outrogroups=null)}}else s.push(d)},!1)}if(s.length===i){var a=n!==null&&t.pending.size===0;if(a){var l=n,u=Pf(l);yg(u),ys(u,l),t.items.clear()}Yl(t,e,!a)}else{r={pending:new Set(e),done:new Set(s)};for(const d of s)r.pending.delete(d);(t.outrogroups??=new Set).add(r)}}function pp(t){var e=new Set;for(const n of t.pending.values())for(const s of n)e.add(t.items.get(s).e);return e}function Yl(t,e,n=!0){for(var s=t.pending.size>0?pp(t):void 0,i=0;i<e.length;i++){var r=e[i];if(s?.has(r)){r.f|=St;const o=qr();zf(r,o),Ks(r),r!==t.effect.last&&(Bn(t,r.prev,r.next),Bn(t,t.effect.last,r),Bn(t,r,null))}else zn(e[i],n)}}function yy(t,e){if(t.outrogroups!==null){for(const n of t.outrogroups)if(n.pending.has(e)||n.done.has(e))return!0}return!1}var Dd=new WeakMap,Od={};function Ld(){var t=Dd.get(Od);if(t)return t;var e=er();return Dd.set(Od,e),e}function We(t,e,n,s,i,r=null){var o=t,a=new Map,l=(e&ff)!==0;if(l){var u=t;o=ys(u,er())}var d=null,f=bi(()=>{var F=n();return Pi(F)?F:F==null?[]:La(F)}),v=new Map,g=0;function w(F){if((N.effect.f&Nt)===0){try{if(N.pending.delete(F),g===1)return;var H=c(f);N.fallback=d,wy(N,H,o,e,s),d!==null&&(H.length===0?(d.f&St)===0?Ks(d):(d.f^=St,Rr(d,null,o)):nr(d,()=>{d=null}))}finally{}I()}}function x(F){N.pending.delete(F),(N.effect.f&Nt)===0&&I()}function I(){for(var F,H=N.effect.last;H!==null;){var E=H.prev;if((H.f&wn)!==0&&H!==d){if((H.f&St)===0)break;F??=pp(N),!F.has(H)&&!yy(N,H)&&zn(H)}H=E}}var A=xc(()=>{for(var F=++g===1,H=c(f),E=H.length,O=new Set,ne=Ze,b=Nf()||Zi,R=0;R<E;R+=1){var V=H[R],Z=s(V,R),re=F?null:a.get(Z);re?(re.v&&Vl(re.v,V),re.i&&Vl(re.i,R),b&&ne.unskip_effect(re.e)):(re=by(a,F?o:Ld(),V,Z,R,i,e,n),F||(re.e.f|=St),b&&ne.unskip_new_effect(re.e),a.set(Z,re)),O.add(Z)}if(E===0&&r&&!d&&(F?d=Gs(()=>r(o)):(d=Gs(()=>r(Ld())),d.f|=St,b&&ne.unskip_new_effect(d))),b&&d!==null&&(E===0?ne.unskip_effect(d):ne.skip_effect(d)),E>O.size&&Wm(),!F||b){if(v.set(ne,O),b){if(a.size!==O.size)for(const[B,G]of a)O.has(B)||ne.skip_effect(G.e);ne.oncommit(w),ne.ondiscard(x)}else if(w(ne),ne!==null&&ne.has_skipped_branches){for(const B of O){var K=a.get(B);K!==void 0&&ne.unskip_effect(K.e)}E===0&&d!==null&&ne.unskip_effect(d)}}c(f)}),N={effect:A,flags:e,items:a,pending:v,outrogroups:null,fallback:d}}function Ir(t){for(;t!==null&&(t.f&wn)===0;)t=t.next;return t}function wy(t,e,n,s,i){var r=(s&Mm)!==0,o=e.length,a=t.items,l=Ir(t.effect.first),u,d=null,f,v=[],g=[],w,x,I,A;if(r)for(A=0;A<o;A+=1)w=e[A],x=i(w,A),I=a.get(x).e,(I.f&St)===0&&(I.nodes?.a?.measure(),(f??=new Set).add(I));for(A=0;A<o;A+=1){if(w=e[A],x=i(w,A),I=a.get(x).e,t.outrogroups!==null)for(const Z of t.outrogroups)Z.pending.delete(I),Z.done.delete(I);if((I.f&Jt)!==0&&(Ks(I),r&&(I.nodes?.a?.unfix(),(f??=new Set).delete(I))),(I.f&St)!==0)if(I.f^=St,r&&I.nodes?.a?.unfix(),I===l)Rr(I,null,n),Ks(I);else{var N=d?d.next:l;I===t.effect.last&&(t.effect.last=I.prev),I.prev&&(I.prev.next=I.next),I.next&&(I.next.prev=I.prev),Bn(t,d,I),Bn(t,I,N),Rr(I,N,n),Ks(I),d=I,v=[],g=[],l=Ir(d.next);continue}if(I!==l){if(u!==void 0&&u.has(I)){if(v.length<g.length){var F=g[0],H;d=F.prev;var E=v[0],O=v[v.length-1];for(H=0;H<v.length;H+=1)Rr(v[H],F,n);for(H=0;H<g.length;H+=1)u.delete(g[H]);Bn(t,E.prev,O.next),Bn(t,d,E),Bn(t,O,F),l=F,d=O,A-=1,v=[],g=[]}else u.delete(I),Rr(I,l,n),Bn(t,I.prev,I.next),Bn(t,I,d===null?t.effect.first:d.next),Bn(t,d,I),d=I;continue}for(v=[],g=[];l!==null&&l!==I;)(u??=new Set).add(l),g.push(l),l=Ir(l.next);if(l===null)continue}(I.f&St)===0&&v.push(I),d=I,l=Ir(I.next)}if(t.outrogroups!==null){for(const Z of t.outrogroups)Z.pending.size===0&&(Yl(t,La(Z.done)),t.outrogroups?.delete(Z));t.outrogroups.size===0&&(t.outrogroups=null)}if(l!==null||u!==void 0){var ne=[];if(u!==void 0)for(I of u)(I.f&Jt)===0&&ne.push(I);for(;l!==null;)(l.f&(Jt|St))===0&&l!==t.fallback&&ne.push(l),l=Ir(l.next);var b=ne.length;if(b>0){var R=(s&ff)!==0&&o===0?n:null;if(r){for(A=0;A<b;A+=1){var V=ne[A].nodes?.a;V?.measure(),V?.capture_size()}for(A=0;A<b;A+=1)ne[A].nodes?.a?.set_position();for(A=0;A<b;A+=1)ne[A].nodes?.a?.set_transform()}gy(t,ne,R)}}r&&Cc(()=>{if(f!==void 0)for(I of f)I.nodes?.a?.apply()})}function by(t,e,n,s,i,r,o,a){var l=(o&xm)!==0?(o&Dm)===0?_g(n,!1,!1):ra(n):null,u=(o&Pm)!==0?ra(i):null;return{v:l,i:u,e:Gs(()=>(r(e,l??n,u??i,a),()=>{t.delete(s)}))}}function Rr(t,e,n){if(t.nodes)for(var s=t.nodes.start,i=t.nodes.end,r=e&&(e.f&St)===0?e.nodes.start:n;s!==null;){var o=fo(s);if(Ua(r,s),s===i)return;s=o}}function Bn(t,e,n){e===null?t.effect.first=n:e.next=n,n===null?t.effect.last=e:n.prev=e}function De(t,e,n,s,i,r){var o=t[Ul];if(o!==n||o===void 0||wf){var a=my(n,s,r);a==null?Rc(t,"class"):t.className=a,t[Ul]=n}else if(r&&i!==r)for(var l in r){var u=!!r[l];(i==null||u!==!!i[l])&&xg(t,l,u)}return r}function Ey(t,e){e?Ag(t,"selected")||Rf(t,"selected",""):Rc(t,"selected")}function Iy(t,e){var n=t.__defaultValue,s=t.multiple,i=s?n??[]:null;if(!(s&&!Pi(i))){t.selectedIndex;for(var r of t.options){var o=qi(r);Ey(r,s?Gf(i,o):kf(o,n))}}}function Bc(t,e,n=!1){if(t.multiple){if(e==null)return;if(!Pi(e))return Fm();for(var s of t.options)s.selected=Gf(e,qi(s));return}for(s of t.options){var i=qi(s);if(kf(i,e)){t.size>1&&!s.selected?t.selectedIndex=s.index:s.selected=!0;return}}(!n||e!==void 0)&&(t.selectedIndex=-1)}function Go(t){var e=new MutationObserver(n=>{n.every(Sy)||("__defaultValue"in t&&Iy(t),"__value"in t&&Bc(t,t.__value))});e.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),Uf(()=>{e.disconnect()})}function vl(t,e,n=e){var s=new WeakSet,i=!0;Mc(t,"change",r=>{var o=r?"[selected]":":checked",a;if(t.multiple)a=[].map.call(t.querySelectorAll(o),qi);else{var l=t.querySelector(o)??t.querySelector("option:not([disabled])");a=l&&qi(l)}n(a),t.__value=a,Ze!==null&&s.add(Ze)}),Fg(()=>{var r=e();if(t===document.activeElement&&s.has(Rt)){if(t.multiple&&Pi(r))for(let a=0;a<r.length;a++)r[a];return}if(Bc(t,r,i),i&&r===void 0){var o=t.querySelector(":checked");o!==null&&(r=qi(o),n(r))}t.__value=r,i=!1})}function qi(t){return"__value"in t?t.__value:t.value}function Sy(t){if(t.target.closest("selectedcontent")!==null)return!0;if(t.type==="childList"){var e=[...t.addedNodes,...t.removedNodes];return e.length>0&&e.every(n=>n.nodeName==="SELECTEDCONTENT")}return!1}const Cy=Symbol("is custom element"),ky=Symbol("is html");function ua(t,e){var n=Wc(t);n.value===(n.value=e??void 0)||typeof e=="string"&&t.value===e||Cg(t,e)}function Ws(t,e){var n=Wc(t);n.checked!==(n.checked=e??void 0)&&kg(t,e)}function Tn(t,e,n,s){var i=Wc(t),r=i[e];r!==(i[e]=n)&&(n==null?Rc(t,e):typeof n!="string"&&Ty(t).has(e)?t[e]=n:Rf(t,e,n))}function Wc(t){return t[hf]??={[Cy]:xf(t).includes("-"),[ky]:t.namespaceURI===Om}}var Fd=new Map;function Ty(t){var e=Tg(t,"is"),n=e||xf(t),s=Fd.get(n);if(s)return s;s=new Set,(!customElements||!(e||n.includes("-"))||customElements.get(e||n.toLowerCase()))&&Fd.set(n,s);for(var i,r=t,o=Element.prototype;o!==r;){i=cf(r);for(var a in i)i[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&s.add(a);r=Sc(r)}return s}function Ge(t,e,n=e){var s=new WeakSet;Mc(t,"input",async i=>{var r=i?t.defaultValue:t.value;if(r=ml(t)?gl(r):r,n(r),Ze!==null&&s.add(Ze),await Yg(),r!==(r=e())){var o=t.selectionStart,a=t.selectionEnd,l=t.value.length;if(t.value=r??"",a!==null){var u=t.value.length;o===a&&a===l&&u>l?(t.selectionStart=u,t.selectionEnd=u):(t.selectionStart=o,t.selectionEnd=Math.min(a,u))}}}),hr(e)==null&&t.value&&(n(ml(t)?gl(t.value):t.value),Ze!==null&&s.add(Ze)),Wf(()=>{var i=e();t===document.activeElement&&s.has(Rt)||ml(t)&&i===gl(t.value)||t.type==="date"&&!i&&!t.value||i!==t.value&&(t.value=i??"")})}function _l(t,e,n=e){Mc(t,"change",s=>{var i=s?t.defaultChecked:t.checked;n(i)}),hr(e)==null&&n(t.checked),Wf(()=>{var s=e();t.checked=!!s})}function ml(t){var e=t.type;return e==="number"||e==="range"}function gl(t){return t===""?null:+t}function $c(t=!1){const e=at,n=e.l.u;if(!n)return;let s=()=>Xg(e.s);if(t){let i=0,r={};const o=Fa(()=>{let a=!1;const l=e.s;for(const u in l)l[u]!==r[u]&&(r[u]=l[u],a=!0);return a&&i++,i});s=()=>c(o)}n.b.length&&Og(()=>{Ud(e,s),Ll(n.b)}),tr(()=>{const i=hr(()=>n.m.map(Cm));return()=>{for(const r of i)typeof r=="function"&&r()}}),n.a.length&&tr(()=>{Ud(e,s),Ll(n.a)})}function Ud(t,e){if(t.l.s)for(const n of t.l.s)c(n);e()}function Ay(t,e,n,s){var i=s,r=!0,o=()=>(r&&(r=!1,i=s),i),a;a=t[e],a===void 0&&s!==void 0&&(a=o());var l;return l=()=>{var u=t[e];return u===void 0?o():(r=!0,u)},l}function vp(t){at===null&&gf(),co&&at.l!==null?Ny(at).m.push(t):tr(()=>{const e=hr(t);if(typeof e=="function")return e})}function _p(t){at===null&&gf(),vp(()=>()=>hr(t))}function Ny(t){var e=t.l;return e.u??={a:[],b:[],m:[]}}mg();const Ry="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(Ry);Qm();const xy=()=>{};var Bd={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mp={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const j=function(t,e){if(!t)throw fr(e)},fr=function(t){return new Error("Firebase Database ("+mp.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gp=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Py=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Hc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,u=l?t[i+2]:0,d=r>>2,f=(r&3)<<4|a>>4;let v=(a&15)<<2|u>>6,g=u&63;l||(g=64,o||(v=64)),s.push(n[d],n[f],n[v],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(gp(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Py(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const u=i<t.length?n[t.charAt(i)]:64;++i;const f=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||u==null||f==null)throw new My;const v=r<<2|a>>4;if(s.push(v),u!==64){const g=a<<4&240|u>>2;if(s.push(g),f!==64){const w=u<<6&192|f;s.push(w)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class My extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const yp=function(t){const e=gp(t);return Hc.encodeByteArray(e,!0)},da=function(t){return yp(t).replace(/\./g,"")},ha=function(t){try{return Hc.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dy(t){return wp(void 0,t)}function wp(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Oy(n)||(t[n]=wp(t[n],e[n]));return t}function Oy(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ly(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fy=()=>Ly().__FIREBASE_DEFAULTS__,Uy=()=>{if(typeof process>"u"||typeof Bd>"u")return;const t=Bd.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},By=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&ha(t[1]);return e&&JSON.parse(e)},Vc=()=>{try{return xy()||Fy()||Uy()||By()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},bp=t=>{var e,n;return(n=(e=Vc())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Wy=t=>{const e=bp(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Ep=()=>{var t;return(t=Vc())===null||t===void 0?void 0:t.config},Ip=t=>{var e;return(e=Vc())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class po{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Sp(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $y(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t);return[da(JSON.stringify(n)),da(JSON.stringify(o)),""].join(".")}const Fr={};function Hy(){const t={prod:[],emulator:[]};for(const e of Object.keys(Fr))Fr[e]?t.emulator.push(e):t.prod.push(e);return t}function Vy(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Wd=!1;function Cp(t,e){if(typeof window>"u"||typeof document>"u"||!pr(window.location.host)||Fr[t]===e||Fr[t]||Wd)return;Fr[t]=e;function n(v){return`__firebase__banner__${v}`}const s="__firebase__banner",r=Hy().prod.length>0;function o(){const v=document.getElementById(s);v&&v.remove()}function a(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function l(v,g){v.setAttribute("width","24"),v.setAttribute("id",g),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function u(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Wd=!0,o()},v}function d(v,g){v.setAttribute("id",g),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function f(){const v=Vy(s),g=n("text"),w=document.getElementById(g)||document.createElement("span"),x=n("learnmore"),I=document.getElementById(x)||document.createElement("a"),A=n("preprendIcon"),N=document.getElementById(A)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const F=v.element;a(F),d(I,x);const H=u();l(N,A),F.append(N,w,I,H),document.body.appendChild(F)}r?(w.innerText="Preview backend disconnected.",N.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(N.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,w.innerText="Preview backend running in this workspace."),w.setAttribute("id",g)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function an(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function jc(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(an())}function jy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function zy(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function kp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function qy(){const t=an();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Gy(){return mp.NODE_ADMIN===!0}function Ky(){try{return typeof indexedDB=="object"}catch{return!1}}function Yy(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qy="FirebaseError";class ai extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=Qy,Object.setPrototypeOf(this,ai.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,vo.prototype.create)}}class vo{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?Jy(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new ai(i,a,s)}}function Jy(t,e){return t.replace(Xy,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const Xy=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qr(t){return JSON.parse(t)}function At(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tp=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Qr(ha(r[0])||""),n=Qr(ha(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},Zy=function(t){const e=Tp(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},ew=function(t){const e=Tp(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ls(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ir(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function Ql(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function fa(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function Si(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if($d(r)&&$d(o)){if(!Si(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function $d(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vr(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function xr(t){const e={};return t.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function Pr(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tw{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let f=0;f<16;f++)s[f]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let f=0;f<16;f++)s[f]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let f=16;f<80;f++){const v=s[f-3]^s[f-8]^s[f-14]^s[f-16];s[f]=(v<<1|v>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],u,d;for(let f=0;f<80;f++){f<40?f<20?(u=a^r&(o^a),d=1518500249):(u=r^o^a,d=1859775393):f<60?(u=r&o|a&(r|o),d=2400959708):(u=r^o^a,d=3395469782);const v=(i<<5|i>>>27)+u+l+d+s[f]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=v}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function nw(t,e){const n=new sw(t,e);return n.subscribe.bind(n)}class sw{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");iw(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=yl),i.error===void 0&&(i.error=yl),i.complete===void 0&&(i.complete=yl);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function iw(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function yl(){}function Ha(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rw=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,j(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Va=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xt(t){return t&&t._delegate?t._delegate:t}class Ci{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hi="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ow{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new po;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e?.identifier),i=(n=e?.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(lw(e))try{this.getOrInitializeService({instanceIdentifier:hi})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=hi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hi){return this.instances.has(e)}getOptions(e=hi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const o=this.instances.get(i);return o&&e(o,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:aw(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=hi){return this.component?this.component.multipleInstances?e:hi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function aw(t){return t===hi?void 0:t}function lw(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new ow(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})($e||($e={}));const uw={debug:$e.DEBUG,verbose:$e.VERBOSE,info:$e.INFO,warn:$e.WARN,error:$e.ERROR,silent:$e.SILENT},dw=$e.INFO,hw={[$e.DEBUG]:"log",[$e.VERBOSE]:"log",[$e.INFO]:"info",[$e.WARN]:"warn",[$e.ERROR]:"error"},fw=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=hw[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class zc{constructor(e){this.name=e,this._logLevel=dw,this._logHandler=fw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in $e))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?uw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,$e.DEBUG,...e),this._logHandler(this,$e.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,$e.VERBOSE,...e),this._logHandler(this,$e.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,$e.INFO,...e),this._logHandler(this,$e.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,$e.WARN,...e),this._logHandler(this,$e.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,$e.ERROR,...e),this._logHandler(this,$e.ERROR,...e)}}const pw=(t,e)=>e.some(n=>t instanceof n);let Hd,Vd;function vw(){return Hd||(Hd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function _w(){return Vd||(Vd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Ap=new WeakMap,Jl=new WeakMap,Np=new WeakMap,wl=new WeakMap,qc=new WeakMap;function mw(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Ys(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Ap.set(n,t)}).catch(()=>{}),qc.set(e,t),e}function gw(t){if(Jl.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});Jl.set(t,e)}let Xl={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Jl.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Np.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Ys(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function yw(t){Xl=t(Xl)}function ww(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(bl(this),e,...n);return Np.set(s,e.sort?e.sort():[e]),Ys(s)}:_w().includes(t)?function(...e){return t.apply(bl(this),e),Ys(Ap.get(this))}:function(...e){return Ys(t.apply(bl(this),e))}}function bw(t){return typeof t=="function"?ww(t):(t instanceof IDBTransaction&&gw(t),pw(t,vw())?new Proxy(t,Xl):t)}function Ys(t){if(t instanceof IDBRequest)return mw(t);if(wl.has(t))return wl.get(t);const e=bw(t);return e!==t&&(wl.set(t,e),qc.set(e,t)),e}const bl=t=>qc.get(t);function Ew(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Ys(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Ys(o.result),l.oldVersion,l.newVersion,Ys(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}const Iw=["get","getKey","getAll","getAllKeys","count"],Sw=["put","add","delete","clear"],El=new Map;function jd(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(El.get(e))return El.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Sw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Iw.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let u=l.store;return s&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&l.done]))[0]};return El.set(e,r),r}yw(t=>({...t,get:(e,n,s)=>jd(e,n)||t.get(e,n,s),has:(e,n)=>!!jd(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(kw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function kw(t){const e=t.getComponent();return e?.type==="VERSION"}const Zl="@firebase/app",zd="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ws=new zc("@firebase/app"),Tw="@firebase/app-compat",Aw="@firebase/analytics-compat",Nw="@firebase/analytics",Rw="@firebase/app-check-compat",xw="@firebase/app-check",Pw="@firebase/auth",Mw="@firebase/auth-compat",Dw="@firebase/database",Ow="@firebase/data-connect",Lw="@firebase/database-compat",Fw="@firebase/functions",Uw="@firebase/functions-compat",Bw="@firebase/installations",Ww="@firebase/installations-compat",$w="@firebase/messaging",Hw="@firebase/messaging-compat",Vw="@firebase/performance",jw="@firebase/performance-compat",zw="@firebase/remote-config",qw="@firebase/remote-config-compat",Gw="@firebase/storage",Kw="@firebase/storage-compat",Yw="@firebase/firestore",Qw="@firebase/ai",Jw="@firebase/firestore-compat",Xw="firebase",Zw="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ec="[DEFAULT]",eb={[Zl]:"fire-core",[Tw]:"fire-core-compat",[Nw]:"fire-analytics",[Aw]:"fire-analytics-compat",[xw]:"fire-app-check",[Rw]:"fire-app-check-compat",[Pw]:"fire-auth",[Mw]:"fire-auth-compat",[Dw]:"fire-rtdb",[Ow]:"fire-data-connect",[Lw]:"fire-rtdb-compat",[Fw]:"fire-fn",[Uw]:"fire-fn-compat",[Bw]:"fire-iid",[Ww]:"fire-iid-compat",[$w]:"fire-fcm",[Hw]:"fire-fcm-compat",[Vw]:"fire-perf",[jw]:"fire-perf-compat",[zw]:"fire-rc",[qw]:"fire-rc-compat",[Gw]:"fire-gcs",[Kw]:"fire-gcs-compat",[Yw]:"fire-fst",[Jw]:"fire-fst-compat",[Qw]:"fire-vertex","fire-js":"fire-js",[Xw]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pa=new Map,tb=new Map,tc=new Map;function qd(t,e){try{t.container.addComponent(e)}catch(n){ws.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function rr(t){const e=t.name;if(tc.has(e))return ws.debug(`There were multiple attempts to register component ${e}.`),!1;tc.set(e,t);for(const n of pa.values())qd(n,t);for(const n of tb.values())qd(n,t);return!0}function Gc(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function An(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Qs=new vo("app","Firebase",nb);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sb{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Ci("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Qs.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _r=Zw;function Rp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:ec,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw Qs.create("bad-app-name",{appName:String(i)});if(n||(n=Ep()),!n)throw Qs.create("no-options");const r=pa.get(i);if(r){if(Si(n,r.options)&&Si(s,r.config))return r;throw Qs.create("duplicate-app",{appName:i})}const o=new cw(i);for(const l of tc.values())o.addComponent(l);const a=new sb(n,s,o);return pa.set(i,a),a}function xp(t=ec){const e=pa.get(t);if(!e&&t===ec&&Ep())return Rp();if(!e)throw Qs.create("no-app",{appName:t});return e}function Js(t,e,n){var s;let i=(s=eb[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${i}" with version "${e}":`];r&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ws.warn(a.join(" "));return}rr(new Ci(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ib="firebase-heartbeat-database",rb=1,Jr="firebase-heartbeat-store";let Il=null;function Pp(){return Il||(Il=Ew(ib,rb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Jr)}catch(n){console.warn(n)}}}}).catch(t=>{throw Qs.create("idb-open",{originalErrorMessage:t.message})})),Il}async function ob(t){try{const n=(await Pp()).transaction(Jr),s=await n.objectStore(Jr).get(Mp(t));return await n.done,s}catch(e){if(e instanceof ai)ws.warn(e.message);else{const n=Qs.create("idb-get",{originalErrorMessage:e?.message});ws.warn(n.message)}}}async function Gd(t,e){try{const s=(await Pp()).transaction(Jr,"readwrite");await s.objectStore(Jr).put(e,Mp(t)),await s.done}catch(n){if(n instanceof ai)ws.warn(n.message);else{const s=Qs.create("idb-set",{originalErrorMessage:n?.message});ws.warn(s.message)}}}function Mp(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ab=1024,lb=30;class cb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new db(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Kd();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>lb){const o=hb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){ws.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Kd(),{heartbeatsToSend:s,unsentEntries:i}=ub(this._heartbeatsCache.heartbeats),r=da(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return ws.warn(n),""}}}function Kd(){return new Date().toISOString().substring(0,10)}function ub(t,e=ab){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Yd(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Yd(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class db{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ky()?Yy().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await ob(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Gd(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Gd(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Yd(t){return da(JSON.stringify({version:2,heartbeats:t})).length}function hb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fb(t){rr(new Ci("platform-logger",e=>new Cw(e),"PRIVATE")),rr(new Ci("heartbeat",e=>new cb(e),"PRIVATE")),Js(Zl,zd,t),Js(Zl,zd,"esm2017"),Js("fire-js","")}fb("");function Kc(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(t);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(t,s[i])&&(n[s[i]]=t[s[i]]);return n}function Dp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const pb=Dp,Op=new vo("auth","Firebase",Dp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const va=new zc("@firebase/auth");function vb(t,...e){va.logLevel<=$e.WARN&&va.warn(`Auth (${_r}): ${t}`,...e)}function Ko(t,...e){va.logLevel<=$e.ERROR&&va.error(`Auth (${_r}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qn(t,...e){throw Yc(t,...e)}function ns(t,...e){return Yc(t,...e)}function Lp(t,e,n){const s=Object.assign(Object.assign({},pb()),{[e]:n});return new vo("auth","Firebase",s).create(e,{appName:t.name})}function ms(t){return Lp(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Yc(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return Op.create(t,...e)}function le(t,e,...n){if(!t)throw Yc(e,...n)}function ps(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ko(e),new Error(e)}function bs(t,e){t||ps(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function _b(){return Qd()==="http:"||Qd()==="https:"}function Qd(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(_b()||zy()||"connection"in navigator)?navigator.onLine:!0}function gb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _o{constructor(e,n){this.shortDelay=e,this.longDelay=n,bs(n>e,"Short delay should be less than long delay!"),this.isMobile=jc()||kp()}get(){return mb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qc(t,e){bs(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fp{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ps("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ps("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ps("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wb=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],bb=new _o(3e4,6e4);function li(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function ci(t,e,n,s,i={}){return Up(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=vr(Object.assign({key:t.config.apiKey},o)).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const u=Object.assign({method:e,headers:l},r);return jy()||(u.referrerPolicy="no-referrer"),t.emulatorConfig&&pr(t.emulatorConfig.host)&&(u.credentials="include"),Fp.fetch()(await Bp(t,t.config.apiHost,n,a),u)})}async function Up(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},yb),e);try{const i=new Ib(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Lo(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,u]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Lo(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Lo(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw Lo(t,"user-disabled",o);const d=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Lp(t,d,u);qn(t,d)}}catch(i){if(i instanceof ai)throw i;qn(t,"network-request-failed",{message:String(i)})}}async function mo(t,e,n,s,i={}){const r=await ci(t,e,n,s,i);return"mfaPendingCredential"in r&&qn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function Bp(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?Qc(t.config,i):`${t.config.apiScheme}://${i}`;return wb.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}function Eb(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Ib{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(ns(this.auth,"network-request-failed")),bb.get())})}}function Lo(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=ns(t,e,s);return i.customData._tokenResponse=n,i}function Jd(t){return t!==void 0&&t.enterprise!==void 0}class Sb{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return Eb(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Cb(t,e){return ci(t,"GET","/v2/recaptchaConfig",li(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kb(t,e){return ci(t,"POST","/v1/accounts:delete",e)}async function _a(t,e){return ci(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ur(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Tb(t,e=!1){const n=Xt(t),s=await n.getIdToken(e),i=Jc(s);le(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r?.sign_in_provider;return{claims:i,token:s,authTime:Ur(Sl(i.auth_time)),issuedAtTime:Ur(Sl(i.iat)),expirationTime:Ur(Sl(i.exp)),signInProvider:o||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Sl(t){return Number(t)*1e3}function Jc(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Ko("JWT malformed, contained fewer than 3 sections"),null;try{const i=ha(n);return i?JSON.parse(i):(Ko("Failed to decode base64 JWT payload"),null)}catch(i){return Ko("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Xd(t){const e=Jc(t);return le(e,"internal-error"),le(typeof e.exp<"u","internal-error"),le(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xr(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof ai&&Ab(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Ab({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sc{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ur(this.lastLoginAt),this.creationTime=Ur(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ma(t){var e;const n=t.auth,s=await t.getIdToken(),i=await Xr(t,_a(n,{idToken:s}));le(i?.users.length,n,"internal-error");const r=i.users[0];t._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?Wp(r.providerUserInfo):[],a=xb(t.providerData,o),l=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!a?.length,d=l?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new sc(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(t,f)}async function Rb(t){const e=Xt(t);await ma(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function xb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Wp(t){return t.map(e=>{var{providerId:n}=e,s=Kc(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pb(t,e){const n=await Up(t,{},async()=>{const s=vr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await Bp(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&pr(t.emulatorConfig.host)&&(l.credentials="include"),Fp.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Mb(t,e){return ci(t,"POST","/v2/accounts:revokeToken",li(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){le(e.idToken,"internal-error"),le(typeof e.idToken<"u","internal-error"),le(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Xd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){le(e.length!==0,"internal-error");const n=Xd(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(le(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Pb(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Gi;return s&&(le(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(le(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(le(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Gi,this.toJSON())}_performRefresh(){return ps("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ls(t,e){le(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class $n{constructor(e){var{uid:n,auth:s,stsTokenManager:i}=e,r=Kc(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Nb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new sc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await Xr(this,this.stsTokenManager.getToken(this.auth,e));return le(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Tb(this,e)}reload(){return Rb(this)}_assign(e){this!==e&&(le(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new $n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){le(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await ma(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(An(this.auth.app))return Promise.reject(ms(this.auth));const e=await this.getIdToken();return await Xr(this,kb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,i,r,o,a,l,u,d;const f=(s=n.displayName)!==null&&s!==void 0?s:void 0,v=(i=n.email)!==null&&i!==void 0?i:void 0,g=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,w=(o=n.photoURL)!==null&&o!==void 0?o:void 0,x=(a=n.tenantId)!==null&&a!==void 0?a:void 0,I=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,A=(u=n.createdAt)!==null&&u!==void 0?u:void 0,N=(d=n.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:F,emailVerified:H,isAnonymous:E,providerData:O,stsTokenManager:ne}=n;le(F&&ne,e,"internal-error");const b=Gi.fromJSON(this.name,ne);le(typeof F=="string",e,"internal-error"),Ls(f,e.name),Ls(v,e.name),le(typeof H=="boolean",e,"internal-error"),le(typeof E=="boolean",e,"internal-error"),Ls(g,e.name),Ls(w,e.name),Ls(x,e.name),Ls(I,e.name),Ls(A,e.name),Ls(N,e.name);const R=new $n({uid:F,auth:e,email:v,emailVerified:H,displayName:f,isAnonymous:E,photoURL:w,phoneNumber:g,tenantId:x,stsTokenManager:b,createdAt:A,lastLoginAt:N});return O&&Array.isArray(O)&&(R.providerData=O.map(V=>Object.assign({},V))),I&&(R._redirectEventId=I),R}static async _fromIdTokenResponse(e,n,s=!1){const i=new Gi;i.updateFromServerResponse(n);const r=new $n({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await ma(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];le(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Wp(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!r?.length,a=new Gi;a.updateFromIdToken(s);const l=new $n({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new sc(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(l,u),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zd=new Map;function vs(t){bs(t instanceof Function,"Expected a class definition");let e=Zd.get(t);return e?(bs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Zd.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $p{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}$p.type="NONE";const eh=$p;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yo(t,e,n){return`firebase:${t}:${e}:${n}`}class Ki{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=Yo(this.userKey,i.apiKey,r),this.fullPersistenceKey=Yo("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await _a(this.auth,{idToken:e}).catch(()=>{});return n?$n._fromGetAccountInfoResponse(this.auth,n,e):null}return $n._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Ki(vs(eh),e,s);const i=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let r=i[0]||vs(eh);const o=Yo(s,e.config.apiKey,e.name);let a=null;for(const u of n)try{const d=await u._get(o);if(d){let f;if(typeof d=="string"){const v=await _a(e,{idToken:d}).catch(()=>{});if(!v)break;f=await $n._fromGetAccountInfoResponse(e,v,d)}else f=$n._fromJSON(e,d);u!==r&&(a=f),r=u;break}}catch{}const l=i.filter(u=>u._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new Ki(r,e,s):(r=l[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async u=>{if(u!==r)try{await u._remove(o)}catch{}})),new Ki(r,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function th(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(zp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Hp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Gp(e))return"Blackberry";if(Kp(e))return"Webos";if(Vp(e))return"Safari";if((e.includes("chrome/")||jp(e))&&!e.includes("edge/"))return"Chrome";if(qp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if(s?.length===2)return s[1]}return"Other"}function Hp(t=an()){return/firefox\//i.test(t)}function Vp(t=an()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function jp(t=an()){return/crios\//i.test(t)}function zp(t=an()){return/iemobile/i.test(t)}function qp(t=an()){return/android/i.test(t)}function Gp(t=an()){return/blackberry/i.test(t)}function Kp(t=an()){return/webos/i.test(t)}function Xc(t=an()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Db(t=an()){var e;return Xc(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Ob(){return qy()&&document.documentMode===10}function Yp(t=an()){return Xc(t)||qp(t)||Kp(t)||Gp(t)||/windows phone/i.test(t)||zp(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qp(t,e=[]){let n;switch(t){case"Browser":n=th(an());break;case"Worker":n=`${th(an())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${_r}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fb(t,e={}){return ci(t,"GET","/v2/passwordPolicy",li(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ub=6;class Bb{constructor(e){var n,s,i,r;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:Ub,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,i,r,o,a;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(n=l.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),l.isValid&&(l.isValid=(s=l.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(r=l.containsUppercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(a=l.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),l}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wb{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new nh(this),this.idTokenSubscription=new nh(this),this.beforeStateQueue=new Lb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Op,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=vs(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Ki.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await _a(this,{idToken:e}),s=await $n._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(An(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=i?._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&l?.user&&(i=l.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return le(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await ma(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=gb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(An(this.app))return Promise.reject(ms(this));const n=e?Xt(e):null;return n&&le(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&le(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return An(this.app)?Promise.reject(ms(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return An(this.app)?Promise.reject(ms(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(vs(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Fb(this),n=new Bb(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new vo("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await Mb(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&vs(e)||this._popupRedirectResolver;le(n,this,"argument-error"),this.redirectPersistenceManager=await Ki.create(this,[vs(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(le(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return le(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Qp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;if(An(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n?.error&&vb(`Error while retrieving App Check token: ${n.error}`),n?.token}}function Mi(t){return Xt(t)}class nh{constructor(e){this.auth=e,this.observer=null,this.addObserver=nw(n=>this.observer=n)}get next(){return le(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ja={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function $b(t){ja=t}function Jp(t){return ja.loadJS(t)}function Hb(){return ja.recaptchaEnterpriseScript}function Vb(){return ja.gapiScript}function jb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class zb{constructor(){this.enterprise=new qb}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class qb{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const Gb="recaptcha-enterprise",Xp="NO_RECAPTCHA";class Kb{constructor(e){this.type=Gb,this.auth=Mi(e)}async verify(e="verify",n=!1){async function s(r){if(!n){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(o,a)=>{Cb(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const u=new Sb(l);return r.tenantId==null?r._agentRecaptchaConfig=u:r._tenantRecaptchaConfigs[r.tenantId]=u,o(u.siteKey)}}).catch(l=>{a(l)})})}function i(r,o,a){const l=window.grecaptcha;Jd(l)?l.enterprise.ready(()=>{l.enterprise.execute(r,{action:e}).then(u=>{o(u)}).catch(()=>{o(Xp)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new zb().execute("siteKey",{action:"verify"}):new Promise((r,o)=>{s(this.auth).then(a=>{if(!n&&Jd(window.grecaptcha))i(a,r,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Hb();l.length!==0&&(l+=a),Jp(l).then(()=>{i(a,r,o)}).catch(u=>{o(u)})}}).catch(a=>{o(a)})})}}async function sh(t,e,n,s=!1,i=!1){const r=new Kb(t);let o;if(i)o=Xp;else try{o=await r.verify(n)}catch{o=await r.verify(n,!0)}const a=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const l=a.phoneEnrollmentInfo.phoneNumber,u=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const l=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return s?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function ic(t,e,n,s,i){var r;if(!((r=t._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await sh(t,e,n,n==="getOobCode");return s(t,o)}else return s(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await sh(t,e,n,n==="getOobCode");return s(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yb(t,e){const n=Gc(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(Si(r,e??{}))return i;qn(i,"already-initialized")}return n.initialize({options:e})}function Qb(t,e){const n=e?.persistence||[],s=(Array.isArray(n)?n:[n]).map(vs);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e?.popupRedirectResolver)}function Jb(t,e,n){const s=Mi(t);le(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=Zp(e),{host:o,port:a}=Xb(e),l=a===null?"":`:${a}`,u={url:`${r}//${o}${l}/`},d=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){le(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),le(Si(u,s.config.emulator)&&Si(d,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=d,s.settings.appVerificationDisabledForTesting=!0,pr(o)?(Sp(`${r}//${o}${l}`),Cp("Auth",!0)):Zb()}function Zp(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Xb(t){const e=Zp(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:ih(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:ih(o)}}}function ih(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Zb(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zc{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ps("not implemented")}_getIdTokenResponse(e){return ps("not implemented")}_linkToIdToken(e,n){return ps("not implemented")}_getReauthenticationResolver(e){return ps("not implemented")}}async function eE(t,e){return ci(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tE(t,e){return mo(t,"POST","/v1/accounts:signInWithPassword",li(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nE(t,e){return mo(t,"POST","/v1/accounts:signInWithEmailLink",li(t,e))}async function sE(t,e){return mo(t,"POST","/v1/accounts:signInWithEmailLink",li(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zr extends Zc{constructor(e,n,s,i=null){super("password",s),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new Zr(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new Zr(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ic(e,n,"signInWithPassword",tE);case"emailLink":return nE(e,{email:this._email,oobCode:this._password});default:qn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const s={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ic(e,s,"signUpPassword",eE);case"emailLink":return sE(e,{idToken:n,email:this._email,oobCode:this._password});default:qn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yi(t,e){return mo(t,"POST","/v1/accounts:signInWithIdp",li(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iE="http://localhost";class ki extends Zc{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new ki(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):qn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=n,r=Kc(n,["providerId","signInMethod"]);if(!s||!i)return null;const o=new ki(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Yi(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Yi(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Yi(e,n)}buildRequest(){const e={requestUri:iE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=vr(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rE(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function oE(t){const e=xr(Pr(t)).link,n=e?xr(Pr(e)).deep_link_id:null,s=xr(Pr(t)).deep_link_id;return(s?xr(Pr(s)).link:null)||s||n||e||t}class eu{constructor(e){var n,s,i,r,o,a;const l=xr(Pr(e)),u=(n=l.apiKey)!==null&&n!==void 0?n:null,d=(s=l.oobCode)!==null&&s!==void 0?s:null,f=rE((i=l.mode)!==null&&i!==void 0?i:null);le(u&&d&&f,"argument-error"),this.apiKey=u,this.operation=f,this.code=d,this.continueUrl=(r=l.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(o=l.lang)!==null&&o!==void 0?o:null,this.tenantId=(a=l.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=oE(e);try{return new eu(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mr{constructor(){this.providerId=mr.PROVIDER_ID}static credential(e,n){return Zr._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=eu.parseLink(n);return le(s,"argument-error"),Zr._fromEmailAndCode(e,s.code,s.tenantId)}}mr.PROVIDER_ID="password";mr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";mr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ev{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class go extends ev{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s extends go{constructor(){super("facebook.com")}static credential(e){return ki._fromParams({providerId:$s.PROVIDER_ID,signInMethod:$s.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $s.credentialFromTaggedObject(e)}static credentialFromError(e){return $s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $s.credential(e.oauthAccessToken)}catch{return null}}}$s.FACEBOOK_SIGN_IN_METHOD="facebook.com";$s.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hs extends go{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return ki._fromParams({providerId:Hs.PROVIDER_ID,signInMethod:Hs.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Hs.credentialFromTaggedObject(e)}static credentialFromError(e){return Hs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Hs.credential(n,s)}catch{return null}}}Hs.GOOGLE_SIGN_IN_METHOD="google.com";Hs.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vs extends go{constructor(){super("github.com")}static credential(e){return ki._fromParams({providerId:Vs.PROVIDER_ID,signInMethod:Vs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Vs.credentialFromTaggedObject(e)}static credentialFromError(e){return Vs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Vs.credential(e.oauthAccessToken)}catch{return null}}}Vs.GITHUB_SIGN_IN_METHOD="github.com";Vs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class js extends go{constructor(){super("twitter.com")}static credential(e,n){return ki._fromParams({providerId:js.PROVIDER_ID,signInMethod:js.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return js.credentialFromTaggedObject(e)}static credentialFromError(e){return js.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return js.credential(n,s)}catch{return null}}}js.TWITTER_SIGN_IN_METHOD="twitter.com";js.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aE(t,e){return mo(t,"POST","/v1/accounts:signUp",li(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ti{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await $n._fromIdTokenResponse(e,s,i),o=rh(s);return new Ti({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=rh(s);return new Ti({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function rh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ga extends ai{constructor(e,n,s,i){var r;super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,ga.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new ga(e,n,s,i)}}function tv(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?ga._fromErrorAndOperation(t,r,e,s):r})}async function lE(t,e,n=!1){const s=await Xr(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Ti._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cE(t,e,n=!1){const{auth:s}=t;if(An(s.app))return Promise.reject(ms(s));const i="reauthenticate";try{const r=await Xr(t,tv(s,i,e,t),n);le(r.idToken,s,"internal-error");const o=Jc(r.idToken);le(o,s,"internal-error");const{sub:a}=o;return le(t.uid===a,s,"user-mismatch"),Ti._forOperation(t,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&qn(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nv(t,e,n=!1){if(An(t.app))return Promise.reject(ms(t));const s="signIn",i=await tv(t,s,e),r=await Ti._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}async function uE(t,e){return nv(Mi(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sv(t){const e=Mi(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function dE(t,e,n){if(An(t.app))return Promise.reject(ms(t));const s=Mi(t),o=await ic(s,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",aE).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&sv(t),l}),a=await Ti._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(a.user),a}function hE(t,e,n){return An(t.app)?Promise.reject(ms(t)):uE(Xt(t),mr.credential(e,n)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&sv(t),s})}function fE(t,e,n,s){return Xt(t).onIdTokenChanged(e,n,s)}function pE(t,e,n){return Xt(t).beforeAuthStateChanged(e,n)}function vE(t,e,n,s){return Xt(t).onAuthStateChanged(e,n,s)}function _E(t){return Xt(t).signOut()}const ya="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iv{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(ya,"1"),this.storage.removeItem(ya),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mE=1e3,gE=10;class rv extends iv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Yp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);Ob()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,gE):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},mE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}rv.type="LOCAL";const yE=rv;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ov extends iv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}ov.type="SESSION";const av=ov;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wE(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class za{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new za(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!o?.size)return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async u=>u(n.origin,r)),l=await wE(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}za.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tu(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const u=tu("",20);i.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(f){const v=f;if(v.data.eventId===u)switch(v.data.status){case"ack":clearTimeout(d),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(v.data.response);break;default:clearTimeout(d),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ss(){return window}function EE(t){ss().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lv(){return typeof ss().WorkerGlobalScope<"u"&&typeof ss().importScripts=="function"}async function IE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function SE(){var t;return((t=navigator?.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function CE(){return lv()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cv="firebaseLocalStorageDb",kE=1,wa="firebaseLocalStorage",uv="fbase_key";class yo{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function qa(t,e){return t.transaction([wa],e?"readwrite":"readonly").objectStore(wa)}function TE(){const t=indexedDB.deleteDatabase(cv);return new yo(t).toPromise()}function rc(){const t=indexedDB.open(cv,kE);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(wa,{keyPath:uv})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(wa)?e(s):(s.close(),await TE(),e(await rc()))})})}async function oh(t,e,n){const s=qa(t,!0).put({[uv]:e,value:n});return new yo(s).toPromise()}async function AE(t,e){const n=qa(t,!1).get(e),s=await new yo(n).toPromise();return s===void 0?null:s.value}function ah(t,e){const n=qa(t,!0).delete(e);return new yo(n).toPromise()}const NE=800,RE=3;class dv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await rc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>RE)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return lv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=za._getInstance(CE()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await IE(),!this.activeServiceWorker)return;this.sender=new bE(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||SE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await rc();return await oh(e,ya,"1"),await ah(e,ya),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>oh(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>AE(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>ah(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=qa(i,!1).getAll();return new yo(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),NE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}dv.type="LOCAL";const xE=dv;new _o(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PE(t,e){return e?vs(e):(le(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu extends Zc{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Yi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Yi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Yi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function ME(t){return nv(t.auth,new nu(t),t.bypassAuthState)}function DE(t){const{auth:e,user:n}=t;return le(n,e,"internal-error"),cE(n,new nu(t),t.bypassAuthState)}async function OE(t){const{auth:e,user:n}=t;return le(n,e,"internal-error"),lE(n,new nu(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hv{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ME;case"linkViaPopup":case"linkViaRedirect":return OE;case"reauthViaPopup":case"reauthViaRedirect":return DE;default:qn(this.auth,"internal-error")}}resolve(e){bs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){bs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LE=new _o(2e3,1e4);class Hi extends hv{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,Hi.currentPopupAction&&Hi.currentPopupAction.cancel(),Hi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return le(e,this.auth,"internal-error"),e}async onExecution(){bs(this.filter.length===1,"Popup operations only handle one event");const e=tu();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ns(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ns(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Hi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ns(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,LE.get())};e()}}Hi.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FE="pendingRedirect",Qo=new Map;class UE extends hv{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Qo.get(this.auth._key());if(!e){try{const s=await BE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Qo.set(this.auth._key(),e)}return this.bypassAuthState||Qo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function BE(t,e){const n=HE(e),s=$E(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function WE(t,e){Qo.set(t._key(),e)}function $E(t){return vs(t._redirectPersistence)}function HE(t){return Yo(FE,t.config.apiKey,t.name)}async function VE(t,e,n=!1){if(An(t.app))return Promise.reject(ms(t));const s=Mi(t),i=PE(s,e),o=await new UE(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jE=600*1e3;class zE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!qE(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!fv(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(ns(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=jE&&this.cachedEventUids.clear(),this.cachedEventUids.has(lh(e))}saveEventToCache(e){this.cachedEventUids.add(lh(e)),this.lastProcessedEventTime=Date.now()}}function lh(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function fv({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function qE(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return fv(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GE(t,e={}){return ci(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,YE=/^https?/;async function QE(t){if(t.config.emulator)return;const{authorizedDomains:e}=await GE(t);for(const n of e)try{if(JE(n))return}catch{}qn(t,"unauthorized-domain")}function JE(t){const e=nc(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!YE.test(n))return!1;if(KE.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XE=new _o(3e4,6e4);function ch(){const t=ss().___jsl;if(t?.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function ZE(t){return new Promise((e,n)=>{var s,i,r;function o(){ch(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ch(),n(ns(t,"network-request-failed"))},timeout:XE.get()})}if(!((i=(s=ss().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=ss().gapi)===null||r===void 0)&&r.load)o();else{const a=jb("iframefcb");return ss()[a]=()=>{gapi.load?o():n(ns(t,"network-request-failed"))},Jp(`${Vb()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Jo=null,e})}let Jo=null;function eI(t){return Jo=Jo||ZE(t),Jo}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tI=new _o(5e3,15e3),nI="__/auth/iframe",sI="emulator/auth/iframe",iI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},rI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function oI(t){const e=t.config;le(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Qc(e,sI):`https://${t.config.authDomain}/${nI}`,s={apiKey:e.apiKey,appName:t.name,v:_r},i=rI.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${vr(s).slice(1)}`}async function aI(t){const e=await eI(t),n=ss().gapi;return le(n,t,"internal-error"),e.open({where:document.body,url:oI(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:iI,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=ns(t,"network-request-failed"),a=ss().setTimeout(()=>{r(o)},tI.get());function l(){ss().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},cI=500,uI=600,dI="_blank",hI="http://localhost";class uh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function fI(t,e,n,s=cI,i=uI){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l=Object.assign(Object.assign({},lI),{width:s.toString(),height:i.toString(),top:r,left:o}),u=an().toLowerCase();n&&(a=jp(u)?dI:n),Hp(u)&&(e=e||hI,l.scrollbars="yes");const d=Object.entries(l).reduce((v,[g,w])=>`${v}${g}=${w},`,"");if(Db(u)&&a!=="_self")return pI(e||"",a),new uh(null);const f=window.open(e||"",a,d);le(f,t,"popup-blocked");try{f.focus()}catch{}return new uh(f)}function pI(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vI="__/auth/handler",_I="emulator/auth/handler",mI=encodeURIComponent("fac");async function dh(t,e,n,s,i,r){le(t.config.authDomain,t,"auth-domain-config-required"),le(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:_r,eventId:i};if(e instanceof ev){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Ql(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,f]of Object.entries({}))o[d]=f}if(e instanceof go){const d=e.getScopes().filter(f=>f!=="");d.length>0&&(o.scopes=d.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const d of Object.keys(a))a[d]===void 0&&delete a[d];const l=await t._getAppCheckToken(),u=l?`#${mI}=${encodeURIComponent(l)}`:"";return`${gI(t)}?${vr(a).slice(1)}${u}`}function gI({config:t}){return t.emulator?Qc(t,_I):`https://${t.authDomain}/${vI}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl="webStorageSupport";class yI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=av,this._completeRedirectFn=VE,this._overrideRedirectResult=WE}async _openPopup(e,n,s,i){var r;bs((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const o=await dh(e,n,s,nc(),i);return fI(e,o,tu())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await dh(e,n,s,nc(),i);return EE(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(bs(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await aI(e),s=new zE(e);return n.register("authEvent",i=>(le(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Cl,{type:Cl},i=>{var r;const o=(r=i?.[0])===null||r===void 0?void 0:r[Cl];o!==void 0&&n(!!o),qn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=QE(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Yp()||Vp()||Xc()}}const wI=yI;var hh="@firebase/auth",fh="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){le(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EI(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function II(t){rr(new Ci("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;le(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Qp(t)},u=new Wb(s,i,r,l);return Qb(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),rr(new Ci("auth-internal",e=>{const n=Mi(e.getProvider("auth").getImmediate());return(s=>new bI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Js(hh,fh,EI(t)),Js(hh,fh,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SI=300,CI=Ip("authIdTokenMaxAge")||SI;let ph=null;const kI=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>CI)return;const i=n?.token;ph!==i&&(ph=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function TI(t=xp()){const e=Gc(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Yb(t,{popupRedirectResolver:wI,persistence:[xE,yE,av]}),s=Ip("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=kI(r.toString());pE(n,o,()=>o(n.currentUser)),fE(n,a=>o(a))}}const i=bp("auth");return i&&Jb(n,`http://${i}`),n}function AI(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}$b({loadJS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=ns("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",AI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});II("Browser");var vh={};const _h="@firebase/database",mh="1.0.20";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pv="";function NI(t){pv=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RI{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),At(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Qr(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xI{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return ls(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vv=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new RI(e)}}catch{}return new xI},_i=vv("localStorage"),PI=vv("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qi=new zc("@firebase/database"),MI=(function(){let t=1;return function(){return t++}})(),_v=function(t){const e=rw(t),n=new tw;n.update(e);const s=n.digest();return Hc.encodeByteArray(s)},wo=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=wo.apply(null,s):typeof s=="object"?e+=At(s):e+=s,e+=" "}return e};let Br=null,gh=!0;const DI=function(t,e){j(!0,"Can't turn on custom loggers persistently."),Qi.logLevel=$e.VERBOSE,Br=Qi.log.bind(Qi)},Wt=function(...t){if(gh===!0&&(gh=!1,Br===null&&PI.get("logging_enabled")===!0&&DI()),Br){const e=wo.apply(null,t);Br(e)}},bo=function(t){return function(...e){Wt(t,...e)}},oc=function(...t){const e="FIREBASE INTERNAL ERROR: "+wo(...t);Qi.error(e)},Es=function(...t){const e=`FIREBASE FATAL ERROR: ${wo(...t)}`;throw Qi.error(e),new Error(e)},on=function(...t){const e="FIREBASE WARNING: "+wo(...t);Qi.warn(e)},OI=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&on("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},su=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},LI=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Ai="[MIN_NAME]",si="[MAX_NAME]",Di=function(t,e){if(t===e)return 0;if(t===Ai||e===si)return-1;if(e===Ai||t===si)return 1;{const n=yh(t),s=yh(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},FI=function(t,e){return t===e?0:t<e?-1:1},Sr=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+At(e))},iu=function(t){if(typeof t!="object"||t===null)return At(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=At(e[s]),n+=":",n+=iu(t[e[s]]);return n+="}",n},mv=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function Ht(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const gv=function(t){j(!su(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const u=[];for(l=n;l;l-=1)u.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)u.push(r%2?1:0),r=Math.floor(r/2);u.push(i?1:0),u.reverse();const d=u.join("");let f="";for(l=0;l<64;l+=8){let v=parseInt(d.substr(l,8),2).toString(16);v.length===1&&(v="0"+v),f=f+v}return f.toLowerCase()},UI=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},BI=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function WI(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}const $I=new RegExp("^-?(0*)\\d{1,10}$"),HI=-2147483648,VI=2147483647,yh=function(t){if($I.test(t)){const e=Number(t);if(e>=HI&&e<=VI)return e}return null},gr=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw on("Exception was thrown by user callback.",n),e},Math.floor(0))}},jI=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Wr=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zI{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,An(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n?.getImmediate({optional:!0}),this.appCheck||n?.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){on(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qI{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(Wt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',on(e)}}class Xo{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Xo.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ru="5",yv="v",wv="s",bv="r",Ev="f",Iv=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Sv="ls",Cv="p",ac="ac",kv="websocket",Tv="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Av{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,u=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=u,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=_i.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&_i.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function GI(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Nv(t,e,n){j(typeof e=="string","typeof type must == string"),j(typeof n=="object","typeof params must == object");let s;if(e===kv)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Tv)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);GI(t)&&(n.ns=t.namespace);const i=[];return Ht(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KI{constructor(){this.counters_={}}incrementCounter(e,n=1){ls(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Dy(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kl={},Tl={};function ou(t){const e=t.toString();return kl[e]||(kl[e]=new KI),kl[e]}function YI(t,e){const n=t.toString();return Tl[n]||(Tl[n]=e()),Tl[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QI{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&gr(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wh="start",JI="close",XI="pLPCommand",ZI="pRTLPCB",Rv="id",xv="pw",Pv="ser",e1="cb",t1="seg",n1="ts",s1="d",i1="dframe",Mv=1870,Dv=30,r1=Mv-Dv,o1=25e3,a1=3e4;class Vi{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=bo(e),this.stats_=ou(n),this.urlFn=l=>(this.appCheckToken&&(l[ac]=this.appCheckToken),Nv(n,Tv,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new QI(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(a1)),LI(()=>{if(this.isClosed_)return;this.scriptTagHolder=new au((...r)=>{const[o,a,l,u,d]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===wh)this.id=a,this.password=l;else if(o===JI)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[wh]="t",s[Pv]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[e1]=this.scriptTagHolder.uniqueCallbackIdentifier),s[yv]=ru,this.transportSessionId&&(s[wv]=this.transportSessionId),this.lastSessionId&&(s[Sv]=this.lastSessionId),this.applicationId&&(s[Cv]=this.applicationId),this.appCheckToken&&(s[ac]=this.appCheckToken),typeof location<"u"&&location.hostname&&Iv.test(location.hostname)&&(s[bv]=Ev);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Vi.forceAllow_=!0}static forceDisallow(){Vi.forceDisallow_=!0}static isAvailable(){return Vi.forceAllow_?!0:!Vi.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!UI()&&!BI()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=At(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=yp(n),i=mv(s,r1);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[i1]="t",s[Rv]=e,s[xv]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=At(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class au{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=MI(),window[XI+this.uniqueCallbackIdentifier]=e,window[ZI+this.uniqueCallbackIdentifier]=n,this.myIFrame=au.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){Wt("frame writing exception"),a.stack&&Wt(a.stack),Wt(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||Wt("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Rv]=this.myID,e[xv]=this.myPW,e[Pv]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Dv+s.length<=Mv;){const o=this.pendingSegs.shift();s=s+"&"+t1+i+"="+o.seg+"&"+n1+i+"="+o.ts+"&"+s1+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(o1)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{Wt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l1=16384,c1=45e3;let ba=null;typeof MozWebSocket<"u"?ba=MozWebSocket:typeof WebSocket<"u"&&(ba=WebSocket);class Wn{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=bo(this.connId),this.stats_=ou(n),this.connURL=Wn.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[yv]=ru,typeof location<"u"&&location.hostname&&Iv.test(location.hostname)&&(o[bv]=Ev),n&&(o[wv]=n),s&&(o[Sv]=s),i&&(o[ac]=i),r&&(o[Cv]=r),Nv(e,kv,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,_i.set("previous_websocket_failure",!0);try{let s;Gy(),this.mySock=new ba(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Wn.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&ba!==null&&!Wn.forceDisallow_}static previouslyFailed(){return _i.isInMemoryStorage||_i.get("previous_websocket_failure")===!0}markConnectionHealthy(){_i.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Qr(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(j(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=At(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=mv(n,l1);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(c1))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Wn.responsesRequiredToBeHealthy=2;Wn.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eo{static get ALL_TRANSPORTS(){return[Vi,Wn]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Wn&&Wn.isAvailable();let s=n&&!Wn.previouslyFailed();if(e.webSocketOnly&&(n||on("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Wn];else{const i=this.transports_=[];for(const r of eo.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);eo.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}eo.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u1=6e4,d1=5e3,h1=10*1024,f1=100*1024,Al="t",bh="d",p1="s",Eh="r",v1="e",Ih="o",Sh="a",Ch="n",kh="p",_1="h";class m1{constructor(e,n,s,i,r,o,a,l,u,d){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=u,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=bo("c:"+this.id+":"),this.transportManager_=new eo(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Wr(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>f1?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>h1?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Al in e){const n=e[Al];n===Sh?this.upgradeIfSecondaryHealthy_():n===Eh?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Ih&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=Sr("t",e),s=Sr("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:kh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Sh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Ch,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=Sr("t",e),s=Sr("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=Sr(Al,e);if(bh in e){const s=e[bh];if(n===_1){const i=Object.assign({},s);this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Ch){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===p1?this.onConnectionShutdown_(s):n===Eh?this.onReset_(s):n===v1?oc("Server Error: "+s):n===Ih?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):oc("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),ru!==s&&on("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),Wr(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(u1))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Wr(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(d1))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:kh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(_i.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ov{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lv{constructor(e){this.allowedEvents_=e,this.listeners_={},j(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){j(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ea extends Lv{static getInstance(){return new Ea}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!jc()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return j(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Th=32,Ah=768;class Be{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function Me(){return new Be("")}function ye(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function ii(t){return t.pieces_.length-t.pieceNum_}function Ye(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Be(t.pieces_,e)}function lu(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function g1(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function to(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function Fv(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Be(e,0)}function dt(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Be)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Be(n,0)}function we(t){return t.pieceNum_>=t.pieces_.length}function rn(t,e){const n=ye(t),s=ye(e);if(n===null)return e;if(n===s)return rn(Ye(t),Ye(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function y1(t,e){const n=to(t,0),s=to(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Di(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function cu(t,e){if(ii(t)!==ii(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function Nn(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(ii(t)>ii(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class w1{constructor(e,n){this.errorPrefix_=n,this.parts_=to(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Va(this.parts_[s]);Uv(this)}}function b1(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Va(e),Uv(t)}function E1(t){const e=t.parts_.pop();t.byteLength_-=Va(e),t.parts_.length>0&&(t.byteLength_-=1)}function Uv(t){if(t.byteLength_>Ah)throw new Error(t.errorPrefix_+"has a key path longer than "+Ah+" bytes ("+t.byteLength_+").");if(t.parts_.length>Th)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Th+") or object contains a cycle "+fi(t))}function fi(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uu extends Lv{static getInstance(){return new uu}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return j(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cr=1e3,I1=300*1e3,Nh=30*1e3,S1=1.3,C1=3e4,k1="server_kill",Rh=3;class gs extends Ov{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=gs.nextPersistentConnectionId_++,this.log_=bo("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Cr,this.maxReconnectDelay_=I1,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");uu.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Ea.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(At(r)),j(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new po,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),j(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),j(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,u=a.s;gs.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),u!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(u,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&ls(e,"w")){const s=ir(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();on(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||ew(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Nh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=Zy(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),j(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+At(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):oc("Unrecognized action received from server: "+At(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){j(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Cr,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Cr,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>C1&&(this.reconnectDelay_=Cr),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*S1)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+gs.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},u=function(f){j(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(f)};this.realtime_={close:l,sendRequest:u};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[f,v]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);o?Wt("getToken() completed but was canceled"):(Wt("getToken() completed. Creating connection."),this.authToken_=f&&f.accessToken,this.appCheckToken_=v&&v.token,a=new m1(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,g=>{on(g+" ("+this.repoInfo_.toString()+")"),this.interrupt(k1)},r))}catch(f){this.log_("Failed to get token: "+f),o||(this.repoInfo_.nodeAdmin&&on(f),l())}}}interrupt(e){Wt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){Wt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Ql(this.interruptReasons_)&&(this.reconnectDelay_=Cr,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>iu(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Be(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){Wt("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Rh&&(this.reconnectDelay_=Nh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){Wt("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Rh&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+pv.replace(/\./g,"-")]=1,jc()?e["framework.cordova"]=1:kp()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Ea.getInstance().currentlyOnline();return Ql(this.interruptReasons_)&&e}}gs.nextPersistentConnectionId_=0;gs.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class be{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new be(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ga{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new be(Ai,e),i=new be(Ai,n);return this.compare(s,i)!==0}minPost(){return be.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fo;class Bv extends Ga{static get __EMPTY_NODE(){return Fo}static set __EMPTY_NODE(e){Fo=e}compare(e,n){return Di(e.name,n.name)}isDefinedOn(e){throw fr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return be.MIN}maxPost(){return new be(si,Fo)}makePost(e,n){return j(typeof e=="string","KeyIndex indexValue must always be a string."),new be(e,Fo)}toString(){return".key"}}const yi=new Bv;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uo{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Lt{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Lt.RED,this.left=i??cn.EMPTY_NODE,this.right=r??cn.EMPTY_NODE}copy(e,n,s,i,r){return new Lt(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return cn.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return cn.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Lt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Lt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Lt.RED=!0;Lt.BLACK=!1;class T1{copy(e,n,s,i,r){return this}insert(e,n,s){return new Lt(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class cn{constructor(e,n=cn.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new cn(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Lt.BLACK,null,null))}remove(e){return new cn(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Lt.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Uo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Uo(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Uo(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Uo(this.root_,null,this.comparator_,!0,e)}}cn.EMPTY_NODE=new T1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A1(t,e){return Di(t.name,e.name)}function du(t,e){return Di(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let lc;function N1(t){lc=t}const Wv=function(t){return typeof t=="number"?"number:"+gv(t):"string:"+t},$v=function(t){if(t.isLeafNode()){const e=t.val();j(typeof e=="string"||typeof e=="number"||typeof e=="object"&&ls(e,".sv"),"Priority must be a string or number.")}else j(t===lc||t.isEmpty(),"priority of unexpected type.");j(t===lc||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xh;class Ot{static set __childrenNodeConstructor(e){xh=e}static get __childrenNodeConstructor(){return xh}constructor(e,n=Ot.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,j(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),$v(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Ot(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Ot.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return we(e)?this:ye(e)===".priority"?this.priorityNode_:Ot.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Ot.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=ye(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(j(s!==".priority"||ii(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Ot.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ye(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Wv(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=gv(this.value_):e+=this.value_,this.lazyHash_=_v(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Ot.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Ot.__childrenNodeConstructor?-1:(j(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Ot.VALUE_TYPE_ORDER.indexOf(n),r=Ot.VALUE_TYPE_ORDER.indexOf(s);return j(i>=0,"Unknown leaf type: "+n),j(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ot.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Hv,Vv;function R1(t){Hv=t}function x1(t){Vv=t}class P1 extends Ga{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Di(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return be.MIN}maxPost(){return new be(si,new Ot("[PRIORITY-POST]",Vv))}makePost(e,n){const s=Hv(e);return new be(n,new Ot("[PRIORITY-POST]",s))}toString(){return".priority"}}const ot=new P1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M1=Math.log(2);class D1{constructor(e){const n=r=>parseInt(Math.log(r)/M1,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Ia=function(t,e,n,s){t.sort(e);const i=function(l,u){const d=u-l;let f,v;if(d===0)return null;if(d===1)return f=t[l],v=n?n(f):f,new Lt(v,f.node,Lt.BLACK,null,null);{const g=parseInt(d/2,10)+l,w=i(l,g),x=i(g+1,u);return f=t[g],v=n?n(f):f,new Lt(v,f.node,Lt.BLACK,w,x)}},r=function(l){let u=null,d=null,f=t.length;const v=function(w,x){const I=f-w,A=f;f-=w;const N=i(I+1,A),F=t[I],H=n?n(F):F;g(new Lt(H,F.node,x,null,N))},g=function(w){u?(u.left=w,u=w):(d=w,u=w)};for(let w=0;w<l.count;++w){const x=l.nextBitIsOne(),I=Math.pow(2,l.count-(w+1));x?v(I,Lt.BLACK):(v(I,Lt.BLACK),v(I,Lt.RED))}return d},o=new D1(t.length),a=r(o);return new cn(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Nl;const Bi={};class _s{static get Default(){return j(Bi&&ot,"ChildrenNode.ts has not been loaded"),Nl=Nl||new _s({".priority":Bi},{".priority":ot}),Nl}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ir(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof cn?n:null}hasIndex(e){return ls(this.indexSet_,e.toString())}addIndex(e,n){j(e!==yi,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(be.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=Ia(s,e.getCompare()):a=Bi;const l=e.toString(),u=Object.assign({},this.indexSet_);u[l]=e;const d=Object.assign({},this.indexes_);return d[l]=a,new _s(d,u)}addToIndexes(e,n){const s=fa(this.indexes_,(i,r)=>{const o=ir(this.indexSet_,r);if(j(o,"Missing index implementation for "+r),i===Bi)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(be.Wrap);let u=l.getNext();for(;u;)u.name!==e.name&&a.push(u),u=l.getNext();return a.push(e),Ia(a,o.getCompare())}else return Bi;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new be(e.name,a))),l.insert(e,e.node)}});return new _s(s,this.indexSet_)}removeFromIndexes(e,n){const s=fa(this.indexes_,i=>{if(i===Bi)return i;{const r=n.get(e.name);return r?i.remove(new be(e.name,r)):i}});return new _s(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let kr;class ce{static get EMPTY_NODE(){return kr||(kr=new ce(new cn(du),null,_s.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&$v(this.priorityNode_),this.children_.isEmpty()&&j(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||kr}updatePriority(e){return this.children_.isEmpty()?this:new ce(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?kr:n}}getChild(e){const n=ye(e);return n===null?this:this.getImmediateChild(n).getChild(Ye(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(j(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new be(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?kr:this.priorityNode_;return new ce(i,o,r)}}updateChild(e,n){const s=ye(e);if(s===null)return n;{j(ye(e)!==".priority"||ii(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Ye(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(ot,(o,a)=>{n[o]=a.val(e),s++,r&&ce.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Wv(this.getPriority().val())+":"),this.forEachChild(ot,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":_v(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new be(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new be(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new be(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,be.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,be.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Eo?-1:0}withIndex(e){if(e===yi||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new ce(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===yi||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(ot),i=n.getIterator(ot);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===yi?null:this.indexMap_.get(e.toString())}}ce.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class O1 extends ce{constructor(){super(new cn(du),ce.EMPTY_NODE,_s.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ce.EMPTY_NODE}isEmpty(){return!1}}const Eo=new O1;Object.defineProperties(be,{MIN:{value:new be(Ai,ce.EMPTY_NODE)},MAX:{value:new be(si,Eo)}});Bv.__EMPTY_NODE=ce.EMPTY_NODE;Ot.__childrenNodeConstructor=ce;N1(Eo);x1(Eo);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const L1=!0;function Tt(t,e=null){if(t===null)return ce.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),j(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Ot(n,Tt(e))}if(!(t instanceof Array)&&L1){const n=[];let s=!1;if(Ht(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=Tt(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new be(o,l)))}}),n.length===0)return ce.EMPTY_NODE;const r=Ia(n,A1,o=>o.name,du);if(s){const o=Ia(n,ot.getCompare());return new ce(r,Tt(e),new _s({".priority":o},{".priority":ot}))}else return new ce(r,Tt(e),_s.Default)}else{let n=ce.EMPTY_NODE;return Ht(t,(s,i)=>{if(ls(t,s)&&s.substring(0,1)!=="."){const r=Tt(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(Tt(e))}}R1(Tt);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hu extends Ga{constructor(e){super(),this.indexPath_=e,j(!we(e)&&ye(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Di(e.name,n.name):r}makePost(e,n){const s=Tt(e),i=ce.EMPTY_NODE.updateChild(this.indexPath_,s);return new be(n,i)}maxPost(){const e=ce.EMPTY_NODE.updateChild(this.indexPath_,Eo);return new be(si,e)}toString(){return to(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F1 extends Ga{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Di(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return be.MIN}maxPost(){return be.MAX}makePost(e,n){const s=Tt(e);return new be(n,s)}toString(){return".value"}}const jv=new F1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zv(t){return{type:"value",snapshotNode:t}}function or(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function no(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function so(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function U1(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fu{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){j(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(no(n,a)):j(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(or(n,s)):o.trackChildChange(so(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(ot,(i,r)=>{n.hasChild(i)||s.trackChildChange(no(i,r))}),n.isLeafNode()||n.forEachChild(ot,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(so(i,r,o))}else s.trackChildChange(or(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?ce.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class io{constructor(e){this.indexedFilter_=new fu(e.getIndex()),this.index_=e.getIndex(),this.startPost_=io.getStartPost_(e),this.endPost_=io.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new be(n,s))||(s=ce.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=ce.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(ce.EMPTY_NODE);const r=this;return n.forEachChild(ot,(o,a)=>{r.matches(new be(o,a))||(i=i.updateImmediateChild(o,ce.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B1{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new io(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new be(n,s))||(s=ce.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=ce.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=ce.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(ce.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,ce.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const f=this.index_.getCompare();o=(v,g)=>f(g,v)}else o=this.index_.getCompare();const a=e;j(a.numChildren()===this.limit_,"");const l=new be(n,s),u=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),d=this.rangedFilter_.matches(l);if(a.hasChild(n)){const f=a.getImmediateChild(n);let v=i.getChildAfterChild(this.index_,u,this.reverse_);for(;v!=null&&(v.name===n||a.hasChild(v.name));)v=i.getChildAfterChild(this.index_,v,this.reverse_);const g=v==null?1:o(v,l);if(d&&!s.isEmpty()&&g>=0)return r?.trackChildChange(so(n,s,f)),a.updateImmediateChild(n,s);{r?.trackChildChange(no(n,f));const x=a.updateImmediateChild(n,ce.EMPTY_NODE);return v!=null&&this.rangedFilter_.matches(v)?(r?.trackChildChange(or(v.name,v.node)),x.updateImmediateChild(v.name,v.node)):x}}else return s.isEmpty()?e:d&&o(u,l)>=0?(r!=null&&(r.trackChildChange(no(u.name,u.node)),r.trackChildChange(or(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(u.name,ce.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pu{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=ot}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return j(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return j(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Ai}hasEnd(){return this.endSet_}getIndexEndValue(){return j(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return j(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:si}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return j(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===ot}copy(){const e=new pu;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function W1(t){return t.loadsAllData()?new fu(t.getIndex()):t.hasLimit()?new B1(t):new io(t)}function $1(t,e){const n=t.copy();return n.limitSet_=!0,n.limit_=e,n.viewFrom_="r",n}function H1(t,e){const n=t.copy();return n.index_=e,n}function Ph(t){const e={};if(t.isDefault())return e;let n;if(t.index_===ot?n="$priority":t.index_===jv?n="$value":t.index_===yi?n="$key":(j(t.index_ instanceof hu,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=At(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=At(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+At(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=At(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+At(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Mh(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==ot&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa extends Ov{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(j(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=bo("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=Sa.getListenId_(e,s),a={};this.listens_[o]=a;const l=Ph(e._queryParams);this.restRequest_(r+".json",l,(u,d)=>{let f=d;if(u===404&&(f=null,u=null),u===null&&this.onDataUpdate_(r,f,!1,s),ir(this.listens_,o)===a){let v;u?u===401?v="permission_denied":v="rest_error:"+u:v="ok",i(v,null)}})}unlisten(e,n){const s=Sa.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Ph(e._queryParams),s=e._path.toString(),i=new po;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+vr(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Qr(a.responseText)}catch{on("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&on("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V1{constructor(){this.rootNode_=ce.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ca(){return{value:null,children:new Map}}function qv(t,e,n){if(we(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=ye(e);t.children.has(s)||t.children.set(s,Ca());const i=t.children.get(s);e=Ye(e),qv(i,e,n)}}function cc(t,e,n){t.value!==null?n(e,t.value):j1(t,(s,i)=>{const r=new Be(e.toString()+"/"+s);cc(i,r,n)})}function j1(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z1{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&Ht(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dh=10*1e3,q1=30*1e3,G1=300*1e3;class K1{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new z1(e);const s=Dh+(q1-Dh)*Math.random();Wr(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;Ht(e,(i,r)=>{r>0&&ls(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),Wr(this.reportStats_.bind(this),Math.floor(Math.random()*2*G1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hn;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Hn||(Hn={}));function vu(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function _u(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function mu(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ka{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Hn.ACK_USER_WRITE,this.source=vu()}operationForChild(e){if(we(this.path)){if(this.affectedTree.value!=null)return j(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Be(e));return new ka(Me(),n,this.revert)}}else return j(ye(this.path)===e,"operationForChild called for unrelated child."),new ka(Ye(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ro{constructor(e,n){this.source=e,this.path=n,this.type=Hn.LISTEN_COMPLETE}operationForChild(e){return we(this.path)?new ro(this.source,Me()):new ro(this.source,Ye(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ni{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Hn.OVERWRITE}operationForChild(e){return we(this.path)?new Ni(this.source,Me(),this.snap.getImmediateChild(e)):new Ni(this.source,Ye(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Hn.MERGE}operationForChild(e){if(we(this.path)){const n=this.children.subtree(new Be(e));return n.isEmpty()?null:n.value?new Ni(this.source,Me(),n.value):new ar(this.source,Me(),n)}else return j(ye(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new ar(this.source,Ye(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ri{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(we(e))return this.isFullyInitialized()&&!this.filtered_;const n=ye(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y1{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function Q1(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(U1(o.childName,o.snapshotNode))}),Tr(t,i,"child_removed",e,s,n),Tr(t,i,"child_added",e,s,n),Tr(t,i,"child_moved",r,s,n),Tr(t,i,"child_changed",e,s,n),Tr(t,i,"value",e,s,n),i}function Tr(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>X1(t,a,l)),o.forEach(a=>{const l=J1(t,a,r);i.forEach(u=>{u.respondsTo(a.type)&&e.push(u.createEvent(l,t.query_))})})}function J1(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function X1(t,e,n){if(e.childName==null||n.childName==null)throw fr("Should only compare child_ events.");const s=new be(e.childName,e.snapshotNode),i=new be(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ka(t,e){return{eventCache:t,serverCache:e}}function $r(t,e,n,s){return Ka(new ri(e,n,s),t.serverCache)}function Gv(t,e,n,s){return Ka(t.eventCache,new ri(e,n,s))}function Ta(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function Ri(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Rl;const Z1=()=>(Rl||(Rl=new cn(FI)),Rl);class Ke{static fromObject(e){let n=new Ke(null);return Ht(e,(s,i)=>{n=n.set(new Be(s),i)}),n}constructor(e,n=Z1()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:Me(),value:this.value};if(we(e))return null;{const s=ye(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Ye(e),n);return r!=null?{path:dt(new Be(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(we(e))return this;{const n=ye(e),s=this.children.get(n);return s!==null?s.subtree(Ye(e)):new Ke(null)}}set(e,n){if(we(e))return new Ke(n,this.children);{const s=ye(e),r=(this.children.get(s)||new Ke(null)).set(Ye(e),n),o=this.children.insert(s,r);return new Ke(this.value,o)}}remove(e){if(we(e))return this.children.isEmpty()?new Ke(null):new Ke(null,this.children);{const n=ye(e),s=this.children.get(n);if(s){const i=s.remove(Ye(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Ke(null):new Ke(this.value,r)}else return this}}get(e){if(we(e))return this.value;{const n=ye(e),s=this.children.get(n);return s?s.get(Ye(e)):null}}setTree(e,n){if(we(e))return n;{const s=ye(e),r=(this.children.get(s)||new Ke(null)).setTree(Ye(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Ke(this.value,o)}}fold(e){return this.fold_(Me(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(dt(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,Me(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(we(e))return null;{const r=ye(e),o=this.children.get(r);return o?o.findOnPath_(Ye(e),dt(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,Me(),n)}foreachOnPath_(e,n,s){if(we(e))return this;{this.value&&s(n,this.value);const i=ye(e),r=this.children.get(i);return r?r.foreachOnPath_(Ye(e),dt(n,i),s):new Ke(null)}}foreach(e){this.foreach_(Me(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(dt(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vn{constructor(e){this.writeTree_=e}static empty(){return new Vn(new Ke(null))}}function Hr(t,e,n){if(we(e))return new Vn(new Ke(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=rn(i,e);return r=r.updateChild(o,n),new Vn(t.writeTree_.set(i,r))}else{const i=new Ke(n),r=t.writeTree_.setTree(e,i);return new Vn(r)}}}function uc(t,e,n){let s=t;return Ht(n,(i,r)=>{s=Hr(s,dt(e,i),r)}),s}function Oh(t,e){if(we(e))return Vn.empty();{const n=t.writeTree_.setTree(e,new Ke(null));return new Vn(n)}}function dc(t,e){return Oi(t,e)!=null}function Oi(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(rn(n.path,e)):null}function Lh(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(ot,(s,i)=>{e.push(new be(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new be(s,i.value))}),e}function Xs(t,e){if(we(e))return t;{const n=Oi(t,e);return n!=null?new Vn(new Ke(n)):new Vn(t.writeTree_.subtree(e))}}function hc(t){return t.writeTree_.isEmpty()}function lr(t,e){return Kv(Me(),t.writeTree_,e)}function Kv(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(j(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=Kv(dt(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(dt(t,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ya(t,e){return Xv(e,t)}function e0(t,e,n,s,i){j(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Hr(t.visibleWrites,e,n)),t.lastWriteId=s}function t0(t,e,n,s){j(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=uc(t.visibleWrites,e,n),t.lastWriteId=s}function n0(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function s0(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);j(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&i0(a,s.path)?i=!1:Nn(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return r0(t),!0;if(s.snap)t.visibleWrites=Oh(t.visibleWrites,s.path);else{const a=s.children;Ht(a,l=>{t.visibleWrites=Oh(t.visibleWrites,dt(s.path,l))})}return!0}else return!1}function i0(t,e){if(t.snap)return Nn(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&Nn(dt(t.path,n),e))return!0;return!1}function r0(t){t.visibleWrites=Yv(t.allWrites,o0,Me()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function o0(t){return t.visible}function Yv(t,e,n){let s=Vn.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)Nn(n,o)?(a=rn(n,o),s=Hr(s,a,r.snap)):Nn(o,n)&&(a=rn(o,n),s=Hr(s,Me(),r.snap.getChild(a)));else if(r.children){if(Nn(n,o))a=rn(n,o),s=uc(s,a,r.children);else if(Nn(o,n))if(a=rn(o,n),we(a))s=uc(s,Me(),r.children);else{const l=ir(r.children,ye(a));if(l){const u=l.getChild(Ye(a));s=Hr(s,Me(),u)}}}else throw fr("WriteRecord should have .snap or .children")}}return s}function Qv(t,e,n,s,i){if(!s&&!i){const r=Oi(t.visibleWrites,e);if(r!=null)return r;{const o=Xs(t.visibleWrites,e);if(hc(o))return n;if(n==null&&!dc(o,Me()))return null;{const a=n||ce.EMPTY_NODE;return lr(o,a)}}}else{const r=Xs(t.visibleWrites,e);if(!i&&hc(r))return n;if(!i&&n==null&&!dc(r,Me()))return null;{const o=function(u){return(u.visible||i)&&(!s||!~s.indexOf(u.writeId))&&(Nn(u.path,e)||Nn(e,u.path))},a=Yv(t.allWrites,o,e),l=n||ce.EMPTY_NODE;return lr(a,l)}}}function a0(t,e,n){let s=ce.EMPTY_NODE;const i=Oi(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(ot,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Xs(t.visibleWrites,e);return n.forEachChild(ot,(o,a)=>{const l=lr(Xs(r,new Be(o)),a);s=s.updateImmediateChild(o,l)}),Lh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Xs(t.visibleWrites,e);return Lh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function l0(t,e,n,s,i){j(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=dt(e,n);if(dc(t.visibleWrites,r))return null;{const o=Xs(t.visibleWrites,r);return hc(o)?i.getChild(n):lr(o,i.getChild(n))}}function c0(t,e,n,s){const i=dt(e,n),r=Oi(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Xs(t.visibleWrites,i);return lr(o,s.getNode().getImmediateChild(n))}else return null}function u0(t,e){return Oi(t.visibleWrites,e)}function d0(t,e,n,s,i,r,o){let a;const l=Xs(t.visibleWrites,e),u=Oi(l,Me());if(u!=null)a=u;else if(n!=null)a=lr(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const d=[],f=o.getCompare(),v=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let g=v.getNext();for(;g&&d.length<i;)f(g,s)!==0&&d.push(g),g=v.getNext();return d}else return[]}function h0(){return{visibleWrites:Vn.empty(),allWrites:[],lastWriteId:-1}}function Aa(t,e,n,s){return Qv(t.writeTree,t.treePath,e,n,s)}function gu(t,e){return a0(t.writeTree,t.treePath,e)}function Fh(t,e,n,s){return l0(t.writeTree,t.treePath,e,n,s)}function Na(t,e){return u0(t.writeTree,dt(t.treePath,e))}function f0(t,e,n,s,i,r){return d0(t.writeTree,t.treePath,e,n,s,i,r)}function yu(t,e,n){return c0(t.writeTree,t.treePath,e,n)}function Jv(t,e){return Xv(dt(t.treePath,e),t.writeTree)}function Xv(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p0{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;j(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),j(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,so(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,no(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,or(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,so(s,e.snapshotNode,i.oldSnap));else throw fr("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v0{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const Zv=new v0;class wu{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new ri(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return yu(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Ri(this.viewCache_),r=f0(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _0(t){return{filter:t}}function m0(t,e){j(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),j(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function g0(t,e,n,s,i){const r=new p0;let o,a;if(n.type===Hn.OVERWRITE){const u=n;u.source.fromUser?o=fc(t,e,u.path,u.snap,s,i,r):(j(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered()&&!we(u.path),o=Ra(t,e,u.path,u.snap,s,i,a,r))}else if(n.type===Hn.MERGE){const u=n;u.source.fromUser?o=w0(t,e,u.path,u.children,s,i,r):(j(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered(),o=pc(t,e,u.path,u.children,s,i,a,r))}else if(n.type===Hn.ACK_USER_WRITE){const u=n;u.revert?o=I0(t,e,u.path,s,i,r):o=b0(t,e,u.path,u.affectedTree,s,i,r)}else if(n.type===Hn.LISTEN_COMPLETE)o=E0(t,e,n.path,s,r);else throw fr("Unknown operation type: "+n.type);const l=r.getChanges();return y0(e,o,l),{viewCache:o,changes:l}}function y0(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=Ta(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(zv(Ta(e)))}}function e_(t,e,n,s,i,r){const o=e.eventCache;if(Na(s,n)!=null)return e;{let a,l;if(we(n))if(j(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const u=Ri(e),d=u instanceof ce?u:ce.EMPTY_NODE,f=gu(s,d);a=t.filter.updateFullNode(e.eventCache.getNode(),f,r)}else{const u=Aa(s,Ri(e));a=t.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{const u=ye(n);if(u===".priority"){j(ii(n)===1,"Can't have a priority with additional path components");const d=o.getNode();l=e.serverCache.getNode();const f=Fh(s,n,d,l);f!=null?a=t.filter.updatePriority(d,f):a=o.getNode()}else{const d=Ye(n);let f;if(o.isCompleteForChild(u)){l=e.serverCache.getNode();const v=Fh(s,n,o.getNode(),l);v!=null?f=o.getNode().getImmediateChild(u).updateChild(d,v):f=o.getNode().getImmediateChild(u)}else f=yu(s,u,e.serverCache);f!=null?a=t.filter.updateChild(o.getNode(),u,f,d,i,r):a=o.getNode()}}return $r(e,a,o.isFullyInitialized()||we(n),t.filter.filtersNodes())}}function Ra(t,e,n,s,i,r,o,a){const l=e.serverCache;let u;const d=o?t.filter:t.filter.getIndexedFilter();if(we(n))u=d.updateFullNode(l.getNode(),s,null);else if(d.filtersNodes()&&!l.isFiltered()){const g=l.getNode().updateChild(n,s);u=d.updateFullNode(l.getNode(),g,null)}else{const g=ye(n);if(!l.isCompleteForPath(n)&&ii(n)>1)return e;const w=Ye(n),I=l.getNode().getImmediateChild(g).updateChild(w,s);g===".priority"?u=d.updatePriority(l.getNode(),I):u=d.updateChild(l.getNode(),g,I,w,Zv,null)}const f=Gv(e,u,l.isFullyInitialized()||we(n),d.filtersNodes()),v=new wu(i,f,r);return e_(t,f,n,i,v,a)}function fc(t,e,n,s,i,r,o){const a=e.eventCache;let l,u;const d=new wu(i,e,r);if(we(n))u=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=$r(e,u,!0,t.filter.filtersNodes());else{const f=ye(n);if(f===".priority")u=t.filter.updatePriority(e.eventCache.getNode(),s),l=$r(e,u,a.isFullyInitialized(),a.isFiltered());else{const v=Ye(n),g=a.getNode().getImmediateChild(f);let w;if(we(v))w=s;else{const x=d.getCompleteChild(f);x!=null?lu(v)===".priority"&&x.getChild(Fv(v)).isEmpty()?w=x:w=x.updateChild(v,s):w=ce.EMPTY_NODE}if(g.equals(w))l=e;else{const x=t.filter.updateChild(a.getNode(),f,w,v,d,o);l=$r(e,x,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function Uh(t,e){return t.eventCache.isCompleteForChild(e)}function w0(t,e,n,s,i,r,o){let a=e;return s.foreach((l,u)=>{const d=dt(n,l);Uh(e,ye(d))&&(a=fc(t,a,d,u,i,r,o))}),s.foreach((l,u)=>{const d=dt(n,l);Uh(e,ye(d))||(a=fc(t,a,d,u,i,r,o))}),a}function Bh(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function pc(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,u;we(n)?u=s:u=new Ke(null).setTree(n,s);const d=e.serverCache.getNode();return u.children.inorderTraversal((f,v)=>{if(d.hasChild(f)){const g=e.serverCache.getNode().getImmediateChild(f),w=Bh(t,g,v);l=Ra(t,l,new Be(f),w,i,r,o,a)}}),u.children.inorderTraversal((f,v)=>{const g=!e.serverCache.isCompleteForChild(f)&&v.value===null;if(!d.hasChild(f)&&!g){const w=e.serverCache.getNode().getImmediateChild(f),x=Bh(t,w,v);l=Ra(t,l,new Be(f),x,i,r,o,a)}}),l}function b0(t,e,n,s,i,r,o){if(Na(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(we(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return Ra(t,e,n,l.getNode().getChild(n),i,r,a,o);if(we(n)){let u=new Ke(null);return l.getNode().forEachChild(yi,(d,f)=>{u=u.set(new Be(d),f)}),pc(t,e,n,u,i,r,a,o)}else return e}else{let u=new Ke(null);return s.foreach((d,f)=>{const v=dt(n,d);l.isCompleteForPath(v)&&(u=u.set(d,l.getNode().getChild(v)))}),pc(t,e,n,u,i,r,a,o)}}function E0(t,e,n,s,i){const r=e.serverCache,o=Gv(e,r.getNode(),r.isFullyInitialized()||we(n),r.isFiltered());return e_(t,o,n,s,Zv,i)}function I0(t,e,n,s,i,r){let o;if(Na(s,n)!=null)return e;{const a=new wu(s,e,i),l=e.eventCache.getNode();let u;if(we(n)||ye(n)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=Aa(s,Ri(e));else{const f=e.serverCache.getNode();j(f instanceof ce,"serverChildren would be complete if leaf node"),d=gu(s,f)}d=d,u=t.filter.updateFullNode(l,d,r)}else{const d=ye(n);let f=yu(s,d,e.serverCache);f==null&&e.serverCache.isCompleteForChild(d)&&(f=l.getImmediateChild(d)),f!=null?u=t.filter.updateChild(l,d,f,Ye(n),a,r):e.eventCache.getNode().hasChild(d)?u=t.filter.updateChild(l,d,ce.EMPTY_NODE,Ye(n),a,r):u=l,u.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Aa(s,Ri(e)),o.isLeafNode()&&(u=t.filter.updateFullNode(u,o,r)))}return o=e.serverCache.isFullyInitialized()||Na(s,Me())!=null,$r(e,u,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class S0{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new fu(s.getIndex()),r=W1(s);this.processor_=_0(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(ce.EMPTY_NODE,o.getNode(),null),u=r.updateFullNode(ce.EMPTY_NODE,a.getNode(),null),d=new ri(l,o.isFullyInitialized(),i.filtersNodes()),f=new ri(u,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Ka(f,d),this.eventGenerator_=new Y1(this.query_)}get query(){return this.query_}}function C0(t){return t.viewCache_.serverCache.getNode()}function k0(t){return Ta(t.viewCache_)}function T0(t,e){const n=Ri(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!we(e)&&!n.getImmediateChild(ye(e)).isEmpty())?n.getChild(e):null}function Wh(t){return t.eventRegistrations_.length===0}function A0(t,e){t.eventRegistrations_.push(e)}function $h(t,e,n){const s=[];if(n){j(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Hh(t,e,n,s){e.type===Hn.MERGE&&e.source.queryId!==null&&(j(Ri(t.viewCache_),"We should always have a full cache before handling merges"),j(Ta(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=g0(t.processor_,i,e,n,s);return m0(t.processor_,r.viewCache),j(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,t_(t,r.changes,r.viewCache.eventCache.getNode(),null)}function N0(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(ot,(r,o)=>{s.push(or(r,o))}),n.isFullyInitialized()&&s.push(zv(n.getNode())),t_(t,s,n.getNode(),e)}function t_(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return Q1(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xa;class n_{constructor(){this.views=new Map}}function R0(t){j(!xa,"__referenceConstructor has already been defined"),xa=t}function x0(){return j(xa,"Reference.ts has not been loaded"),xa}function P0(t){return t.views.size===0}function bu(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return j(r!=null,"SyncTree gave us an op for an invalid query."),Hh(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Hh(o,e,n,s));return r}}function s_(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=Aa(n,i?s:null),l=!1;a?l=!0:s instanceof ce?(a=gu(n,s),l=!1):(a=ce.EMPTY_NODE,l=!1);const u=Ka(new ri(a,l,!1),new ri(s,i,!1));return new S0(e,u)}return o}function M0(t,e,n,s,i,r){const o=s_(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),A0(o,n),N0(o,n)}function D0(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=oi(t);if(i==="default")for(const[l,u]of t.views.entries())o=o.concat($h(u,n,s)),Wh(u)&&(t.views.delete(l),u.query._queryParams.loadsAllData()||r.push(u.query));else{const l=t.views.get(i);l&&(o=o.concat($h(l,n,s)),Wh(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!oi(t)&&r.push(new(x0())(e._repo,e._path)),{removed:r,events:o}}function i_(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Zs(t,e){let n=null;for(const s of t.views.values())n=n||T0(s,e);return n}function r_(t,e){if(e._queryParams.loadsAllData())return Qa(t);{const s=e._queryIdentifier;return t.views.get(s)}}function o_(t,e){return r_(t,e)!=null}function oi(t){return Qa(t)!=null}function Qa(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Pa;function O0(t){j(!Pa,"__referenceConstructor has already been defined"),Pa=t}function L0(){return j(Pa,"Reference.ts has not been loaded"),Pa}let F0=1;class Vh{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Ke(null),this.pendingWriteTree_=h0(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function a_(t,e,n,s,i){return e0(t.pendingWriteTree_,e,n,s,i),i?yr(t,new Ni(vu(),e,n)):[]}function U0(t,e,n,s){t0(t.pendingWriteTree_,e,n,s);const i=Ke.fromObject(n);return yr(t,new ar(vu(),e,i))}function qs(t,e,n=!1){const s=n0(t.pendingWriteTree_,e);if(s0(t.pendingWriteTree_,e)){let r=new Ke(null);return s.snap!=null?r=r.set(Me(),!0):Ht(s.children,o=>{r=r.set(new Be(o),!0)}),yr(t,new ka(s.path,r,n))}else return[]}function Io(t,e,n){return yr(t,new Ni(_u(),e,n))}function B0(t,e,n){const s=Ke.fromObject(n);return yr(t,new ar(_u(),e,s))}function W0(t,e){return yr(t,new ro(_u(),e))}function $0(t,e,n){const s=Iu(t,n);if(s){const i=Su(s),r=i.path,o=i.queryId,a=rn(r,e),l=new ro(mu(o),a);return Cu(t,r,l)}else return[]}function Ma(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||o_(o,e))){const l=D0(o,e,n,s);P0(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const u=l.removed;if(a=l.events,!i){const d=u.findIndex(v=>v._queryParams.loadsAllData())!==-1,f=t.syncPointTree_.findOnPath(r,(v,g)=>oi(g));if(d&&!f){const v=t.syncPointTree_.subtree(r);if(!v.isEmpty()){const g=j0(v);for(let w=0;w<g.length;++w){const x=g[w],I=x.query,A=d_(t,x);t.listenProvider_.startListening(Vr(I),oo(t,I),A.hashFn,A.onComplete)}}}!f&&u.length>0&&!s&&(d?t.listenProvider_.stopListening(Vr(e),null):u.forEach(v=>{const g=t.queryToTagMap.get(Ja(v));t.listenProvider_.stopListening(Vr(v),g)}))}z0(t,u)}return a}function l_(t,e,n,s){const i=Iu(t,s);if(i!=null){const r=Su(i),o=r.path,a=r.queryId,l=rn(o,e),u=new Ni(mu(a),l,n);return Cu(t,o,u)}else return[]}function H0(t,e,n,s){const i=Iu(t,s);if(i){const r=Su(i),o=r.path,a=r.queryId,l=rn(o,e),u=Ke.fromObject(n),d=new ar(mu(a),l,u);return Cu(t,o,d)}else return[]}function vc(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(v,g)=>{const w=rn(v,i);r=r||Zs(g,w),o=o||oi(g)});let a=t.syncPointTree_.get(i);a?(o=o||oi(a),r=r||Zs(a,Me())):(a=new n_,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=ce.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((g,w)=>{const x=Zs(w,Me());x&&(r=r.updateImmediateChild(g,x))}));const u=o_(a,e);if(!u&&!e._queryParams.loadsAllData()){const v=Ja(e);j(!t.queryToTagMap.has(v),"View does not exist, but we have a tag");const g=q0();t.queryToTagMap.set(v,g),t.tagToQueryMap.set(g,v)}const d=Ya(t.pendingWriteTree_,i);let f=M0(a,e,n,d,r,l);if(!u&&!o&&!s){const v=r_(a,e);f=f.concat(G0(t,e,v))}return f}function Eu(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=rn(o,e),u=Zs(a,l);if(u)return u});return Qv(i,e,r,n,!0)}function V0(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(u,d)=>{const f=rn(u,n);s=s||Zs(d,f)});let i=t.syncPointTree_.get(n);i?s=s||Zs(i,Me()):(i=new n_,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new ri(s,!0,!1):null,a=Ya(t.pendingWriteTree_,e._path),l=s_(i,e,a,r?o.getNode():ce.EMPTY_NODE,r);return k0(l)}function yr(t,e){return c_(e,t.syncPointTree_,null,Ya(t.pendingWriteTree_,Me()))}function c_(t,e,n,s){if(we(t.path))return u_(t,e,n,s);{const i=e.get(Me());n==null&&i!=null&&(n=Zs(i,Me()));let r=[];const o=ye(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const u=n?n.getImmediateChild(o):null,d=Jv(s,o);r=r.concat(c_(a,l,u,d))}return i&&(r=r.concat(bu(i,t,s,n))),r}}function u_(t,e,n,s){const i=e.get(Me());n==null&&i!=null&&(n=Zs(i,Me()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,u=Jv(s,o),d=t.operationForChild(o);d&&(r=r.concat(u_(d,a,l,u)))}),i&&(r=r.concat(bu(i,t,s,n))),r}function d_(t,e){const n=e.query,s=oo(t,n);return{hashFn:()=>(C0(e)||ce.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?$0(t,n._path,s):W0(t,n._path);{const r=WI(i,n);return Ma(t,n,null,r)}}}}function oo(t,e){const n=Ja(e);return t.queryToTagMap.get(n)}function Ja(t){return t._path.toString()+"$"+t._queryIdentifier}function Iu(t,e){return t.tagToQueryMap.get(e)}function Su(t){const e=t.indexOf("$");return j(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Be(t.substr(0,e))}}function Cu(t,e,n){const s=t.syncPointTree_.get(e);j(s,"Missing sync point for query tag that we're tracking");const i=Ya(t.pendingWriteTree_,e);return bu(s,n,i,null)}function j0(t){return t.fold((e,n,s)=>{if(n&&oi(n))return[Qa(n)];{let i=[];return n&&(i=i_(n)),Ht(s,(r,o)=>{i=i.concat(o)}),i}})}function Vr(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(L0())(t._repo,t._path):t}function z0(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=Ja(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function q0(){return F0++}function G0(t,e,n){const s=e._path,i=oo(t,e),r=d_(t,n),o=t.listenProvider_.startListening(Vr(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)j(!oi(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((u,d,f)=>{if(!we(u)&&d&&oi(d))return[Qa(d).query];{let v=[];return d&&(v=v.concat(i_(d).map(g=>g.query))),Ht(f,(g,w)=>{v=v.concat(w)}),v}});for(let u=0;u<l.length;++u){const d=l[u];t.listenProvider_.stopListening(Vr(d),oo(t,d))}}return o}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ku{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new ku(n)}node(){return this.node_}}class Tu{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=dt(this.path_,e);return new Tu(this.syncTree_,n)}node(){return Eu(this.syncTree_,this.path_)}}const K0=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},jh=function(t,e,n){if(!t||typeof t!="object")return t;if(j(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return Y0(t[".sv"],e,n);if(typeof t[".sv"]=="object")return Q0(t[".sv"],e);j(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},Y0=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:j(!1,"Unexpected server value: "+t)}},Q0=function(t,e,n){t.hasOwnProperty("increment")||j(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&j(!1,"Unexpected increment value: "+s);const i=e.node();if(j(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},h_=function(t,e,n,s){return Au(e,new Tu(n,t),s)},f_=function(t,e,n){return Au(t,new ku(e),n)};function Au(t,e,n){const s=t.getPriority().val(),i=jh(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=jh(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new Ot(a,Tt(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Ot(i))),o.forEachChild(ot,(a,l)=>{const u=Au(l,e.getImmediateChild(a),n);u!==l&&(r=r.updateImmediateChild(a,u))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nu{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function Ru(t,e){let n=e instanceof Be?e:new Be(e),s=t,i=ye(n);for(;i!==null;){const r=ir(s.node.children,i)||{children:{},childCount:0};s=new Nu(i,s,r),n=Ye(n),i=ye(n)}return s}function wr(t){return t.node.value}function p_(t,e){t.node.value=e,_c(t)}function v_(t){return t.node.childCount>0}function J0(t){return wr(t)===void 0&&!v_(t)}function Xa(t,e){Ht(t.node.children,(n,s)=>{e(new Nu(n,t,s))})}function __(t,e,n,s){n&&e(t),Xa(t,i=>{__(i,e,!0)})}function X0(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function So(t){return new Be(t.parent===null?t.name:So(t.parent)+"/"+t.name)}function _c(t){t.parent!==null&&Z0(t.parent,t.name,t)}function Z0(t,e,n){const s=J0(n),i=ls(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,_c(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,_c(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eS=/[\[\].#$\/\u0000-\u001F\u007F]/,tS=/[\[\].#$\u0000-\u001F\u007F]/,xl=10*1024*1024,xu=function(t){return typeof t=="string"&&t.length!==0&&!eS.test(t)},m_=function(t){return typeof t=="string"&&t.length!==0&&!tS.test(t)},nS=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),m_(t)},mc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!su(t)||t&&typeof t=="object"&&ls(t,".sv")},sS=function(t,e,n,s){Za(Ha(t,"value"),e,n)},Za=function(t,e,n){const s=n instanceof Be?new w1(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+fi(s));if(typeof e=="function")throw new Error(t+"contains a function "+fi(s)+" with contents = "+e.toString());if(su(e))throw new Error(t+"contains "+e.toString()+" "+fi(s));if(typeof e=="string"&&e.length>xl/3&&Va(e)>xl)throw new Error(t+"contains a string greater than "+xl+" utf8 bytes "+fi(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Ht(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!xu(o)))throw new Error(t+" contains an invalid key ("+o+") "+fi(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);b1(s,o),Za(t,a,s),E1(s)}),i&&r)throw new Error(t+' contains ".value" child '+fi(s)+" in addition to actual children.")}},iS=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=to(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!xu(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(y1);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&Nn(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},rS=function(t,e,n,s){const i=Ha(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Ht(e,(o,a)=>{const l=new Be(o);if(Za(i,a,dt(n,l)),lu(l)===".priority"&&!mc(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),iS(i,r)},Pu=function(t,e,n,s){if(!m_(n))throw new Error(Ha(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},oS=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Pu(t,e,n)},g_=function(t,e){if(ye(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},aS=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!xu(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!nS(n))throw new Error(Ha(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lS{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function el(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!cu(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function y_(t,e,n){el(t,n),w_(t,s=>cu(s,e))}function Pn(t,e,n){el(t,n),w_(t,s=>Nn(s,e)||Nn(e,s))}function w_(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(cS(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function cS(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Br&&Wt("event: "+n.toString()),gr(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uS="repo_interrupt",dS=25;class hS{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new lS,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Ca(),this.transactionQueueTree_=new Nu,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function fS(t,e,n){if(t.stats_=ou(t.repoInfo_),t.forceRestClient_||jI())t.server_=new Sa(t.repoInfo_,(s,i,r,o)=>{zh(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>qh(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{At(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new gs(t.repoInfo_,e,(s,i,r,o)=>{zh(t,s,i,r,o)},s=>{qh(t,s)},s=>{vS(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=YI(t.repoInfo_,()=>new K1(t.stats_,t.server_)),t.infoData_=new V1,t.infoSyncTree_=new Vh({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=Io(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Mu(t,"connected",!1),t.serverSyncTree_=new Vh({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const u=o(a,l);Pn(t.eventQueue_,s._path,u)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function pS(t){const n=t.infoData_.getNode(new Be(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function tl(t){return K0({timestamp:pS(t)})}function zh(t,e,n,s,i){t.dataUpdateCount++;const r=new Be(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=fa(n,u=>Tt(u));o=H0(t.serverSyncTree_,r,l,i)}else{const l=Tt(n);o=l_(t.serverSyncTree_,r,l,i)}else if(s){const l=fa(n,u=>Tt(u));o=B0(t.serverSyncTree_,r,l)}else{const l=Tt(n);o=Io(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=cr(t,r)),Pn(t.eventQueue_,a,o)}function qh(t,e){Mu(t,"connected",e),e===!1&&yS(t)}function vS(t,e){Ht(e,(n,s)=>{Mu(t,n,s)})}function Mu(t,e,n){const s=new Be("/.info/"+e),i=Tt(n);t.infoData_.updateSnapshot(s,i);const r=Io(t.infoSyncTree_,s,i);Pn(t.eventQueue_,s,r)}function Du(t){return t.nextWriteId_++}function _S(t,e,n){const s=V0(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=Tt(i).withIndex(e._queryParams.getIndex());vc(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=Io(t.serverSyncTree_,e._path,r);else{const a=oo(t.serverSyncTree_,e);o=l_(t.serverSyncTree_,e._path,r,a)}return Pn(t.eventQueue_,e._path,o),Ma(t.serverSyncTree_,e,n,null,!0),r},i=>(Co(t,"get for query "+At(e)+" failed: "+i),Promise.reject(new Error(i))))}function mS(t,e,n,s,i){Co(t,"set",{path:e.toString(),value:n,priority:s});const r=tl(t),o=Tt(n,s),a=Eu(t.serverSyncTree_,e),l=f_(o,a,r),u=Du(t),d=a_(t.serverSyncTree_,e,l,u,!0);el(t.eventQueue_,d),t.server_.put(e.toString(),o.val(!0),(v,g)=>{const w=v==="ok";w||on("set at "+e+" failed: "+v);const x=qs(t.serverSyncTree_,u,!w);Pn(t.eventQueue_,e,x),gc(t,i,v,g)});const f=Lu(t,e);cr(t,f),Pn(t.eventQueue_,f,[])}function gS(t,e,n,s){Co(t,"update",{path:e.toString(),value:n});let i=!0;const r=tl(t),o={};if(Ht(n,(a,l)=>{i=!1,o[a]=h_(dt(e,a),Tt(l),t.serverSyncTree_,r)}),i)Wt("update() called with empty data.  Don't do anything."),gc(t,s,"ok",void 0);else{const a=Du(t),l=U0(t.serverSyncTree_,e,o,a);el(t.eventQueue_,l),t.server_.merge(e.toString(),n,(u,d)=>{const f=u==="ok";f||on("update at "+e+" failed: "+u);const v=qs(t.serverSyncTree_,a,!f),g=v.length>0?cr(t,e):e;Pn(t.eventQueue_,g,v),gc(t,s,u,d)}),Ht(n,u=>{const d=Lu(t,dt(e,u));cr(t,d)}),Pn(t.eventQueue_,e,[])}}function yS(t){Co(t,"onDisconnectEvents");const e=tl(t),n=Ca();cc(t.onDisconnect_,Me(),(i,r)=>{const o=h_(i,r,t.serverSyncTree_,e);qv(n,i,o)});let s=[];cc(n,Me(),(i,r)=>{s=s.concat(Io(t.serverSyncTree_,i,r));const o=Lu(t,i);cr(t,o)}),t.onDisconnect_=Ca(),Pn(t.eventQueue_,Me(),s)}function wS(t,e,n){let s;ye(e._path)===".info"?s=vc(t.infoSyncTree_,e,n):s=vc(t.serverSyncTree_,e,n),y_(t.eventQueue_,e._path,s)}function Gh(t,e,n){let s;ye(e._path)===".info"?s=Ma(t.infoSyncTree_,e,n):s=Ma(t.serverSyncTree_,e,n),y_(t.eventQueue_,e._path,s)}function bS(t){t.persistentConnection_&&t.persistentConnection_.interrupt(uS)}function Co(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),Wt(n,...e)}function gc(t,e,n,s){e&&gr(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function b_(t,e,n){return Eu(t.serverSyncTree_,e,n)||ce.EMPTY_NODE}function Ou(t,e=t.transactionQueueTree_){if(e||nl(t,e),wr(e)){const n=I_(t,e);j(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&ES(t,So(e),n)}else v_(e)&&Xa(e,n=>{Ou(t,n)})}function ES(t,e,n){const s=n.map(u=>u.currentWriteId),i=b_(t,e,s);let r=i;const o=i.hash();for(let u=0;u<n.length;u++){const d=n[u];j(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const f=rn(e,d.path);r=r.updateChild(f,d.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,u=>{Co(t,"transaction put response",{path:l.toString(),status:u});let d=[];if(u==="ok"){const f=[];for(let v=0;v<n.length;v++)n[v].status=2,d=d.concat(qs(t.serverSyncTree_,n[v].currentWriteId)),n[v].onComplete&&f.push(()=>n[v].onComplete(null,!0,n[v].currentOutputSnapshotResolved)),n[v].unwatcher();nl(t,Ru(t.transactionQueueTree_,e)),Ou(t,t.transactionQueueTree_),Pn(t.eventQueue_,e,d);for(let v=0;v<f.length;v++)gr(f[v])}else{if(u==="datastale")for(let f=0;f<n.length;f++)n[f].status===3?n[f].status=4:n[f].status=0;else{on("transaction at "+l.toString()+" failed: "+u);for(let f=0;f<n.length;f++)n[f].status=4,n[f].abortReason=u}cr(t,e)}},o)}function cr(t,e){const n=E_(t,e),s=So(n),i=I_(t,n);return IS(t,i,s),s}function IS(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],u=rn(n,l.path);let d=!1,f;if(j(u!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)d=!0,f=l.abortReason,i=i.concat(qs(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=dS)d=!0,f="maxretry",i=i.concat(qs(t.serverSyncTree_,l.currentWriteId,!0));else{const v=b_(t,l.path,o);l.currentInputSnapshot=v;const g=e[a].update(v.val());if(g!==void 0){Za("transaction failed: Data returned ",g,l.path);let w=Tt(g);typeof g=="object"&&g!=null&&ls(g,".priority")||(w=w.updatePriority(v.getPriority()));const I=l.currentWriteId,A=tl(t),N=f_(w,v,A);l.currentOutputSnapshotRaw=w,l.currentOutputSnapshotResolved=N,l.currentWriteId=Du(t),o.splice(o.indexOf(I),1),i=i.concat(a_(t.serverSyncTree_,l.path,N,l.currentWriteId,l.applyLocally)),i=i.concat(qs(t.serverSyncTree_,I,!0))}else d=!0,f="nodata",i=i.concat(qs(t.serverSyncTree_,l.currentWriteId,!0))}Pn(t.eventQueue_,n,i),i=[],d&&(e[a].status=2,(function(v){setTimeout(v,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(f==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(f),!1,null))))}nl(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)gr(s[a]);Ou(t,t.transactionQueueTree_)}function E_(t,e){let n,s=t.transactionQueueTree_;for(n=ye(e);n!==null&&wr(s)===void 0;)s=Ru(s,n),e=Ye(e),n=ye(e);return s}function I_(t,e){const n=[];return S_(t,e,n),n.sort((s,i)=>s.order-i.order),n}function S_(t,e,n){const s=wr(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);Xa(e,i=>{S_(t,i,n)})}function nl(t,e){const n=wr(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,p_(e,n.length>0?n:void 0)}Xa(e,s=>{nl(t,s)})}function Lu(t,e){const n=So(E_(t,e)),s=Ru(t.transactionQueueTree_,e);return X0(s,i=>{Pl(t,i)}),Pl(t,s),__(s,i=>{Pl(t,i)}),n}function Pl(t,e){const n=wr(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(j(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(j(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(qs(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));r===-1?p_(e,void 0):n.length=r+1,Pn(t.eventQueue_,So(e),i);for(let o=0;o<s.length;o++)gr(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SS(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function CS(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):on(`Invalid query segment '${n}' in query '${t}'`)}return e}const Kh=function(t,e){const n=kS(t),s=n.namespace;n.domain==="firebase.com"&&Es(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&Es("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||OI();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Av(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Be(n.pathString)}},kS=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let u=t.indexOf("//");u>=0&&(a=t.substring(0,u-1),t=t.substring(u+2));let d=t.indexOf("/");d===-1&&(d=t.length);let f=t.indexOf("?");f===-1&&(f=t.length),e=t.substring(0,Math.min(d,f)),d<f&&(i=SS(t.substring(d,f)));const v=CS(t.substring(Math.min(t.length,f)));u=e.indexOf(":"),u>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(u+1),10)):u=e.length;const g=e.slice(0,u);if(g.toLowerCase()==="localhost")n="localhost";else if(g.split(".").length<=2)n=g;else{const w=e.indexOf(".");s=e.substring(0,w).toLowerCase(),n=e.substring(w+1),r=s}"ns"in v&&(r=v.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TS{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+At(this.snapshot.exportVal())}}class AS{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C_{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return j(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ko{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return we(this._path)?null:lu(this._path)}get ref(){return new Cs(this._repo,this._path)}get _queryIdentifier(){const e=Mh(this._queryParams),n=iu(e);return n==="{}"?"default":n}get _queryObject(){return Mh(this._queryParams)}isEqual(e){if(e=Xt(e),!(e instanceof ko))return!1;const n=this._repo===e._repo,s=cu(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+g1(this._path)}}function NS(t,e){if(t._orderByCalled===!0)throw new Error(e+": You can't combine multiple orderBy calls.")}function RS(t){let e=null,n=null;if(t.hasStart()&&(e=t.getIndexStartValue()),t.hasEnd()&&(n=t.getIndexEndValue()),t.getIndex()===yi){const s="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",i="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(t.hasStart()){if(t.getIndexStartName()!==Ai)throw new Error(s);if(typeof e!="string")throw new Error(i)}if(t.hasEnd()){if(t.getIndexEndName()!==si)throw new Error(s);if(typeof n!="string")throw new Error(i)}}else if(t.getIndex()===ot){if(e!=null&&!mc(e)||n!=null&&!mc(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(j(t.getIndex()instanceof hu||t.getIndex()===jv,"unknown index type."),e!=null&&typeof e=="object"||n!=null&&typeof n=="object")throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}class Cs extends ko{constructor(e,n){super(e,n,new pu,!1)}get parent(){const e=Fv(this._path);return e===null?null:new Cs(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class ao{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Be(e),s=yc(this.ref,e);return new ao(this._node.getChild(n),s,ot)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new ao(i,yc(this.ref,s),ot)))}hasChild(e){const n=new Be(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function gt(t,e){return t=Xt(t),t._checkNotDeleted("ref"),e!==void 0?yc(t._root,e):t._root}function yc(t,e){return t=Xt(t),ye(t._path)===null?oS("child","path",e):Pu("child","path",e),new Cs(t._repo,dt(t._path,e))}function Fu(t){return g_("remove",t._path),To(t,null)}function To(t,e){t=Xt(t),g_("set",t._path),sS("set",e,t._path);const n=new po;return mS(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function sl(t,e){rS("update",e,t._path);const n=new po;return gS(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function Da(t){t=Xt(t);const e=new C_(()=>{}),n=new il(e);return _S(t._repo,t,n).then(s=>new ao(s,new Cs(t._repo,t._path),t._queryParams.getIndex()))}class il{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new TS("value",this,new ao(e.snapshotNode,new Cs(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new AS(this,e,n):null}matches(e){return e instanceof il?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function xS(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=n,u=(d,f)=>{Gh(t._repo,t,a),l(d,f)};u.userCallback=n.userCallback,u.context=n.context,n=u}const o=new C_(n,r||void 0),a=new il(o);return wS(t._repo,t,a),()=>Gh(t._repo,t,a)}function pi(t,e,n,s){return xS(t,"value",e,n,s)}class k_{}class PS extends k_{constructor(e){super(),this._limit=e,this.type="limitToLast"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new ko(e._repo,e._path,$1(e._queryParams,this._limit),e._orderByCalled)}}function Yh(t){if(typeof t!="number"||Math.floor(t)!==t||t<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new PS(t)}class MS extends k_{constructor(e){super(),this._path=e,this.type="orderByChild"}_apply(e){NS(e,"orderByChild");const n=new Be(this._path);if(we(n))throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");const s=new hu(n),i=H1(e._queryParams,s);return RS(i),new ko(e._repo,e._path,i,!0)}}function Qh(t){if(t==="$key")throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if(t==="$priority")throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if(t==="$value")throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return Pu("orderByChild","path",t),new MS(t)}function Jh(t,...e){let n=Xt(t);for(const s of e)n=s._apply(n);return n}R0(Cs);O0(Cs);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DS="FIREBASE_DATABASE_EMULATOR_HOST",wc={};let OS=!1;function LS(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=pr(r);t.repoInfo_=new Av(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function FS(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||Es("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),Wt("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=Kh(r,i),a=o.repoInfo,l;typeof process<"u"&&vh&&(l=vh[DS]),l?(r=`http://${l}?ns=${a.namespace}`,o=Kh(r,i),a=o.repoInfo):o.repoInfo.secure;const u=new qI(t.name,t.options,e);aS("Invalid Firebase Database URL",o),we(o.path)||Es("Database URL must point to the root of a Firebase Database (not including a child path).");const d=BS(a,t,u,new zI(t,n));return new WS(d,t)}function US(t,e){const n=wc[e];(!n||n[t.key]!==t)&&Es(`Database ${e}(${t.repoInfo_}) has already been deleted.`),bS(t),delete n[t.key]}function BS(t,e,n,s){let i=wc[e.name];i||(i={},wc[e.name]=i);let r=i[t.toURLString()];return r&&Es("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new hS(t,OS,n,s),i[t.toURLString()]=r,r}class WS{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(fS(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Cs(this._repo,Me())),this._rootInternal}_delete(){return this._rootInternal!==null&&(US(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Es("Cannot call "+e+" on a deleted database.")}}function $S(t=xp(),e){const n=Gc(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Wy("database");s&&HS(n,...s)}return n}function HS(t,e,n,s={}){t=Xt(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&Si(s,r.repoInfo_.emulatorOptions))return;Es("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&Es('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Xo(Xo.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:$y(s.mockUserToken,t.app.options.projectId);o=new Xo(a)}pr(e)&&(Sp(e),Cp("Database",!0)),LS(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VS(t){NI(_r),rr(new Ci("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return FS(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),Js(_h,mh,t),Js(_h,mh,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jS={".sv":"timestamp"};function Is(){return jS}gs.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};gs.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};VS();var zS="firebase",qS="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Js(zS,qS,"app");const GS={},Wi=GS??{},KS={apiKey:Wi.VITE_FIREBASE_API_KEY||"AIzaSyApiJhMKgnDLgJ3SP8GFIgoaq4AyG1SIk0",authDomain:Wi.VITE_FIREBASE_AUTH_DOMAIN||"guardpulse-laptop-sg.firebaseapp.com",databaseURL:Wi.VITE_FIREBASE_DATABASE_URL||"https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:Wi.VITE_FIREBASE_PROJECT_ID||"guardpulse-laptop-sg",appId:Wi.VITE_FIREBASE_APP_ID||void 0},YS=Wi.VITE_UPDATE_MANIFEST_URL||"https://github.com/rohan-js/guardpulse-laptop/releases/latest/download/manifest.json",T_=Rp(KS),Bo=TI(T_),yt=$S(T_),xe={SYNC_PROTOCOL_VERSION:2,MAX_DAILY_LIMIT_MINUTES:1440,MAX_CUSTOM_DOMAINS:100,WINDOWS_TASK_MANAGER:"guardpulse.windows.taskmgr",WINDOWS_COMMAND_LINE:"guardpulse.windows.commandline",WINDOWS_REGISTRY_EDITOR:"guardpulse.windows.registry",WINDOWS_SETTINGS:"guardpulse.windows.settings",WINDOWS_INSTALLERS:"guardpulse.windows.installers",COMMAND_RESCAN_APPS:"rescanApps",COMMAND_RESET_TODAY:"resetToday",COMMAND_UNPAIR:"unpair",COMMAND_OPEN_SETUP:"openSetup",COMMAND_FETCH_LOGS:"fetchLogs",COMMAND_CAPTURE_SNAPSHOT:"captureSnapshot",COMMAND_GRANT_BONUS:"grantBonus",COMMAND_CHECK_UPDATE:"checkUpdate",UNLOCK_PENDING:"pending",UNLOCK_APPROVED:"approved",UNLOCK_DENIED:"denied",UNLOCK_EXPIRED:"expired",UNLOCK_APPROVAL_ONE_VISIT:"oneVisit",UNLOCK_APPROVAL_TIMED:"timed",SYNC_STATUS_APPLIED:"applied",SYNC_STATUS_FAILED:"failed",UNLOCK_15:9e5,UNLOCK_30:18e5},Mr=["mon","tue","wed","thu","fri","sat","sun"],A_=[{pkg:"com.guardpulse.policy.settings_apps",label:"Settings: Apps"},{pkg:"com.guardpulse.policy.settings_developer_options",label:"Settings: Developer options"},{pkg:"com.guardpulse.policy.settings_security_restrictions",label:"Settings: Security & restrictions"},{pkg:"com.guardpulse.policy.settings_accessibility",label:"Settings: Accessibility"},{pkg:"com.guardpulse.policy.settings_reset",label:"Settings: Reset"}],QS=[xe.WINDOWS_TASK_MANAGER,xe.WINDOWS_COMMAND_LINE,xe.WINDOWS_REGISTRY_EDITOR,xe.WINDOWS_SETTINGS,xe.WINDOWS_INSTALLERS],JS=[...A_.map(t=>t.pkg),...QS],Xh={[xe.WINDOWS_TASK_MANAGER]:"Task Manager",[xe.WINDOWS_COMMAND_LINE]:"Command Prompt & PowerShell",[xe.WINDOWS_REGISTRY_EDITOR]:"Registry Editor",[xe.WINDOWS_SETTINGS]:"Windows Settings",[xe.WINDOWS_INSTALLERS]:"Installers"};function Ao(t){if(Xh[t])return Xh[t];const e=A_.find(s=>s.pkg===t);if(e)return e.label;const n=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return n>=0?t.slice(n+1):t}function XS(t){return t===xe.COMMAND_OPEN_SETUP?6e4:t===xe.COMMAND_UNPAIR?6e5:3e5}function bc(t){let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function ZS(t){let e=t.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";const n=atob(e),s=new Uint8Array(n.length);for(let i=0;i<n.length;i++)s[i]=n.charCodeAt(i);return s}function ei(t){return bc(new TextEncoder().encode(t))}function rl(t){try{const e=ZS(t),n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return/[\u0000-\u001f]/.test(n)?t:n}catch{return t}}function No(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{const e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}function _e(t){return typeof t=="string"?t.length?t:null:t!=null?String(t):null}function ue(t){if(t==null)return null;if(typeof t=="number")return Number.isFinite(t)?t:null;if(typeof t=="string"&&t.trim()!==""){const e=Number(t);return Number.isFinite(e)?e:null}return null}function ct(t){if(t===!0||t===1)return!0;if(t===!1||t===0)return!1;if(typeof t=="string"){if(t==="true"||t==="1")return!0;if(t==="false"||t==="0")return!1}return null}function Ec(t){let e=String(t??"").trim().toLowerCase();if(e.startsWith("http://")?e=e.slice(7):e.startsWith("https://")&&(e=e.slice(8)),e=e.replace(/\/+$/,""),!e||e.length>253||e.includes("..")||e.startsWith("-")||e.startsWith("."))return null;const n=e.indexOf("/"),s=n>=0?e.slice(0,n):e,i=n>=0?e.slice(n+1):"",r=s.split(".");if(r.length<2)return null;for(const a of r)if(!a||a.length>63||a.startsWith("-")||a.endsWith("-")||!/^[a-z0-9-]+$/.test(a))return null;const o=r[r.length-1];return o.length<2||!/^[a-z]+$/.test(o)||i&&!/^[a-z0-9/\-_.?=&]+$/.test(i)?null:e}function N_(t){if(!t)return[];let e;if(Array.isArray(t))e=t;else if(typeof t=="object"){const i=Object.entries(t);i.sort(([r],[o])=>(parseInt(r,10)||0)-(parseInt(o,10)||0)),e=i.map(([,r])=>r)}else return[];const n=new Set,s=[];for(const i of e){if(typeof i!="string")continue;const r=i.trim();if(!r)continue;const o=r.toLowerCase();if(!n.has(o)&&(n.add(o),s.push(r),s.length>=xe.MAX_CUSTOM_DOMAINS))break}return s}function eC(t,e){if(!t||!e)return!1;const n=o=>o.trim().replace(/^v/i,"").split("-")[0].split(".").map(a=>parseInt(a,10)||0),s=n(t),i=n(e),r=Math.max(s.length,i.length);for(let o=0;o<r;o++){const a=s[o]??0,l=i[o]??0;if(a!==l)return a>l}return!1}function Zh(t){const e={};if(!t||typeof t!="object"||Array.isArray(t))return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=_e(i.packageName);if(!r)throw new Error("App package is missing");if(ei(r)!==n)throw new Error("App policy key does not match package");const o=_e(i.packageKey);if(o&&o!==n)throw new Error("App package key does not match policy key");const a=ct(i.manualBlocked);if(a==null)throw new Error("App manualBlocked flag is missing");let l=null;if(i.dailyLimitMinutes!=null){const d=ue(i.dailyLimitMinutes);if(d==null)throw new Error("App daily limit is invalid");if(d<1||d>xe.MAX_DAILY_LIMIT_MINUTES)throw new Error("App daily limit is out of range");l=d}let u=null;if(i.sessionLimitMinutes!=null){const d=ue(i.sessionLimitMinutes);if(d==null)throw new Error("App session limit is invalid");if(d<1||d>xe.MAX_DAILY_LIMIT_MINUTES)throw new Error("App session limit is out of range");u=d}e[r]={packageKey:n,packageName:r,manualBlocked:a,dailyLimitMinutes:l,sessionLimitMinutes:u,updatedAt:ue(i.updatedAt)}}return e}function Uu(t){if(t==null||t===""||t==="null")return{status:"missing",snapshot:null,error:null};let e=t;if(typeof t=="string"){if(t.trim()===""||t.trim()==="null")return{status:"missing",snapshot:null,error:null};try{e=JSON.parse(t)}catch(r){return{status:"invalid",snapshot:null,error:"Control payload is not valid JSON: "+r.message}}}if(!e||typeof e!="object"||Array.isArray(e))return{status:"invalid",snapshot:null,error:"Control snapshot is not an object"};const n=e,s=ue(n.schemaVersion);if(s!==xe.SYNC_PROTOCOL_VERSION)return{status:"invalid",snapshot:null,error:`Unsupported control schema: ${s??"missing"}`};const i=_e(n.revisionId);if(!i)return{status:"invalid",snapshot:null,error:"Control revision is missing"};try{const r=Zh(n.apps),o={};if(n.modes&&typeof n.modes=="object"&&!Array.isArray(n.modes))for(const[b,R]of Object.entries(n.modes)){if(!R||typeof R!="object")continue;const V=R,Z=_e(V.modeId)??b;if(!Z||Z!==b)continue;const re=(_e(V.name)||"").trim();re&&(o[Z]={modeId:Z,name:re,apps:Zh(V.apps),createdAt:ue(V.createdAt),updatedAt:ue(V.updatedAt)})}let a=null;if(n.activeMode&&typeof n.activeMode=="object"){const b=n.activeMode,R=_e(b.modeId);R&&o[R]&&(a={modeId:R,modeName:_e(b.modeName),activatedAt:ue(b.activatedAt)})}let l={enabled:!1,until:0,startedAt:null,startedBy:null};if(n.safeMode&&typeof n.safeMode=="object"){const b=n.safeMode,R=ct(b.enabled),V=ue(b.until);R!=null&&V!=null&&!(R&&V<=0)&&(l={enabled:R,until:V,startedAt:ue(b.startedAt),startedBy:_e(b.startedBy)})}let u=null;if(n.pin&&typeof n.pin=="object"){const b=n.pin,R=_e(b.salt),V=_e(b.hash),Z=ue(b.version)??1,re=_e(b.algorithm),K=ue(b.iterations);R&&V&&(Z===1||Z===2)&&(Z!==2||re==="PBKDF2WithHmacSHA256"&&K!=null&&K>=21e4&&K<=1e6)&&(u={salt:R,hash:V,version:Z,algorithm:re,iterations:K,updatedAt:ue(b.updatedAt)})}let d=null;if(n.schedule&&typeof n.schedule=="object"){const b=n.schedule,R=ct(b.enabled),V=ue(b.startMinute),Z=ue(b.endMinute);if(R==null||V==null||Z==null)throw new Error("Schedule window is missing");if(V<0||V>1439||Z<0||Z>1439)throw new Error("Schedule window is out of range");let re=null;if(b.weeklyWindows&&typeof b.weeklyWindows=="object"&&!Array.isArray(b.weeklyWindows)){const K=new Set(Mr),B={};for(const[G,ae]of Object.entries(b.weeklyWindows)){const ee=G.trim().toLowerCase();if(!K.has(ee))continue;const oe=Array.isArray(ae)?ae:ae&&typeof ae=="object"?Object.values(ae):null;if(!oe)continue;const Se=[];for(const te of oe){if(!te||typeof te!="object")continue;const Ee=te,Ce=ue(Ee.startMinute),ke=ue(Ee.endMinute);if(Ce==null||ke==null)throw new Error("Schedule window is missing");if(Ce<0||Ce>1439||ke<0||ke>1439)throw new Error("Schedule window is out of range");Se.push({startMinute:Ce,endMinute:ke})}Se.length&&(B[ee]=Se)}Object.keys(B).length&&(re=B)}d={enabled:R,startMinute:V,endMinute:Z,weeklyWindows:re}}let f=null;if(n.budget&&typeof n.budget=="object"){const b=ue(n.budget.dailyLimitMinutes);if(b==null)throw new Error("Budget limit is missing");if(b<1||b>1440)throw new Error("Budget limit is out of range");f={dailyLimitMinutes:b}}let v=null;if(n.contentFilter&&typeof n.contentFilter=="object"){const b=n.contentFilter;v={social:ct(b.social)===!0,gambling:ct(b.gambling)===!0,adult:ct(b.adult)===!0,gaming:ct(b.gaming)===!0}}let g=null;if(n.allowlist&&typeof n.allowlist=="object"){const b=ct(n.allowlist.enabled);if(b==null)throw new Error("Allowlist enabled flag is missing");g={enabled:b}}let w=null;if(n.exemptAdmins&&typeof n.exemptAdmins=="object"){const b=ct(n.exemptAdmins.enabled);b!=null&&(w={enabled:b})}let x=null;if(n.disableTaskManager&&typeof n.disableTaskManager=="object"){const b=ct(n.disableTaskManager.enabled);b!=null&&(x={enabled:b})}const I=N_(n.customBlockedDomains),A=I.length?I:null;let N=null;const F=Array.isArray(n.autoModes)?n.autoModes:n.autoModes&&typeof n.autoModes=="object"?Object.values(n.autoModes):null;if(F){const b=[];for(const R of F){if(!R||typeof R!="object")continue;const V=R,Z=(_e(V.modeId)||"").trim();if(!Z)continue;const re=Array.isArray(V.days)?V.days:V.days&&typeof V.days=="object"?Object.values(V.days):null;if(!re)continue;const K=re.filter(ae=>typeof ae=="string").map(ae=>ae.trim().toLowerCase()).filter(Boolean);if(!K.length)continue;const B=ue(V.startMinute),G=ue(V.endMinute);B==null||G==null||B<0||B>1439||G<0||G>1439||b.push({modeId:Z,days:K,startMinute:B,endMinute:G})}b.length&&(N=b)}let H=null;if(n.siteRules&&typeof n.siteRules=="object"&&!Array.isArray(n.siteRules)){const b={};for(const R of Object.values(n.siteRules)){if(!R||typeof R!="object")continue;const V=R,Z=Ec(V.domain);if(!Z)continue;const re=ct(V.blocked)===!0;let K=null;if(V.dailyLimitMinutes!=null){const oe=ue(V.dailyLimitMinutes);oe!=null&&oe>=1&&oe<=xe.MAX_DAILY_LIMIT_MINUTES&&(K=oe)}let B=null,G=null;const ae=ue(V.startMinute),ee=ue(V.endMinute);ae!=null&&ee!=null&&ae>=0&&ae<=1439&&ee>=0&&ee<=1439&&(B=ae,G=ee),b[Z]={domain:Z,blocked:re,dailyLimitMinutes:K,startMinute:B,endMinute:G}}Object.keys(b).length&&(H=b)}let E=null;if(n.strictFocus&&typeof n.strictFocus=="object"&&!Array.isArray(n.strictFocus)){const b=n.strictFocus,R=ct(b.challengeRequired);E={enabled:ct(b.enabled)===!0,until:ue(b.until)??0,challengeRequired:R!==null?R:!0}}let O=null;if(n.guardFlags&&typeof n.guardFlags=="object"&&!Array.isArray(n.guardFlags)){const b=n.guardFlags,R=ue(b.pomodoroMinutes)??0;O={safeSearch:ct(b.safeSearch)===!0,blockPortableApps:ct(b.blockPortableApps)===!0,blockUsbExecution:ct(b.blockUsbExecution)===!0,dnsProxy:ct(b.dnsProxy)===!0,pomodoroMinutes:R>=0&&R<=240?R:0}}let ne=null;if(n.bonus&&typeof n.bonus=="object"&&!Array.isArray(n.bonus)){const b=n.bonus,R=ue(b.deviceBonusMinutes)??0,V=R>=0&&R<=xe.MAX_DAILY_LIMIT_MINUTES?R:0;let Z=null;if(b.appBonusMinutes&&typeof b.appBonusMinutes=="object"&&!Array.isArray(b.appBonusMinutes)){const re={};for(const[K,B]of Object.entries(b.appBonusMinutes)){const G=ue(B);if(G==null||G<0||G>xe.MAX_DAILY_LIMIT_MINUTES)continue;const ae=rl(K)||K;re[ae]=G}Object.keys(re).length&&(Z=re)}ne={deviceBonusMinutes:V,appBonusMinutes:Z,dayKey:_e(b.dayKey)}}return{status:"valid",snapshot:{revisionId:i,updatedAt:ue(n.updatedAt),updatedBy:_e(n.updatedBy),apps:r,modes:o,activeMode:a,safeMode:l,pin:u,schedule:d,budget:f,contentFilter:v,allowlist:g,exemptAdmins:w,disableTaskManager:x,customDomains:A,autoModes:N,siteRules:H,strictFocus:E,guardFlags:O,bonus:ne},error:null}}catch(r){return{status:"invalid",snapshot:null,error:r.message}}}function tC(t){let e={};t.activeMode&&t.modes[t.activeMode.modeId]?e={...t.modes[t.activeMode.modeId].apps}:e={...t.apps};for(const n of JS)n in e||(e[n]={packageName:n,manualBlocked:!0,dailyLimitMinutes:null,sessionLimitMinutes:null,updatedAt:null});return e}const nC={SENDING:"Offline — changes queued",WAITING:"Waiting for laptop",APPLIED:"Applied",DELAYED:"Laptop connection delayed",OFFLINE_PENDING:"Laptop offline — change pending",FAILED:"Laptop rejected latest change",TV_UPDATE_REQUIRED:"Laptop update required",IDLE:"Synchronized"};function R_(t,e){if(!t)return"offline";const n=Math.max(0,e-t);return n>9e4?"offline":n>45e3?"delayed":"live"}function sC(t,e,n,s,i,r){if(e==="invalid")return"FAILED";if(!t)return"SENDING";if(e==="valid"&&n<xe.SYNC_PROTOCOL_VERSION)return"TV_UPDATE_REQUIRED";const o=s&&_e(s.revisionId),a=i&&_e(i.revisionId);return o&&a===o&&i?.status===xe.SYNC_STATUS_FAILED?"FAILED":o&&a!==o&&r==="offline"?"OFFLINE_PENDING":o&&a!==o&&r==="delayed"?"DELAYED":o&&a!==o?"WAITING":o&&a===o?"APPLIED":r==="delayed"?"DELAYED":"IDLE"}function iC(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=_e(i.packageName)||rl(n)||n;e.push({key:n,packageName:r,label:_e(i.label)||Ao(r),blockable:i.blockable===void 0?null:!!i.blockable,protectedReason:_e(i.protectedReason)})}return e}function rC(t,e){const n=[];if(!t||typeof t!="object")return n;for(const[s,i]of Object.entries(t)){if(!i||typeof i!="object")continue;const r=i;let o=ue(r.usageMsToday);o==null&&(o=ue(r.usageMs)),o==null&&(o=(ue(r.usageMinutesToday)??ue(r.minutes)??0)*6e4);const a=_e(r.packageName)||rl(s)||s;n.push({key:s,packageName:a,label:e&&e[a]||Ao(a),minutes:Math.floor(o/6e4),ms:o,lockBlocked:r.lockBlocked===!0,lockReason:_e(r.lockReason),controlRevisionId:_e(r.controlRevisionId)})}return n}function oC(t,e){const n={};for(const s of e)n[s.key]={key:s.key,packageName:s.packageName,label:s.label,blockable:s.blockable,protectedReason:s.protectedReason,blocked:!1,dailyLimitMinutes:null,sessionLimitMinutes:null};if(t)for(const[s,i]of Object.entries(tC(t))){const r=ei(s),o=n[r];n[r]={key:r,packageName:s,label:o?.label||Ao(s),blockable:o?o.blockable:null,protectedReason:o?o.protectedReason:null,blocked:!!i.manualBlocked,dailyLimitMinutes:i.dailyLimitMinutes,sessionLimitMinutes:i.sessionLimitMinutes}}return Object.values(n).sort((s,i)=>s.label.localeCompare(i.label,void 0,{sensitivity:"base"}))}function aC(t){const e=[],n=t?.activeMode?.modeId??null;for(const[i,r]of Object.entries(t?.modes??{})){const o=Object.entries(r.apps||{}).map(([a,l])=>({key:ei(a),packageName:a,label:Ao(a),blocked:!!l.manualBlocked,dailyLimitMinutes:l.dailyLimitMinutes,sessionLimitMinutes:l.sessionLimitMinutes}));e.push({modeId:i,name:r.name,createdAt:r.createdAt,updatedAt:r.updatedAt,appCount:o.length,apps:o})}const s=n&&t?.modes[n]?t.modes[n].name:null;return{modes:e,activeId:n,activeName:s}}function lC(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:_e(i.type)||"app",appKey:_e(i.appKey),appLabel:_e(i.appLabel),title:_e(i.title),url:_e(i.url),startedAt:ue(i.startedAt)||0,endedAt:ue(i.endedAt)||0})}return e.sort((n,s)=>s.startedAt-n.startedAt)}function cC(t,e,n){const s=[];if(!t||typeof t!="object")return s;for(const[i,r]of Object.entries(t)){if(!r||typeof r!="object")continue;const o=r;if(o.status!==xe.UNLOCK_PENDING)continue;const a=ue(o.expiresAt);if(a!=null&&a<=n)continue;const l=_e(o.packageName)||"";s.push({requestId:i,packageName:l,label:e&&e[l]||Ao(l),reason:_e(o.reason),note:_e(o.note),createdAt:ue(o.createdAt),expiresAt:a})}return s.sort((i,r)=>(r.createdAt||0)-(i.createdAt||0)).slice(0,50)}function uC(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:_e(i.type)||"event",message:_e(i.message),createdAt:ue(i.createdAt)})}return e.sort((n,s)=>(s.createdAt||0)-(n.createdAt||0)).slice(0,50)}function dC(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Object.entries(t).filter(([e,n])=>n===!0&&!!e).map(([e])=>e).sort()}function hC(t){return!t||typeof t!="object"||typeof t.logs!="string"?null:{logs:t.logs,updatedAt:ue(t.updatedAt)}}function fC(t){if(!t||typeof t!="object")return null;let e=[];return Array.isArray(t.vpnAdapters)?e=t.vpnAdapters.map(String):t.vpnAdapters&&typeof t.vpnAdapters=="object"?e=Object.values(t.vpnAdapters).map(String):typeof t.vpnAdapters=="string"&&t.vpnAdapters.trim()?e=[t.vpnAdapters.trim()]:typeof t.vpnAdapters=="number"&&t.vpnAdapters>0&&(e=[`${t.vpnAdapters} detected`]),{bitlocker:ct(t.bitlocker),secureBoot:ct(t.secureBoot),uacEnabled:ct(t.uacEnabled),standardAccount:ct(t.standardAccount),vpnAdapters:e,score:ue(t.score),updatedAt:ue(t.updatedAt)}}function pC(t){if(!t||typeof t!="object")return null;const e=typeof t.imageBase64=="string"&&t.imageBase64.length>0,n=typeof t.ciphertextBase64=="string"&&t.ciphertextBase64.length>0;return!e&&!n?null:{imageBase64:e?t.imageBase64:void 0,ciphertextBase64:n?t.ciphertextBase64:void 0,ivBase64:typeof t.ivBase64=="string"?t.ivBase64:void 0,ephemeralPublicKeyBase64:typeof t.ephemeralPublicKeyBase64=="string"?t.ephemeralPublicKeyBase64:void 0,capturedAt:ue(t.capturedAt),expiresAt:ue(t.expiresAt)}}function vC(t){if(!t||typeof t!="object")return[];const e=[];for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,domain:_e(i.domain)||"",blocked:ct(i.blocked)===!0,timestamp:ue(i.timestamp)||0,reason:_e(i.reason)||""})}return e.sort((n,s)=>s.timestamp-n.timestamp)}function ef(t){const e=t.trim();if(!e)return null;const n=e.indexOf("?");if(n<0)return null;const s=new URLSearchParams(e.slice(n+1)),i=s.get("deviceId"),r=s.get("secret");return!i||!r?null:{deviceId:i,secret:r}}function Fs(t){const e=Math.max(0,Math.min(1439,Number(t)||0));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Us(t){const e=/^(\d{1,2}):(\d{2})$/.exec(t.trim());if(!e)return null;const n=parseInt(e[1],10),s=parseInt(e[2],10);return n<0||n>23||s<0||s>59?null:n*60+s}function _C(t){const e=new Date(t),n=(e.getDay()+6)%7,s=new Date(e.getFullYear(),e.getMonth(),e.getDate()-n).getTime();return s>t?s-7*864e5:s}function Ic(t){const e=new Date(t);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function fs(t){if(!t||t<1e3)return"0s";const e=Math.floor(t/1e3),n=Math.floor(e/3600),s=Math.floor(e%3600/60),i=e%60,r=[];return n&&r.push(`${n}h`),s&&r.push(`${s}m`),i&&r.push(`${i}s`),r.join(" ")||"0s"}function Oa(t,e){if(!t)return"";const n=Math.max(0,e-t);if(n<6e4)return"just now";const s=Math.floor(n/6e4);return s<60?`${s} min ago`:`${Math.floor(s/60)}h ${s%60}m ago`}function tf(t,e){const n=t-e;return n<=0?"expiring…":`${fs(n)} left`}class mC{#n=Y(!1);get authReady(){return c(this.#n)}set authReady(e){S(this.#n,e,!0)}#l=Y(null);get user(){return c(this.#l)}set user(e){S(this.#l,e,!0)}#e=Y(!0);get connected(){return c(this.#e)}set connected(e){S(this.#e,e,!0)}#s=Y(0);get serverOffsetMs(){return c(this.#s)}set serverOffsetMs(e){S(this.#s,e,!0)}#i=Y($t(Date.now()));get nowMs(){return c(this.#i)}set nowMs(e){S(this.#i,e,!0)}#r=Y(null);get activeDeviceId(){return c(this.#r)}set activeDeviceId(e){S(this.#r,e,!0)}#t=Y($t([]));get devices(){return c(this.#t)}set devices(e){S(this.#t,e,!0)}#o=Y(!1);get devicesLoading(){return c(this.#o)}set devicesLoading(e){S(this.#o,e,!0)}#a=Y(null);get meta(){return c(this.#a)}set meta(e){S(this.#a,e,!0)}#C=Y(null);get rawControl(){return c(this.#C)}set rawControl(e){S(this.#C,e,!0)}#u=Y(null);get syncDesired(){return c(this.#u)}set syncDesired(e){S(this.#u,e,!0)}#y=Y(null);get syncApplied(){return c(this.#y)}set syncApplied(e){S(this.#y,e,!0)}#d=Y(null);get syncRuntime(){return c(this.#d)}set syncRuntime(e){S(this.#d,e,!0)}#p=Y(null);get security(){return c(this.#p)}set security(e){S(this.#p,e,!0)}#h=Y(null);get rawInventory(){return c(this.#h)}set rawInventory(e){S(this.#h,e,!0)}#w=Y(null);get rawStateApps(){return c(this.#w)}set rawStateApps(e){S(this.#w,e,!0)}#v=Y(null);get browser(){return c(this.#v)}set browser(e){S(this.#v,e,!0)}#_=Y(null);get rawUnlocks(){return c(this.#_)}set rawUnlocks(e){S(this.#_,e,!0)}#b=Y(null);get rawTamper(){return c(this.#b)}set rawTamper(e){S(this.#b,e,!0)}#k=Y(null);get rawCustomSites(){return c(this.#k)}set rawCustomSites(e){S(this.#k,e,!0)}#E=Y(null);get rawCoOwners(){return c(this.#E)}set rawCoOwners(e){S(this.#E,e,!0)}#m=Y(null);get rawDiagLogs(){return c(this.#m)}set rawDiagLogs(e){S(this.#m,e,!0)}#c=Y(null);get rawDiagHardening(){return c(this.#c)}set rawDiagHardening(e){S(this.#c,e,!0)}#T=Y(null);get rawDiagSnapshot(){return c(this.#T)}set rawDiagSnapshot(e){S(this.#T,e,!0)}#I=Y(null);get rawDiagDns(){return c(this.#I)}set rawDiagDns(e){S(this.#I,e,!0)}#g=Y(null);get activity(){return c(this.#g)}set activity(e){S(this.#g,e,!0)}#S=Y(null);get rawHistory(){return c(this.#S)}set rawHistory(e){S(this.#S,e,!0)}#A=Y(null);get latestLaptopVersion(){return c(this.#A)}set latestLaptopVersion(e){S(this.#A,e,!0)}#f=Y(null);get pendingRevision(){return c(this.#f)}set pendingRevision(e){S(this.#f,e,!0)}#N=Y(null);get lastError(){return c(this.#N)}set lastError(e){S(this.#N,e,!0)}#R=Y(null);get busyAction(){return c(this.#R)}set busyAction(e){S(this.#R,e,!0)}#x=Y($t([]));get toasts(){return c(this.#x)}set toasts(e){S(this.#x,e,!0)}#P=Y(null);get modal(){return c(this.#P)}set modal(e){S(this.#P,e,!0)}#M=Y($t([]));get recentMessages(){return c(this.#M)}set recentMessages(e){S(this.#M,e,!0)}unsubs=[];deviceUnsubs=[];toastSeq=0;pendingTimer=null;clockTimer=null;started=!1;#D=X(()=>this.nowMs+this.serverOffsetMs);get serverNow(){return c(this.#D)}set serverNow(e){S(this.#D,e)}#O=X(()=>this.activeDeviceId?this.devices.find(e=>e.deviceId===this.activeDeviceId)??null:null);get activeSummary(){return c(this.#O)}set activeSummary(e){S(this.#O,e)}#L=X(()=>Uu(this.rawControl));get parsedControl(){return c(this.#L)}set parsedControl(e){S(this.#L,e)}#F=X(()=>this.parsedControl.status);get availability(){return c(this.#F)}set availability(e){S(this.#F,e)}#U=X(()=>this.parsedControl.snapshot);get snapshot(){return c(this.#U)}set snapshot(e){S(this.#U,e)}#B=X(()=>iC(this.rawInventory));get inventory(){return c(this.#B)}set inventory(e){S(this.#B,e)}#W=X(()=>{const e={};for(const n of this.inventory)e[n.packageName]=n.label;return e});get labelByPkg(){return c(this.#W)}set labelByPkg(e){S(this.#W,e)}#$=X(()=>rC(this.rawStateApps,this.labelByPkg));get usage(){return c(this.#$)}set usage(e){S(this.#$,e)}#H=X(()=>oC(this.snapshot,this.inventory));get apps(){return c(this.#H)}set apps(e){S(this.#H,e)}#V=X(()=>aC(this.snapshot));get modesInfo(){return c(this.#V)}set modesInfo(e){S(this.#V,e)}#j=X(()=>N_(this.rawCustomSites));get customSites(){return c(this.#j)}set customSites(e){S(this.#j,e)}#z=X(()=>this.snapshot?.customDomains??[]);get customDomains(){return c(this.#z)}set customDomains(e){S(this.#z,e)}#q=X(()=>cC(this.rawUnlocks,this.labelByPkg,this.serverNow));get pendingUnlocks(){return c(this.#q)}set pendingUnlocks(e){S(this.#q,e)}#G=X(()=>uC(this.rawTamper));get tamperEvents(){return c(this.#G)}set tamperEvents(e){S(this.#G,e)}#K=X(()=>dC(this.rawCoOwners));get coOwners(){return c(this.#K)}set coOwners(e){S(this.#K,e)}#Y=X(()=>hC(this.rawDiagLogs));get diagnosticsLogs(){return c(this.#Y)}set diagnosticsLogs(e){S(this.#Y,e)}#Q=X(()=>fC(this.rawDiagHardening));get diagnosticsHardening(){return c(this.#Q)}set diagnosticsHardening(e){S(this.#Q,e)}#J=X(()=>pC(this.rawDiagSnapshot));get diagnosticsSnapshot(){return c(this.#J)}set diagnosticsSnapshot(e){S(this.#J,e)}#X=X(()=>vC(this.rawDiagDns));get diagnosticsDnsQueries(){return c(this.#X)}set diagnosticsDnsQueries(e){S(this.#X,e)}#Z=X(()=>lC(this.rawHistory));get history(){return c(this.#Z)}set history(e){S(this.#Z,e)}#ee=X(()=>ue(this.syncRuntime?.protocolVersion)||0);get protocolVersion(){return c(this.#ee)}set protocolVersion(e){S(this.#ee,e)}#te=X(()=>R_(this.activeSummary?.lastSeen,this.serverNow));get syncFreshness(){return c(this.#te)}set syncFreshness(e){S(this.#te,e)}#ne=X(()=>sC(this.connected,this.availability,this.protocolVersion,this.syncDesired,this.syncApplied,this.syncFreshness));get syncState(){return c(this.#ne)}set syncState(e){S(this.#ne,e)}#se=X(()=>_e(this.meta?.appVersion));get appVersion(){return c(this.#se)}set appVersion(e){S(this.#se,e)}#ie=X(()=>eC(this.latestLaptopVersion,this.appVersion));get updateAvailable(){return c(this.#ie)}set updateAvailable(e){S(this.#ie,e)}#re=X(()=>!this.pendingRevision||!this.activeDeviceId?"idle":this.pendingRevision==="__timeout__"?"delayed":this.syncApplied?.status==="applied"&&this.syncApplied?.revisionId===this.pendingRevision?"idle":"waiting");get pendingStatus(){return c(this.#re)}set pendingStatus(e){S(this.#re,e)}start(){this.started||(this.started=!0,this.clockTimer=setInterval(()=>{this.nowMs=Date.now()},5e3),this.unsubs.push(pi(gt(yt,".info/connected"),e=>{this.connected=e.val()===!0})),this.unsubs.push(pi(gt(yt,".info/serverTimeOffset"),e=>{const n=ue(e.val());this.serverOffsetMs=n??0})),this.unsubs.push(vE(Bo,e=>{this.user=e,this.authReady=!0,e?(this.subscribeDevices(e.uid),this.fetchLatestLaptopVersion()):(this.unsubscribeDevices(),this.selectDevice(null),this.devices=[])})))}destroy(){this.unsubs.forEach(e=>e()),this.unsubs=[],this.unsubscribeDevices(),this.unsubscribeActiveDevice(),this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=null),this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null),this.started=!1}devicesUnsub=null;subscribeDevices(e){this.unsubscribeDevices(),this.devicesLoading=!0,this.devicesUnsub=pi(gt(yt,`users/${e}/devices`),n=>{const s=n.val()??{},i=this.loadUnpairMarks(),r=Object.entries(s).map(([o,a])=>({deviceId:o,label:a&&_e(a.label)||o,online:!!(a&&a.online===!0),lastSeen:a&&ue(a.lastSeen)||0,platform:a?_e(a.platform):null,enforcementMode:a?_e(a.enforcementMode):null,protectionHealthy:a&&a.protectionHealthy!==void 0?!!a.protectionHealthy:void 0,stoppedBy:a?_e(a.stoppedBy):null,waitingForLaptop:i.has(o)})).sort((o,a)=>o.label.localeCompare(a.label,void 0,{sensitivity:"base"}));this.devices=r,this.devicesLoading=!1},n=>{this.devicesLoading=!1,this.toast(`Device list error: ${n.message}`,"err")})}unsubscribeDevices(){this.devicesUnsub&&(this.devicesUnsub(),this.devicesUnsub=null)}unsubscribeActiveDevice(){this.deviceUnsubs.forEach(e=>e()),this.deviceUnsubs=[]}resetActiveDeviceSlices(){this.meta=null,this.rawControl=null,this.syncDesired=null,this.syncApplied=null,this.syncRuntime=null,this.security=null,this.rawInventory=null,this.rawStateApps=null,this.browser=null,this.rawUnlocks=null,this.rawTamper=null,this.rawCustomSites=null,this.rawCoOwners=null,this.rawDiagLogs=null,this.rawDiagHardening=null,this.rawDiagSnapshot=null,this.rawDiagDns=null,this.activity=null,this.rawHistory=null,this.pendingRevision=null}selectDevice(e){if(this.unsubscribeActiveDevice(),this.resetActiveDeviceSlices(),this.activeDeviceId=e,!e){this.recentMessages=[];return}this.recentMessages=this.loadRecentMessages(e);const n=(s,i)=>{this.deviceUnsubs.push(pi(gt(yt,s),r=>i(r.exists()?r.val():null),r=>{console.warn("[RTDB]",s,r.message)}))};n(`devices/${e}/meta`,s=>this.meta=s??null),n(`devices/${e}/control/v2`,s=>this.rawControl=s),n(`devices/${e}/sync/desired`,s=>this.syncDesired=s??null),n(`devices/${e}/sync/applied`,s=>{this.syncApplied=s??null,this.pendingRevision&&this.pendingRevision!=="__timeout__"&&this.syncApplied?.revisionId===this.pendingRevision&&this.syncApplied?.status==="applied"&&(this.pendingRevision=null,this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null))}),n(`devices/${e}/sync/runtime`,s=>this.syncRuntime=s??null),n(`devices/${e}/security/runtime`,s=>this.security=s??null),n(`devices/${e}/apps`,s=>this.rawInventory=s??null),n(`devices/${e}/state/apps`,s=>this.rawStateApps=s??null),n(`devices/${e}/state/browser`,s=>this.browser=s??null),n(`devices/${e}/unlockRequests`,s=>this.rawUnlocks=s??null),n(`devices/${e}/tamperEvents`,s=>this.rawTamper=s??null),n(`devices/${e}/customSites`,s=>this.rawCustomSites=s),n(`devices/${e}/coOwners`,s=>this.rawCoOwners=s??null),n(`devices/${e}/diagnostics/logs`,s=>this.rawDiagLogs=s??null),n(`devices/${e}/diagnostics/hardening`,s=>this.rawDiagHardening=s??null),n(`devices/${e}/diagnostics/snapshot`,s=>this.rawDiagSnapshot=s??null),n(`devices/${e}/activity/current`,s=>this.activity=s??null),this.deviceUnsubs.push(pi(Jh(gt(yt,`devices/${e}/activity/history`),Qh("startedAt"),Yh(500)),s=>this.rawHistory=s.exists()?s.val():null,s=>console.warn("[RTDB] history",s.message))),this.deviceUnsubs.push(pi(Jh(gt(yt,`devices/${e}/diagnostics/dnsQueries`),Qh("timestamp"),Yh(50)),s=>this.rawDiagDns=s.exists()?s.val():null,s=>console.warn("[RTDB] dnsQueries",s.message)))}async fetchLatestLaptopVersion(){try{const e=await fetch(YS,{cache:"no-store"});if(!e.ok)return;const n=await e.json();typeof n.version=="string"&&n.version.trim()&&(this.latestLaptopVersion=n.version.trim())}catch{}}async signIn(e,n){await hE(Bo,e.trim(),n)}async signUp(e,n){await dE(Bo,e.trim(),n)}async signOut(){await _E(Bo)}noteWritten(e){!e||!this.activeDeviceId||(this.pendingRevision=e,this.pendingTimer&&clearTimeout(this.pendingTimer),this.pendingTimer=setTimeout(()=>{this.pendingRevision&&(this.pendingRevision="__timeout__")},3e4))}async runBusy(e,n){if(this.busyAction){this.toast(`Please wait — "${this.busyAction}" is still running.`,"err");return}this.busyAction=e,this.lastError=null;try{return await n()}catch(s){const i=s?.message||String(s);this.lastError=`[${e}] ${i}`,this.toast(i.slice(0,160),"err");return}finally{this.busyAction=null}}toast(e,n="info"){const s=++this.toastSeq;this.toasts=[...this.toasts,{id:s,message:e,tone:n}],setTimeout(()=>{this.toasts=this.toasts.filter(i=>i.id!==s)},3400)}askConfirm(e,n,s="Confirm",i=!1){return new Promise(r=>{this.modal={title:e,body:n,okLabel:s,danger:i,resolve:o=>{this.modal=null,r(o===!0)}}})}askText(e,n,s="",i,r="Save"){return new Promise(o=>{this.modal={title:e,input:!0,inputLabel:n,initialValue:s,okLabel:r,validate:i,resolve:a=>{this.modal=null,o(typeof a=="string"?a:null)}}})}showHtmlInfo(e,n){this.modal={title:e,body:n,okLabel:"Close",hideCancel:!0,resolve:()=>{this.modal=null}}}loadUnpairMarks(){try{const n=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]").filter(s=>Date.now()-s.at<=7*864e5);return new Set(n.map(s=>s.deviceId))}catch{return new Set}}markUnpairPending(e,n){try{const s=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]");s.push({deviceId:e,label:n,at:Date.now()}),localStorage.setItem("gp.unpair_pending",JSON.stringify(s.slice(-20)))}catch{}}loadRecentMessages(e){try{const n=JSON.parse(localStorage.getItem(`gp.msg.${e}`)||"[]");return Array.isArray(n)?n:[]}catch{return[]}}rememberMessage(e,n){const s=[n,...this.loadRecentMessages(e).filter(i=>i!==n)].slice(0,5);this.recentMessages=s;try{localStorage.setItem(`gp.msg.${e}`,JSON.stringify(s))}catch{}}}const h=new mC;var gC=T('<p class="err-text small" role="alert" style="margin: -4px 0 12px;"> </p>'),yC=T('<div class="auth-wrap svelte-hu4xkx"><img src="/icon.svg" alt="GuardPulse logo" class="logo svelte-hu4xkx"/> <h1 class="svelte-hu4xkx">GuardPulse</h1> <p class="subtitle svelte-hu4xkx">Real-time parental control console for Windows laptops. Sign in to manage rules, monitor activity, and respond to requests from anywhere.</p> <form class="card auth-card svelte-hu4xkx"><div class="field"><label for="gp-email">Email</label> <input id="gp-email" type="email" autocomplete="username" placeholder="parent@example.com" class="svelte-hu4xkx"/></div> <div class="field"><label for="gp-password">Password</label> <input id="gp-password" type="password" autocomplete="current-password" placeholder="••••••••" class="svelte-hu4xkx"/></div> <!> <div class="row"><button type="submit" class="primary"> </button> <button type="button" class="ghost">Create account</button></div> <p class="faint small" style="margin: 16px 0 0;">Connected directly to Firebase Realtime Database (<span class="mono">guardpulse-laptop-sg</span>) over WebSockets.</p></form></div>');function wC(t,e){bn(e,!0);let n=Y(""),s=Y(""),i=Y(""),r=Y(!1);async function o(){if(S(i,""),!c(n).trim()||!c(s)){S(i,"Email and password are required.");return}S(r,!0);try{await h.signIn(c(n),c(s))}catch(H){S(i,H.message||"Sign-in failed.",!0)}finally{S(r,!1)}}async function a(){if(S(i,""),!c(n).trim()||c(s).length<6){S(i,"Enter an email and a password of at least 6 characters.");return}S(r,!0);try{await h.signUp(c(n),c(s))}catch(H){S(i,H.message||"Account creation failed.",!0)}finally{S(r,!1)}}var l=yC(),u=p(_(l),6),d=_(u),f=p(_(d),2),v=p(d,2),g=p(_(v),2),w=p(v,2);{var x=H=>{var E=gC(),O=D(E,!0);q(()=>C(O,c(i))),y(H,E)};J(w,H=>{c(i)&&H(x)})}var I=p(w,2),A=_(I),N=D(A,!0),F=p(A,2);q(()=>{f.disabled=c(r),g.disabled=c(r),A.disabled=c(r),C(N,c(r)?"Signing in…":"Sign in"),F.disabled=c(r)}),hp("submit",u,H=>{H.preventDefault(),o()}),Ge(f,()=>c(n),H=>S(n,H)),Ge(g,()=>c(s),H=>S(s,H)),z("click",F,a),y(t,l),En()}Gn(["click"]);const bC=6e5,EC="PBKDF2WithHmacSHA256",Ml=16,IC=32,SC=/^[-_A-Za-z0-9]{22}$/,CC=/^[-_A-Za-z0-9]{43}$/;function kC(t){return SC.test(t)}function TC(t){return CC.test(t)}function x_(t){return/^\d{6}$/.test(t)}async function AC(t,e){if(!x_(t))throw new Error("PIN must be exactly 6 digits.");const n=e?.iterations??bC;if(n<21e4||n>1e6)throw new Error("PIN iterations must be between 210,000 and 1,000,000.");const s=crypto.getRandomValues(new Uint8Array(Ml));if(s.length!==Ml)throw new Error(`Salt must be exactly ${Ml} bytes.`);const i=new Uint8Array(s),r=await crypto.subtle.importKey("raw",new TextEncoder().encode(t),"PBKDF2",!1,["deriveBits"]),o=await crypto.subtle.deriveBits({name:"PBKDF2",salt:i,iterations:n,hash:"SHA-256"},r,IC*8),a=bc(i),l=bc(new Uint8Array(o));if(!kC(a)||!TC(l))throw new Error("Derived PIN material failed format validation.");return{salt:a,hash:l,version:2,algorithm:EC,iterations:n}}function P_(t){return t===void 0?t:JSON.parse(JSON.stringify(t))}function M_(t,e){for(const[n,s]of Object.entries(e||{})){if(s===null){delete t[n];continue}s&&typeof s=="object"&&!Array.isArray(s)&&t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])?M_(t[n],s):t[n]=P_(s)}}function NC(t,e){if(t.modes&&typeof t.modes=="object"){for(const[n,s]of Object.entries(t.modes))if(s&&typeof s=="object"&&!e.modes[n])return`Mode '${n}' was rejected: it needs a non-empty name and its id must match its key.`}if(t.activeMode&&typeof t.activeMode=="object"){const n=_e(t.activeMode.modeId);if(n&&(!e.activeMode||e.activeMode.modeId!==n))return`Cannot activate mode '${n}': no mode with that id exists.`}return null}function RC(t,e,n){const s={};if(t==="appPolicy"){const i=e?.apps??{},r=n.apps??{};for(const o of Object.keys(i)){const a=r[o];s[`policy/apps/${o}`]=a===void 0?null:a}}else if(t==="modeCreate"||t==="modeUpdate"||t==="modeDelete"||t==="modePolicy"){const i=e?.modes??{},r=n.modes??{};for(const o of Object.keys(i)){const a=r[o];s[`policy/modes/${o}`]=a===void 0?null:a}}else t==="activeMode"?s["policy/activeMode"]=!e||e.activeMode===null||!n.activeMode?null:n.activeMode:t==="safeMode"?s["security/safeMode"]=n.safeMode??null:t==="pin"&&(s["security/pin"]=n.pin??null);return s}async function ur(t,e,n,s="appPolicy",i="",r){for(let o=0;o<3;o++){const a=gt(yt,`devices/${t}/control/v2`),l=await Da(a);let u={};if(l.exists()){const x=l.val();x&&typeof x=="object"&&!Array.isArray(x)&&(u=P_(x))}M_(u,n);const d=No();u.schemaVersion=xe.SYNC_PROTOCOL_VERSION,u.revisionId=d,u.updatedAt=Is(),u.updatedBy=e;const f=u.safeMode;(!f||typeof f!="object"||!("enabled"in f)||!("until"in f))&&(u.safeMode={enabled:!1,until:0});const v=Uu(u);if(v.status!=="valid"||!v.snapshot)return{ok:!1,error:v.error||"Invalid merged control snapshot (rejected by parser)"};const g=NC(u,v.snapshot);if(g)return{ok:!1,error:g};const w={"control/v2":u,"sync/desired":{revisionId:d,kind:s,target:i||"",requestedAt:Is(),requestedBy:e},...RC(s,n,u)};if(r)for(const[x,I]of Object.entries(r))w[x]=I;try{await sl(gt(yt,`devices/${t}`),w);const x=await Da(gt(yt,`devices/${t}/control/v2/revisionId`));if(x.exists()&&x.val()===d)return{ok:!0,error:null,revisionId:d}}catch(x){return{ok:!1,error:x.message||"Firebase write failed"}}}return{ok:!1,error:"Control write conflicted with another writer. Refresh and try again."}}async function xi(t,e,n,s){const i=No(),r={type:n,requestedBy:e,createdAt:Is(),ttlMs:XS(n),status:"pending"};return s&&(r.packageName=s),await To(gt(yt,`devices/${t}/commands/${i}`),r),i}async function xC(t,e,n,s){const i=gt(yt,`devices/${t}/unlockRequests/${n}`),r=await Da(i);if(!r.exists())throw new Error("Unlock request not found (it may have expired).");const o=r.val();if(o.status!==xe.UNLOCK_PENDING)throw new Error(`This request is no longer pending (status: ${String(o.status??"unknown")}).`);const a={status:xe.UNLOCK_APPROVED,updatedAt:Is(),updatedBy:e};if(s==="approveOneVisit")a.approvalType=xe.UNLOCK_APPROVAL_ONE_VISIT;else if(s==="approve15")a.approvalType=xe.UNLOCK_APPROVAL_TIMED,a.approvalDurationMs=xe.UNLOCK_15;else if(s==="approve30")a.approvalType=xe.UNLOCK_APPROVAL_TIMED,a.approvalDurationMs=xe.UNLOCK_30;else if(s==="deny")a.status=xe.UNLOCK_DENIED;else throw new Error("Unknown unlock action.");await sl(i,a)}async function PC(t,e,n){const i={...await AC(n),updatedAt:Is(),updatedBy:e},r=await ur(t,e,{pin:i},"pin","pin");if(!r.ok)return r;try{await sl(gt(yt,`devices/${t}/security/pin`),i)}catch{}return r}async function MC(t,e,n){const s=n.trim();if(!s||s.length>500)throw new Error("Message must be 1–500 characters.");const i=No();return await To(gt(yt,`devices/${t}/messages/${i}`),{messageId:i,text:s,createdAt:Is(),sentBy:e}),i}async function DC(t,e,n,s,i){const r=e.trim(),o=n.trim(),a=s.trim();if(!r||!o)throw new Error("Device ID and secret are required.");if(!/^\d{6}$/.test(a))throw new Error("Enter the 6-digit pairing code.");const l=No();return await To(gt(yt,`pairRequests/${r}/${l}`),{parentUid:t,secret:o,code:a,createdAt:Is(),expiresAt:i+6e5,status:"pending"}),l}async function OC(t,e){const n=e.trim();if(!n||/[/.$#[\]]/.test(n))throw new Error("Invalid co-parent UID.");return await To(gt(yt,`devices/${t}/coOwners/${n}`),!0),n}async function LC(t,e){const n=e.trim();if(!n)throw new Error("Invalid co-parent UID.");await Fu(gt(yt,`devices/${t}/coOwners/${n}`))}async function FC(t,e){try{await xi(t,e,"unpair")}catch{}await Fu(gt(yt,`users/${e}/devices/${t}`))}async function UC(t){await Fu(gt(yt,`devices/${t}/diagnostics/snapshot`))}async function BC(t,e){const n=async f=>{const v=await Da(gt(yt,f));return v.exists()?v.val():null},[s,i,r,o,a]=await Promise.all([n(`devices/${t}/policy/apps`),n(`devices/${t}/policy/modes`),n(`devices/${t}/policy/activeMode`),n(`devices/${t}/security/safeMode`),n(`devices/${t}/security/pin`)]),l=No(),u={schemaVersion:xe.SYNC_PROTOCOL_VERSION,revisionId:l,updatedAt:Is(),updatedBy:e,apps:s&&typeof s=="object"?s:{},modes:i&&typeof i=="object"?i:{}};r&&typeof r=="object"&&u.modes[r.modeId]&&(u.activeMode=r),u.safeMode=o&&typeof o=="object"&&"enabled"in o?{enabled:!!o.enabled,until:ue(o.until)||0,startedAt:ue(o.startedAt),startedBy:_e(o.startedBy)}:{enabled:!1,until:0},a&&typeof a=="object"&&a.salt&&a.hash&&(u.pin=a);const d=Uu(u);return d.status!=="valid"?{ok:!1,error:d.error||"Rebuilt snapshot is invalid"}:(await sl(gt(yt,`devices/${t}`),{"control/v2":u,"sync/desired":{revisionId:l,kind:"migration",target:"migration",requestedAt:Is(),requestedBy:e}}),{ok:!0,error:null,revisionId:l})}var WC=Ft('<path d="M12 2l7 3v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V5l7-3z"></path><path d="M9 12l2 2 4-4"></path>',1),$C=Ft('<rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',1),HC=Ft('<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"></path><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',1),VC=Ft('<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>',1),jC=Ft('<line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>',1),zC=Ft('<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>'),qC=Ft('<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',1),GC=Ft('<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',1),KC=Ft('<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',1),YC=Ft('<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',1),QC=Ft('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',1),JC=Ft('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',1),XC=Ft('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',1),ZC=Ft('<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>',1),ek=Ft('<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>',1),tk=Ft('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',1),nk=Ft('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><!></svg>');function Ie(t,e){let n=Ay(e,"size",3,16);var s=nk(),i=_(s);{var r=E=>{var O=WC();y(E,O)},o=E=>{var O=$C();y(E,O)},a=E=>{var O=HC();y(E,O)},l=E=>{var O=VC();y(E,O)},u=E=>{var O=jC();y(E,O)},d=E=>{var O=zC();y(E,O)},f=E=>{var O=qC();y(E,O)},v=E=>{var O=GC();y(E,O)},g=E=>{var O=KC();y(E,O)},w=E=>{var O=YC();y(E,O)},x=E=>{var O=QC();y(E,O)},I=E=>{var O=JC();y(E,O)},A=E=>{var O=XC();y(E,O)},N=E=>{var O=ZC();y(E,O)},F=E=>{var O=ek();y(E,O)},H=E=>{var O=tk();y(E,O)};J(i,E=>{e.name==="shield"?E(r):e.name==="devices"?E(o,1):e.name==="sync"?E(a,2):e.name==="apps"?E(l,3):e.name==="modes"||e.name==="rules"?E(u,4):e.name==="activity"?E(d,5):e.name==="globe"?E(f,6):e.name==="clock"?E(v,7):e.name==="plus"?E(g,8):e.name==="search"?E(w,9):e.name==="check"?E(x,10):e.name==="warning"?E(I,11):e.name==="logout"?E(A,12):e.name==="back"?E(N,13):e.name==="pause"?E(F,14):e.name==="download"&&E(H,15)})}q(()=>{Tn(s,"width",n()),Tn(s,"height",n())}),y(t,s)}var sk=T('<span class="muted small"> </span>'),ik=T('<p class="small muted" style="margin: 10px 0 0;"> </p>'),rk=T('<div class="card" style="padding: 40px; text-align: center;"><p class="muted">Loading devices…</p></div>'),ok=T('<div class="empty-dash svelte-1cs4wva"><b>No devices paired yet.</b> <p class="muted small" style="margin: 6px 0 0;">Pair a Windows laptop above or from the Android parent app to see it here in real time.</p></div>'),ak=T('<div class="mini-banner warn svelte-1cs4wva">Waiting for laptop — removal completes when it confirms.</div>'),lk=T('<div class="mini-banner info svelte-1cs4wva">Removed with parent PIN — protection ended cleanly.</div>'),ck=T('<div class="mini-banner warn svelte-1cs4wva">Not reporting for over 24 hours.</div>'),uk=T('<div class="mini-banner bad svelte-1cs4wva">POSSIBLE REMOVAL — protection appears stopped on this device.</div>'),dk=T('<div class="dev-card svelte-1cs4wva" role="button" tabindex="0"><div></div> <div class="row" style="justify-content: flex-end;"><span><span class="dot"></span> </span></div> <!> <div class="dev-name svelte-1cs4wva"> </div> <div class="dev-id mono svelte-1cs4wva"> </div> <div class="tiles svelte-1cs4wva"><div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Mode</span> <b class="svelte-1cs4wva"> </b></div> <div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Health</span> <b class="svelte-1cs4wva"> </b></div> <div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Platform</span> <b class="svelte-1cs4wva"> </b></div></div> <div class="row"><span class="faint small"> </span> <span class="spacer"></span> <button class="ghost danger mini">Remove</button></div></div>'),hk=T('<div class="dev-grid svelte-1cs4wva"></div>'),fk=T('<div class="devices-page"><div class="page-head svelte-1cs4wva"><h1 class="svelte-1cs4wva">Your devices</h1> <!></div> <div class="card" style="margin-bottom: 20px;"><div class="card-head"><h2><!> Pair a new laptop</h2></div> <div class="card-body"><p class="muted small" style="margin: 0 0 12px;">Open setup on the laptop and paste its pairing payload (<span class="mono">guardpulse://pair?deviceId=…&amp;secret=…</span>), or enter the fields manually with the 6-digit code.</p> <div class="row" style="margin-bottom: 8px;"><input placeholder="guardpulse://pair?deviceId=…&amp;secret=…" style="flex: 1; min-width: 260px;" aria-label="Pairing payload"/></div> <div class="row"><input placeholder="Device ID" style="flex: 1; min-width: 200px;" aria-label="Device ID"/> <input placeholder="Secret" style="flex: 1; min-width: 160px;" aria-label="Pairing secret"/> <input placeholder="123456" maxlength="6" inputmode="numeric" style="width: 112px; letter-spacing: 0.14em;" class="mono" aria-label="6-digit pairing code"/> <button class="primary">Connect</button></div> <!></div></div> <!></div>');function pk(t,e){bn(e,!0);let n=Y(""),s=Y(""),i=Y(""),r=Y(""),o=Y(""),a=null;_p(()=>{a&&a()});function l(){const ee=ef(c(n));ee&&(S(s,ee.deviceId,!0),S(i,ee.secret,!0))}async function u(){const ee=h.user?.uid;if(!ee)return;const oe=ef(c(n)),Se=(oe?.deviceId||c(s)).trim(),te=(oe?.secret||c(i)).trim(),Ee=c(r).trim();if(!Se||!te){h.toast("Device ID and secret are required.","err");return}if(!/^\d{6}$/.test(Ee)){h.toast("Enter the 6-digit pairing code shown on the laptop.","err");return}await h.runBusy("pairLaptop",async()=>{a&&(a(),a=null),S(o,"Sending pairing request…");const Ce=await DC(ee,Se,te,Ee,h.serverNow);S(o,"Status: pending — waiting for laptop…"),h.toast("Pairing request sent."),a=pi(gt(yt,`pairRequests/${Se}/${Ce}`),ke=>{if(!ke.exists())return;const pe=ke.val(),L=String(pe.status||"pending").toLowerCase();L==="accepted"?(S(o,"Status: accepted — laptop paired!"),h.toast("Laptop paired!","ok"),S(n,""),S(s,""),S(i,""),S(r,""),a?.(),a=null):L==="rejected"||L==="expired"||L==="failed"?(S(o,`Status: ${L}${pe.error?` (${pe.error})`:""}`),h.toast(`Pairing ${L}`,"err"),a?.(),a=null):S(o,"Status: pending — waiting for laptop…")})})}async function d(ee){const oe=h.user?.uid;!oe||!await h.askConfirm(`Remove ${ee.label||ee.deviceId}?`,"The laptop will be instructed to unpair the next time it checks in.","Remove",!0)||await h.runBusy("removeDevice",async()=>{await FC(ee.deviceId,oe),h.markUnpairPending(ee.deviceId,ee.label||ee.deviceId),h.toast("Removal requested — completes when the laptop confirms.")})}var f=fk(),v=_(f),g=p(_(v),2);{var w=ee=>{var oe=sk(),Se=D(oe);q(()=>C(Se,`· ${h.devices.length??""} paired`)),y(ee,oe)};J(g,ee=>{h.devices.length>0&&ee(w)})}var x=p(v,2),I=_(x),A=_(I),N=_(A);Ie(N,{name:"plus",size:16});var F=p(I,2),H=p(_(F),2),E=_(H),O=p(H,2),ne=_(O),b=p(ne,2),R=p(b,2),V=p(R,2),Z=p(O,2);{var re=ee=>{var oe=ik(),Se=D(oe,!0);q(()=>C(Se,c(o))),y(ee,oe)};J(Z,ee=>{c(o)&&ee(re)})}var K=p(x,2);{var B=ee=>{var oe=rk();y(ee,oe)},G=ee=>{var oe=ok();y(ee,oe)},ae=ee=>{var oe=hk();We(oe,21,()=>h.devices,Se=>Se.deviceId,(Se,te)=>{const Ee=X(()=>c(te).protectionHealthy===void 0?"—":c(te).protectionHealthy?"Healthy":"Needs setup");var Ce=dk(),ke=_(Ce);let pe;var L=p(ke,2),$=_(L);let de;var Ae=p(_($),1,!0),Te=p(L,2);{var Qe=me=>{var nt=ak();y(me,nt)},et=me=>{var nt=lk();y(me,nt)},je=me=>{var nt=ck();y(me,nt)},ht=me=>{var nt=uk();y(me,nt)};J(Te,me=>{c(te).waitingForLaptop?me(Qe):c(te).stoppedBy==="parentPin"?me(et,1):c(te).lastSeen&&h.serverNow-c(te).lastSeen>864e5?me(je,2):!c(te).online&&c(te).lastSeen&&me(ht,3)})}var wt=p(Te,2),bt=D(wt,!0),Ct=p(wt,2),Zt=D(Ct,!0),Vt=p(Ct,2),ge=_(Vt),ze=p(_(ge),2),Ut=D(ze,!0),Bt=p(ge,2),jt=p(_(Bt),2),zt=D(jt,!0),it=p(Bt,2),ft=p(_(it),2),xt=D(ft,!0),In=p(Vt,2),Je=_(In),he=D(Je,!0),tt=p(Je,4);q(me=>{pe=De(ke,1,"strip svelte-1cs4wva",null,pe,{on:c(te).online}),de=De($,1,"pill",null,de,{on:c(te).online}),C(Ae,c(te).online?"online":"offline"),C(bt,c(te).label||c(te).deviceId),C(Zt,c(te).deviceId),C(Ut,c(te).enforcementMode||"—"),C(zt,c(Ee)),C(xt,c(te).platform||"—"),C(he,me)},[()=>c(te).lastSeen?`Last seen ${new Date(c(te).lastSeen).toLocaleString()}`:"Never seen"]),z("click",Ce,()=>h.selectDevice(c(te).deviceId)),z("keydown",Ce,me=>me.key==="Enter"&&h.selectDevice(c(te).deviceId)),z("click",tt,me=>{me.stopPropagation(),d(c(te))}),y(Se,Ce)}),y(ee,oe)};J(K,ee=>{h.devicesLoading?ee(B):h.devices.length===0?ee(G,1):ee(ae,-1)})}q(()=>V.disabled=!!h.busyAction),z("input",E,l),Ge(E,()=>c(n),ee=>S(n,ee)),Ge(ne,()=>c(s),ee=>S(s,ee)),Ge(b,()=>c(i),ee=>S(i,ee)),Ge(R,()=>c(r),ee=>S(r,ee)),z("click",V,u),y(t,f),En()}Gn(["input","click","keydown"]);var vk=T('<div class="banner delayed"><!> <span>Device connection delayed — your change was written to Firebase but the laptop has not confirmed it yet. It will apply when the laptop reconnects.</span></div>'),_k=T('<div class="banner"><span class="spin"><!></span> <span>Waiting for the laptop to apply and confirm your change…</span></div>'),mk=T('<div class="banner update"><!> <span><b>Update Available:</b> Laptop is on <span class="mono"> </span>, latest release is <span class="mono"> </span>.</span> <span class="spacer"></span> <button class="mini" style="background: #fff; color: #0058be; border-color: #fff; font-weight: 700;">Update Now</button></div>'),gk=T("<!> <!>",1);function yk(t,e){bn(e,!1);async function n(){const u=h.activeDeviceId,d=h.user?.uid;!u||!d||await h.runBusy("checkUpdate",async()=>{await xi(u,d,"checkUpdate"),h.toast("Update check sent to laptop.","ok")})}$c();var s=gk(),i=mt(s);{var r=u=>{var d=vk(),f=_(d);Ie(f,{name:"warning",size:18}),y(u,d)},o=u=>{var d=_k(),f=_(d),v=_(f);Ie(v,{name:"sync",size:17}),y(u,d)};J(i,u=>{h.pendingStatus==="delayed"?u(r):h.pendingStatus==="waiting"&&u(o,1)})}var a=p(i,2);{var l=u=>{var d=mk(),f=_(d);Ie(f,{name:"download",size:18});var v=p(f,2),g=p(_(v),2),w=D(g),x=p(g,2),I=D(x),A=p(v,4);q(()=>{C(w,`v${h.appVersion??""}`),C(I,`v${h.latestLaptopVersion??""}`),A.disabled=!!h.busyAction}),z("click",A,n),y(u,d)};J(a,u=>{h.updateAvailable&&h.latestLaptopVersion&&u(l)})}y(t,s),En()}Gn(["click"]);var wk=T('<tr><td colspan="6" class="muted">No matching apps found.</td></tr>'),bk=T("<span> </span>"),Ek=T('<span class="faint">—</span>'),Ik=T('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span class="app-label svelte-czbdva"> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="inline-edit svelte-czbdva"><input type="number" min="1" max="1440" placeholder="—" aria-label="Daily limit minutes" class="svelte-czbdva"/> <button class="mini">Set</button></div></td><td><div class="inline-edit svelte-czbdva"><input type="number" min="1" max="1440" placeholder="—" aria-label="Session limit minutes" class="svelte-czbdva"/> <button class="mini">Set</button></div></td><td><!></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost" title="+15m bonus">+15m</button> <button class="mini ghost" title="+30m bonus">+30m</button> <button class="mini ghost">Reset</button></div></td></tr>'),Sk=T('<div class="card"><div class="card-head"><h2><!> Apps</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini"><!> Rescan apps</button></div> <div class="card-body" style="padding-bottom: 10px;"><div class="search-wrap svelte-czbdva"><!> <input placeholder="Search apps by name or path…" aria-label="Search apps" class="svelte-czbdva"/></div></div> <div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit (min)</th><th>Session limit (min)</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <div class="card-body" style="border-top: 1px solid var(--highest);"><div class="row"><input placeholder="Add executable path or package key…" style="flex: 1; max-width: 340px;" aria-label="Add app"/> <button>Add app</button></div></div></div>');function nf(t,e){bn(e,!0);let n=Y(""),s=Y(""),i=$t({}),r=$t({}),o=X(()=>{const L={};for(const $ of h.usage)L[$.key]=$;return L}),a=X(()=>{const L=c(n).trim().toLowerCase();return L?h.apps.filter($=>$.label.toLowerCase().includes(L)||$.packageName.toLowerCase().includes(L)):h.apps});function l(L,$,de,Ae){const Te={packageKey:L.key,packageName:L.packageName,manualBlocked:$};return de===null?Te.dailyLimitMinutes=null:de!==void 0&&(Te.dailyLimitMinutes=de),Ae===null?Te.sessionLimitMinutes=null:Ae!==void 0&&(Te.sessionLimitMinutes=Ae),{apps:{[L.key]:Te}}}async function u(L,$){const de=h.activeDeviceId,Ae=h.user?.uid;!de||!Ae||await h.runBusy("appPolicy",async()=>{const Te=await ur(de,Ae,L,"appPolicy",$);Te.ok?(h.noteWritten(Te.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(Te.error||"Failed to update app policy.","err")})}async function d(L){await u(l(L,!L.blocked),L.packageName)}async function f(L){const $=(i[L.key]??(L.dailyLimitMinutes!=null?String(L.dailyLimitMinutes):"")).trim();if($!==""&&Number.isNaN(parseInt($,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const de=$===""?null:Math.max(1,Math.min(1440,parseInt($,10)));await u(l(L,L.blocked,de),L.packageName)}async function v(L){const $=(r[L.key]??(L.sessionLimitMinutes!=null?String(L.sessionLimitMinutes):"")).trim();if($!==""&&Number.isNaN(parseInt($,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const de=$===""?null:Math.max(1,Math.min(1440,parseInt($,10)));await u(l(L,L.blocked,void 0,de),L.packageName)}async function g(L,$){const de=h.activeDeviceId,Ae=h.user?.uid;!de||!Ae||await h.runBusy("grantBonus",async()=>{const Te=Ic(h.serverNow),Qe=h.snapshot?.bonus?.dayKey===Te?h.snapshot.bonus:null,et={};if(Qe?.appBonusMinutes)for(const[ht,wt]of Object.entries(Qe.appBonusMinutes))et[ei(ht)]=wt;et[L.key]=Math.min(1440,(et[L.key]||0)+$);const je=await ur(de,Ae,{bonus:{deviceBonusMinutes:Qe?.deviceBonusMinutes??0,appBonusMinutes:et,dayKey:Te}},"bonus",L.packageName);je.ok?(h.noteWritten(je.revisionId),h.toast(`Granted +${$}m bonus to ${L.label}`,"ok")):h.toast(je.error||"Bonus write failed.","err")})}async function w(L){const $=h.activeDeviceId,de=h.user?.uid;!$||!de||!await h.askConfirm("Reset today?",`Clears today's usage for ${L.label} so its daily limit restarts.`,"Reset")||await h.runBusy("resetToday",async()=>{await xi($,de,"resetToday",L.packageName),h.toast(`Reset requested for ${L.label}.`,"ok")})}async function x(){const L=h.activeDeviceId,$=h.user?.uid;!L||!$||await h.runBusy("rescanApps",async()=>{await xi(L,$,"rescanApps"),h.toast("Rescan command sent.","ok")})}async function I(){const L=c(s).trim();if(!L)return;const $=ei(L);await u({apps:{[$]:{packageKey:$,packageName:L,manualBlocked:!1}}},L),S(s,"")}function A(L,$){const de=h.syncDesired?.revisionId,Ae=!!($&&$.controlRevisionId&&de&&$.controlRevisionId!==de),Te=$!==void 0?!!$.lockBlocked:!!L.blocked,Qe=!!L.protectedReason&&!Te;return Ae?{label:"Waiting for laptop",tone:"warn"}:Qe?{label:"Protected",tone:"off"}:$?.lockBlocked&&$.lockReason==="dailyLimit"?{label:"Daily limit lock",tone:"bad"}:Te?{label:L.blocked?"Locked by parent":"Locked",tone:"bad"}:{label:"Allowed",tone:"on"}}let N=X(()=>!!h.busyAction||h.pendingStatus==="waiting");var F=Sk(),H=_(F),E=_(H),O=_(E);Ie(O,{name:"apps",size:16});var ne=p(E,2),b=D(ne,!0),R=p(ne,4),V=_(R);Ie(V,{name:"sync",size:13});var Z=p(H,2),re=_(Z),K=_(re);Ie(K,{name:"search",size:15});var B=p(K,2),G=p(Z,2),ae=_(G),ee=p(_(ae)),oe=_(ee);{var Se=L=>{var $=wk();y(L,$)};J(oe,L=>{c(a).length===0&&L(Se)})}var te=p(oe);We(te,17,()=>c(a),L=>L.key,(L,$)=>{const de=X(()=>c(o)[c($).key]),Ae=X(()=>A(c($),c(de))),Te=X(()=>!!c($).protectedReason&&!(c(de)?c(de).lockBlocked:c($).blocked)),Qe=X(()=>c(de)?c(de).ms:0);var et=Ik();let je;var ht=_(et),wt=_(ht),bt=_(wt),Ct=D(bt,!0),Zt=p(bt,2),Vt=D(Zt,!0),ge=p(ht),ze=_(ge);let Ut;var Bt=p(_(ze),1,!0),jt=p(ge),zt=_(jt),it=_(zt),ft=p(it,2),xt=p(jt),In=_(xt),Je=_(In),he=p(Je,2),tt=p(xt),me=_(tt);{var nt=lt=>{var en=bk();let fn;var Kn=D(en,!0);q(pn=>{fn=De(en,1,"chip",null,fn,{bad:c(de)?.lockBlocked}),C(Kn,pn)},[()=>fs(c(Qe))]),y(lt,en)},kt=lt=>{var en=Ek();y(lt,en)};J(me,lt=>{c(Qe)>=1e3?lt(nt):lt(kt,-1)})}var qt=p(tt),Gt=_(qt),un=_(Gt),Kt=_(un),dn=p(un,2),ln=p(dn,2),hn=p(ln,2);q(lt=>{je=De(et,1,"",null,je,{rowbad:c(Ae).tone==="bad"}),Tn(wt,"title",c($).packageName),C(Ct,lt),C(Vt,c($).label),Ut=De(ze,1,"pill",null,Ut,{on:c(Ae).tone==="on",bad:c(Ae).tone==="bad",warn:c(Ae).tone==="warn"}),C(Bt,c(Ae).label),ua(it,i[c($).key]??c($).dailyLimitMinutes??""),ft.disabled=c(N),ua(Je,r[c($).key]??c($).sessionLimitMinutes??""),he.disabled=c(N),Tn(un,"title",c(Te)?c($).protectedReason||"Protected":c($).blocked?"Allow app":"Lock app"),Ws(Kt,!c($).blocked),Kt.disabled=c(N)||c(Te),Tn(Kt,"aria-label",`Allow ${c($).label??""}`),dn.disabled=c(N),ln.disabled=c(N),hn.disabled=c(N)},[()=>(c($).label||"?").charAt(0).toUpperCase()]),z("input",it,lt=>i[c($).key]=lt.currentTarget.value),z("click",ft,()=>f(c($))),z("input",Je,lt=>r[c($).key]=lt.currentTarget.value),z("click",he,()=>v(c($))),z("change",Kt,()=>d(c($))),z("click",dn,()=>g(c($),15)),z("click",ln,()=>g(c($),30)),z("click",hn,()=>w(c($))),y(L,et)});var Ee=p(G,2),Ce=_(Ee),ke=_(Ce),pe=p(ke,2);q(L=>{C(b,h.apps.length),R.disabled=c(N),pe.disabled=L},[()=>c(N)||!c(s).trim()]),z("click",R,x),Ge(B,()=>c(n),L=>S(n,L)),Ge(ke,()=>c(s),L=>S(s,L)),z("click",pe,I),y(t,F),En()}Gn(["click","input","change"]);var Ck=T('<p class="muted small">No modes created yet. Create a mode like “Homework” or “Weekend”.</p>'),kk=T('<span class="pill on"><span class="dot"></span>Active</span>'),Tk=T('<button class="mini">Deactivate</button>'),Ak=T('<button class="mini primary">Activate</button>'),Nk=T('<tr><td colspan="6" class="muted">No app rules in this mode yet.</td></tr>'),sf=T('<button class="mini ghost">Clear</button>'),Rk=T('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><span> </span></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost danger">Remove</button></div></td></tr>'),xk=T("<option> </option>"),Pk=T('<div class="row" style="margin-top: 12px;"><select></select> <button class="mini">Add app to mode</button></div>'),Mk=T('<div class="modebody svelte-jvl7ki"><div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit</th><th>Session limit</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <!></div>'),Dk=T('<div><div class="row"><b style="font-size: 15px; color: var(--primary);"> </b> <!> <span class="muted small"> </span> <span class="spacer"></span> <!> <button class="mini ghost"> </button> <button class="mini ghost">Rename</button> <button class="mini ghost danger">Delete</button></div> <!></div>'),Ok=T('<div class="card"><div class="card-head"><h2><!> Modes</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini primary"><!> New mode</button></div> <div class="card-body"><p class="muted small" style="margin: 0 0 14px;">When a mode is active, listed apps follow the mode rules and unlisted apps are allowed.</p> <!> <div class="modes-list svelte-jvl7ki"></div></div></div>');function Lk(t,e){bn(e,!0);let n=Y(null),s=$t({}),i=$t({}),r=$t({}),o=X(()=>{const K={};for(const B of h.usage)K[B.key]=B;return K}),a=X(()=>!!h.busyAction||h.pendingStatus==="waiting");async function l(K,B,G){const ae=h.activeDeviceId,ee=h.user?.uid;!ae||!ee||await h.runBusy(B,async()=>{const oe=await ur(ae,ee,K,B,G);oe.ok?(h.noteWritten(oe.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(oe.error||"Mode update failed.","err")})}async function u(){const K=await h.askText("New mode","Mode name","",G=>G.trim()?null:"Mode name is required.");if(!K)return;const B="m_"+Date.now().toString(36);await l({modes:{[B]:{modeId:B,name:K.trim(),apps:{}}}},"modeCreate",B)}async function d(K){const B=await h.askText("Rename mode","Mode name",K.name,G=>G.trim()?null:"Mode name is required.");B&&await l({modes:{[K.modeId]:{modeId:K.modeId,name:B.trim()}}},"modeUpdate",K.modeId)}async function f(K){const B=h.modesInfo.activeId===K.modeId;if(!await h.askConfirm(`Delete mode "${K.name}"?`,"This removes the mode and all of its app rules."+(B?" It is currently active — the device will return to top-level rules.":""),"Delete",!0))return;const ae={modes:{[K.modeId]:null}};B&&(ae.activeMode=null),await l(ae,"modeDelete",K.modeId)}async function v(K){await h.askConfirm(`Activate "${K.name}"?`,"Listed apps follow this mode’s rules; unlisted apps are allowed.","Activate")&&await l({activeMode:{modeId:K.modeId,modeName:K.name}},"activeMode","activeMode")}async function g(){await h.askConfirm("Deactivate mode?","The laptop will return to its normal (top-level) app rules.","Deactivate")&&await l({activeMode:null},"activeMode","activeMode")}async function w(K,B,G,ae,ee,oe){const Se={packageKey:B,packageName:G,manualBlocked:ae};ee===null?Se.dailyLimitMinutes=null:ee!==void 0&&(Se.dailyLimitMinutes=ee),oe===null?Se.sessionLimitMinutes=null:oe!==void 0&&(Se.sessionLimitMinutes=oe),await l({modes:{[K]:{modeId:K,apps:{[B]:Se}}}},"modePolicy",`${K}:${G}`)}async function x(K,B){const G=s[K.modeId]||B[0]?.key,ae=B.find(ee=>ee.key===G);ae&&await w(K.modeId,ae.key,ae.packageName,!1)}async function I(K,B,G){await l({modes:{[K]:{modeId:K,apps:{[B]:null}}}},"modePolicy",`${K}:${G}`)}var A=Ok(),N=_(A),F=_(N),H=_(F);Ie(H,{name:"modes",size:16});var E=p(F,2),O=D(E,!0),ne=p(E,4),b=_(ne);Ie(b,{name:"plus",size:14});var R=p(N,2),V=p(_(R),2);{var Z=K=>{var B=Ck();y(K,B)};J(V,K=>{h.modesInfo.modes.length===0&&K(Z)})}var re=p(V,2);We(re,21,()=>h.modesInfo.modes,K=>K.modeId,(K,B)=>{const G=X(()=>h.modesInfo.activeId===c(B).modeId),ae=X(()=>c(n)===c(B).modeId),ee=X(()=>new Set(c(B).apps.map(ge=>ge.key))),oe=X(()=>h.apps.filter(ge=>!c(ee).has(ge.key))),Se=X(()=>c(B).apps.filter(ge=>ge.blocked).length),te=X(()=>c(B).apps.filter(ge=>ge.dailyLimitMinutes!=null).length);var Ee=Dk();let Ce;var ke=_(Ee),pe=_(ke),L=D(pe,!0),$=p(pe,2);{var de=ge=>{var ze=kk();y(ge,ze)};J($,ge=>{c(G)&&ge(de)})}var Ae=p($,2),Te=D(Ae),Qe=p(Ae,4);{var et=ge=>{var ze=Tk();q(()=>ze.disabled=c(a)),z("click",ze,g),y(ge,ze)},je=ge=>{var ze=Ak();q(()=>ze.disabled=c(a)),z("click",ze,()=>v(c(B))),y(ge,ze)};J(Qe,ge=>{c(G)?ge(et):ge(je,-1)})}var ht=p(Qe,2),wt=D(ht,!0),bt=p(ht,2),Ct=p(bt,2),Zt=p(ke,2);{var Vt=ge=>{var ze=Mk(),Ut=_(ze),Bt=_(Ut),jt=p(_(Bt)),zt=_(jt);{var it=Je=>{var he=Nk();y(Je,he)};J(zt,Je=>{c(B).apps.length===0&&Je(it)})}var ft=p(zt);We(ft,17,()=>c(B).apps,Je=>Je.key,(Je,he)=>{const tt=X(()=>c(o)[c(he).key]),me=X(()=>`${c(B).modeId}:${c(he).key}`);var nt=Rk(),kt=_(nt),qt=_(kt),Gt=_(qt),un=D(Gt,!0),Kt=p(Gt,2),dn=D(Kt,!0),ln=p(kt),hn=_(ln);let lt;var en=p(_(hn),1,!0),fn=p(ln),Kn=_(fn),pn=_(Kn),Mn=p(pn,2),ks=p(Mn,2);{var Yn=Q=>{var ie=sf();q(()=>ie.disabled=c(a)),z("click",ie,()=>w(c(B).modeId,c(he).key,c(he).packageName,c(he).blocked,null,void 0)),y(Q,ie)};J(ks,Q=>{c(he).dailyLimitMinutes&&Q(Yn)})}var Ts=p(fn),As=_(Ts),Sn=_(As),Dn=p(Sn,2),Ns=p(Dn,2);{var ui=Q=>{var ie=sf();q(()=>ie.disabled=c(a)),z("click",ie,()=>w(c(B).modeId,c(he).key,c(he).packageName,c(he).blocked,void 0,null)),y(Q,ie)};J(Ns,Q=>{c(he).sessionLimitMinutes&&Q(ui)})}var Rs=p(Ts),cs=_(Rs);let xs;var pt=D(cs,!0),Pt=p(Rs),vn=_(Pt),On=_(vn),M=_(On),W=p(On,2);q((Q,ie)=>{C(un,Q),C(dn,c(he).label),lt=De(hn,1,"pill",null,lt,{bad:c(he).blocked,on:!c(he).blocked}),C(en,c(he).blocked?"Locked":"Allowed"),ua(pn,i[c(me)]??c(he).dailyLimitMinutes??""),Mn.disabled=c(a),ua(Sn,r[c(me)]??c(he).sessionLimitMinutes??""),Dn.disabled=c(a),xs=De(cs,1,"chip",null,xs,{bad:c(tt)?.lockBlocked}),C(pt,ie),Ws(M,!c(he).blocked),M.disabled=c(a),Tn(M,"aria-label",`Allow ${c(he).label??""} in ${c(B).name??""}`),W.disabled=c(a)},[()=>(c(he).label||"?").charAt(0).toUpperCase(),()=>c(tt)?fs(c(tt).ms):"0s"]),z("input",pn,Q=>i[c(me)]=Q.currentTarget.value),z("click",Mn,()=>{const Q=(i[c(me)]??"").trim(),ie=parseInt(Q,10);Number.isNaN(ie)||w(c(B).modeId,c(he).key,c(he).packageName,c(he).blocked,Math.max(1,Math.min(1440,ie)),void 0)}),z("input",Sn,Q=>r[c(me)]=Q.currentTarget.value),z("click",Dn,()=>{const Q=(r[c(me)]??"").trim(),ie=parseInt(Q,10);Number.isNaN(ie)||w(c(B).modeId,c(he).key,c(he).packageName,c(he).blocked,void 0,Math.max(1,Math.min(1440,ie)))}),z("change",M,()=>w(c(B).modeId,c(he).key,c(he).packageName,!c(he).blocked)),z("click",W,()=>I(c(B).modeId,c(he).key,c(he).packageName)),y(Je,nt)});var xt=p(Ut,2);{var In=Je=>{var he=Pk(),tt=_(he);We(tt,21,()=>c(oe),kt=>kt.key,(kt,qt)=>{var Gt=xk(),un=D(Gt,!0),Kt={};q(()=>{C(un,c(qt).label),Kt!==(Kt=c(qt).key)&&(Gt.value=(Gt.__value=Kt)??"")}),y(kt,Gt)});var me;Go(tt);var nt=p(tt,2);q(()=>{me!==(me=s[c(B).modeId]??c(oe)[0].key)&&(tt.value=(tt.__value=me)??"",Bc(tt,me)),nt.disabled=c(a)}),z("change",tt,kt=>s[c(B).modeId]=kt.currentTarget.value),z("click",nt,()=>x(c(B),c(oe))),y(Je,he)};J(xt,Je=>{c(oe).length>0&&Je(In)})}y(ge,ze)};J(Zt,ge=>{c(ae)&&ge(Vt)})}q(()=>{Ce=De(Ee,1,"modebox svelte-jvl7ki",null,Ce,{active:c(G)}),C(L,c(B).name),C(Te,`${c(Se)??""} locked · ${c(te)??""} limits`),C(wt,c(ae)?"Close":"Edit rules"),bt.disabled=c(a),Ct.disabled=c(a)}),z("click",ht,()=>S(n,c(ae)?null:c(B).modeId,!0)),z("click",bt,()=>d(c(B))),z("click",Ct,()=>f(c(B))),y(K,Ee)}),q(()=>{C(O,h.modesInfo.modes.length),ne.disabled=c(a)}),z("click",ne,u),y(t,A),En()}Gn(["click","input","change"]);var Fk=T('<p class="ok-text small" style="margin: 0 0 10px;">All locks paused until <b> </b> </p> <button class="danger">Resume now</button>',1),Uk=T('<div class="row"><select><option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select> <input type="number" min="1" max="1440" placeholder="Custom min" style="width: 112px;"/> <button class="primary">Pause</button></div>'),Wo=T('<span class="muted small"> </span>'),Dl=T('<span class="chip"> </span>'),Bk=T('<div class="row" style="margin-top: 8px;"><!> <!></div>'),rf=T('<div class="status-row"><span class="label"> </span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div>'),Wk=T('<p class="ok-text small" style="margin: 0 0 8px;">Strict Focus active — <b> </b> remaining.</p> <button class="danger mini">End Strict Focus</button>',1),$k=T('<div class="row"><span class="small muted">Strict Focus:</span> <button class="mini primary">Start 45m</button> <button class="mini primary">Start 120m</button></div>'),Hk=T('<span class="chip"> <button type="button" class="ghost mini" style="padding: 0 3px;">✕</button></span>'),Vk=T('<div class="status-row" style="padding: 5px 0;"><span class="label"> </span> <span class="value" style="flex-wrap: wrap;"></span></div>'),of=T("<option> </option>"),jk=T('<div class="status-row"><span><b> </b> </span> <button class="mini ghost danger">Remove</button></div>'),zk=T('<p class="muted small" style="margin: 0 0 10px;">No auto-scheduled modes configured.</p>'),qk=T("<option>(Create a mode first)</option>"),Gk=T('<label class="small" style="display: inline-flex; align-items: center; gap: 3px;"><input type="checkbox"/> </label>'),Kk=T('<span class="pill bad" style="margin-left: 6px;">Blocked</span>'),Yk=T('<div class="status-row"><span><span class="mono small"> </span> <!> <!> <!></span> <button class="mini ghost danger">Remove</button></div>'),Qk=T('<div style="margin-bottom: 12px;"></div>'),Jk=T('<div class="status-row" style="padding: 6px 0;"><span><span class="mono small"> </span> <span style="margin-left: 6px;"> </span></span> <span class="value"><button class="mini ghost">✕</button> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></span></div>'),Xk=T('<div style="margin: 8px 0;"></div>'),Zk=T('<p class="muted small" style="margin: 6px 0 10px;">No custom sites yet.</p>'),eT=T('<button class="ghost danger">Clear all</button>'),tT=T('<div class="status-row" style="padding: 5px 0;"><span class="mono small"> </span> <button class="mini ghost danger">Remove</button></div>'),nT=T('<p class="muted small" style="margin: 0 0 10px;">No co-parents added.</p>'),sT=T('<pre class="logbox mono small svelte-1kvlg11"> </pre>'),iT=T('<p class="muted small" style="margin: 0;">No remote logs fetched yet.</p>'),rT=T('<div class="rules-grid svelte-1kvlg11"><div class="card"><div class="card-head"><h2><!> Safe Mode (Pause)</h2></div> <div class="card-body"><!></div></div> <div class="card"><div class="card-head"><h2><!> Daily Screen Budget</h2></div> <div class="card-body"><div class="row"><input type="number" min="1" max="1440" placeholder="min/day" style="width: 100px;"/> <button class="primary">Save</button> <button class="ghost">Clear</button> <button class="mini ghost">+15m</button> <button class="mini ghost">+30m</button></div> <!></div></div> <div class="card"><div class="card-head"><h2><!> System Controls</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Allowlist Mode</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Exempt Admin Accounts</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Disable Task Manager</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div></div></div> <div class="card"><div class="card-head"><h2><!> Device Unlock PIN</h2></div> <div class="card-body"><div class="row"><input type="password" maxlength="6" inputmode="numeric" placeholder="New 6-digit PIN" class="mono" style="width: 160px; letter-spacing: 0.18em;"/> <button class="primary"> </button></div> <p class="faint small" style="margin: 8px 0 0;">Hashed locally in the browser using PBKDF2-HMAC-SHA256 (600,000 iterations).</p></div></div> <div class="card"><div class="card-head"><h2><!> Guard Flags &amp; Pomodoro</h2></div> <div class="card-body compact"><!> <div class="row" style="padding: 10px 0 4px;"><span class="small muted">Pomodoro break (min)</span> <input type="number" min="0" max="240" style="width: 72px;"/> <button class="mini">Save</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Content Filter &amp; Strict Focus</h2></div> <div class="card-body compact"><!> <div style="padding: 12px 0 4px; border-top: 1px dashed var(--highest); margin-top: 6px;"><!></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Allowed Hours &amp; Weekly Windows</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 12px;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span> <span class="small">Enable schedule</span></label> <input type="time" aria-label="Schedule start"/> <span class="muted small">to</span> <input type="time" aria-label="Schedule end"/> <button class="primary mini">Save</button> <button class="ghost mini">Clear</button></div> <!> <div class="row" style="margin-top: 10px;"><select></select> <input type="time"/> <input type="time"/> <button class="mini">Add window</button></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Auto-Scheduled Modes</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 10px;"><select><!><!></select> <!> <input type="time"/> <input type="time"/> <button class="mini">Add</button></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Per-Website Rules &amp; Custom Blocked Sites</h2></div> <div class="card-body"><!> <div class="row" style="margin-bottom: 16px;"><input placeholder="youtube.com" style="width: 180px;"/> <input type="number" min="1" max="1440" placeholder="min/day" style="width: 90px;"/> <input type="time"/> <input type="time"/> <label class="small" style="display: inline-flex; align-items: center; gap: 4px;"><input type="checkbox"/> Blocked</label> <button class="mini">Save rule</button></div> <div style="border-top: 1px dashed var(--line); padding-top: 14px;"><b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Custom Sites Registry</b> <!> <div class="row"><input placeholder="example.com or youtube.com/shorts" style="flex: 1; max-width: 320px;"/> <button>Add</button> <!></div></div></div></div> <div class="card"><div class="card-head"><h2><!> Co-Parent Access</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 8px;"><input placeholder="Co-parent Firebase UID" style="flex: 1;"/> <button>Add</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Remote Diagnostics</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 10px;"><button class="mini">Fetch Logs</button> <button class="mini">Check Update</button> <button class="mini ghost">Open Setup</button></div> <div class="row" style="margin-bottom: 8px;"><!> <!> <!></div> <!></div></div></div>');function oT(t,e){bn(e,!0);let n=Y(36e5),s=Y(""),i=Y(""),r=Y(""),o=Y(!1),a=Y("07:00"),l=Y("21:00"),u=Y("mon"),d=Y("08:00"),f=Y("20:00"),v=Y(""),g=$t({mon:!1,tue:!1,wed:!1,thu:!1,fri:!1,sat:!1,sun:!1}),w=Y("15:00"),x=Y("18:00"),I=Y(""),A=Y(""),N=Y(""),F=Y(""),H=Y(!1),E=Y("0"),O=Y(""),ne=Y("");tr(()=>{const m=h.snapshot;m&&(S(i,m.budget?String(m.budget.dailyLimitMinutes):"",!0),m.schedule&&(S(o,m.schedule.enabled,!0),S(a,Fs(m.schedule.startMinute),!0),S(l,Fs(m.schedule.endMinute),!0)),S(E,String(m.guardFlags?.pomodoroMinutes??0),!0))});let b=X(()=>!!h.busyAction||h.pendingStatus==="waiting"),R=X(()=>h.snapshot),V=X(()=>c(R)?.bonus?.dayKey===Ic(h.serverNow)&&c(R).bonus.deviceBonusMinutes||0),Z=X(()=>!!(c(R)?.safeMode?.enabled&&c(R).safeMode.until>h.serverNow)),re=X(()=>!!(c(R)?.strictFocus?.enabled&&c(R).strictFocus.until>h.serverNow)),K=X(()=>[...new Set([...h.customSites||[],...h.customDomains||[]])].sort((m,k)=>m.localeCompare(k))),B=X(()=>Object.values(c(R)?.siteRules||{}).sort((m,k)=>m.domain.localeCompare(k.domain)));async function G(m,k,P="",U){const se=h.activeDeviceId,fe=h.user?.uid;!se||!fe||await h.runBusy(k,async()=>{const ve=await ur(se,fe,m,k,P||k,U);ve.ok?(h.noteWritten(ve.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(ve.error||"Write failed.","err")})}async function ae(){const m=parseInt(c(s),10),k=!Number.isNaN(m)&&m>0?Math.min(1440,m)*6e4:c(n);if(!await h.askConfirm("Pause device?",`All app locks will be paused for ${Math.round(k/6e4)} minutes.`,"Pause"))return;const U=h.user?.uid;U&&await G({safeMode:{enabled:!0,until:h.serverNow+k,startedAt:{".sv":"timestamp"},startedBy:U}},"safeMode")}async function ee(){await G({safeMode:{enabled:!1,until:0,startedAt:null,startedBy:null}},"safeMode")}async function oe(){const m=c(i).trim();if(m!==""&&Number.isNaN(parseInt(m,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const k=m===""?null:Math.max(1,Math.min(1440,parseInt(m,10)));await G({budget:k==null?null:{dailyLimitMinutes:k}},"budget")}async function Se(m){const k=Ic(h.serverNow),P=c(R)?.bonus?.dayKey===k?c(R).bonus:null,U={deviceBonusMinutes:Math.min(1440,(P?.deviceBonusMinutes??0)+m),dayKey:k};if(P?.appBonusMinutes){const se={};for(const[fe,ve]of Object.entries(P.appBonusMinutes))se[ei(fe)]=ve;U.appBonusMinutes=se}await G({bonus:U},"bonus","budget")}async function te(){const m=!(c(R)?.allowlist?.enabled??!1);await h.askConfirm(`${m?"Enable":"Disable"} allowlist mode?`,m?"Every app without an explicit allow rule will be BLOCKED.":"Apps without rules return to normal allowed state.",m?"Enable":"Disable",m)&&await G({allowlist:{enabled:m}},"allowlist")}async function Ee(){const m=c(r).trim();if(!x_(m)){h.toast("PIN must be exactly 6 digits.","err");return}if(!await h.askConfirm(c(R)?.pin?"Change PIN?":"Set PIN?","Uses PBKDF2-HMAC-SHA256 (600,000 iterations) to protect the device unlock PIN.",c(R)?.pin?"Change":"Set"))return;const P=h.activeDeviceId,U=h.user?.uid;!P||!U||await h.runBusy("setPin",async()=>{const se=await PC(P,U,m);se.ok?(S(r,""),h.noteWritten(se.revisionId),h.toast("PIN updated (600k PBKDF2).","ok")):h.toast(se.error||"PIN update failed.","err")})}async function Ce(){const m=Us(c(a)),k=Us(c(l));if(m==null||k==null){h.toast("Enter valid HH:MM times.","err");return}const P={enabled:c(o),startMinute:m,endMinute:k};c(R)?.schedule?.weeklyWindows&&(P.weeklyWindows=c(R).schedule.weeklyWindows),await G({schedule:P},"schedule")}async function ke(){const m=Us(c(d)),k=Us(c(f));if(m==null||k==null){h.toast("Enter valid HH:MM times.","err");return}const P=c(R)?.schedule??{enabled:!0,startMinute:420,endMinute:1260,weeklyWindows:null},U=JSON.parse(JSON.stringify(P.weeklyWindows||{}));U[c(u)]=[...U[c(u)]||[],{startMinute:m,endMinute:k}],await G({schedule:{enabled:P.enabled,startMinute:P.startMinute,endMinute:P.endMinute,weeklyWindows:U}},"schedule")}async function pe(m,k){const P=c(R)?.schedule;if(!P?.weeklyWindows?.[m])return;const U=JSON.parse(JSON.stringify(P.weeklyWindows));U[m]=U[m].filter((se,fe)=>fe!==k),U[m].length||delete U[m],await G({schedule:{enabled:P.enabled,startMinute:P.startMinute,endMinute:P.endMinute,weeklyWindows:Object.keys(U).length?U:null}},"schedule")}async function L(){const m=c(v)||h.modesInfo.modes[0]?.modeId||"",k=Mr.filter(fe=>g[fe]),P=Us(c(w)),U=Us(c(x));if(!m||k.length===0||P==null||U==null){h.toast("Select a mode, at least one day, and valid times.","err");return}const se=[...c(R)?.autoModes||[],{modeId:m,days:k,startMinute:P,endMinute:U}];await G({autoModes:se},"autoModes")}async function $(m){const k=(c(R)?.autoModes||[]).filter((P,U)=>U!==m);await G({autoModes:k.length?k:null},"autoModes")}async function de(){const m=Ec(c(I));if(!m){h.toast("Enter a valid domain (e.g. youtube.com).","err");return}const k={domain:m,blocked:c(H)},P=parseInt(c(A),10);!Number.isNaN(P)&&P>=1&&P<=1440&&(k.dailyLimitMinutes=P);const U=Us(c(N)),se=Us(c(F));U!=null&&se!=null&&(k.startMinute=U,k.endMinute=se),await G({siteRules:{[ei(m)]:k}},"siteRules",m),S(I,""),S(A,"")}async function Ae(m){await G({siteRules:{[ei(m)]:null}},"siteRules",m)}async function Te(m,k){const P=c(R)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,dnsProxy:!1,pomodoroMinutes:0};await G({guardFlags:{...P,[m]:k}},"guardFlags")}async function Qe(){const m=Math.max(0,Math.min(240,parseInt(c(E),10)||0)),k=c(R)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,dnsProxy:!1,pomodoroMinutes:0};await G({guardFlags:{...k,pomodoroMinutes:m}},"guardFlags")}async function et(m,k){const P=c(R)?.contentFilter??{social:!1,gambling:!1,adult:!1,gaming:!1};await G({contentFilter:{...P,[m]:k}},"contentFilter")}async function je(m,k){const P=[...new Set(k.map(se=>se.trim().toLowerCase()).filter(Boolean))],U=[...new Set(m.map(se=>se.trim().toLowerCase()).filter(Boolean))];if(P.length>100){h.toast("Maximum 100 custom sites.","err");return}await G({customBlockedDomains:U.length?U:null},"customBlockedDomains","customBlockedDomains",{customSites:P.length?P:null})}async function ht(){const m=Ec(c(O));if(!m){h.toast("Enter a valid domain or path (e.g. youtube.com/shorts).","err");return}if(c(K).includes(m)){h.toast("Already on the list.","err");return}S(O,""),await je([...h.customDomains||[],m],[...h.customSites||[],m])}async function wt(){const m=h.activeDeviceId;!m||!c(ne).trim()||await h.runBusy("addCoOwner",async()=>{await OC(m,c(ne)),S(ne,""),h.toast("Co-parent added.","ok")})}async function bt(m){const k=h.activeDeviceId;!k||!await h.askConfirm("Remove co-parent?",`UID ${m} will lose access to this device.`,"Remove",!0)||await h.runBusy("removeCoOwner",async()=>{await LC(k,m),h.toast("Co-parent removed.","ok")})}async function Ct(m,k){const P=h.activeDeviceId,U=h.user?.uid;!P||!U||await h.runBusy(m,async()=>{await xi(P,U,m),h.toast(`${k} sent.`,"ok")})}var Zt=rT(),Vt=_(Zt),ge=_(Vt),ze=_(ge),Ut=_(ze);Ie(Ut,{name:"pause",size:16});var Bt=p(ge,2),jt=_(Bt);{var zt=m=>{var k=Fk(),P=mt(k),U=p(_(P)),se=D(U,!0),fe=p(U),ve=p(P,2);q((qe,Xe)=>{C(se,qe),C(fe,` (${Xe??""}).`),ve.disabled=c(b)},[()=>new Date(c(R).safeMode.until).toLocaleTimeString(),()=>tf(c(R).safeMode.until,h.serverNow)]),z("click",ve,ee),y(m,k)},it=m=>{var k=Uk(),P=_(k),U=_(P);U.value=U.__value=9e5;var se=p(U);se.value=se.__value=18e5;var fe=p(se);fe.value=fe.__value=36e5;var ve=p(fe);ve.value=ve.__value=72e5,Go(P);var qe=p(P,2),Xe=p(qe,2);q(()=>Xe.disabled=c(b)),vl(P,()=>c(n),st=>S(n,P.multiple?hl(c(n),st):st)),Ge(qe,()=>c(s),st=>S(s,st)),z("click",Xe,ae),y(m,k)};J(jt,m=>{c(Z)&&c(R)?m(zt):m(it,-1)})}var ft=p(Vt,2),xt=_(ft),In=_(xt),Je=_(In);Ie(Je,{name:"clock",size:16});var he=p(xt,2),tt=_(he),me=_(tt),nt=p(me,2),kt=p(nt,2),qt=p(kt,2),Gt=p(qt,2),un=p(tt,2);{var Kt=m=>{var k=Bk(),P=_(k);{var U=ve=>{var qe=Wo(),Xe=D(qe);q(()=>C(Xe,`Current: ${c(R).budget.dailyLimitMinutes??""} min/day`)),y(ve,qe)};J(P,ve=>{c(R)?.budget&&ve(U)})}var se=p(P,2);{var fe=ve=>{var qe=Dl(),Xe=D(qe);q(()=>C(Xe,`+${c(V)??""}m bonus today`)),y(ve,qe)};J(se,ve=>{c(V)>0&&ve(fe)})}y(m,k)};J(un,m=>{(c(R)?.budget||c(V)>0)&&m(Kt)})}var dn=p(ft,2),ln=_(dn),hn=_(ln),lt=_(hn);Ie(lt,{name:"shield",size:16});var en=p(ln,2),fn=_(en),Kn=p(_(fn),2),pn=_(Kn),Mn=p(fn,2),ks=p(_(Mn),2),Yn=_(ks),Ts=p(Mn,2),As=p(_(Ts),2),Sn=_(As),Dn=p(dn,2),Ns=_(Dn),ui=_(Ns),Rs=_(ui);Ie(Rs,{name:"check",size:16});var cs=p(Ns,2),xs=_(cs),pt=_(xs),Pt=p(pt,2),vn=D(Pt,!0),On=p(Dn,2),M=_(On),W=_(M),Q=_(W);Ie(Q,{name:"shield",size:16});var ie=p(M,2),Re=_(ie);We(Re,16,()=>[["safeSearch","SafeSearch & YouTube Restricted"],["blockPortableApps","Block Portable Apps"],["blockUsbExecution","Block USB Execution"],["dnsProxy","Local DNS Proxy"]],mn,(m,k)=>{let P=bi(()=>jr(k,2)),U=()=>c(P)[0],se=()=>c(P)[1];var fe=rf(),ve=_(fe),qe=D(ve,!0),Xe=p(ve,2),st=_(Xe);q(Dt=>{C(qe,se()),Ws(st,Dt),st.disabled=c(b)},[()=>!!c(R)?.guardFlags?.[U()]]),z("change",st,Dt=>Te(U(),Dt.currentTarget.checked)),y(m,fe)});var Oe=p(Re,2),Ne=p(_(Oe),2),He=p(Ne,2),Le=p(On,2),Fe=_(Le),vt=_(Fe),Yt=_(vt);Ie(Yt,{name:"globe",size:16});var tn=p(Fe,2),Mt=_(tn);We(Mt,16,()=>[["social","Block Social"],["gambling","Block Gambling"],["adult","Block Adult"],["gaming","Block Gaming"]],mn,(m,k)=>{let P=bi(()=>jr(k,2)),U=()=>c(P)[0],se=()=>c(P)[1];var fe=rf(),ve=_(fe),qe=D(ve,!0),Xe=p(ve,2),st=_(Xe);q(Dt=>{C(qe,se()),Ws(st,Dt),st.disabled=c(b)},[()=>!!c(R)?.contentFilter?.[U()]]),z("change",st,Dt=>et(U(),Dt.currentTarget.checked)),y(m,fe)});var Et=p(Mt,2),_n=_(Et);{var Ln=m=>{var k=Wk(),P=mt(k),U=p(_(P)),se=D(U,!0),fe=p(P,2);q(ve=>{C(se,ve),fe.disabled=c(b)},[()=>tf(c(R).strictFocus.until,h.serverNow)]),z("click",fe,()=>G({strictFocus:{enabled:!1,until:0,challengeRequired:!0}},"strictFocus")),y(m,k)},Ps=m=>{var k=$k(),P=p(_(k),2),U=p(P,2);q(()=>{P.disabled=c(b),U.disabled=c(b)}),z("click",P,()=>G({strictFocus:{enabled:!0,until:h.serverNow+27e5,challengeRequired:!0}},"strictFocus")),z("click",U,()=>G({strictFocus:{enabled:!0,until:h.serverNow+72e5,challengeRequired:!0}},"strictFocus")),y(m,k)};J(_n,m=>{c(re)&&c(R)?.strictFocus?m(Ln):m(Ps,-1)})}var Ms=p(Le,2),Ro=_(Ms),ol=_(Ro),us=_(ol);Ie(us,{name:"clock",size:16});var di=p(Ro,2),xo=_(di),Po=_(xo),Bu=_(Po),Wu=p(Po,2),$u=p(Wu,4),al=p($u,2),Hu=p(al,2),Vu=p(xo,2);{var O_=m=>{var k=es(),P=mt(k);We(P,17,()=>Mr,mn,(U,se)=>{const fe=X(()=>c(R).schedule.weeklyWindows[c(se)]||[]);var ve=es(),qe=mt(ve);{var Xe=st=>{var Dt=Vk(),Ds=_(Dt),Os=D(Ds,!0),Fn=p(Ds,2);We(Fn,21,()=>c(fe),mn,(Qn,It,Cn)=>{var Un=Hk(),Li=_(Un),Fi=p(Li);q((ym,wm)=>{C(Li,`${ym??""}–${wm??""} `),Fi.disabled=c(b)},[()=>Fs(c(It).startMinute),()=>Fs(c(It).endMinute)]),z("click",Fi,()=>pe(c(se),Cn)),y(Qn,Un)}),q(Qn=>C(Os,Qn),[()=>c(se).toUpperCase()]),y(st,Dt)};J(qe,st=>{c(fe).length>0&&st(Xe)})}y(U,ve)}),y(m,k)};J(Vu,m=>{c(R)?.schedule?.weeklyWindows&&m(O_)})}var L_=p(Vu,2),br=_(L_);We(br,21,()=>Mr,mn,(m,k)=>{var P=of(),U=D(P,!0),se={};q(fe=>{C(U,fe),se!==(se=c(k))&&(P.value=(P.__value=se)??"")},[()=>c(k).toUpperCase()]),y(m,P)}),Go(br);var ju=p(br,2),zu=p(ju,2),qu=p(zu,2),Gu=p(Ms,2),Ku=_(Gu),F_=_(Ku),U_=_(F_);Ie(U_,{name:"modes",size:16});var B_=p(Ku,2),Yu=_(B_);{var W_=m=>{var k=es(),P=mt(k);We(P,17,()=>c(R)?.autoModes||[],mn,(U,se,fe)=>{const ve=X(()=>h.modesInfo.modes.find(Fn=>Fn.modeId===c(se).modeId)?.name||c(se).modeId);var qe=jk(),Xe=_(qe),st=_(Xe),Dt=D(st,!0),Ds=p(st),Os=p(Xe,2);q((Fn,Qn,It)=>{C(Dt,c(ve)),C(Ds,` · ${Fn??""} · ${Qn??""}–${It??""}`),Os.disabled=c(b)},[()=>c(se).days.join(", ").toUpperCase(),()=>Fs(c(se).startMinute),()=>Fs(c(se).endMinute)]),z("click",Os,()=>$(fe)),y(U,qe)}),y(m,k)},$_=m=>{var k=zk();y(m,k)};J(Yu,m=>{(c(R)?.autoModes||[]).length>0?m(W_):m($_,-1)})}var H_=p(Yu,2),Er=_(H_),Qu=_(Er);{var V_=m=>{var k=qk();k.value=k.__value="",y(m,k)};J(Qu,m=>{h.modesInfo.modes.length===0&&m(V_)})}var j_=p(Qu);We(j_,17,()=>h.modesInfo.modes,m=>m.modeId,(m,k)=>{var P=of(),U=D(P,!0),se={};q(()=>{C(U,c(k).name),se!==(se=c(k).modeId)&&(P.value=(P.__value=se)??"")}),y(m,P)}),Go(Er);var Ju=p(Er,2);We(Ju,17,()=>Mr,mn,(m,k)=>{var P=Gk(),U=_(P),se=p(U,1,!0);q(fe=>C(se,fe),[()=>c(k).toUpperCase()]),_l(U,()=>g[c(k)],fe=>g[c(k)]=fe),y(m,P)});var Xu=p(Ju,2),Zu=p(Xu,2),ed=p(Zu,2),td=p(Gu,2),nd=_(td),z_=_(nd),q_=_(z_);Ie(q_,{name:"globe",size:16});var G_=p(nd,2),sd=_(G_);{var K_=m=>{var k=Qk();We(k,21,()=>c(B),P=>P.domain,(P,U)=>{var se=Yk(),fe=_(se),ve=_(fe),qe=D(ve,!0),Xe=p(ve,2);{var st=It=>{var Cn=Kk();y(It,Cn)};J(Xe,It=>{c(U).blocked&&It(st)})}var Dt=p(Xe,2);{var Ds=It=>{var Cn=Wo(),Un=D(Cn);q(()=>C(Un,`· ${c(U).dailyLimitMinutes??""} min/day`)),y(It,Cn)};J(Dt,It=>{c(U).dailyLimitMinutes!=null&&It(Ds)})}var Os=p(Dt,2);{var Fn=It=>{var Cn=Wo(),Un=D(Cn);q((Li,Fi)=>C(Un,`· ${Li??""}–${Fi??""}`),[()=>Fs(c(U).startMinute),()=>Fs(c(U).endMinute)]),y(It,Cn)};J(Os,It=>{c(U).startMinute!=null&&c(U).endMinute!=null&&It(Fn)})}var Qn=p(fe,2);q(()=>{C(qe,c(U).domain),Qn.disabled=c(b)}),z("click",Qn,()=>Ae(c(U).domain)),y(P,se)}),y(m,k)};J(sd,m=>{c(B).length>0&&m(K_)})}var id=p(sd,2),rd=_(id),od=p(rd,2),ad=p(od,2),ld=p(ad,2),cd=p(ld,2),Y_=_(cd),ud=p(cd,2),Q_=p(id,2),dd=p(_(Q_),2);{var J_=m=>{var k=Xk();We(k,20,()=>c(K),P=>P,(P,U)=>{const se=X(()=>h.customDomains.includes(U));var fe=Jk(),ve=_(fe),qe=_(ve),Xe=D(qe,!0),st=p(qe,2);let Dt;var Ds=D(st,!0),Os=p(ve,2),Fn=_(Os),Qn=p(Fn,2),It=_(Qn);q(()=>{C(Xe,U),Dt=De(st,1,"small",null,Dt,{"err-text":c(se),muted:!c(se)}),C(Ds,c(se)?"Blocked":"Allowed"),Fn.disabled=c(b),Ws(It,!c(se)),It.disabled=c(b)}),z("click",Fn,async()=>{await h.askConfirm(`Remove ${U}?`,"It will be forgotten and unblocked.","Remove",!0)&&await je(h.customDomains.filter(Un=>Un!==U),h.customSites.filter(Un=>Un!==U))}),z("change",It,Cn=>{const Li=Cn.currentTarget.checked?h.customDomains.filter(Fi=>Fi!==U):[...new Set([...h.customDomains,U])];je(Li,h.customSites)}),y(P,fe)}),y(m,k)},X_=m=>{var k=Zk();y(m,k)};J(dd,m=>{c(K).length>0?m(J_):m(X_,-1)})}var Z_=p(dd,2),hd=_(Z_),ll=p(hd,2),em=p(ll,2);{var tm=m=>{var k=eT();q(()=>k.disabled=c(b)),z("click",k,async()=>{await h.askConfirm("Remove all custom sites?","Every saved site will be forgotten and unblocked.","Clear all",!0)&&await je([],[])}),y(m,k)};J(em,m=>{c(K).length>0&&m(tm)})}var fd=p(td,2),pd=_(fd),nm=_(pd),sm=_(nm);Ie(sm,{name:"devices",size:16});var im=p(pd,2),vd=_(im);{var rm=m=>{var k=es(),P=mt(k);We(P,16,()=>h.coOwners,U=>U,(U,se)=>{var fe=tT(),ve=_(fe),qe=D(ve,!0),Xe=p(ve,2);q(()=>{C(qe,se),Xe.disabled=c(b)}),z("click",Xe,()=>bt(se)),y(U,fe)}),y(m,k)},om=m=>{var k=nT();y(m,k)};J(vd,m=>{h.coOwners.length>0?m(rm):m(om,-1)})}var am=p(vd,2),_d=_(am),md=p(_d,2),lm=p(fd,2),gd=_(lm),cm=_(gd),um=_(cm);Ie(um,{name:"sync",size:16});var dm=p(gd,2),yd=_(dm),cl=_(yd),ul=p(cl,2),wd=p(ul,2),bd=p(yd,2),Ed=_(bd);{var hm=m=>{var k=Dl(),P=D(k);q(()=>C(P,`Laptop v${h.appVersion??""}`)),y(m,k)};J(Ed,m=>{h.appVersion&&m(hm)})}var Id=p(Ed,2);{var fm=m=>{var k=Dl(),P=D(k);q(()=>C(P,`Latest v${h.latestLaptopVersion??""}`)),y(m,k)};J(Id,m=>{h.latestLaptopVersion&&m(fm)})}var pm=p(Id,2);{var vm=m=>{var k=Wo(),P=D(k);q(U=>C(P,`Updated ${U??""}`),[()=>Oa(h.diagnosticsLogs.updatedAt,h.serverNow)]),y(m,k)};J(pm,m=>{h.diagnosticsLogs?.updatedAt&&m(vm)})}var _m=p(bd,2);{var mm=m=>{var k=sT(),P=D(k,!0);q(()=>C(P,h.diagnosticsLogs.logs)),y(m,k)},gm=m=>{var k=iT();y(m,k)};J(_m,m=>{h.diagnosticsLogs?.logs?m(mm):m(gm,-1)})}q(m=>{nt.disabled=c(b),kt.disabled=c(b),qt.disabled=c(b),Gt.disabled=c(b),Ws(pn,!!c(R)?.allowlist?.enabled),pn.disabled=c(b),Ws(Yn,!!c(R)?.exemptAdmins?.enabled),Yn.disabled=c(b),Ws(Sn,!!c(R)?.disableTaskManager?.enabled),Sn.disabled=c(b),Pt.disabled=c(b),C(vn,c(R)?.pin?"Change PIN":"Set PIN"),He.disabled=c(b),Bu.disabled=c(b),al.disabled=c(b),Hu.disabled=c(b),qu.disabled=c(b),ed.disabled=c(b),ud.disabled=c(b),ll.disabled=c(b),md.disabled=m,cl.disabled=c(b),ul.disabled=c(b),wd.disabled=c(b)},[()=>c(b)||!c(ne).trim()]),Ge(me,()=>c(i),m=>S(i,m)),z("click",nt,oe),z("click",kt,()=>G({budget:null},"budget")),z("click",qt,()=>Se(15)),z("click",Gt,()=>Se(30)),z("change",pn,te),z("change",Yn,m=>G({exemptAdmins:{enabled:m.currentTarget.checked}},"exemptAdmins")),z("change",Sn,m=>G({disableTaskManager:{enabled:m.currentTarget.checked}},"disableTaskManager")),Ge(pt,()=>c(r),m=>S(r,m)),z("click",Pt,Ee),Ge(Ne,()=>c(E),m=>S(E,m)),z("click",He,Qe),_l(Bu,()=>c(o),m=>S(o,m)),Ge(Wu,()=>c(a),m=>S(a,m)),Ge($u,()=>c(l),m=>S(l,m)),z("click",al,Ce),z("click",Hu,()=>G({schedule:null},"schedule")),vl(br,()=>c(u),m=>S(u,br.multiple?hl(c(u),m):m)),Ge(ju,()=>c(d),m=>S(d,m)),Ge(zu,()=>c(f),m=>S(f,m)),z("click",qu,ke),vl(Er,()=>c(v),m=>S(v,Er.multiple?hl(c(v),m):m)),Ge(Xu,()=>c(w),m=>S(w,m)),Ge(Zu,()=>c(x),m=>S(x,m)),z("click",ed,L),Ge(rd,()=>c(I),m=>S(I,m)),Ge(od,()=>c(A),m=>S(A,m)),Ge(ad,()=>c(N),m=>S(N,m)),Ge(ld,()=>c(F),m=>S(F,m)),_l(Y_,()=>c(H),m=>S(H,m)),z("click",ud,de),Ge(hd,()=>c(O),m=>S(O,m)),z("click",ll,ht),Ge(_d,()=>c(ne),m=>S(ne,m)),z("click",md,wt),z("click",cl,()=>Ct("fetchLogs","Fetch logs")),z("click",ul,()=>Ct("checkUpdate","Check update")),z("click",wd,()=>Ct("openSetup","Open setup")),y(t,Zt),En()}Gn(["click","change"]);new TextEncoder().encode("GuardPulse-Snapshot-E2EE-v1");async function aT(t,e){return t?t.imageBase64?{imageBase64:t.imageBase64,encrypted:!1,error:null}:t.ciphertextBase64&&t.ivBase64&&t.ephemeralPublicKeyBase64?{imageBase64:null,encrypted:!0,error:"Encrypted snapshot received, but no local decryption key is loaded."}:{imageBase64:null,encrypted:!1,error:null}:{imageBase64:null,encrypted:!1,error:null}}var lT=T('<p class="muted small">Waiting for laptop activity report.</p>'),cT=T('<div class="status-row"><span class="label">Overlay</span> <span class="pill bad"><span class="dot"></span>PIN Lock Wall</span></div>'),uT=T('<div class="status-row"><span class="label">Current App</span> <span class="value"> </span></div> <!> <div class="status-row"><span class="label">Session</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Updated</span> <span class="value"> </span></div>',1),dT=T('<div class="status-row"><span class="small"> </span> <span class="chip"> </span></div>'),hT=T('<span class="spacer"></span> <span> </span>',1),fT=T('<p class="muted small">Waiting for hardening report.</p>'),pT=T('<div class="status-row"><span class="label"> </span> <span><span class="dot"></span> </span></div>'),vT=T('<span class="pill warn"> </span>'),_T=T('<span class="pill on">None</span>'),mT=T('<!> <div class="status-row"><span class="label">VPN Adapters</span> <!></div>',1),gT=T('<button class="mini">View tabs</button>'),yT=T('<div class="status-row"><span class="label">URL</span> <span class="value mono small"> </span></div>'),wT=T('<div class="card col-6"><div class="card-head"><h2><!> Browser now</h2> <span class="count"> </span> <span><span class="dot"></span> </span> <span class="spacer"></span> <!></div> <div class="card-body compact"><div class="status-row"><span class="label">Browser</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Active Tab</span> <span class="value"> </span></div> <!></div></div>'),bT=T('<p class="muted small">No site activity recorded today.</p>'),ET=T('<div class="status-row"><span class="mono small"> </span> <span class="chip"> </span></div>'),IT=T('<span class="pill info"> </span>'),ST=T('<img alt="Laptop screen snapshot" style="width: 100%; border-radius: 8px; border: 1px solid var(--line);"/> <div class="row" style="margin-top: 8px;"><span class="muted small"> </span> <!> <span class="spacer"></span> <button class="mini ghost danger">Clear</button></div>',1),CT=T('<p class="err-text small" style="margin: 0;"> </p>'),kT=T('<p class="muted small" style="margin: 0;">Opt-in snapshot on demand. Click Capture Screen to request one.</p>'),TT=T('<p class="muted small">No DNS queries logged yet.</p>'),AT=T('<br/><span class="faint small"> </span>',1),NT=T('<div class="status-row"><span><span class="mono small"> </span> <!></span> <span><span class="dot"></span> </span></div>'),RT=T("<button> </button>"),xT=Ft('<rect rx="2" fill="var(--accent)"><title> </title></rect>'),PT=T('<p class="muted small" style="margin: 0;">No activity recorded in this window.</p>'),MT=T('<span class="mono faint small"> </span>'),DT=T('<div class="status-row"><span style="text-align: left;"><b> </b> <!> <br/> <span class="faint small"> </span></span> <span class="chip"> </span></div>'),OT=T('<div style="max-height: 360px; overflow: auto;"></div>'),LT=T('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Now on laptop</h2> <span class="spacer"></span> <span><span class="dot"></span> </span></div> <div class="card-body compact"><!></div></div> <div class="card col-4"><div class="card-head"><h2><!> This week</h2> <span class="spacer"></span> <span class="faint small"> </span></div> <div class="card-body compact"><div class="status-row"><span class="label">Total Time</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Tamper Events</span> <span class="value"> </span></div> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Hardening</h2> <!></div> <div class="card-body compact"><!></div></div> <!> <div><div class="card-head"><h2><!> Today by site</h2></div> <div class="card-body compact"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Screen snapshot</h2> <span class="spacer"></span> <button class="mini primary">Capture Screen</button></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> DNS Query Log</h2> <span class="count"> </span></div> <div class="card-body compact" style="max-height: 290px; overflow: auto;"><!></div></div> <div class="card col-12"><div class="card-head"><h2><!> History</h2> <span class="spacer"></span> <!></div> <div class="card-body"><div class="muted small" style="margin-bottom: 6px;"> </div> <svg viewBox="0 0 320 76" style="width: 100%; max-height: 92px; display: block; margin-bottom: 14px;"></svg> <!></div></div></div>');function FT(t,e){bn(e,!0);let n=Y("today"),s=Y(null),i=Y(null);tr(()=>{const M=h.diagnosticsSnapshot;if(!M){S(s,null),S(i,null);return}let W=!1;return aT(M).then(Q=>{W||(S(s,Q.imageBase64,!0),S(i,Q.error||(Q.encrypted?"Decrypted with X25519 E2EE":null),!0))}),()=>{W=!0}});let r=X(()=>R_(h.activity?.updatedAt,h.serverNow)),o=X(()=>!h.browser?.updatedAt||h.serverNow-h.browser.updatedAt>3e5),a=X(()=>{const M=h.browser?.domainsToday;return!M||typeof M!="object"?[]:Object.entries(M).map(([W,Q])=>({domain:rl(W)||W,ms:Number(Q)||0})).sort((W,Q)=>Q.ms-W.ms).slice(0,15)}),l=X(()=>_C(h.serverNow)),u=X(()=>h.history.filter(M=>M.startedAt>=c(l))),d=X(()=>c(u).reduce((M,W)=>M+Math.max(0,(W.endedAt||0)-W.startedAt),0)),f=X(()=>{const M={};for(const W of c(u)){const Q=W.appLabel||W.appKey||"?";M[Q]=(M[Q]||0)+Math.max(0,(W.endedAt||0)-W.startedAt)}return Object.entries(M).sort((W,Q)=>Q[1]-W[1]).slice(0,4)}),v=X(()=>h.tamperEvents.filter(M=>(M.createdAt||0)>=c(l)).length),g=X(()=>{const M=new Date(h.serverNow).setHours(0,0,0,0),W=c(n)==="today"?M:c(n)==="7d"?h.serverNow-7*864e5:h.serverNow-30*864e5;return h.history.filter(Q=>Q.startedAt>=W)}),w=X(()=>c(n)==="30d"?30:7),x=X(()=>{const M=new Date(h.serverNow);M.setHours(0,0,0,0);const W=[];for(let Q=c(w)-1;Q>=0;Q--){const ie=M.getTime()-Q*864e5,Re=ie+864e5,Oe=Math.round(h.history.filter(Ne=>Ne.startedAt>=ie&&Ne.startedAt<Re).reduce((Ne,He)=>Ne+Math.max(0,(He.endedAt||0)-He.startedAt),0)/6e4);W.push({label:new Date(ie).toLocaleDateString(void 0,{month:"numeric",day:"numeric"}),mins:Oe})}return W}),I=X(()=>Math.max(1,...c(x).map(M=>M.mins)));async function A(){const M=h.activeDeviceId,W=h.user?.uid;!M||!W||await h.runBusy("captureSnapshot",async()=>{await xi(M,W,"captureSnapshot"),h.toast("Screen capture requested.","ok")})}async function N(){const M=h.activeDeviceId;M&&await h.runBusy("clearSnapshot",async()=>{await UC(M),h.toast("Snapshot cleared.","ok")})}function F(){const M=h.browser?.tabs||[];if(!M.length){h.toast("No open tabs reported.");return}const W=M.map((Q,ie)=>`${ie+1}. ${Q.title||"(untitled)"}${Q.url?`
   ${Q.url}`:""}`).join(`

`);h.showHtmlInfo(`Open browser tabs (${M.length})`,W)}var H=LT(),E=_(H),O=_(E),ne=_(O),b=_(ne);Ie(b,{name:"clock",size:16});var R=p(ne,4);let V;var Z=p(_(R),1,!0),re=p(O,2),K=_(re);{var B=M=>{var W=lT();y(M,W)},G=M=>{var W=uT(),Q=mt(W),ie=p(_(Q),2),Re=D(ie,!0),Oe=p(Q,2);{var Ne=Mt=>{var Et=cT();y(Mt,Et)};J(Oe,Mt=>{h.activity.overlayState==="locked"&&Mt(Ne)})}var He=p(Oe,2),Le=p(_(He),2),Fe=D(Le,!0),vt=p(He,2),Yt=p(_(vt),2),tn=D(Yt,!0);q((Mt,Et)=>{C(Re,h.activity.appLabel),C(Fe,Mt),C(tn,Et)},[()=>h.activity.appStartedAt?fs(Math.max(0,h.serverNow-h.activity.appStartedAt)):"—",()=>Oa(h.activity.updatedAt,h.serverNow)||"—"]),y(M,W)};J(K,M=>{h.activity?.appLabel?M(G,-1):M(B)})}var ae=p(E,2),ee=_(ae),oe=_(ee),Se=_(oe);Ie(Se,{name:"activity",size:16});var te=p(oe,4),Ee=D(te),Ce=p(ee,2),ke=_(Ce),pe=p(_(ke),2),L=D(pe,!0),$=p(ke,2),de=p(_($),2),Ae=D(de,!0),Te=p($,2);We(Te,17,()=>c(f),mn,(M,W)=>{let Q=bi(()=>jr(c(W),2)),ie=()=>c(Q)[0],Re=()=>c(Q)[1];var Oe=dT(),Ne=_(Oe),He=D(Ne,!0),Le=p(Ne,2),Fe=D(Le,!0);q(vt=>{C(He,ie()),C(Fe,vt)},[()=>fs(Re())]),y(M,Oe)});var Qe=p(ae,2),et=_(Qe),je=_(et),ht=_(je);Ie(ht,{name:"shield",size:16});var wt=p(je,2);{var bt=M=>{var W=hT(),Q=p(mt(W),2);let ie;var Re=D(Q);q(()=>{ie=De(Q,1,"pill",null,ie,{on:h.diagnosticsHardening.score>=80,warn:h.diagnosticsHardening.score>=50&&h.diagnosticsHardening.score<80,bad:h.diagnosticsHardening.score<50}),C(Re,`${h.diagnosticsHardening.score??""} / 100`)}),y(M,W)};J(wt,M=>{h.diagnosticsHardening?.score!=null&&M(bt)})}var Ct=p(et,2),Zt=_(Ct);{var Vt=M=>{var W=fT();y(M,W)},ge=M=>{const W=X(()=>h.diagnosticsHardening);var Q=mT(),ie=mt(Q);We(ie,17,()=>[["BitLocker",c(W).bitlocker],["Secure Boot",c(W).secureBoot],["UAC",c(W).uacEnabled],["Standard Account",c(W).standardAccount]],mn,(Le,Fe)=>{let vt=bi(()=>jr(c(Fe),2)),Yt=()=>c(vt)[0],tn=()=>c(vt)[1];var Mt=pT(),Et=_(Mt),_n=D(Et,!0),Ln=p(Et,2);let Ps;var Ms=p(_(Ln),1,!0);q(()=>{C(_n,Yt()),Ps=De(Ln,1,"pill",null,Ps,{on:tn()===!0,warn:tn()===!1}),C(Ms,tn()===!0?"Enabled":tn()===!1?"Off":"—")}),y(Le,Mt)});var Re=p(ie,2),Oe=p(_(Re),2);{var Ne=Le=>{var Fe=vT(),vt=D(Fe,!0);q(Yt=>C(vt,Yt),[()=>c(W).vpnAdapters.join(", ")]),y(Le,Fe)},He=Le=>{var Fe=_T();y(Le,Fe)};J(Oe,Le=>{c(W).vpnAdapters.length>0?Le(Ne):Le(He,-1)})}y(M,Q)};J(Zt,M=>{h.diagnosticsHardening?M(ge,-1):M(Vt)})}var ze=p(Qe,2);{var Ut=M=>{var W=wT(),Q=_(W),ie=_(Q),Re=_(ie);Ie(Re,{name:"globe",size:16});var Oe=p(ie,2),Ne=D(Oe,!0),He=p(Oe,2);let Le;var Fe=p(_(He),1,!0),vt=p(He,4);{var Yt=us=>{var di=gT();z("click",di,F),y(us,di)};J(vt,us=>{(h.browser.tabs?.length??0)>0&&us(Yt)})}var tn=p(Q,2),Mt=_(tn),Et=p(_(Mt),2),_n=D(Et,!0),Ln=p(Mt,2),Ps=p(_(Ln),2),Ms=D(Ps,!0),Ro=p(Ln,2);{var ol=us=>{var di=yT(),xo=p(_(di),2),Po=D(xo,!0);q(()=>C(Po,h.browser.activeUrl)),y(us,di)};J(Ro,us=>{h.browser.activeUrl&&us(ol)})}q(()=>{C(Ne,h.browser.tabCount??h.browser.tabs?.length??0),Le=De(He,1,"pill",null,Le,{on:!c(o),warn:c(o)}),C(Fe,c(o)?"stale":"live"),C(_n,h.browser.label||h.browser.browser||"—"),C(Ms,h.browser.activeTab||"—")}),y(M,W)};J(ze,M=>{h.browser&&M(Ut)})}var Bt=p(ze,2);let jt;var zt=_(Bt),it=_(zt),ft=_(it);Ie(ft,{name:"globe",size:16});var xt=p(zt,2),In=_(xt);{var Je=M=>{var W=bT();y(M,W)},he=M=>{var W=es(),Q=mt(W);We(Q,17,()=>c(a),ie=>ie.domain,(ie,Re)=>{var Oe=ET(),Ne=_(Oe),He=D(Ne,!0),Le=p(Ne,2),Fe=D(Le,!0);q(vt=>{C(He,c(Re).domain),C(Fe,vt)},[()=>fs(c(Re).ms)]),y(ie,Oe)}),y(M,W)};J(In,M=>{c(a).length===0?M(Je):M(he,-1)})}var tt=p(Bt,2),me=_(tt),nt=_(me),kt=_(nt);Ie(kt,{name:"devices",size:16});var qt=p(nt,4),Gt=p(me,2),un=_(Gt);{var Kt=M=>{var W=ST(),Q=mt(W),ie=p(Q,2),Re=_(ie),Oe=D(Re,!0),Ne=p(Re,2);{var He=Fe=>{var vt=IT(),Yt=D(vt,!0);q(()=>C(Yt,c(i))),y(Fe,vt)};J(Ne,Fe=>{c(i)&&Fe(He)})}var Le=p(Ne,4);q(Fe=>{Tn(Q,"src",`data:image/jpeg;base64,${c(s)??""}`),C(Oe,Fe)},[()=>h.diagnosticsSnapshot?.capturedAt?`Captured ${Oa(h.diagnosticsSnapshot.capturedAt,h.serverNow)}`:""]),z("click",Le,N),y(M,W)},dn=M=>{var W=CT(),Q=D(W,!0);q(()=>C(Q,c(i))),y(M,W)},ln=M=>{var W=kT();y(M,W)};J(un,M=>{c(s)?M(Kt):c(i)?M(dn,1):M(ln,-1)})}var hn=p(tt,2),lt=_(hn),en=_(lt),fn=_(en);Ie(fn,{name:"globe",size:16});var Kn=p(en,2),pn=D(Kn,!0),Mn=p(lt,2),ks=_(Mn);{var Yn=M=>{var W=TT();y(M,W)},Ts=M=>{var W=es(),Q=mt(W);We(Q,17,()=>h.diagnosticsDnsQueries,ie=>ie.id,(ie,Re)=>{var Oe=NT(),Ne=_(Oe),He=_(Ne),Le=D(He,!0),Fe=p(He,2);{var vt=Et=>{var _n=AT(),Ln=p(mt(_n)),Ps=D(Ln,!0);q(Ms=>C(Ps,Ms),[()=>new Date(c(Re).timestamp).toLocaleTimeString()]),y(Et,_n)};J(Fe,Et=>{c(Re).timestamp&&Et(vt)})}var Yt=p(Ne,2);let tn;var Mt=p(_(Yt),1,!0);q(()=>{C(Le,c(Re).domain),tn=De(Yt,1,"pill",null,tn,{bad:c(Re).blocked,on:!c(Re).blocked}),C(Mt,c(Re).blocked?"Blocked":"Allowed")}),y(ie,Oe)}),y(M,W)};J(ks,M=>{h.diagnosticsDnsQueries.length===0?M(Yn):M(Ts,-1)})}var As=p(hn,2),Sn=_(As),Dn=_(Sn),Ns=_(Dn);Ie(Ns,{name:"activity",size:16});var ui=p(Dn,4);We(ui,16,()=>["today","7d","30d"],mn,(M,W)=>{var Q=RT();let ie;var Re=D(Q,!0);q(Oe=>{ie=De(Q,1,"mini",null,ie,{primary:c(n)===W,ghost:c(n)!==W}),C(Re,Oe)},[()=>W==="today"?"Today":W.toUpperCase()]),z("click",Q,()=>S(n,W,!0)),y(M,Q)});var Rs=p(Sn,2),cs=_(Rs),xs=D(cs),pt=p(cs,2);We(pt,21,()=>c(x),mn,(M,W,Q)=>{const ie=X(()=>Math.floor(310/c(w))),Re=X(()=>Math.max(1,Math.floor(c(ie)*.2))),Oe=X(()=>Math.max(2,Math.round(c(W).mins/c(I)*54)));var Ne=xT(),He=_(Ne),Le=D(He);q(Fe=>{Tn(Ne,"x",5+Q*c(ie)),Tn(Ne,"y",58-c(Oe)),Tn(Ne,"width",Fe),Tn(Ne,"height",c(Oe)),C(Le,`${c(W).label??""}: ${c(W).mins??""} min`)},[()=>Math.max(2,c(ie)-c(Re))]),y(M,Ne)});var Pt=p(pt,2);{var vn=M=>{var W=PT();y(M,W)},On=M=>{var W=OT();We(W,21,()=>c(g).slice(0,100),Q=>Q.id,(Q,ie)=>{var Re=DT(),Oe=_(Re),Ne=_(Oe),He=D(Ne,!0),Le=p(Ne,2);{var Fe=Et=>{var _n=MT(),Ln=D(_n,!0);q(()=>C(Ln,c(ie).url)),y(Et,_n)};J(Le,Et=>{c(ie).url&&Et(Fe)})}var vt=p(Le,4),Yt=D(vt,!0),tn=p(Oe,2),Mt=D(tn,!0);q((Et,_n)=>{C(He,c(ie).title||c(ie).appLabel||c(ie).appKey||"(activity)"),C(Yt,Et),C(Mt,_n)},[()=>c(ie).startedAt?new Date(c(ie).startedAt).toLocaleString():"",()=>fs(Math.max(0,(c(ie).endedAt||0)-c(ie).startedAt))]),y(Q,Re)}),y(M,W)};J(Pt,M=>{c(g).length===0?M(vn):M(On,-1)})}q((M,W)=>{V=De(R,1,"pill",null,V,{on:c(r)==="live",warn:c(r)==="delayed"}),C(Z,c(r)),C(Ee,`since ${M??""}`),C(L,W),C(Ae,c(v)),jt=De(Bt,1,"card",null,jt,{"col-6":!!h.browser,"col-12":!h.browser}),qt.disabled=!!h.busyAction,C(pn,h.diagnosticsDnsQueries.length),C(xs,`Daily screen time (${c(w)??""}d)`)},[()=>new Date(c(l)).toLocaleDateString(),()=>fs(c(d))]),z("click",qt,A),y(t,H),En()}Gn(["click"]);var UT=T('<p class="muted small" style="margin: 0;">No pending unlock requests.</p>'),BT=T('<div class="small" style="font-style: italic; margin-top: 4px;"> </div>'),WT=T('<div><div class="row" style="align-items: flex-start;"><span class="app-tile"> </span> <div><b> </b> <div class="muted small"> <!></div> <!></div></div> <div class="row" style="margin-top: 10px;"><button class="mini">One visit</button> <button class="mini">15 min</button> <button class="mini">30 min</button> <button class="mini ghost danger">Deny</button></div></div>'),$T=T('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span></div>'),HT=T('<div class="faint small" style="margin: 12px 0 4px;">Recent messages</div> <!>',1),VT=T('<p class="muted small" style="margin: 0;">No tamper or protection events reported.</p>'),jT=T('<div><div class="row" style="margin-bottom: 4px;"><span> </span> <span class="faint small"> </span></div> <div class="small"> </div></div>'),zT=T('<div class="overview-grid"><div class="card col-6"><div class="card-head"><h2><!> Pending unlock requests</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Message to laptop</h2></div> <div class="card-body"><div class="row"><input maxlength="500" placeholder="Shown as a toast on the laptop screen…" style="flex: 1;"/> <button class="primary">Send</button></div> <!></div></div> <div class="card col-12"><div class="card-head"><h2><!> Protection &amp; tamper events</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div></div>');function qT(t,e){bn(e,!0);let n=Y("");async function s(te,Ee){const Ce=h.activeDeviceId,ke=h.user?.uid;!Ce||!ke||await h.runBusy("unlock",async()=>{await xC(Ce,ke,te,Ee),h.toast("Unlock response sent.","ok")})}async function i(){const te=h.activeDeviceId,Ee=h.user?.uid;if(!te||!Ee)return;const Ce=c(n).trim();Ce&&await h.runBusy("sendMessage",async()=>{await MC(te,Ee,Ce),h.rememberMessage(te,Ce),S(n,""),h.toast("Message sent to laptop.","ok")})}var r=zT(),o=_(r),a=_(o),l=_(a),u=_(l);Ie(u,{name:"apps",size:16});var d=p(l,2),f=D(d,!0),v=p(a,2),g=_(v);{var w=te=>{var Ee=UT();y(te,Ee)},x=te=>{var Ee=es(),Ce=mt(Ee);We(Ce,17,()=>h.pendingUnlocks,ke=>ke.requestId,(ke,pe)=>{const L=X(()=>!!(c(pe).expiresAt&&c(pe).expiresAt-h.serverNow<12e4));var $=WT();let de;var Ae=_($),Te=_(Ae),Qe=D(Te,!0),et=p(Te,2),je=_(et),ht=D(je,!0),wt=p(je,2),bt=_(wt),Ct=p(bt);{var Zt=it=>{var ft=oy();q(xt=>C(ft,`· expires in ${xt??""}`),[()=>fs(Math.max(0,c(pe).expiresAt-h.serverNow))]),y(it,ft)};J(Ct,it=>{c(pe).expiresAt&&it(Zt)})}var Vt=p(wt,2);{var ge=it=>{var ft=BT(),xt=D(ft);q(()=>C(xt,`Note: ${c(pe).note??""}`)),y(it,ft)};J(Vt,it=>{c(pe).note&&it(ge)})}var ze=p(Ae,2),Ut=_(ze),Bt=p(Ut,2),jt=p(Bt,2),zt=p(jt,2);q((it,ft)=>{de=De($,1,"reqrow",null,de,{critical:c(L)}),C(Qe,it),C(ht,c(pe).label||c(pe).packageName),C(bt,`${(c(pe).reason||"")??""} · requested ${ft??""} `)},[()=>(c(pe).label||"?").charAt(0).toUpperCase(),()=>Oa(c(pe).createdAt,h.serverNow)]),z("click",Ut,()=>s(c(pe).requestId,"approveOneVisit")),z("click",Bt,()=>s(c(pe).requestId,"approve15")),z("click",jt,()=>s(c(pe).requestId,"approve30")),z("click",zt,()=>s(c(pe).requestId,"deny")),y(ke,$)}),y(te,Ee)};J(g,te=>{h.pendingUnlocks.length===0?te(w):te(x,-1)})}var I=p(o,2),A=_(I),N=_(A),F=_(N);Ie(F,{name:"devices",size:16});var H=p(A,2),E=_(H),O=_(E),ne=p(O,2),b=p(E,2);{var R=te=>{var Ee=HT(),Ce=p(mt(Ee),2);We(Ce,17,()=>h.recentMessages,mn,(ke,pe)=>{var L=$T(),$=_(L),de=D($,!0);q(()=>C(de,c(pe))),y(ke,L)}),y(te,Ee)};J(b,te=>{h.recentMessages.length>0&&te(R)})}var V=p(I,2),Z=_(V),re=_(Z),K=_(re);Ie(K,{name:"warning",size:16});var B=p(re,2),G=D(B,!0),ae=p(Z,2),ee=_(ae);{var oe=te=>{var Ee=VT();y(te,Ee)},Se=te=>{var Ee=es(),Ce=mt(Ee);We(Ce,17,()=>h.tamperEvents,ke=>ke.id,(ke,pe)=>{const L=X(()=>/disabled|risky|killed|tamper/i.test(c(pe).type));var $=jT();let de;var Ae=_($),Te=_(Ae);let Qe;var et=D(Te,!0),je=p(Te,2),ht=D(je,!0),wt=p(Ae,2),bt=D(wt,!0);q(Ct=>{de=De($,1,"reqrow",null,de,{critical:c(L)}),Qe=De(Te,1,"pill",null,Qe,{bad:c(L),warn:!c(L)}),C(et,c(pe).type),C(ht,Ct),C(bt,c(pe).message||"")},[()=>c(pe).createdAt?new Date(c(pe).createdAt).toLocaleString():""]),y(ke,$)}),y(te,Ee)};J(ee,te=>{h.tamperEvents.length===0?te(oe):te(Se,-1)})}q(te=>{C(f,h.pendingUnlocks.length),ne.disabled=te,C(G,h.tamperEvents.length)},[()=>!!h.busyAction||!c(n).trim()]),z("keydown",O,te=>te.key==="Enter"&&i()),Ge(O,()=>c(n),te=>S(n,te)),z("click",ne,i),y(t,r),En()}Gn(["click","keydown"]);var GT=T('<span class="badge svelte-146pixd"> </span>'),KT=T('<button role="tab"><!> <!></button>'),YT=T('<div class="status-row"><span class="label">Latency</span> <span class="chip"> </span></div>'),QT=T('<div class="status-row"><span class="label">Last Applied</span> <span class="small"> </span></div>'),JT=T('<div style="margin-top: 10px;"><button class="danger mini">Repair synchronized control</button></div>'),XT=T('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Synchronization</h2> <span class="spacer"></span> <button class="mini">Write test</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Status</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Connection</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">WebSocket</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Protocol</span> <span class="value mono small"> </span></div> <!> <!> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Device status</h2> <span class="spacer"></span> <button class="mini">Open setup</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Online</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Agent Version</span> <span class="chip"> </span></div> <div class="status-row"><span class="label">Enforcement</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Health</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Active Mode</span> <span class="value"> </span></div></div></div> <div class="card col-4"><div class="card-head"><h2><!> Protection health</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Parent PIN</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Safe Mode</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Allowlist</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Foreground</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Pending Unlocks</span> <span class="count"> </span></div></div></div> <div class="col-12"><!></div></div>'),ZT=T('<!> <div class="tab-bar" role="tablist" aria-label="Device console sections"></div> <!>',1);function eA(t,e){bn(e,!0);let n=Y("overview"),s=X(()=>nC[h.syncState]||"Synchronized"),i=X(()=>h.syncState==="APPLIED"||h.syncState==="IDLE"&&h.syncFreshness==="live"?"on":h.syncState==="FAILED"||h.syncState==="TV_UPDATE_REQUIRED"?"bad":"warn");async function r(){const N=h.activeDeviceId,F=h.user?.uid;!N||!F||!await h.askConfirm("Repair synchronized control?","Rebuilds control/v2 from the legacy policy nodes.","Repair",!0)||await h.runBusy("repairControl",async()=>{const E=await BC(N,F);E.ok?(h.noteWritten(E.revisionId),h.toast("Control repaired from legacy nodes.","ok")):h.toast(E.error||"Repair failed.","err")})}async function o(){const N=h.activeDeviceId,F=h.user?.uid;!N||!F||await h.runBusy("writeTest",async()=>{const H=await ur(N,F,{},"migration","writeTest");H.ok?(h.noteWritten(H.revisionId),h.toast(`Write test sent (${H.revisionId?.slice(0,8)}…) — waiting for laptop…`,"ok")):h.toast(H.error||"Write test failed.","err")})}async function a(){const N=h.activeDeviceId,F=h.user?.uid;!N||!F||await h.runBusy("openSetup",async()=>{await xi(N,F,"openSetup"),h.toast("Setup request sent to laptop.","ok")})}var l=ZT(),u=mt(l);yk(u,{});var d=p(u,2);We(d,20,()=>[["overview","Overview","devices"],["apps","Apps","apps"],["modes","Modes","modes"],["rules","Rules","rules"],["activity","Activity","activity"],["events","Events","warning"]],mn,(N,F)=>{let H=bi(()=>jr(F,3)),E=()=>c(H)[0],O=()=>c(H)[1],ne=()=>c(H)[2];var b=KT();let R;var V=_(b);Ie(V,{get name(){return ne()},size:15});var Z=p(V),re=p(Z);{var K=B=>{var G=GT(),ae=D(G,!0);q(()=>C(ae,h.pendingUnlocks.length)),y(B,G)};J(re,B=>{E()==="events"&&h.pendingUnlocks.length>0&&B(K)})}q(()=>{Tn(b,"aria-selected",c(n)===E()),R=De(b,1,"tab-btn",null,R,{active:c(n)===E()}),C(Z,` ${O()??""} `)}),z("click",b,()=>S(n,E(),!0)),y(N,b)});var f=p(d,2);{var v=N=>{var F=XT(),H=_(F),E=_(H),O=_(E),ne=_(O);Ie(ne,{name:"sync",size:16});var b=p(O,4),R=p(E,2),V=_(R),Z=p(_(V),2);let re;var K=p(_(Z),1,!0),B=p(V,2),G=p(_(B),2);let ae;var ee=p(_(G),1,!0),oe=p(B,2),Se=p(_(oe),2);let te;var Ee=p(_(Se),1,!0),Ce=p(oe,2),ke=p(_(Ce),2),pe=D(ke,!0),L=p(Ce,2);{var $=pt=>{var Pt=YT(),vn=p(_(Pt),2),On=D(vn);q(()=>C(On,`${h.syncRuntime.pipelineLatencyMs??""} ms`)),y(pt,Pt)};J(L,pt=>{h.syncRuntime?.pipelineLatencyMs!=null&&pt($)})}var de=p(L,2);{var Ae=pt=>{var Pt=QT(),vn=p(_(Pt),2),On=D(vn,!0);q(M=>C(On,M),[()=>new Date(h.syncApplied.appliedAt).toLocaleTimeString()]),y(pt,Pt)};J(de,pt=>{h.syncApplied?.appliedAt&&pt(Ae)})}var Te=p(de,2);{var Qe=pt=>{var Pt=JT(),vn=D(Pt);z("click",vn,r),y(pt,Pt)};J(Te,pt=>{h.availability==="invalid"&&pt(Qe)})}var et=p(H,2),je=_(et),ht=_(je),wt=_(ht);Ie(wt,{name:"devices",size:16});var bt=p(ht,4),Ct=p(je,2),Zt=_(Ct),Vt=p(_(Zt),2);let ge;var ze=p(_(Vt),1,!0),Ut=p(Zt,2),Bt=p(_(Ut),2),jt=D(Bt,!0),zt=p(Ut,2),it=p(_(zt),2),ft=D(it,!0),xt=p(zt,2),In=p(_(xt),2);let Je;var he=p(_(In)),tt=p(xt,2),me=p(_(tt),2),nt=D(me,!0),kt=p(et,2),qt=_(kt),Gt=_(qt),un=_(Gt);Ie(un,{name:"shield",size:16});var Kt=p(qt,2),dn=_(Kt),ln=p(_(dn),2);let hn;var lt=p(_(ln),1,!0),en=p(dn,2),fn=p(_(en),2);let Kn;var pn=p(_(fn)),Mn=p(en,2),ks=p(_(Mn),2);let Yn;var Ts=p(_(ks),1,!0),As=p(Mn,2),Sn=p(_(As),2),Dn=D(Sn,!0),Ns=p(As,2),ui=p(_(Ns),2),Rs=D(ui,!0),cs=p(kt,2),xs=_(cs);nf(xs,{}),q((pt,Pt,vn)=>{b.disabled=!!h.busyAction,re=De(Z,1,"pill",null,re,{on:c(i)==="on",warn:c(i)==="warn",bad:c(i)==="bad"}),C(K,c(s)),ae=De(G,1,"pill",null,ae,{on:h.syncFreshness==="live",warn:h.syncFreshness==="delayed"}),C(ee,h.syncFreshness),te=De(Se,1,"pill",null,te,{on:h.connected,bad:!h.connected}),C(Ee,h.connected?"Live":"Disconnected"),C(pe,h.protocolVersion>=xe.SYNC_PROTOCOL_VERSION?"V2":`v${h.protocolVersion||0}`),bt.disabled=!!h.busyAction,ge=De(Vt,1,"pill",null,ge,{on:!!h.activeSummary?.online}),C(ze,h.activeSummary?.online?"Online":"Offline"),C(jt,h.appVersion?`v${h.appVersion}`:"—"),C(ft,h.activeSummary?.enforcementMode||"—"),Je=De(In,1,"pill",null,Je,{on:h.activeSummary?.protectionHealthy===!0,warn:h.activeSummary?.protectionHealthy===!1}),C(he,` ${h.activeSummary?.protectionHealthy===!0?"Healthy":h.activeSummary?.protectionHealthy===!1?"Needs setup":"—"}`),C(nt,h.modesInfo.activeName||"Normal policy"),hn=De(ln,1,"pill",null,hn,{on:pt,warn:!h.snapshot?.pin}),C(lt,h.snapshot?.pin?"Configured":"Missing"),Kn=De(fn,1,"pill",null,Kn,{warn:Pt,on:!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow)}),C(pn,` ${h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow?"Paused":"Off"}`),Yn=De(ks,1,"pill",null,Yn,{info:vn}),C(Ts,h.snapshot?.allowlist?.enabled?"On":"Off"),C(Dn,h.security?.lastForegroundPackage||"—"),C(Rs,h.pendingUnlocks.length)},[()=>!!h.snapshot?.pin,()=>!!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow),()=>!!h.snapshot?.allowlist?.enabled]),z("click",b,o),z("click",bt,a),y(N,F)},g=N=>{nf(N,{})},w=N=>{Lk(N,{})},x=N=>{oT(N,{})},I=N=>{FT(N,{})},A=N=>{qT(N,{})};J(f,N=>{c(n)==="overview"?N(v):c(n)==="apps"?N(g,1):c(n)==="modes"?N(w,2):c(n)==="rules"?N(x,3):c(n)==="activity"?N(I,4):c(n)==="events"&&N(A,5)})}y(t,l),En()}Gn(["click"]);var tA=T('<p class="muted small" style="margin: 0 0 14px; white-space: pre-wrap;"> </p>'),nA=T('<label for="gp-modal-input"> </label>'),sA=T('<div class="field"><!> <input id="gp-modal-input"/></div>'),iA=T('<p class="err-text small" style="margin: -6px 0 12px;" role="alert"> </p>'),rA=T('<button class="ghost"> </button>'),oA=T('<div class="backdrop svelte-1bxxaoh" role="dialog" aria-modal="true" aria-labelledby="gp-modal-title"><div class="box svelte-1bxxaoh"><h3 id="gp-modal-title" class="svelte-1bxxaoh"> </h3> <!> <!> <!> <div class="row" style="justify-content: flex-end;"><!> <button> </button></div></div></div>');function aA(t,e){bn(e,!0);let n=Y(""),s=Y("");tr(()=>{h.modal&&(S(n,h.modal.initialValue??"",!0),S(s,""))});function i(){const d=h.modal;if(d)if(d.input){if(d.validate){const f=d.validate(c(n));if(f){S(s,f,!0);return}}d.resolve(c(n))}else d.resolve(!0)}function r(){h.modal?.resolve(null)}function o(d){d.key==="Escape"&&h.modal&&r()}var a=es();hp("keydown",jl,o);var l=mt(a);{var u=d=>{var f=oA(),v=_(f),g=_(v),w=D(g,!0),x=p(g,2);{var I=V=>{var Z=tA(),re=D(Z,!0);q(()=>C(re,h.modal.body)),y(V,Z)};J(x,V=>{h.modal.body&&V(I)})}var A=p(x,2);{var N=V=>{var Z=sA(),re=_(Z);{var K=G=>{var ae=nA(),ee=D(ae,!0);q(()=>C(ee,h.modal.inputLabel)),y(G,ae)};J(re,G=>{h.modal.inputLabel&&G(K)})}var B=p(re,2);z("keydown",B,G=>G.key==="Enter"&&i()),Ge(B,()=>c(n),G=>S(n,G)),y(V,Z)};J(A,V=>{h.modal.input&&V(N)})}var F=p(A,2);{var H=V=>{var Z=iA(),re=D(Z,!0);q(()=>C(re,c(s))),y(V,Z)};J(F,V=>{c(s)&&V(H)})}var E=p(F,2),O=_(E);{var ne=V=>{var Z=rA(),re=D(Z,!0);q(()=>C(re,h.modal.cancelLabel||"Cancel")),z("click",Z,r),y(V,Z)};J(O,V=>{h.modal.hideCancel||V(ne)})}var b=p(O,2),R=D(b,!0);q(()=>{C(w,h.modal.title),De(b,1,py(h.modal.danger?"danger":"primary")),C(R,h.modal.okLabel||"OK")}),z("click",b,i),y(d,f)};J(l,d=>{h.modal&&d(u)})}y(t,a),En()}Gn(["keydown","click"]);var lA=T("<div> </div>"),cA=T('<div class="toast-stack svelte-1ig2a9j" aria-live="polite"></div>');function uA(t,e){bn(e,!1),$c();var n=es(),s=mt(n);{var i=r=>{var o=cA();We(o,5,()=>h.toasts,a=>a.id,(a,l)=>{var u=lA();let d;var f=D(u,!0);q(()=>{d=De(u,1,"toast svelte-1ig2a9j",null,d,{ok:c(l).tone==="ok",err:c(l).tone==="err"}),C(f,c(l).message)}),y(a,u)}),y(r,o)};J(s,r=>{h.toasts.length>0&&r(i)})}y(t,n),En()}var dA=T('<span class="mono"> </span>'),hA=T('<span class="muted small" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"> <!></span>'),fA=T('<span title="Firebase Realtime Database WebSocket status"><span class="dot"></span> </span>'),pA=T('<button class="ghost mini"><!> Devices</button>'),vA=T('<button class="ghost mini"><!> Sign out</button>'),_A=T('<div style="text-align: center; padding: 80px 20px;"><p class="muted">Connecting to GuardPulse…</p></div>'),mA=T('<header class="topbar"><span class="brand"><img src="/icon.svg" alt="" width="28" height="28" style="border-radius: 6px;"/> GuardPulse</span> <!> <span class="spacer"></span> <!> <!> <!></header> <main class="main-container"><!></main> <!> <!>',1);function gA(t,e){bn(e,!1),vp(()=>{h.start()}),_p(()=>{h.destroy()});async function n(){await h.askConfirm("Sign out?","You will need to sign in again to control your devices.","Sign out")&&await h.signOut()}$c();var s=mA(),i=mt(s),r=p(_(i),2);{var o=E=>{var O=hA(),ne=_(O),b=p(ne);{var R=V=>{var Z=dA(),re=D(Z);q(()=>C(re,`(v${h.appVersion??""})`)),y(V,Z)};J(b,V=>{h.appVersion&&V(R)})}q(()=>C(ne,`· ${(h.activeSummary?.label||h.activeDeviceId)??""} `)),y(E,O)};J(r,E=>{h.activeDeviceId&&E(o)})}var a=p(r,4);{var l=E=>{var O=fA();let ne;var b=p(_(O),1,!0);q(()=>{ne=De(O,1,"pill",null,ne,{on:h.connected,bad:!h.connected}),C(b,h.connected?"live":"offline")}),y(E,O)};J(a,E=>{h.user&&E(l)})}var u=p(a,2);{var d=E=>{var O=pA(),ne=_(O);Ie(ne,{name:"back",size:14}),z("click",O,()=>h.selectDevice(null)),y(E,O)};J(u,E=>{h.activeDeviceId&&E(d)})}var f=p(u,2);{var v=E=>{var O=vA(),ne=_(O);Ie(ne,{name:"logout",size:14}),z("click",O,n),y(E,O)};J(f,E=>{h.user&&E(v)})}var g=p(i,2),w=_(g);{var x=E=>{var O=_A();y(E,O)},I=E=>{wC(E,{})},A=E=>{pk(E,{})},N=E=>{eA(E,{})};J(w,E=>{h.authReady?h.user?h.activeDeviceId?E(N,-1):E(A,2):E(I,1):E(x)})}var F=p(g,2);aA(F,{});var H=p(F,2);uA(H,{}),y(t,s),En()}Gn(["click"]);const D_=document.getElementById("app");if(!D_)throw new Error("Root #app element not found");cy(gA,{target:D_});
