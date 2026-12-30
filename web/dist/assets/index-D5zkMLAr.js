(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const Sf=!1;var Wi=Array.isArray,qm=Array.prototype.indexOf,_r=Array.prototype.includes,jo=Array.from,kf=Object.defineProperty,ms=Object.getOwnPropertyDescriptor,Cf=Object.getOwnPropertyDescriptors,Vd=Object.prototype,Gm=Array.prototype,Uc=Object.getPrototypeOf,Ql=Object.isExtensible,Ym=Object.prototype.hasOwnProperty;const Qm=()=>{};function Jm(t){return t()}function Jl(t){for(var e=0;e<t.length;e++)t[e]()}function Xm(){var t,e,n=new Promise((s,i)=>{t=s,e=i});return{promise:n,resolve:t,reject:e}}function Xr(t,e){if(Array.isArray(t))return t;if(e===void 0)return Array.from(t);if(!(Symbol.iterator in Object(t))){const s=Math.min(e,t.length);return Array.from({length:s},(i,r)=>t[r])}const n=[];for(const s of t)if(n.push(s),n.length===e)break;return n}const ze=2,Ai=4,Zm=1<<24,Vn=16,In=32,bn=64,Tf=128,oo=256,En=512,lt=2048,sn=4096,Yt=8192,Pt=16384,ri=32768,lo=1<<25,ir=65536,Xl=1<<17,ga=1<<19,Ct=1<<28,eg=1<<20,Zr=1<<21,rr=1<<22,Rn=1<<23,tg=1<<27,Pn=1<<26,Si=Symbol("$state"),Af=Symbol("component"),Nf=Symbol("attributes"),Zl=Symbol("class"),ng=Symbol("style"),ec=Symbol("text"),Ga=Symbol("form reset"),uN=Symbol("hmr anchor"),sg=1,ig=2,xf=4,rg=8,ag=16,Rf=1,Pf={},Gt=Symbol("uninitialized"),og="http://www.w3.org/1999/xhtml";function lg(t){console.warn("https://svelte.dev/e/derived_inert")}function cg(t){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function ug(t){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Mf(t){return t===this.v}function dg(t,e){return t!=t?e==e:t!==e||t!==null&&typeof t=="object"||typeof t=="function"}function Of(t){return!dg(t,this.v)}function Df(t){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function hg(t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function fg(t){throw new Error("https://svelte.dev/e/effect_in_teardown")}function pg(t){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function vg(t){throw new Error("https://svelte.dev/e/effect_orphan")}function _g(t){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Lf(t){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function mg(t){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function gg(t){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function yg(t){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function wg(t){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let ar=!1,ya=!1,bg=!1,Ff=!1;function Eg(){ya=!0}let Ei=[];function Uf(){var t=Ei;Ei=[],Jl(t)}function Bc(t){if(Ei.length===0&&!Wr){var e=Ei;queueMicrotask(()=>{e===Ei&&Uf()})}Ei.push(t)}function Ig(){for(;Ei.length>0;)Uf()}const Sg=-6145;function rn(t,e){t.f=t.f&Sg|e}function wa(t){(t.f&En)!==0||t.edges===null?rn(t,0):rn(t,sn)}let dt=null;function co(t){dt=t}function fn(t,e=!1,n){dt={p:dt,i:!1,c:null,e:null,s:t,x:null,r:Qe,l:ya&&!e?{s:null,u:null,$:[]}:null}}function pn(t){var e=dt,n=e.e;if(n!==null){e.e=null;for(var s of n)np(s)}return e.i=!0,dt=e.p,Bf(t)}function Bf(t={}){return kf(t,Af,{value:!0}),t}function ba(){return!ya||dt!==null&&dt.l===null}let Wf=null;function kg(t,e,n,s){var i=e.map(ba()?zo:Ni);{s(i);return}}function Cg(t){for(;t.merged!==null;)t=t.merged;return t}function zo(t){var e=ze|lt;return Qe!==null&&(Qe.f|=ga),{ctx:dt,deps:null,dv:null,edges:null,effects:null,equals:Mf,f:e,fn:t,reactions:null,mv:0,rv:0,v:Gt,wv:0,parent:Qe,ac:null}}function Y(t){const e=zo(t);return hp(e),e}function Ni(t){const e=zo(t);return e.equals=Of,e}function Tg(t){var e=t.effects;if(e!==null){t.effects=null;for(var n=0;n<e.length;n+=1)jn(e[n])}}function Wc(t){var e=Qe,n=t.parent;if(!cs&&n!==null&&t.v!==Gt&&(n.f&(Pt|Yt))!==0)return lg(),wa(t),t.v;oi(n);try{return Tg(t),wp(t)}finally{oi(e)}}function uo(t){var e=t;if(Jc(e)){var n=Mt?.records,s=n?.get(e),i=s===void 0?null:gp(e);if(s!==void 0&&ac(s.deps,s.dv,i)){if(Ri(i))return;n.delete(e),Ep(e,s)}else Wc(e)}}function Ag(t){if(t.effects!==null)for(const e of t.effects)(e.teardown||(e.f&tg)!==0)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Qm),Xc(e),Kc(e))}function $f(t){if(t.effects!==null)for(const e of t.effects)e.teardown&&e.fn!==null&&ia(e)}let xi=null,zi=null,st=null,Ba=null,Et=null;function tc(t){Et=t}function ho(t){var e=Et={reverted_values:new Map(Et?.reverted_values),derived_cache:null,parent:Et};for(const[n,s]of t??[])e.reverted_values.set(n,s);return e}function $c(t,e){for(var n=Et;n!==null;n=n.parent){var s=n.reverted_values;if(e!==void 0){var i=s.get(t);if(i===void 0||i.v===Or(t))continue;s.set(e,{v:e.v,wv:Qc(),e:!1,assigned:!1})}s.delete(t),n.derived_cache?.clear()}}let rs=null;function Or(t){return t.v}let Mt=null,nc=null;var Ng=new Set;let Wr=!1,$r=null,Ya=null;var jd=0,Qa=0;function Hc(){return++Qa}let xg=1,Sl=null,Rg=0;const sc=[],fo=[];function Pg(t){for(let e=fo.length-1;e>=0;e--)t.wv>=fo[e]&&sc[e].push(t)}class as{id=xg++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#n=null;#l=null;#e=null;#s=[];#i=null;#r=null;#t=[];#a=null;#o=null;is_fork=!1;merged=null;merge_requests=null;#k=!1;#u=!1;constructor(){zi===null?xi=zi=this:(zi.next=this,this.prev=zi),zi=this}#y(){return!1}#d(e){if(this.#a?.has(e))return!0;if(this.#o?.has(e))return!1;if((e.f&Ct)!==0)return!0;for(var n=this.folded.length-1;n>=0;n--){var s=this.folded[n];if(s.#a?.has(e))return!0;if(s.#o?.has(e))return!1}return!1}is_skipped(e){for(var n=e;n!==null;n=n.parent)if(this.#d(n))return!0;return!1}is_blocked_by(e,n=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#a??=new Set).add(e),this.#o?.delete(e)}unskip_effect(e){(this.#a?.delete(e)||!this.#o?.has(e)&&((e.f&Ct)!==0||ar))&&this.revalidate_branch(e),(this.#o??=new Set).add(e)}get has_skipped_branches(){return this.#a!==null&&this.#a.size>0}unskip_new_effect(e){(this.#o??=new Set).add(e)}revalidate_branch(e){for(var n=e.first;n!==null;n=n.next){var s=n.f;(s&(Pt|Yt))===0&&!this.#d(n)&&((s&(In|bn|Xl))===0&&n.fn!==null&&this.schedule(n,sn),this.revalidate_branch(n))}}#p(e){var n=[];for(const a of this.#t)if(!((a.f&(Pt|Yt))!==0||(a.f&(lt|sn))===0)){for(var s=a,i=!1;s.parent!==null;){s=s.parent;var r=s.f;if((r&(bn|In))!==0){if(s.wv===e){i=!0;break}s.wv=e}}i||n.push(s)}return this.#t=[],n}#h(){for(var e=this;e!==null;)e=e.#w()}#w(){if(st=Ba=this,this.#e!==null&&this.#s.length>0){for(const x of this.#s){var e=this.#e.get(x)??0;e<=1?this.#e.delete(x):this.#e.set(x,e-1)}this.#s.length=0}if(Et?.derived_cache?.clear(),this.started=!0,Sl=this.id,this.#r!==null){for(const[x,P]of this.#r)this.#g(x,P);this.#r.clear()}this.activate();for(var n=$r=[],s=[],i=Ya=[];this.#t.length>0;){jd++>1e3&&(this.#f(),Lg());var r=++Rg,a=this.#p(r);sc.push(a),fo.push(r);try{for(let x=0;x<a.length;x++){var o=a[x];(o.f&Pt)===0&&this.#_(o,n,s,r)}}catch(x){const P=this.#y();if(P)this.#c(s),this.#c(n),this.#c(this.#t),this.#c(i);else{for(const D of this.#t)rn(D,0);for(const D of i)rn(D,0)}this.#t=[];for(const D of a)Hf(D);throw P||this.discard(),x}finally{sc.pop(),fo.pop()}if(this.#t.length>0){for(const x of s)this.#t.push(x);for(const x of n)this.#t.push(x);s.length=0,n.length=0}}if(st=null,i.length>0){var c=as.ensure();for(const x of i)(x.f&(lt|sn))!==0&&c.schedule(x,sn)}if($r=null,Ya=null,this.merge_requests!==null&&this.merge_requests.size>0){const x=Array.from(this.merge_requests,Cg).filter(P=>P!==this&&P.linked&&!P.is_fork).sort((P,D)=>P.id-D.id);if(this.merge_requests.clear(),x.length>0){this.#c(s),this.#c(n);for(var u=this,d=x.length;d--;){var f=x[d];f!==u&&(f.#E(u),u=f)}return u}}const v=this.#b();if(v)return this.#c(s),this.#c(n),v.#E(this),v;this.#S(!0),this.#I(this.#n);var g=Wa,b=Ji;try{Wa=!0;var A=zd(s);zd(n,A)}finally{Wa=g,Ji=b}this.#i?.resolve();var E=st;if(!this.#e?.size&&(this.#t.length===0||E!==null)&&this.#f(),E!==null&&Et!==null)for(const[x,P]of Et.reverted_values)E.previous.get(x)?.wv!==P.wv&&Et.reverted_values.delete(x);return E}#v(e){}#_(e,n,s,i){e.wv=i-1;for(var r=e.first;r!==null;){var a=r.f,o=(a&(In|bn))!==0,c=o&&r.wv<i,u=c||(a&(Yt|Xl))!==0||this.#d(r);if(!u&&r.fn!==null){o?(a&bn)!==0&&(r.wv=i-1):(a&Ai)!==0?n.push(r):(a&eg)!==0?s.push(r):Jc(r)&&ia(r);var d=r.first;if(d!==null){r=d;continue}}for(;r!==null;){var f=r.next;if(f!==null){r=f;break}r=r.parent}}}#b(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#C(e))return e;return null}#C(e){for(const n of this.current.keys())if(e.current.has(n))return!0;return!1}#E(e){if(e.merge_requests!==null){for(const s of e.merge_requests)(this.merge_requests??=new Set).add(s);e.merge_requests.clear()}for(const[s,i]of e.current){if(!this.previous.has(s)){const r=e.previous.get(s);r&&this.previous.set(s,r)}this.current.set(s,i)}for(const[s,i]of e.records??[])(s.f&Vn)===0&&(this.records?.get(s),(this.records??=new Map).set(s,i),e.records?.delete(s));if(e.#s.length>0){for(const s of e.#s)this.#s.push(s);e.#s.length=0}if(e.#r!==null){for(const[s,i]of e.#r)this.#m(s,i);e.#r.clear()}const n=()=>e.discard();this.oncommit(n),this.ondiscard(n),e.merged=this,e.#f()}#m(e,n){(n===lt||this.#r?.get(e)!==lt)&&(this.#r??=new Map).set(e,n)}#c(e){for(var n=0;n<e.length;n+=1){var s=e[n],i=s.f&(lt|sn);i!==0&&(this.#m(s,s.dv===null?sn:i),rn(s,0))}}capture(e,n,s,i=!1,r=null){var a=this.previous.get(e),o=Ug(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&(e.v!==Gt||(e.f&(ze|rr))===0)&&(a={v:e.v,wv:e.wv,e:(e.f&Rn)!==0,assigned:(e.f&Pn)!==0}),a!==void 0&&this.previous.set(e,a)),cs?$c(e):a!==void 0&&(Et?.reverted_values.set(e,a),Et?.derived_cache?.clear());var c={v:n,wv:s?e.wv:Qc(),e:i,assigned:(e.f&ze)!==0,async:(e.f&rr)!==0};this.current.set(e,c),Wa&&(Ji??=new Set).add(e),s&&Yc(),!this.is_fork&&o!==null&&o.previous.set(e,c),!this.is_fork&&!s&&o===null&&Bg(e,c),s||(Qa++,this.mark(e,lt,r))}deactivate(){st=Ba=Mt=null}flush(){var e=ho(this.previous);try{this.#h(),ar&&Ng.size>0}finally{jd=0,nc=null,$r=null,Ya=null,Et=e.parent,this.deactivate()}}discard(){this.#I(this.#l),this.#f(),this.#i?.resolve()}#T(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,Qs?.size?Qs:null)}ondiscard(e){(this.#l??=new Map).set(e,Qs?.size?Qs:null)}#I(e){e===null||e.size===0||(mr(()=>{for(const[s,i]of e){if(i===null){s(this);continue}var n=ho();for(const[r,a]of i)n.reverted_values.has(r)&&n.reverted_values.set(r,a);try{s(this)}finally{Et=n.parent}}}),e.clear())}settled(){return(this.#i??=Xm()).promise}static ensure(){if(st===null){const e=st=new as;Ba===null&&!Wr&&Bc(()=>{e.started||e.flush()})}return st}activate(){st=this,Mt=this,Sl!==this.id&&(Sl=null)}with_view(e){return Mt===this?e():$g(()=>(this.activate(),e()))}get_record(e){var n=this.records?.get(e);return n}mark(e,n,s=null){var i=e.reactions;if(i!==null)for(var r=ba(),a=i.length,o=0;o<a;o++){var c=i[o],u=c.f;if(!(!r&&c===Qe)){var d=(u&lt)===0;if((u&ze)!==0){d&&rn(c,n);var f=c;f.mv!==Qa&&(f.mv=Qa,this.mark(f,sn,s))}else if(d){var v=c;(u&Vn)!==0&&gs!==null&&(rn(v,n),gs.add(v)),s!==null?(rn(v,n),s.push(v)):this.schedule(v,n)}}}}schedule(e,n){if(nc=e,Ba===this||!this.started&&!this.is_fork&&e===We){this.#g(e,n);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&Mt===null){this.#g(e,n);return}(e.f&Zr)===0&&(n=sn),this.#m(e,n)}#g(e,n){(e.f&lt)===0&&rn(e,n),this.#t.push(e)}#S(e=!1){var n=this.records;if(n!==null){this.records=null;for(const[i,r]of n)if((i.f&(ze|Pt))===0){var s=!1;e&&!s&&Ep(i,r),wy(i)}}}#A(){}#f(){if(this.linked){var e=this.prev,n=this.next;e===null?xi=n:e.next=n,n===null?zi=e:n.prev=e,this.linked=!1,this.#S()}}}let Mg=null;function Og(t){return Dg(t)}function Dg(t){var e=Wr,n=Mt!==st?Mt:null;Wr=!0;try{for(var s;;){if(Ig(),st===null)return s;st.flush()}}finally{Wr=e,Mt=n}}function Lg(){try{_g()}catch(t){qo(t,nc)}}var Wa=!1,Ji=null;let gs=null,Qs=null;function Fg(t){if((t.f&(Ai|ri))!==Ai)return!1;for(var e=t.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(t),!0;return!1}function zd(t,e=null){var n=t.length;if(n===0)return e;for(var s=0;s<n;){var i=t[s++];if((i.f&(Pt|Yt))===0&&!st?.is_skipped(i)&&!Fg(i)&&Jc(i)){gs=new Set;var r=na;if(ia(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&Go(i),gs?.size>0){var a=Et;e!==null&&ho(e);var o=Qs;Qs=new Map(e);try{for(const u of gs){if((u.f&(Pt|Yt))!==0||st?.is_skipped(u))continue;const d=[u];let f=u.parent;for(;f!==null;)gs.has(f)&&(gs.delete(f),d.push(f)),f=f.parent;for(let v=d.length-1;v>=0;v--){const g=d[v];(g.f&(Pt|Yt))!==0||st?.is_skipped(g)||ia(g)}}}finally{Qs=o,gs?.clear(),Et=a}}if(na!==r&&st!==null&&Ji!==null)for(const u of Ji){var c=st.current.get(u);c!==void 0&&c.wv>r&&(e??=new Map).set(u,c)}}Ji?.clear()}return gs=null,e}function Ug(t,e){for(var n=t.next;n!==null&&(n.is_fork||!n.current.has(e));)n=n.next;return n}function Bg(t,e){Yc(),t.v=e.v,t.wv=e.wv,t.f=e.e?t.f|Rn:t.f&~Rn,(t.f&ze)!==0&&(t.f|=Pn,wa(t))}let Wg=!1;function $g(t){var e=Mt;Mt=null;try{return t()}finally{Mt=e}}function Hf(t,e){rn(t,0);for(var n=t.first;n!==null;)Hf(n),n=n.next}function ea(t,e){var n={f:0,v:t,reactions:null,equals:Mf,rv:0,wv:0};return n}function j(t,e){const n=ea(t);return hp(n),n}function Hg(t,e=!1,n=!0){const s=ea(t);return e||(s.equals=Of),ya&&n&&dt!==null&&dt.l!==null&&(dt.l.s??=[]).push(s),s}function Ja(t){if(We!==null){var e=We.f;((e&Xl)!==0||!ts&&(e&(ze|Vn|rr))!==0)&&ba()&&(ns===null||!ns.has(t))&&yg()}}function w(t,e,n=!1){return Ja(t),zs(t,e,n)}function zs(t,e,n=!1){let s=n?xt(e):e;return ic(t,s,Ya)}function ic(t,e,n=null){var s=t.equals(e)&&(t.f&Rn)===0,i=rs?.get(t);if(!s||i!==void 0){var r=as.ensure();(t.f&(ze|lt|Pn))===(ze|lt)&&Wc(t),r.capture(t,e,s,!1,n),ba()&&Qe!==null&&(Qe.f&(lt|sn|In|bn))===0&&fy(t)}else cs&&$c(t);return e}function Kd(t){zs(t,t.v+1)}function qd(t){var e=cs&&t.wv<=Yo?Et?.reverted_values.get(t):void 0;return(e??rs?.get(t)??t).v}function xt(t){if(typeof t!="object"||t===null||Si in t||Af in t)return t;const e=Uc(t);if(e!==Vd&&e!==Gm)return t;var n=new Map,s=Wi(t),i=j(0),r=ki,a=u=>{if(ki===r)return u();var d=We,f=ki;os(null),Qd(r);var v=u();return os(d),Qd(f),v},o=t;s&&n.set("length",j(t.length));var c=(u,d)=>a(()=>{var f=d?.writable?d.value:Gt,v=j(f);try{v.v=xt(f)}catch{}return v});return new Proxy(o,{defineProperty(u,d,f){(!("value"in f)||f.configurable===!1||f.enumerable===!1||f.writable===!1)&&mg(),Ja(i);var v=n.get(d);return v===void 0?a(()=>{var g=j(f.value);return n.set(d,g),g}):zs(v,f.value,!0),!0},deleteProperty(u,d){Ja(i);var f=n.get(d);if(f===void 0){var v=ms(u,d);if(v===void 0)return!0;f=c(d,v),n.set(d,f)}else if(Or(f)===Gt)return cs&&$c(f,i),!0;return zs(f,Gt),Kd(i),!0},get(u,d,f){if(d===Si)return t;var v=n.get(d);if(v===void 0){var g=d in u,b=g?ms(u,d):void 0;(!g||b?.writable||!b&&We!==null)&&(v=a(()=>{var E=b?xt(u[d]):Gt,x=j(E);return x}),n.set(d,v))}if(v!==void 0){var A=l(v);return A!==Gt?A:Reflect.get(e,d,f)}return Reflect.get(u,d,f)},getOwnPropertyDescriptor(u,d){this.has?.(u,d);var f=Reflect.getOwnPropertyDescriptor(u,d),v=n.get(d);if(v===void 0&&f===void 0&&We!==null&&(v=c(d,f),n.set(d,v)),v!==void 0){var g=l(v);if(g===Gt)return;if(f&&"value"in f)f.value=g;else return{enumerable:!0,configurable:!0,value:g,writable:!0}}return f},has(u,d){if(d===Si)return!0;var f=n.get(d),v=f===void 0&&Reflect.has(u,d);if(f!==void 0||(Qe!==null||We!==null)&&(!v||ms(u,d)?.writable)){f===void 0&&(f=a(()=>{var b=v?xt(u[d]):Gt,A=j(b);return A}),n.set(d,f));var g=l(f);return g!==Gt||d in e}return v},set(u,d,f,v){Ja(i);var g=n.get(d),b=ms(u,d),A=g===void 0?b!==void 0:Or(g)!==Gt;if(!A&&b===void 0&&d in u){var E=ms(e,d)??ms(Vd,d);if(!E?.writable||!Ql(u))return!0}if(s&&d==="length")for(var x=f;x<Or(g);x+=1){var P=n.get(x+"");P===void 0&&x in u&&(P=c(x+"",ms(u,x)),n.set(x+"",P)),P!==void 0&&zs(P,Gt)}if(g===void 0)(!A||b?.writable)&&(g=c(d,b),zs(g,xt(f)),n.set(d,g));else{var D=a(()=>xt(f));zs(g,D)}if(b?.set&&b.set.call(v,f),!A){if(s&&typeof d=="string"){var K=n.get("length"),S=Number(d);Number.isInteger(S)&&S>=Or(K)&&zs(K,S+1)}Kd(i)}return!0},ownKeys(u){l(i);var d=Reflect.ownKeys(u).filter(g=>{var b=n.get(g);return b===void 0||qd(b)!==Gt});for(var[f,v]of n)qd(v)!==Gt&&!Ym.call(u,f)&&d.push(f);return d},setPrototypeOf(){gg()}})}function po(t){try{if(t!==null&&typeof t=="object"&&Si in t)return t[Si]}catch{}return t}function Vf(t,e){return Object.is(po(t),po(e))}var rc,jf=Lf,zf=Lf;function Vg(){if(rc===void 0){rc=window;var t=Element.prototype,e=Node.prototype,n=Text.prototype;jf=ms(e,"firstChild").get,zf=ms(e,"nextSibling").get,Ql(t)&&(t[Zl]=void 0,t[Nf]=null,t[ng]=void 0,t.__e=void 0),Ql(n)&&(n[ec]=void 0)}}function jg(t){return document.createTextNode(t)}function or(){return document.createTextNode("")}function es(t){return jf.call(t)}function Ea(t){return zf.call(t)}function _(t,e){return es(t)}function ct(t,e=!1){{var n=es(t);return Gg(n)&&Jf(n)===""?Ea(n):n}}function M(t,e=!1){return es(t)}function p(t,e=1,n=!1){let s=t;for(;e--;)s=Ea(s);return s}function zg(t){t.textContent=""}function Kf(){if(Qs===null)return!1;var t=Qe.f;return(t&ri)!==0}function Kg(t,e,n){return n?document.createElement(t,{is:n}):document.createElement(t)}function ta(){return document.createDocumentFragment()}function qg(t=""){return document.createComment(t)}function qf(t,e,n=""){if(e.startsWith("xlink:")){t.setAttributeNS("http://www.w3.org/1999/xlink",e,n);return}return t.setAttribute(e,n)}function Gg(t){return t instanceof Comment}function Gf(t){return t.nodeName}function Vc(t){return t.lastChild}function Yf(t){return t.parentNode}function Ts(t,e){return t.appendChild(e)}function Ko(t,e){t.before(e)}function Qf(t){t.remove()}function Yg(t,e){return t.removeChild(e)}function Qg(t,e){t.nodeValue=e}function Jf(t){return t.nodeValue}function Jg(t,e){t.value=e??""}function Xg(t,e){t.checked=e}function Zg(t,e){return t.getAttribute(e)}function jc(t,e){t.removeAttribute(e)}function ey(t,e){return t.hasAttribute(e)}function ty(t,e){t.innerHTML=e}function Xf(t,e){return document.importNode(t,e)}function Zf(t,e,n,s){t.addEventListener(e,n,s)}function ny(t,e,n,s){t.removeEventListener(e,n,s)}function sy(t,e,n){t.classList.toggle(e,n)}function iy(t){var e=Qe;if(e===null)return t;if((e.f&ri)===0&&(e.f&Ai)===0)throw t;qo(t,e)}function qo(t,e){if(t===Pf)throw t;if(!(e!==null&&(e.f&Pt)!==0)){for(;e!==null;){if((e.f&Tf)!==0&&(e.f&(Pt|lo))===0){if((e.f&ri)===0)throw t;try{e.b.error(t);return}catch(n){t=n}}e=e.parent}throw t}}function ep(t){Qe===null&&(We===null&&vg(),pg()),cs&&fg()}function ry(t,e){var n=e.last;n===null?e.last=e.first=t:(n.next=t,t.prev=n,e.last=t)}function Rs(t,e){var n=Qe;n!==null&&(n.f&Yt)!==0&&(t|=Yt);var s={ctx:dt,deps:null,dv:null,edges:null,nodes:null,f:t|lt|En,first:null,fn:e,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:Wf},i=s;if((t&Ai)!==0)$r!==null?$r.push(s):as.ensure().schedule(s,lt);else if(e!==null){try{ia(s)}catch(a){throw jn(s),a}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&ga)===0&&(i=i.first,(t&Vn)!==0&&(t&ir)!==0&&i!==null&&(i.f|=ir))}if(i!==null&&(i.parent=n,n!==null&&ry(i,n),We!==null&&(We.f&ze)!==0&&(t&bn)===0)){var r=We;(r.effects??=[]).push(i)}return s}function ay(){return We!==null&&!ts}function tp(t){const e=Rs(0,null);return rn(e,0),e.teardown=t,e}function ai(t){ep();var e=Qe.f,n=!We&&(e&In)!==0&&dt!==null&&!dt.i;if(n){var s=dt;(s.e??=[]).push(t)}else return np(t)}function np(t){return Rs(Ai,t)}function oy(t){return ep(),Rs(0,t)}function ly(t){as.ensure();const e=Rs(bn|ga,t);return(n={})=>new Promise(s=>{n.outro?lr(e,()=>{jn(e),s(void 0)}):(jn(e),s(void 0))})}function cy(t){return Rs(Ai,t)}function sp(t,e=0){return Rs(e,t)}function z(t,e=[],n=[],s=[]){kg(s,e,n,i=>{Rs(0,()=>{t(...i.map(l))})})}function zc(t,e=0){var n=Rs(Vn|e,t);return n}function Xs(t){return Rs(In|ga,t)}function ip(t){var e=t.teardown;if(e!==null){t.teardown=null;const n=cs,s=Yo,i=Et,r=We;Yd(!0),os(null);try{e.call(null)}catch(a){qo(a,t.parent)}finally{Yd(n,s),tc(i),os(r)}}}function Kc(t,e=!1,n=null){var s=n===null?t.first:n.next;for(n===null&&(t.first=t.last=null);s!==null;){var i=s.next;(s.f&bn)!==0?(n!==null&&Go(s),rp(s)):jn(s,e),s=i}}function uy(t){for(var e=t.first;e!==null;){var n=e.next;(e.f&bn)!==0?(Go(e),rp(e)):(e.f&In)===0&&jn(e),e=n}}function rp(t){t.parent=t.prev=t.next=null,Pg(t)}function jn(t,e=!0){var n=!1;try{e&&t.nodes!==null&&t.nodes.end!==null&&(dy(t.nodes.start,t.nodes.end),n=!0),t.f|=lo,Kc(t,e&&!n),Xc(t);var s=t.nodes&&t.nodes.t;if(s!==null)for(const r of s)r.stop();ip(t)}finally{}t.f^=lo,t.f|=Pt;var i=t.parent;i!==null&&i.first!==null&&Go(t),t.next=t.prev=t.teardown=t.ctx=t.deps=t.dv=t.edges=t.fn=t.nodes=t.ac=t.b=t.r=null}function dy(t,e){for(;t!==null;){var n=t===e?null:Ea(t);Qf(t),t=n}}function Go(t){var e=t.parent,n=t.prev,s=t.next;n!==null&&(n.next=s),s!==null&&(s.prev=n),e!==null&&(e.first===t&&(e.first=s),e.last===t&&(e.last=n))}function lr(t,e,n=!0){var s=[];t.f|=oo,ap(t,s,!0);var i=()=>{n&&jn(t),e&&e()},r=s.length;if(r>0){var a=Et,o=()=>{if(!--r){var u=Et;try{a&&(a.derived_cache?.clear(),tc(a)),i()}finally{a&&tc(u)}}};for(var c of s)c.out(o)}else i()}function ap(t,e,n){if((t.f&Yt)===0){t.f^=Yt;var s=t.nodes&&t.nodes.t;if(s!==null)for(const o of s)(o.is_global||n)&&e.push(o);for(var i=t.first;i!==null;){var r=i.next;if((i.f&(bn|Ct))===0){var a=(i.f&ir)!==0||(i.f&In)!==0&&(t.f&Vn)!==0;ap(i,e,a?n:!1)}i=r}}}function Zs(t){if((t.f&(oo|Yt))!==0){var e=(t.f&Ct)===0;e&&(t.f&=~oo),op(t,!0,e)}}function op(t,e,n){t.f&=~Yt;var s=ar;((t.f&(lt|sn))!==0||s)&&as.ensure().schedule(t,sn);for(var i=t.first;i!==null;){var r=i.next,a=(i.f&ir)!==0||(i.f&In)!==0;(i.f&(oo|bn|Ct))===0&&op(i,a?e:!1,n),i=r}var o=t.nodes&&t.nodes.t;if(n&&o!==null)for(const c of o)(c.is_global||e)&&c.in()}function lp(t,e){if(t.nodes)try{for(var n=t.nodes.start,s=t.nodes.end;n!==null;){var i=n===s?null:Ea(n);Ts(e,n),n=i}}finally{}}let Gd=!1;function hy(){Gd||(Gd=!0,Zf(document,"reset",t=>{if(!(t.target instanceof HTMLFormElement))return;const e=t.target;Promise.resolve().then(function n(){if(t.eventPhase!==Event.NONE){setTimeout(n);return}if(!t.defaultPrevented){var s=Reflect.get(HTMLFormElement.prototype,"elements",e);for(const i of s)i[Ga]?.()}})},{capture:!0}))}function cp(t){var e=We,n=Qe;os(null),oi(null);try{return t()}finally{os(e),oi(n)}}function qc(t,e,n,s=n){t.addEventListener(e,()=>cp(n));const i=t[Ga];i?t[Ga]=()=>{i(),s(!0)}:t[Ga]=()=>s(!0),hy()}function up(t,e){return e!==null&&typeof e=="object"?t.some(n=>n===e||po(n)===e):t.includes(e)}function kl(t,e){if(Wi(t)&&e.some(a=>a!==null&&typeof a=="object")){var n=new Map;for(var s of t){var i=po(s);i!==s&&n.set(i,s)}for(var r=0;r<e.length;r++)e[r]=n.get(e[r])??e[r]}return xt(e)}let cs=!1,Yo=0;function Yd(t,e=na){cs=t,Yo=e}let dp={v:void 0,wv:0,e:!1,assigned:!1},We=null,Xa=null,ts=!1;function os(t){We=t}let Qe=null;function oi(t){Qe=t}let ns=null;function hp(t){We!==null&&((We.f&Zr)!==0||(We.f&ze)!==0)&&(ns??=new Set).add(t)}let ft=null,Hr=null,Zn=null;function fy(t){Xa!==null&&(Zn??=[]).push(t)}let na=1;const fp=[];let An=1,Xi=1;function Gc(){return Xi-An-(ft===null?0:ft.length)}let py=0,ki=0;function Qd(t){ki=t}let sa=0,pp=null,vo=0;function Yc(){(sa!==0||rs!==null)&&(pp?.clear(),vo=Hc())}function vy(){sa=0,pp=null}function Qc(t=!1){return t||Yc(),++na}function vp(t){return uo(t),t.wv}function ac(t,e,n=null){if(t!==null)for(var s=0;s<e.length;s++){var i=vp(t[s]);if(Ri(n))return!0;if(i!==e[s])return!1}return!0}function _p(t,e,n=null,s=null){if(t!==null)for(var i=0;i<t.length;i++){if(Ri(n))return!1;var r=t[i];if((r.f&ze)===0){if(vp(r)>e)return!0;continue}var a=r;if(uo(r),Ri(n))return!1;if(a.wv>e){var o=a===r?(r.f&Pn)!==0:!("dv"in a);if(o)return!0;if(s===null)s=new Set;else if(s.has(a))continue;if(_p(a.deps,e,n,s))return!0;s.add(a)}}return!1}function mp(t){return(t.f&(Vn|rr))!==0&&Mt?.get_record(t)||t}function gp(t){var e=(t.f&ze)!==0?t.parent:t;return Ri(e)?null:e}function Ri(t){return t!==null&&(t.f&Pt)!==0}function Jc(t){var e=t.f;if((e&(lt|sn))===0)return!1;if((e&(lt|Pn))===lt)return!0;var n=gp(t);if((e&Pn)!==0){if(_p(t.deps,t.wv,n))return!0}else{var s=mp(t),i=s.deps,r=s.dv;if(r===null)return!0;if(sa!==0&&(e&(En|ze))===ze&&rs===null){var a=t,o=vo;if(a.mv===o)return!1;if(!ac(i,r,n))return!0;o===vo&&!Ri(n)&&(a.mv=o)}else if(!ac(i,r,n))return!0}return Ri(n)||(e&En)!==0&&rn(t,0),!1}function yp(t,e,n,s=lt){var i=t.reactions;if(i!==null&&!(ns!==null&&ns.has(t)))for(var r=0;r<i.length;r++){var a=i[r];if((a.f&ze)!==0){var o=a;if(o.mv===n)continue;o.mv=n,yp(o,e,n,sn)}else e===a&&as.ensure().schedule(e,s)}}let Gi=null;function _y(t){return(t&rr)===0&&(t&(Vn|ri))!==(Vn|ri)?!1:Mt!==null&&Mt===st}function wp(t){var e=ft,n=An,s=Hr,i=Zn,r=We,a=Xa,o=ns,c=dt,u=ts,d=ki,f=t.f,v=t.deps;An=Xi,ft=null,Hr=null,Zn=null,We=(f&(In|bn))===0?t:null,ns=null,Xa=t,co(t.ctx),ts=!1,ki=++py;var g=Gi;Gi=null;try{t.f|=Zr;var b=t.fn,A=b();if(t.f|=ri,Xd(t,f,A,!1),Zn!==null&&ba()&&!ts&&Xi>An&&(t.f&(ze|sn|lt))===0)for(var E=Hc(),x=0;x<Zn.length;x++)yp(Zn[x],t,E);return Zn!==null&&r!==null&&r===a&&r!==t&&(i===null?i=Zn:i.push(...Zn)),A}catch(D){var P=D;try{Wg&&f&ze,P=iy(D)}finally{Xd(t,f,P,P===D)}return P}finally{Gi?.signal,ft!==null&&Jd(ft,ft.length),v!==null&&Jd(v,Gc()),t.f^=Zr,Xi=An,An=n,ft=e,Hr=s,Zn=i,We=r,Xa=a,ns=o,co(c),ts=u,ki=d,Gi=g}}function Jd(t,e){if(An===1)for(let n=0;n<e;n++)t[n].rv=0;else for(let n=e-1;n>=0;n--)t[n].rv=fp.pop()}function Xd(t,e,n,s){var i=t.deps,r=Xi-An,a=t.dv;if((t.f&Pt)===0){if((e&ze)!==0&&cs){Iy(i,r,e,n,s);return}if((e&ze)!==0&&rs===null&&xi!==null&&xi.next!==null&&gy(t,e),ft===null&&rs===null&&a!==null&&r===i?.length&&t.edges===i&&(e&(Vn|rr))===0){for(var o=0;o<r;o++)a[o]=i[o].wv;a.length!==r&&(a.length=r),(e&ze)!==0&&bp(t,n,s);return}my(t,e,r,n,s)}}function bp(t,e,n){var s=t.f&~Pn;(n||(s&Rn)!==0||!t.equals(e))&&(t.v=e,t.wv=Qc(!0),s=n?s|Rn:s&~Rn),t.f=s,wa(t)}function my(t,e,n,s,i){var r=_y(e),a=t.deps,o=a,c=Gc();(ft!==null||c!==a?.length)&&(o=c===0?ft:a.slice(0,c).concat(ft??[]));for(var u=(!r&&rs===null?t.dv:Hr)??[],d,f=0;f<n;f++)u[f]=o[f].wv;u.length!==n&&(u.length=n);var v=r||Ip(t),g=ay()&&(t.f&En)!==0,b=t.edges;if(r&&b!==null){if(ft!==null){t.edges=b=b.slice();for(d of ft)_r.call(b,d)||(b.push(d),g&&(d.reactions??=[]).push(t))}}else if(!v&&b===a){if(b!==null)for(f=c;f<b.length;f++)_o(t,b[f]);if(g&&ft!==null)for(d of ft)(d.reactions??=[]).push(t);t.edges=o}else{var A=new Set(o);if(v)for(var E=xi;E!==null;E=E.next)for(d of E.records?.get(t)?.deps??[])A.add(d);var x=v?Array.from(A):o;for(d of b??[])A.delete(d)||_o(t,d);if(g)for(d of A)(d.reactions??=[]).push(t);t.edges=x}if(r){var P=Mt;(P.records??=new Map).set(t,(e&ze)!==0?{deps:o,dv:u,v:s,e:i,wv:yy(t),ac:Gi}:{deps:o,dv:u,ac:Gi})}else t.deps=o,t.dv=u,(e&ze)!==0&&(bp(t,s,i),Mt?.records?.delete(t))}function gy(t,e){var n=t.dv;if(!(n===null||n.length===0||(e&Pn)!==0))for(var s,i=xi;i!==null;i=i.next)i!==Mt&&!i.records?.has(t)&&(s??={deps:t.deps,dv:n.slice(),v:t.v,wv:t.wv,e:(e&Rn)!==0},(i.records??=new Map).set(t,s))}function yy(t,e,n,s){return t.wv}function Ep(t,e){if(t.deps=e.deps,t.dv=(t.f&ze)!==0?e.dv.slice():e.dv,(t.f&ze)!==0){var n=t;n.v=e.v,n.wv=e.wv,n.f=(e.e?n.f|Rn:n.f&~Rn)&~Pn,wa(n)}t.ac=e.ac??null,e.ac=null}function Ip(t){for(var e=xi;e!==null;e=e.next)if(e.records?.has(t))return!0;return!1}function wy(t){var e=t.edges,n=t.deps;if(!(e===n||Ip(t))){for(var s of e)(n===null||!_r.call(n,s))&&_o(t,s);t.edges=n}}function Sp(t,e){var n=t.reactions??=[];_r.call(n,e)||n.push(e)}function _o(t,e){let n=e.reactions;if(n!==null){var s=qm.call(n,t);if(s!==-1){var i=n.length-1;i===0?n=e.reactions=null:(n[s]=n[i],n.pop())}}if(n===null&&(e.f&ze)!==0&&(ft===null||!_r.call(ft,e))){var r=e;(r.f&En)!==0&&(r.f^=En),r.v!==Gt&&wa(r),Ag(r),Xc(r)}}function Xc(t){var e=t.edges;if(e!==null)for(var n=0;n<e.length;n++)_o(t,e[n])}function ia(t){var e=t.f;if((e&Pt)===0){rn(t,0);var n=Qe;Qe=t;try{if((e&(Vn|Zm))!==0?uy(t):Kc(t),ip(t),(t.f&Pt)!==0)return;var s=wp(t);t.teardown=typeof s=="function"?s:null,(e&(In|bn))===0&&(t.wv=na);var i;Sf&&bg&&(t.f&lt)!==0&&t.edges}finally{Qe=n}}}async function by(){await Promise.resolve(),Og()}function l(t){var e=t.f,n=(e&ze)!==0,s=!1,i=null,r=!1;if(We!==null&&!ts){var a=Qe!==null&&(Qe.f&Pt)!==0;if(!a&&(ns===null||!ns.has(t))){s=n&&(t.f&En)===0&&(We.f&En)!==0;var o=We.deps;if((We.f&Zr)!==0)t.rv<An&&(An!==1&&fp.push(t.rv),t.rv=Xi++,ft!==null?ft.push(t):(o===null||o[t.rv-An]!==t)&&(ft=[t])),r=!0;else{i=We;var c=We.edges;(c===null||!_r.call(c,t))&&(We.edges=c===null?[t]:[...c,t]),Sp(t,We)}}}if(cs){var u=Cp(t);if(u!==void 0){if(u.e)throw u.v;return u.v}}var d;if(n){var f=t,v=(e&ri)===0&&f.edges===null;if(s&&(f.f|=En),(e&En)===0&&!v){var g=sa===0;g&&(sa=1,vo=Hc());try{rs===null&&uo(f)}finally{g&&vy(),s&&($f(f),kp(f))}}else uo(f);if(d!==void 0&&r){var b=t.rv-An,A=Hr??=new Array(b+1),E=A[b];E===void 0?A[b]=d.wv:E!==d.wv&&(A[b]=-1)}}if(i!==null&&Ey(i,t,d===void 0?t.wv:d.wv),d!==void 0&&d!==t){if(d.e)throw d.v;return d.v}if((t.f&Rn)!==0)throw t.v;return t.v}function Ey(t,e,n){var s=mp(t),i=s.deps;s.dv!==null&&(i===null||!_r.call(i,e))&&(s.deps=i===null?[e]:[...i,e],s.dv.push(n))}function kp(t){if(t.f|=En,t.edges!==null)for(const e of t.edges)Sp(e,t),(e.f&ze)!==0&&(e.f&En)===0&&($f(e),kp(e))}function Iy(t,e,n,s,i){for(var r=0,a=Gc(),o=0;o<e;o++){var c=o<a?t[o]:ft[o-a];r=Math.max(r,Tp(c))}dp={v:s,wv:r,e:i,assigned:(n&Pn)!==0}}function Cp(t){var e=t.wv>Yo?void 0:Et?.reverted_values.get(t);if((t.f&ze)===0)return e;var n=t,s=(Et??ho()).derived_cache??=new Map,i=s.get(n);if(i!==void 0)return i;var r=e??rs?.get(n),a=r===void 0?(n.f&Pn)!==0:r.assigned,o=r===void 0&&!a?n.dv:null,c=n.deps??[],u=a||o!==null,d=o?.length??c.length;r??={v:n.v,wv:n.wv,e:(n.f&Rn)!==0,assigned:(n.f&Pn)!==0};for(var f=0;u&&f<d;f++){var v=Tp(c[f]);u=o===null?v<=r.wv:v===o[f]}return u?i=r:(Wc(n),i=dp,r.wv<i.wv&&!r.e&&!i.e&&n.equals.call(r,i.v)&&(i.wv=r.wv)),s.set(n,i),i}function Tp(t){return(Cp(t)??rs?.get(t)??t).wv}function mr(t){var e=ts;try{return ts=!0,t()}finally{ts=e}}function Sy(t){if(!(typeof t!="object"||!t||t instanceof EventTarget)){if(Si in t)oc(t);else if(!Array.isArray(t))for(let e in t){const n=t[e];typeof n=="object"&&n&&Si in n&&oc(n)}}}function oc(t,e=new Set){if(typeof t=="object"&&t!==null&&!(t instanceof EventTarget)&&!e.has(t)){e.add(t),t instanceof Date&&t.getTime();for(let s in t)try{oc(t[s],e)}catch{}const n=Uc(t);if(n!==Object.prototype&&n!==Array.prototype&&n!==Map.prototype&&n!==Set.prototype&&n!==Date.prototype){const s=Cf(n);for(let i in s){const r=s[i].get;if(r)try{r.call(t)}catch{}}}}}const ky=["touchstart","touchmove"];function Cy(t){return ky.includes(t)}const Dr=Symbol("events"),Za=Symbol("propagation stopped at"),Ap=new Set,lc=new Set;function Ty(t,e,n,s={}){function i(...r){var a=r[0];if(s.capture||cc.call(e,a),s.capture||a[Za]!==e)return cp(()=>n?.call(this,a))}return Zf(e,t,i,s),i}function Np(t,e,n,s,i){var r={capture:s,passive:i},a=Ty(t,e,n,r);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&tp(()=>{ny(e,t,a,r)})}function $(t,e,n){(e[Dr]??={})[t]=n}function Kn(t){for(var e=0;e<t.length;e++)Ap.add(t[e]);for(var n of lc)n(t)}const $a=new Map;function Ay(t){var e=new Set,n=s=>{for(var i=0;i<s.length;i++){var r=s[i];if(!e.has(r)){e.add(r);var a=Cy(r);for(const u of[t,document]){var o=$a.get(u);o===void 0&&(o=new Map,$a.set(u,o));var c=o.get(r);c===void 0?(u.addEventListener(r,cc,{passive:a}),o.set(r,1)):o.set(r,c+1)}}}};return n(jo(Ap)),lc.add(n),()=>{for(var s of e)for(const a of[t,document]){var i=$a.get(a),r=i.get(s);--r==0?(a.removeEventListener(s,cc),i.delete(s),i.size===0&&$a.delete(a)):i.set(s,r)}lc.delete(n)}}let Cl=null,Tl=!1;function cc(t){var e=this,n=t.cancelBubble;if(!(n&&t[Za]===e)){n||delete t[Za];var s=e.ownerDocument,i=t.type,r=t.composedPath?.()||[],a=r[0]||t.target;Cl=t,Tl||(Tl=!0,setTimeout(()=>{Tl=!1,Cl=null}));var o=0,c=Cl===t&&t[Dr];if(c){var u=r.indexOf(c);if(u!==-1&&(e===document||e===window)){t[Dr]=e;return}var d=r.indexOf(e);if(d===-1)return;u<=d&&(o=u)}if(a=r[o]||t.target,a!==e){kf(t,"currentTarget",{configurable:!0,get(){return a||s}});var f=We,v=Qe;os(null),oi(null);try{for(var g,b=[];a!==null&&a!==e;){try{var A=a[Dr]?.[i];A!=null&&(!a.disabled||t.target===a)&&A.call(a,t)}catch(E){g?b.push(E):g=E}if(t.cancelBubble){n||(t[Za]=e);break}o++,a=o<r.length?r[o]:null}if(g){for(let E of b)queueMicrotask(()=>{throw E});throw g}}finally{a=null,t[Dr]=e,delete t.currentTarget,os(f),oi(v)}}}}const Ny=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:t=>t});function xy(t){return Ny?.createHTML(t)??t}function xp(t){var e=Kg("template");return ty(e,xy(t.replaceAll("<!>","<!---->"))),e.content}function cr(t,e){var n=Qe;n.nodes===null&&(n.nodes={start:t,end:e,a:null,t:null})}function C(t,e){var n=(e&Rf)!==0,s,i=!t.startsWith("<!>");return()=>{s===void 0&&(s=xp(i?t:"<!>"+t),n||(s=es(s)));var r=Xf(s,!0);if(n){var a=es(r),o=Vc(r);cr(a,o)}else cr(r,r);return r}}function Ry(t,e,n="svg"){var s=!t.startsWith("<!>"),i=(e&Rf)!==0,r=`<${n}>${s?t:"<!>"+t}</${n}>`,a;return()=>{if(!a){var o=xp(r),c=es(o);if(i)for(a=ta();es(c);)Ts(a,es(c));else a=es(c)}var u=Xf(a,!0);if(i){var d=es(u),f=Vc(u);cr(d,f)}else cr(u,u);return u}}function Wt(t,e){return Ry(t,e,"svg")}function eo(t=""){{var e=jg(t+"");return cr(e,e),e}}function Bn(){var t=ta(),e=qg(""),n=or();return Ts(t,e),Ts(t,n),cr(e,n),t}function y(t,e){t!==null&&Ko(t,e)}var Py=ir|ga;class My{parent;is_pending=!1;transform_error;#n;#l=null;#e;#s;#i;#r=null;#t=null;#a=null;#o=null;local_pending_count=0;#k=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,n,s,i){this.#n=e,this.#e=n,this.#s=r=>{var a=Qe;a.b=this,a.f|=Tf,s(r)},this.parent=Qe.b,this.transform_error=i??this.parent?.transform_error??(r=>r),this.#i=zc(()=>{this.#v()},Py)}#y(){try{this.#r=Xs(()=>this.#s(this.#n))}catch(e){this.error(e)}}#d(e){const n=this.#e.failed,{reset:s,invoke_onerror:i}=this.#p(e);Bc(i),n&&(this.#a=Xs(()=>{n(this.#n,()=>e,()=>s)}))}#p(e){var n=!1,s=!1;const i=()=>{if(!this.#h()){if(n){ug();return}n=!0,s&&wg(),this.#a!==null&&lr(this.#a,()=>{this.#a=null}),this.#_(()=>{this.#v()})}};return{reset:i,invoke_onerror:()=>{if(!this.#h())try{s=!0,this.#e.onerror?.(e,i),s=!1}catch(a){qo(a,this.#i&&this.#i.parent)}}}}#h(){return(this.#i.f&(Pt|lo))!==0}#w(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#r=Xs(()=>{this.#s(this.#n)});const s=ar?this.#e.pending:void 0;var e=as.ensure(),n;s&&this.is_ready(e)}catch(s){this.error(s)}}defer_effect(e){this.#u.push(e)}#_(e){var n=Qe,s=We,i=dt;oi(this.#i),os(this.#i),co(this.#i.ctx);try{return as.ensure().with_view(e)}finally{oi(n),os(s),co(i)}}is_ready(e){return e.is_boundary_ready(this.#r)}reveal(){if(this.is_pending=!1,this.#t&&lr(this.#t,()=>{this.#t=null}),this.#o)try{Ko(this.#n,this.#o),this.#o=null}finally{}}queue_effects(e){for(const n of this.#u)rn(n,lt),e.push(n);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#b(e){}}function k(t,e){var n=e==null?"":typeof e=="object"?`${e}`:e;n!==(t[ec]??=Jf(t))&&(t[ec]=n,Qg(t,`${n}`))}function Oy(t,e){return Dy(t,e)}function Dy(t,e){try{return Ly(t,e)}finally{}}function Ly(t,{target:e,anchor:n,props:s={},events:i,context:r,intro:a=!0,transformError:o,renderer:c}){var u=void 0,d=ly(()=>{var f=n??Ts(e,or());new My(f,{pending:()=>{}},g=>{fn({});var b=dt;r&&(b.c=r),i&&(s.$$events=i),u=t(g,s)||Bf(),pn()},o);var v=c?null:Ay(e);return()=>{if(v?.(),f!==n){var g=Yf(f);g&&Yg(g,f)}}});return Fy.set(u,d),u}let Fy=new WeakMap;class Uy{anchor;#n=new Map;#l=new Map;#e=new Map;#s=new Set;#i=!0;#r=null;#t=null;constructor(e,n=!0){this.anchor=e,this.#i=n,this.#r=Wf}#a(e,n){if(this.#n.has(n)){if(e&&n.is_skipped(e)){rn(e,lt),this.#o(n);return}try{var s=this.#n.get(n),i=this.#l.get(s);if(i)Zs(i),this.#s.delete(s);else{var r=this.#e.get(s);r&&(this.#l.set(s,r.effect),this.#e.delete(s),Qf(Vc(r.fragment)),Ko(this.anchor,r.fragment),i=r.effect,i.f&=~Ct,Zs(i))}this.#o(n);for(const[a,o]of this.#l){if(a===s||this.#s.has(a))continue;const c=()=>{if(Array.from(this.#n.values()).includes(a)){var d=ta();lp(o,d),o.f|=Ct,Zs(o),Ts(d,or()),this.#e.set(a,{effect:o,fragment:d})}else jn(o);this.#s.delete(a),this.#l.delete(a)};this.#i||!i?(this.#s.add(a),lr(o,c,!1)):c()}}finally{}}}#o=e=>{for(const s of this.#n.keys())(s===e||!s.linked)&&this.#n.delete(s);const n=Array.from(this.#n.values());for(const[s,i]of this.#e)n.includes(s)||(jn(i.effect),this.#e.delete(s))};ensure(e,n){var s=st,i=Kf();if(n&&!this.#l.has(e)&&!this.#e.has(e))if(i){var r=ta(),a=or();Ts(r,a);var o=Xs(()=>n(a));o.f|=Ct,s.unskip_new_effect(o),this.#e.set(e,{effect:o,fragment:r})}else this.#l.set(e,Xs(()=>n(this.anchor)));if(this.#n.set(s,e),i||ar){for(const[u,d]of this.#l)u===e?s.unskip_effect(d):s.skip_effect(d);for(const[u,d]of this.#e)u===e?s.unskip_effect(d.effect):s.skip_effect(d.effect);this.#t??=this.#a.bind(this,Qe),s.oncommit(this.#t),s.ondiscard(this.#o)}else if(this.#a(null,s),s!==null&&s.has_skipped_branches){var c=this.#l.get(e);c!==void 0&&s.unskip_effect(c)}}}function G(t,e,n=!1){var s=new Uy(t),i=n?ir:0;function r(a,o){s.ensure(a,o)}zc(()=>{var a=!1;e((o,c=0)=>{a=!0,r(c,o)}),a||r(-1,null)},i)}function By(t){return typeof t=="object"?Wy(t):t??""}const mo=/[ \t\n\r\f\v\u00a0\ufeff]+/;function Wy(t){var e=[],n=new Map;function s(a){var o=e.length;if(e.push(a),!mo.test(a)){var c=n.get(a);c?c.push(o):n.set(a,[o])}}function i(){for(e.pop();e[e.length-1]==="";)e.pop()}function r(a){if(a){if(typeof a=="string"||typeof a=="number"){e.length&&s(" ");for(var o of(""+a).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])s(o)}else if(Wi(a))for(var c=0;c<a.length;c++)r(a[c]);else if(typeof a=="object")for(var u in a){var d=a[u];if(d&&u)r(u);else if(d===!1)for(var f of u.split(mo)){var v=n.get(f);if(v){n.delete(f);for(var g of v)g<e.length-2?e[g]=e[g+1]="":(i(),i())}}}}}return r(t),e.join("")}function $y(t,e){for(var n=0;(n=t.indexOf(e,n))>=0;){var s=n+e.length;if((n===0||mo.test(t[n-1]))&&(s===t.length||mo.test(t[s]))){if(s===t.length)return t.substring(0,n-1);t=t.substring(0,n)+t.substring(s+1)}else n=s}return t}function Hy(t,e,n){var s=t==null?"":""+t;if(e&&(s=s?s+" "+e:e),n)for(var i of Object.keys(n))n[i]?s=s?s+" "+i:i:s.length&&(s=$y(s,i));return s===""?null:s}function yn(t,e){return e}function Vy(t,e,n){for(var s=[],i=e.length,r,a=0;a<i;a++){let d=e[a];lr(d,()=>{if(r){if(r.pending.delete(d),r.done.add(d),r.pending.size===0){var f=t.outrogroups;uc(t,jo(r.done)),f.delete(r),f.size===0&&(t.outrogroups=null)}}else s.push(d)},!1)}if(s.length===i){var o=n!==null&&t.pending.size===0;if(o){var c=n,u=Yf(c);zg(u),Ts(u,c),t.items.clear()}uc(t,e,!o)}else{r={pending:new Set(e),done:new Set(s)};for(const d of s)r.pending.delete(d);(t.outrogroups??=new Set).add(r)}}function Rp(t){var e=new Set;for(const n of t.pending.values())for(const s of n)e.add(t.items.get(s).e);return e}function uc(t,e,n=!0){for(var s=t.pending.size>0?Rp(t):void 0,i=0;i<e.length;i++){var r=e[i];if(s?.has(r)){r.f|=Ct;const a=ta();lp(r,a),Zs(r),r!==t.effect.last&&(Fn(t,r.prev,r.next),Fn(t,t.effect.last,r),Fn(t,r,null))}else jn(e[i],n)}}function jy(t,e){if(t.outrogroups!==null){for(const n of t.outrogroups)if(n.pending.has(e)||n.done.has(e))return!0}return!1}var Zd=new WeakMap,eh={};function th(){var t=Zd.get(eh);if(t)return t;var e=or();return Zd.set(eh,e),e}function Ve(t,e,n,s,i,r=null){var a=t,o=new Map,c=(e&xf)!==0;if(c){var u=t;a=Ts(u,or())}var d=null,f=Ni(()=>{var D=n();return Wi(D)?D:D==null?[]:jo(D)}),v=new Map,g=0;function b(D){if((P.effect.f&Pt)===0){try{if(P.pending.delete(D),g===1)return;var K=l(f);P.fallback=d,zy(P,K,a,e,s),d!==null&&(K.length===0?(d.f&Ct)===0?Zs(d):(d.f^=Ct,Lr(d,null,a)):lr(d,()=>{d=null}))}finally{}E()}}function A(D){P.pending.delete(D),(P.effect.f&Pt)===0&&E()}function E(){for(var D,K=P.effect.last;K!==null;){var S=K.prev;if((K.f&In)!==0&&K!==d){if((K.f&Ct)===0)break;D??=Rp(P),!D.has(K)&&!jy(P,K)&&jn(K)}K=S}}var x=zc(()=>{for(var D=++g===1,K=l(f),S=K.length,L=new Set,ie=st,T=Kf()||ar,Z=0;Z<S;Z+=1){var V=K[Z],J=s(V,Z),re=D?null:o.get(J);re?(re.v&&ic(re.v,V),re.i&&ic(re.i,Z),T&&ie.unskip_effect(re.e)):(re=Ky(o,D?a:th(),V,J,Z,i,e,n),D||(re.e.f|=Ct),T&&ie.unskip_new_effect(re.e),o.set(J,re)),L.add(J)}if(S===0&&r&&!d&&(D?d=Xs(()=>r(a)):(d=Xs(()=>r(th())),d.f|=Ct,T&&ie.unskip_new_effect(d))),T&&d!==null&&(S===0?ie.unskip_effect(d):ie.skip_effect(d)),S>L.size&&hg(),!D||T){if(v.set(ie,L),T){if(o.size!==L.size)for(const[N,F]of o)L.has(N)||ie.skip_effect(F.e);ie.oncommit(b),ie.ondiscard(A)}else if(b(ie),ie!==null&&ie.has_skipped_branches){for(const N of L){var ee=o.get(N);ee!==void 0&&ie.unskip_effect(ee.e)}S===0&&d!==null&&ie.unskip_effect(d)}}l(f)}),P={effect:x,flags:e,items:o,pending:v,outrogroups:null,fallback:d}}function Nr(t){for(;t!==null&&(t.f&In)===0;)t=t.next;return t}function zy(t,e,n,s,i){var r=(s&rg)!==0,a=e.length,o=t.items,c=Nr(t.effect.first),u,d=null,f,v=[],g=[],b,A,E,x;if(r)for(x=0;x<a;x+=1)b=e[x],A=i(b,x),E=o.get(A).e,(E.f&Ct)===0&&(E.nodes?.a?.measure(),(f??=new Set).add(E));for(x=0;x<a;x+=1){if(b=e[x],A=i(b,x),E=o.get(A).e,t.outrogroups!==null)for(const J of t.outrogroups)J.pending.delete(E),J.done.delete(E);if((E.f&Yt)!==0&&(Zs(E),r&&(E.nodes?.a?.unfix(),(f??=new Set).delete(E))),(E.f&Ct)!==0)if(E.f^=Ct,r&&E.nodes?.a?.unfix(),E===c)Lr(E,null,n),Zs(E);else{var P=d?d.next:c;E===t.effect.last&&(t.effect.last=E.prev),E.prev&&(E.prev.next=E.next),E.next&&(E.next.prev=E.prev),Fn(t,d,E),Fn(t,E,P),Lr(E,P,n),Zs(E),d=E,v=[],g=[],c=Nr(d.next);continue}if(E!==c){if(u!==void 0&&u.has(E)){if(v.length<g.length){var D=g[0],K;d=D.prev;var S=v[0],L=v[v.length-1];for(K=0;K<v.length;K+=1)Lr(v[K],D,n);for(K=0;K<g.length;K+=1)u.delete(g[K]);Fn(t,S.prev,L.next),Fn(t,d,S),Fn(t,L,D),c=D,d=L,x-=1,v=[],g=[]}else u.delete(E),Lr(E,c,n),Fn(t,E.prev,E.next),Fn(t,E,d===null?t.effect.first:d.next),Fn(t,d,E),d=E;continue}for(v=[],g=[];c!==null&&c!==E;)(u??=new Set).add(c),g.push(c),c=Nr(c.next);if(c===null)continue}(E.f&Ct)===0&&v.push(E),d=E,c=Nr(E.next)}if(t.outrogroups!==null){for(const J of t.outrogroups)J.pending.size===0&&(uc(t,jo(J.done)),t.outrogroups?.delete(J));t.outrogroups.size===0&&(t.outrogroups=null)}if(c!==null||u!==void 0){var ie=[];if(u!==void 0)for(E of u)(E.f&Yt)===0&&ie.push(E);for(;c!==null;)(c.f&(Yt|Ct))===0&&c!==t.fallback&&ie.push(c),c=Nr(c.next);var T=ie.length;if(T>0){var Z=(s&xf)!==0&&a===0?n:null;if(r){for(x=0;x<T;x+=1){var V=ie[x].nodes?.a;V?.measure(),V?.capture_size()}for(x=0;x<T;x+=1)ie[x].nodes?.a?.set_position();for(x=0;x<T;x+=1)ie[x].nodes?.a?.set_transform()}Vy(t,ie,Z)}}r&&Bc(()=>{if(f!==void 0)for(E of f)E.nodes?.a?.apply()})}function Ky(t,e,n,s,i,r,a,o){var c=(a&sg)!==0?(a&ag)===0?Hg(n,!1,!1):ea(n):null,u=(a&ig)!==0?ea(i):null;return{v:c,i:u,e:Xs(()=>(r(e,c??n,u??i,o),()=>{t.delete(s)}))}}function Lr(t,e,n){if(t.nodes)for(var s=t.nodes.start,i=t.nodes.end,r=e&&(e.f&Ct)===0?e.nodes.start:n;s!==null;){var a=Ea(s);if(Ko(r,s),s===i)return;s=a}}function Fn(t,e,n){e===null?t.effect.first=n:e.next=n,n===null?t.effect.last=e:n.prev=e}function Fe(t,e,n,s,i,r){var a=t[Zl];if(a!==n||a===void 0||Ff){var o=Hy(n,s,r);o==null?jc(t,"class"):t.className=o,t[Zl]=n}else if(r&&i!==r)for(var c in r){var u=!!r[c];(i==null||u!==!!i[c])&&sy(t,c,u)}return r}function qy(t,e){e?ey(t,"selected")||qf(t,"selected",""):jc(t,"selected")}function Gy(t,e){var n=t.__defaultValue,s=t.multiple,i=s?n??[]:null;if(!(s&&!Wi(i))){t.selectedIndex;for(var r of t.options){var a=Zi(r);qy(r,s?up(i,a):Vf(a,n))}}}function Zc(t,e,n=!1){if(t.multiple){if(e==null)return;if(!Wi(e))return cg();for(var s of t.options)s.selected=up(e,Zi(s));return}for(s of t.options){var i=Zi(s);if(Vf(i,e)){t.size>1&&!s.selected?t.selectedIndex=s.index:s.selected=!0;return}}(!n||e!==void 0)&&(t.selectedIndex=-1)}function to(t){var e=new MutationObserver(n=>{n.every(Yy)||("__defaultValue"in t&&Gy(t),"__value"in t&&Zc(t,t.__value))});e.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),tp(()=>{e.disconnect()})}function Al(t,e,n=e){var s=new WeakSet,i=!0;qc(t,"change",r=>{var a=r?"[selected]":":checked",o;if(t.multiple)o=[].map.call(t.querySelectorAll(a),Zi);else{var c=t.querySelector(a)??t.querySelector("option:not([disabled])");o=c&&Zi(c)}n(o),t.__value=o,st!==null&&s.add(st)}),cy(()=>{var r=e();if(t===document.activeElement&&s.has(Mt)){if(t.multiple&&Wi(r))for(let o=0;o<r.length;o++)r[o];return}if(Zc(t,r,i),i&&r===void 0){var a=t.querySelector(":checked");a!==null&&(r=Zi(a),n(r))}t.__value=r,i=!1})}function Zi(t){return"__value"in t?t.__value:t.value}function Yy(t){if(t.target.closest("selectedcontent")!==null)return!0;if(t.type==="childList"){var e=[...t.addedNodes,...t.removedNodes];return e.length>0&&e.every(n=>n.nodeName==="SELECTEDCONTENT")}return!1}const Qy=Symbol("is custom element"),Jy=Symbol("is html");function go(t,e){var n=eu(t);n.value===(n.value=e??void 0)||typeof e=="string"&&t.value===e||Jg(t,e)}function ys(t,e){var n=eu(t);n.checked!==(n.checked=e??void 0)&&Xg(t,e)}function wn(t,e,n,s){var i=eu(t),r=i[e];r!==(i[e]=n)&&(n==null?jc(t,e):typeof n!="string"&&Xy(t).has(e)?t[e]=n:qf(t,e,n))}function eu(t){return t[Nf]??={[Qy]:Gf(t).includes("-"),[Jy]:t.namespaceURI===og}}var nh=new Map;function Xy(t){var e=Zg(t,"is"),n=e||Gf(t),s=nh.get(n);if(s)return s;s=new Set,(!customElements||!(e||n.includes("-"))||customElements.get(e||n.toLowerCase()))&&nh.set(n,s);for(var i,r=t,a=Element.prototype;a!==r;){i=Cf(r);for(var o in i)i[o].set&&o!=="innerHTML"&&o!=="textContent"&&o!=="innerText"&&s.add(o);r=Uc(r)}return s}function et(t,e,n=e){var s=new WeakSet;qc(t,"input",async i=>{var r=i?t.defaultValue:t.value;if(r=Nl(t)?xl(r):r,n(r),st!==null&&s.add(st),await by(),r!==(r=e())){var a=t.selectionStart,o=t.selectionEnd,c=t.value.length;if(t.value=r??"",o!==null){var u=t.value.length;a===o&&o===c&&u>c?(t.selectionStart=u,t.selectionEnd=u):(t.selectionStart=a,t.selectionEnd=Math.min(o,u))}}}),mr(e)==null&&t.value&&(n(Nl(t)?xl(t.value):t.value),st!==null&&s.add(st)),sp(()=>{var i=e();t===document.activeElement&&s.has(Mt)||Nl(t)&&i===xl(t.value)||t.type==="date"&&!i&&!t.value||i!==t.value&&(t.value=i??"")})}function Ha(t,e,n=e){qc(t,"change",s=>{var i=s?t.defaultChecked:t.checked;n(i)}),mr(e)==null&&n(t.checked),sp(()=>{var s=e();t.checked=!!s})}function Nl(t){var e=t.type;return e==="number"||e==="range"}function xl(t){return t===""?null:+t}function tu(t=!1){const e=dt,n=e.l.u;if(!n)return;let s=()=>Sy(e.s);if(t){let i=0,r={};const a=zo(()=>{let o=!1;const c=e.s;for(const u in c)c[u]!==r[u]&&(r[u]=c[u],o=!0);return o&&i++,i});s=()=>l(a)}n.b.length&&oy(()=>{sh(e,s),Jl(n.b)}),ai(()=>{const i=mr(()=>n.m.map(Jm));return()=>{for(const r of i)typeof r=="function"&&r()}}),n.a.length&&ai(()=>{sh(e,s),Jl(n.a)})}function sh(t,e){if(t.l.s)for(const n of t.l.s)l(n);e()}function Zy(t){var e=ea(0);return function(){return arguments.length===1?(w(e,l(e)+1),arguments[0]):(l(e),t())}}function Pp(t,e,n,s){var i=s,r=!0,a=()=>(r&&(r=!1,i=s),i),o;o=t[e],o===void 0&&s!==void 0&&(o=a());var c;return c=()=>{var u=t[e];return u===void 0?a():(r=!0,u)},c}function Mp(t){dt===null&&Df(),ya&&dt.l!==null?ew(dt).m.push(t):ai(()=>{const e=mr(t);if(typeof e=="function")return e})}function Op(t){dt===null&&Df(),Mp(()=>()=>mr(t))}function ew(t){var e=t.l;return e.u??={a:[],b:[],m:[]}}Vg();const tw="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(tw);Eg();const nw=()=>{};var ih={};/**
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
 */const Dp={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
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
 */const q=function(t,e){if(!t)throw gr(e)},gr=function(t){return new Error("Firebase Database ("+Dp.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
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
 */const Lp=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},sw=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],a=t[n++],o=t[n++],c=((i&7)<<18|(r&63)<<12|(a&63)<<6|o&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const r=t[n++],a=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|a&63)}}return e.join("")},nu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],a=i+1<t.length,o=a?t[i+1]:0,c=i+2<t.length,u=c?t[i+2]:0,d=r>>2,f=(r&3)<<4|o>>4;let v=(o&15)<<2|u>>6,g=u&63;c||(g=64,a||(v=64)),s.push(n[d],n[f],n[v],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Lp(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):sw(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],o=i<t.length?n[t.charAt(i)]:0;++i;const u=i<t.length?n[t.charAt(i)]:64;++i;const f=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||o==null||u==null||f==null)throw new iw;const v=r<<2|o>>4;if(s.push(v),u!==64){const g=o<<4&240|u>>2;if(s.push(g),f!==64){const b=u<<6&192|f;s.push(b)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class iw extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Fp=function(t){const e=Lp(t);return nu.encodeByteArray(e,!0)},yo=function(t){return Fp(t).replace(/\./g,"")},wo=function(t){try{return nu.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function rw(t){return Up(void 0,t)}function Up(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!aw(n)||(t[n]=Up(t[n],e[n]));return t}function aw(t){return t!=="__proto__"}/**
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
 */function ow(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const lw=()=>ow().__FIREBASE_DEFAULTS__,cw=()=>{if(typeof process>"u"||typeof ih>"u")return;const t=ih.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},uw=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&wo(t[1]);return e&&JSON.parse(e)},su=()=>{try{return nw()||lw()||cw()||uw()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Bp=t=>{var e,n;return(n=(e=su())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},dw=t=>{const e=Bp(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Wp=()=>{var t;return(t=su())===null||t===void 0?void 0:t.config},$p=t=>{var e;return(e=su())===null||e===void 0?void 0:e[`_${t}`]};/**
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
 */class Ia{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function yr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Hp(t){return(await fetch(t,{credentials:"include"})).ok}/**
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
 */function hw(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t);return[yo(JSON.stringify(n)),yo(JSON.stringify(a)),""].join(".")}const Vr={};function fw(){const t={prod:[],emulator:[]};for(const e of Object.keys(Vr))Vr[e]?t.emulator.push(e):t.prod.push(e);return t}function pw(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let rh=!1;function Vp(t,e){if(typeof window>"u"||typeof document>"u"||!yr(window.location.host)||Vr[t]===e||Vr[t]||rh)return;Vr[t]=e;function n(v){return`__firebase__banner__${v}`}const s="__firebase__banner",r=fw().prod.length>0;function a(){const v=document.getElementById(s);v&&v.remove()}function o(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function c(v,g){v.setAttribute("width","24"),v.setAttribute("id",g),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function u(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{rh=!0,a()},v}function d(v,g){v.setAttribute("id",g),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function f(){const v=pw(s),g=n("text"),b=document.getElementById(g)||document.createElement("span"),A=n("learnmore"),E=document.getElementById(A)||document.createElement("a"),x=n("preprendIcon"),P=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const D=v.element;o(D),d(E,A);const K=u();c(P,x),D.append(P,b,E,K),document.body.appendChild(D)}r?(b.innerText="Preview backend disconnected.",P.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(P.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,b.innerText="Preview backend running in this workspace."),b.setAttribute("id",g)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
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
 */function ln(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function iu(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ln())}function vw(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function _w(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function jp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function mw(){const t=ln();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function gw(){return Dp.NODE_ADMIN===!0}function yw(){try{return typeof indexedDB=="object"}catch{return!1}}function ww(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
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
 */const bw="FirebaseError";class hi extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=bw,Object.setPrototypeOf(this,hi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Sa.prototype.create)}}class Sa{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],a=r?Ew(r,s):"Error",o=`${this.serviceName}: ${a} (${i}).`;return new hi(i,o,s)}}function Ew(t,e){return t.replace(Iw,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const Iw=/\{\$([^}]+)}/g;/**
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
 */function ra(t){return JSON.parse(t)}function Rt(t){return JSON.stringify(t)}/**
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
 */const zp=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=ra(wo(r[0])||""),n=ra(wo(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},Sw=function(t){const e=zp(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},kw=function(t){const e=zp(t).claims;return typeof e=="object"&&e.admin===!0};/**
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
 */function us(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ur(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function dc(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function bo(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function Pi(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],a=e[i];if(ah(r)&&ah(a)){if(!Pi(r,a))return!1}else if(r!==a)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function ah(t){return t!==null&&typeof t=="object"}/**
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
 */function wr(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Fr(t){const e={};return t.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function Ur(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}/**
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
 */class Cw{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let f=0;f<16;f++)s[f]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let f=0;f<16;f++)s[f]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let f=16;f<80;f++){const v=s[f-3]^s[f-8]^s[f-14]^s[f-16];s[f]=(v<<1|v>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],a=this.chain_[2],o=this.chain_[3],c=this.chain_[4],u,d;for(let f=0;f<80;f++){f<40?f<20?(u=o^r&(a^o),d=1518500249):(u=r^a^o,d=1859775393):f<60?(u=r&a|o&(r|a),d=2400959708):(u=r^a^o,d=3395469782);const v=(i<<5|i>>>27)+u+c+d+s[f]&4294967295;c=o,o=a,a=(r<<30|r>>>2)&4294967295,r=i,i=v}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+a&4294967295,this.chain_[3]=this.chain_[3]+o&4294967295,this.chain_[4]=this.chain_[4]+c&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let a=this.inbuf_;for(;i<n;){if(a===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[a]=e.charCodeAt(i),++a,++i,a===this.blockSize){this.compress_(r),a=0;break}}else for(;i<n;)if(r[a]=e[i],++a,++i,a===this.blockSize){this.compress_(r),a=0;break}}this.inbuf_=a,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function Tw(t,e){const n=new Aw(t,e);return n.subscribe.bind(n)}class Aw{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");Nw(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Rl),i.error===void 0&&(i.error=Rl),i.complete===void 0&&(i.complete=Rl);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Nw(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Rl(){}function Qo(t,e){return`${t} failed: ${e} argument `}/**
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
 */const xw=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,q(s<t.length,"Surrogate pair missing trail surrogate.");const a=t.charCodeAt(s)-56320;i=65536+(r<<10)+a}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Jo=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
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
 */function Qt(t){return t&&t._delegate?t._delegate:t}class Mi{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const wi="[DEFAULT]";/**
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
 */class Rw{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Ia;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e?.identifier),i=(n=e?.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Mw(e))try{this.getOrInitializeService({instanceIdentifier:wi})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=wi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=wi){return this.instances.has(e)}getOptions(e=wi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,a]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(r);s===o&&a.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const a=this.instances.get(i);return a&&e(a,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Pw(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=wi){return this.component?this.component.multipleInstances?e:wi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Pw(t){return t===wi?void 0:t}function Mw(t){return t.instantiationMode==="EAGER"}/**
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
 */class Ow{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Rw(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Ge;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ge||(Ge={}));const Dw={debug:Ge.DEBUG,verbose:Ge.VERBOSE,info:Ge.INFO,warn:Ge.WARN,error:Ge.ERROR,silent:Ge.SILENT},Lw=Ge.INFO,Fw={[Ge.DEBUG]:"log",[Ge.VERBOSE]:"log",[Ge.INFO]:"info",[Ge.WARN]:"warn",[Ge.ERROR]:"error"},Uw=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=Fw[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ru{constructor(e){this.name=e,this._logLevel=Lw,this._logHandler=Uw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Dw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ge.DEBUG,...e),this._logHandler(this,Ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ge.VERBOSE,...e),this._logHandler(this,Ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ge.INFO,...e),this._logHandler(this,Ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ge.WARN,...e),this._logHandler(this,Ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ge.ERROR,...e),this._logHandler(this,Ge.ERROR,...e)}}const Bw=(t,e)=>e.some(n=>t instanceof n);let oh,lh;function Ww(){return oh||(oh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function $w(){return lh||(lh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Kp=new WeakMap,hc=new WeakMap,qp=new WeakMap,Pl=new WeakMap,au=new WeakMap;function Hw(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",a)},r=()=>{n(ei(t.result)),i()},a=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",a)});return e.then(n=>{n instanceof IDBCursor&&Kp.set(n,t)}).catch(()=>{}),au.set(e,t),e}function Vw(t){if(hc.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",a),t.removeEventListener("abort",a)},r=()=>{n(),i()},a=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",a),t.addEventListener("abort",a)});hc.set(t,e)}let fc={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return hc.get(t);if(e==="objectStoreNames")return t.objectStoreNames||qp.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return ei(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function jw(t){fc=t(fc)}function zw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ml(this),e,...n);return qp.set(s,e.sort?e.sort():[e]),ei(s)}:$w().includes(t)?function(...e){return t.apply(Ml(this),e),ei(Kp.get(this))}:function(...e){return ei(t.apply(Ml(this),e))}}function Kw(t){return typeof t=="function"?zw(t):(t instanceof IDBTransaction&&Vw(t),Bw(t,Ww())?new Proxy(t,fc):t)}function ei(t){if(t instanceof IDBRequest)return Hw(t);if(Pl.has(t))return Pl.get(t);const e=Kw(t);return e!==t&&(Pl.set(t,e),au.set(e,t)),e}const Ml=t=>au.get(t);function qw(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const a=indexedDB.open(t,e),o=ei(a);return s&&a.addEventListener("upgradeneeded",c=>{s(ei(a.result),c.oldVersion,c.newVersion,ei(a.transaction),c)}),n&&a.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),o.then(c=>{r&&c.addEventListener("close",()=>r()),i&&c.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),o}const Gw=["get","getKey","getAll","getAllKeys","count"],Yw=["put","add","delete","clear"],Ol=new Map;function ch(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ol.get(e))return Ol.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Yw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Gw.includes(n)))return;const r=async function(a,...o){const c=this.transaction(a,i?"readwrite":"readonly");let u=c.store;return s&&(u=u.index(o.shift())),(await Promise.all([u[n](...o),i&&c.done]))[0]};return Ol.set(e,r),r}jw(t=>({...t,get:(e,n,s)=>ch(e,n)||t.get(e,n,s),has:(e,n)=>!!ch(e,n)||t.has(e,n)}));/**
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
 */class Qw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Jw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Jw(t){const e=t.getComponent();return e?.type==="VERSION"}const pc="@firebase/app",uh="0.13.2";/**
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
 */const As=new ru("@firebase/app"),Xw="@firebase/app-compat",Zw="@firebase/analytics-compat",eb="@firebase/analytics",tb="@firebase/app-check-compat",nb="@firebase/app-check",sb="@firebase/auth",ib="@firebase/auth-compat",rb="@firebase/database",ab="@firebase/data-connect",ob="@firebase/database-compat",lb="@firebase/functions",cb="@firebase/functions-compat",ub="@firebase/installations",db="@firebase/installations-compat",hb="@firebase/messaging",fb="@firebase/messaging-compat",pb="@firebase/performance",vb="@firebase/performance-compat",_b="@firebase/remote-config",mb="@firebase/remote-config-compat",gb="@firebase/storage",yb="@firebase/storage-compat",wb="@firebase/firestore",bb="@firebase/ai",Eb="@firebase/firestore-compat",Ib="firebase",Sb="11.10.0";/**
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
 */const vc="[DEFAULT]",kb={[pc]:"fire-core",[Xw]:"fire-core-compat",[eb]:"fire-analytics",[Zw]:"fire-analytics-compat",[nb]:"fire-app-check",[tb]:"fire-app-check-compat",[sb]:"fire-auth",[ib]:"fire-auth-compat",[rb]:"fire-rtdb",[ab]:"fire-data-connect",[ob]:"fire-rtdb-compat",[lb]:"fire-fn",[cb]:"fire-fn-compat",[ub]:"fire-iid",[db]:"fire-iid-compat",[hb]:"fire-fcm",[fb]:"fire-fcm-compat",[pb]:"fire-perf",[vb]:"fire-perf-compat",[_b]:"fire-rc",[mb]:"fire-rc-compat",[gb]:"fire-gcs",[yb]:"fire-gcs-compat",[wb]:"fire-fst",[Eb]:"fire-fst-compat",[bb]:"fire-vertex","fire-js":"fire-js",[Ib]:"fire-js-all"};/**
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
 */const Eo=new Map,Cb=new Map,_c=new Map;function dh(t,e){try{t.container.addComponent(e)}catch(n){As.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function dr(t){const e=t.name;if(_c.has(e))return As.debug(`There were multiple attempts to register component ${e}.`),!1;_c.set(e,t);for(const n of Eo.values())dh(n,t);for(const n of Cb.values())dh(n,t);return!0}function ou(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Nn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const Tb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ti=new Sa("app","Firebase",Tb);/**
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
 */class Ab{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Mi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ti.create("app-deleted",{appName:this._name})}}/**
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
 */const br=Sb;function Gp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:vc,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw ti.create("bad-app-name",{appName:String(i)});if(n||(n=Wp()),!n)throw ti.create("no-options");const r=Eo.get(i);if(r){if(Pi(n,r.options)&&Pi(s,r.config))return r;throw ti.create("duplicate-app",{appName:i})}const a=new Ow(i);for(const c of _c.values())a.addComponent(c);const o=new Ab(n,s,a);return Eo.set(i,o),o}function Yp(t=vc){const e=Eo.get(t);if(!e&&t===vc&&Wp())return Gp();if(!e)throw ti.create("no-app",{appName:t});return e}function ni(t,e,n){var s;let i=(s=kb[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),a=e.match(/\s|\//);if(r||a){const o=[`Unable to register library "${i}" with version "${e}":`];r&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&a&&o.push("and"),a&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),As.warn(o.join(" "));return}dr(new Mi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const Nb="firebase-heartbeat-database",xb=1,aa="firebase-heartbeat-store";let Dl=null;function Qp(){return Dl||(Dl=qw(Nb,xb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(aa)}catch(n){console.warn(n)}}}}).catch(t=>{throw ti.create("idb-open",{originalErrorMessage:t.message})})),Dl}async function Rb(t){try{const n=(await Qp()).transaction(aa),s=await n.objectStore(aa).get(Jp(t));return await n.done,s}catch(e){if(e instanceof hi)As.warn(e.message);else{const n=ti.create("idb-get",{originalErrorMessage:e?.message});As.warn(n.message)}}}async function hh(t,e){try{const s=(await Qp()).transaction(aa,"readwrite");await s.objectStore(aa).put(e,Jp(t)),await s.done}catch(n){if(n instanceof hi)As.warn(n.message);else{const s=ti.create("idb-set",{originalErrorMessage:n?.message});As.warn(s.message)}}}function Jp(t){return`${t.name}!${t.options.appId}`}/**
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
 */const Pb=1024,Mb=30;class Ob{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Lb(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=fh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(a=>a.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>Mb){const a=Fb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){As.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=fh(),{heartbeatsToSend:s,unsentEntries:i}=Db(this._heartbeatsCache.heartbeats),r=yo(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return As.warn(n),""}}}function fh(){return new Date().toISOString().substring(0,10)}function Db(t,e=Pb){const n=[];let s=t.slice();for(const i of t){const r=n.find(a=>a.agent===i.agent);if(r){if(r.dates.push(i.date),ph(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),ph(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class Lb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return yw()?ww().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Rb(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return hh(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return hh(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function ph(t){return yo(JSON.stringify({version:2,heartbeats:t})).length}function Fb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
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
 */function Ub(t){dr(new Mi("platform-logger",e=>new Qw(e),"PRIVATE")),dr(new Mi("heartbeat",e=>new Ob(e),"PRIVATE")),ni(pc,uh,t),ni(pc,uh,"esm2017"),ni("fire-js","")}Ub("");function lu(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(t);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(t,s[i])&&(n[s[i]]=t[s[i]]);return n}function Xp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Bb=Xp,Zp=new Sa("auth","Firebase",Xp());/**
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
 */const Io=new ru("@firebase/auth");function Wb(t,...e){Io.logLevel<=Ge.WARN&&Io.warn(`Auth (${br}): ${t}`,...e)}function no(t,...e){Io.logLevel<=Ge.ERROR&&Io.error(`Auth (${br}): ${t}`,...e)}/**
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
 */function zn(t,...e){throw cu(t,...e)}function ss(t,...e){return cu(t,...e)}function ev(t,e,n){const s=Object.assign(Object.assign({},Bb()),{[e]:n});return new Sa("auth","Firebase",s).create(e,{appName:t.name})}function ks(t){return ev(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function cu(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return Zp.create(t,...e)}function _e(t,e,...n){if(!t)throw cu(e,...n)}function bs(t){const e="INTERNAL ASSERTION FAILED: "+t;throw no(e),new Error(e)}function Ns(t,e){t||bs(e)}/**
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
 */function mc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function $b(){return vh()==="http:"||vh()==="https:"}function vh(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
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
 */function Hb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&($b()||_w()||"connection"in navigator)?navigator.onLine:!0}function Vb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class ka{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ns(n>e,"Short delay should be less than long delay!"),this.isMobile=iu()||jp()}get(){return Hb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function uu(t,e){Ns(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class tv{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;bs("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;bs("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;bs("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const jb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const zb=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Kb=new ka(3e4,6e4);function fi(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function pi(t,e,n,s,i={}){return nv(t,i,async()=>{let r={},a={};s&&(e==="GET"?a=s:r={body:JSON.stringify(s)});const o=wr(Object.assign({key:t.config.apiKey},a)).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const u=Object.assign({method:e,headers:c},r);return vw()||(u.referrerPolicy="no-referrer"),t.emulatorConfig&&yr(t.emulatorConfig.host)&&(u.credentials="include"),tv.fetch()(await sv(t,t.config.apiHost,n,o),u)})}async function nv(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},jb),e);try{const i=new Gb(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const a=await r.json();if("needConfirmation"in a)throw Va(t,"account-exists-with-different-credential",a);if(r.ok&&!("errorMessage"in a))return a;{const o=r.ok?a.errorMessage:a.error.message,[c,u]=o.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Va(t,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw Va(t,"email-already-in-use",a);if(c==="USER_DISABLED")throw Va(t,"user-disabled",a);const d=s[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw ev(t,d,u);zn(t,d)}}catch(i){if(i instanceof hi)throw i;zn(t,"network-request-failed",{message:String(i)})}}async function Ca(t,e,n,s,i={}){const r=await pi(t,e,n,s,i);return"mfaPendingCredential"in r&&zn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function sv(t,e,n,s){const i=`${e}${n}?${s}`,r=t,a=r.config.emulator?uu(t.config,i):`${t.config.apiScheme}://${i}`;return zb.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(a).toString():a}function qb(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Gb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(ss(this.auth,"network-request-failed")),Kb.get())})}}function Va(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=ss(t,e,s);return i.customData._tokenResponse=n,i}function _h(t){return t!==void 0&&t.enterprise!==void 0}class Yb{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return qb(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Qb(t,e){return pi(t,"GET","/v2/recaptchaConfig",fi(t,e))}/**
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
 */async function Jb(t,e){return pi(t,"POST","/v1/accounts:delete",e)}async function So(t,e){return pi(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function jr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Xb(t,e=!1){const n=Qt(t),s=await n.getIdToken(e),i=du(s);_e(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,a=r?.sign_in_provider;return{claims:i,token:s,authTime:jr(Ll(i.auth_time)),issuedAtTime:jr(Ll(i.iat)),expirationTime:jr(Ll(i.exp)),signInProvider:a||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Ll(t){return Number(t)*1e3}function du(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return no("JWT malformed, contained fewer than 3 sections"),null;try{const i=wo(n);return i?JSON.parse(i):(no("Failed to decode base64 JWT payload"),null)}catch(i){return no("Caught error parsing JWT payload as JSON",i?.toString()),null}}function mh(t){const e=du(t);return _e(e,"internal-error"),_e(typeof e.exp<"u","internal-error"),_e(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function oa(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof hi&&Zb(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Zb({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class eE{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class gc{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=jr(this.lastLoginAt),this.creationTime=jr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ko(t){var e;const n=t.auth,s=await t.getIdToken(),i=await oa(t,So(n,{idToken:s}));_e(i?.users.length,n,"internal-error");const r=i.users[0];t._notifyReloadListener(r);const a=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?iv(r.providerUserInfo):[],o=nE(t.providerData,a),c=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!o?.length,d=c?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:o,metadata:new gc(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(t,f)}async function tE(t){const e=Qt(t);await ko(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function nE(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function iv(t){return t.map(e=>{var{providerId:n}=e,s=lu(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function sE(t,e){const n=await nv(t,{},async()=>{const s=wr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,a=await sv(t,i,"/v1/token",`key=${r}`),o=await t._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:o,body:s};return t.emulatorConfig&&yr(t.emulatorConfig.host)&&(c.credentials="include"),tv.fetch()(a,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function iE(t,e){return pi(t,"POST","/v2/accounts:revokeToken",fi(t,e))}/**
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
 */class er{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){_e(e.idToken,"internal-error"),_e(typeof e.idToken<"u","internal-error"),_e(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):mh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){_e(e.length!==0,"internal-error");const n=mh(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(_e(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await sE(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,a=new er;return s&&(_e(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),i&&(_e(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),r&&(_e(typeof r=="number","internal-error",{appName:e}),a.expirationTime=r),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new er,this.toJSON())}_performRefresh(){return bs("not implemented")}}/**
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
 */function $s(t,e){_e(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Wn{constructor(e){var{uid:n,auth:s,stsTokenManager:i}=e,r=lu(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new eE(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new gc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await oa(this,this.stsTokenManager.getToken(this.auth,e));return _e(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Xb(this,e)}reload(){return tE(this)}_assign(e){this!==e&&(_e(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Wn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){_e(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await ko(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Nn(this.auth.app))return Promise.reject(ks(this.auth));const e=await this.getIdToken();return await oa(this,Jb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,i,r,a,o,c,u,d;const f=(s=n.displayName)!==null&&s!==void 0?s:void 0,v=(i=n.email)!==null&&i!==void 0?i:void 0,g=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,b=(a=n.photoURL)!==null&&a!==void 0?a:void 0,A=(o=n.tenantId)!==null&&o!==void 0?o:void 0,E=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,x=(u=n.createdAt)!==null&&u!==void 0?u:void 0,P=(d=n.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:D,emailVerified:K,isAnonymous:S,providerData:L,stsTokenManager:ie}=n;_e(D&&ie,e,"internal-error");const T=er.fromJSON(this.name,ie);_e(typeof D=="string",e,"internal-error"),$s(f,e.name),$s(v,e.name),_e(typeof K=="boolean",e,"internal-error"),_e(typeof S=="boolean",e,"internal-error"),$s(g,e.name),$s(b,e.name),$s(A,e.name),$s(E,e.name),$s(x,e.name),$s(P,e.name);const Z=new Wn({uid:D,auth:e,email:v,emailVerified:K,displayName:f,isAnonymous:S,photoURL:b,phoneNumber:g,tenantId:A,stsTokenManager:T,createdAt:x,lastLoginAt:P});return L&&Array.isArray(L)&&(Z.providerData=L.map(V=>Object.assign({},V))),E&&(Z._redirectEventId=E),Z}static async _fromIdTokenResponse(e,n,s=!1){const i=new er;i.updateFromServerResponse(n);const r=new Wn({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await ko(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];_e(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?iv(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!r?.length,o=new er;o.updateFromIdToken(s);const c=new Wn({uid:i.localId,auth:e,stsTokenManager:o,isAnonymous:a}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new gc(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(c,u),c}}/**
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
 */const gh=new Map;function Es(t){Ns(t instanceof Function,"Expected a class definition");let e=gh.get(t);return e?(Ns(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,gh.set(t,e),e)}/**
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
 */class rv{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}rv.type="NONE";const yh=rv;/**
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
 */function so(t,e,n){return`firebase:${t}:${e}:${n}`}class tr{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=so(this.userKey,i.apiKey,r),this.fullPersistenceKey=so("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await So(this.auth,{idToken:e}).catch(()=>{});return n?Wn._fromGetAccountInfoResponse(this.auth,n,e):null}return Wn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new tr(Es(yh),e,s);const i=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let r=i[0]||Es(yh);const a=so(s,e.config.apiKey,e.name);let o=null;for(const u of n)try{const d=await u._get(a);if(d){let f;if(typeof d=="string"){const v=await So(e,{idToken:d}).catch(()=>{});if(!v)break;f=await Wn._fromGetAccountInfoResponse(e,v,d)}else f=Wn._fromJSON(e,d);u!==r&&(o=f),r=u;break}}catch{}const c=i.filter(u=>u._shouldAllowMigration);return!r._shouldAllowMigration||!c.length?new tr(r,e,s):(r=c[0],o&&await r._set(a,o.toJSON()),await Promise.all(n.map(async u=>{if(u!==r)try{await u._remove(a)}catch{}})),new tr(r,e,s))}}/**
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
 */function wh(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(cv(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(av(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(dv(e))return"Blackberry";if(hv(e))return"Webos";if(ov(e))return"Safari";if((e.includes("chrome/")||lv(e))&&!e.includes("edge/"))return"Chrome";if(uv(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if(s?.length===2)return s[1]}return"Other"}function av(t=ln()){return/firefox\//i.test(t)}function ov(t=ln()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function lv(t=ln()){return/crios\//i.test(t)}function cv(t=ln()){return/iemobile/i.test(t)}function uv(t=ln()){return/android/i.test(t)}function dv(t=ln()){return/blackberry/i.test(t)}function hv(t=ln()){return/webos/i.test(t)}function hu(t=ln()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function rE(t=ln()){var e;return hu(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function aE(){return mw()&&document.documentMode===10}function fv(t=ln()){return hu(t)||uv(t)||hv(t)||dv(t)||/windows phone/i.test(t)||cv(t)}/**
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
 */function pv(t,e=[]){let n;switch(t){case"Browser":n=wh(ln());break;case"Worker":n=`${wh(ln())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${br}/${s}`}/**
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
 */class oE{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((a,o)=>{try{const c=e(r);a(c)}catch(c){o(c)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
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
 */async function lE(t,e={}){return pi(t,"GET","/v2/passwordPolicy",fi(t,e))}/**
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
 */const cE=6;class uE{constructor(e){var n,s,i,r;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=a.minPasswordLength)!==null&&n!==void 0?n:cE,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,i,r,a,o;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(s=c.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(r=c.containsUppercaseLetter)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(a=c.containsNumericCharacter)!==null&&a!==void 0?a:!0),c.isValid&&(c.isValid=(o=c.containsNonAlphanumericCharacter)!==null&&o!==void 0?o:!0),c}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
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
 */class dE{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new bh(this),this.idTokenSubscription=new bh(this),this.beforeStateQueue=new oE(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Zp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Es(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await tr.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await So(this,{idToken:e}),s=await Wn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Nn(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,o=i?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return _e(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await ko(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Vb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Nn(this.app))return Promise.reject(ks(this));const n=e?Qt(e):null;return n&&_e(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&_e(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Nn(this.app)?Promise.reject(ks(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Nn(this.app)?Promise.reject(ks(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Es(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await lE(this),n=new uE(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Sa("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await iE(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Es(e)||this._popupRedirectResolver;_e(n,this,"argument-error"),this.redirectPersistenceManager=await tr.create(this,[Es(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let a=!1;const o=this._isInitialized?Promise.resolve():this._initializationPromise;if(_e(o,this,"internal-error"),o.then(()=>{a||r(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,s,i);return()=>{a=!0,c()}}else{const c=e.addObserver(n);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return _e(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=pv(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;if(Nn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n?.error&&Wb(`Error while retrieving App Check token: ${n.error}`),n?.token}}function $i(t){return Qt(t)}class bh{constructor(e){this.auth=e,this.observer=null,this.addObserver=Tw(n=>this.observer=n)}get next(){return _e(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Xo={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function hE(t){Xo=t}function vv(t){return Xo.loadJS(t)}function fE(){return Xo.recaptchaEnterpriseScript}function pE(){return Xo.gapiScript}function vE(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class _E{constructor(){this.enterprise=new mE}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class mE{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const gE="recaptcha-enterprise",_v="NO_RECAPTCHA";class yE{constructor(e){this.type=gE,this.auth=$i(e)}async verify(e="verify",n=!1){async function s(r){if(!n){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(a,o)=>{Qb(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{const u=new Yb(c);return r.tenantId==null?r._agentRecaptchaConfig=u:r._tenantRecaptchaConfigs[r.tenantId]=u,a(u.siteKey)}}).catch(c=>{o(c)})})}function i(r,a,o){const c=window.grecaptcha;_h(c)?c.enterprise.ready(()=>{c.enterprise.execute(r,{action:e}).then(u=>{a(u)}).catch(()=>{a(_v)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new _E().execute("siteKey",{action:"verify"}):new Promise((r,a)=>{s(this.auth).then(o=>{if(!n&&_h(window.grecaptcha))i(o,r,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=fE();c.length!==0&&(c+=o),vv(c).then(()=>{i(o,r,a)}).catch(u=>{a(u)})}}).catch(o=>{a(o)})})}}async function Eh(t,e,n,s=!1,i=!1){const r=new yE(t);let a;if(i)a=_v;else try{a=await r.verify(n)}catch{a=await r.verify(n,!0)}const o=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){const c=o.phoneEnrollmentInfo.phoneNumber,u=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){const c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return s?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function yc(t,e,n,s,i){var r;if(!((r=t._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await Eh(t,e,n,n==="getOobCode");return s(t,a)}else return s(t,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await Eh(t,e,n,n==="getOobCode");return s(t,o)}else return Promise.reject(a)})}/**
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
 */function wE(t,e){const n=ou(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(Pi(r,e??{}))return i;zn(i,"already-initialized")}return n.initialize({options:e})}function bE(t,e){const n=e?.persistence||[],s=(Array.isArray(n)?n:[n]).map(Es);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e?.popupRedirectResolver)}function EE(t,e,n){const s=$i(t);_e(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=mv(e),{host:a,port:o}=IE(e),c=o===null?"":`:${o}`,u={url:`${r}//${a}${c}/`},d=Object.freeze({host:a,port:o,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){_e(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),_e(Pi(u,s.config.emulator)&&Pi(d,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=d,s.settings.appVerificationDisabledForTesting=!0,yr(a)?(Hp(`${r}//${a}${c}`),Vp("Auth",!0)):SE()}function mv(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function IE(t){const e=mv(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:Ih(s.substr(r.length+1))}}else{const[r,a]=s.split(":");return{host:r,port:Ih(a)}}}function Ih(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function SE(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class fu{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return bs("not implemented")}_getIdTokenResponse(e){return bs("not implemented")}_linkToIdToken(e,n){return bs("not implemented")}_getReauthenticationResolver(e){return bs("not implemented")}}async function kE(t,e){return pi(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function CE(t,e){return Ca(t,"POST","/v1/accounts:signInWithPassword",fi(t,e))}/**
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
 */async function TE(t,e){return Ca(t,"POST","/v1/accounts:signInWithEmailLink",fi(t,e))}async function AE(t,e){return Ca(t,"POST","/v1/accounts:signInWithEmailLink",fi(t,e))}/**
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
 */class la extends fu{constructor(e,n,s,i=null){super("password",s),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new la(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new la(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return yc(e,n,"signInWithPassword",CE);case"emailLink":return TE(e,{email:this._email,oobCode:this._password});default:zn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const s={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return yc(e,s,"signUpPassword",kE);case"emailLink":return AE(e,{idToken:n,email:this._email,oobCode:this._password});default:zn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function nr(t,e){return Ca(t,"POST","/v1/accounts:signInWithIdp",fi(t,e))}/**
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
 */const NE="http://localhost";class Oi extends fu{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Oi(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):zn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=n,r=lu(n,["providerId","signInMethod"]);if(!s||!i)return null;const a=new Oi(s,i);return a.idToken=r.idToken||void 0,a.accessToken=r.accessToken||void 0,a.secret=r.secret,a.nonce=r.nonce,a.pendingToken=r.pendingToken||null,a}_getIdTokenResponse(e){const n=this.buildRequest();return nr(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,nr(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,nr(e,n)}buildRequest(){const e={requestUri:NE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=wr(n)}return e}}/**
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
 */function xE(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function RE(t){const e=Fr(Ur(t)).link,n=e?Fr(Ur(e)).deep_link_id:null,s=Fr(Ur(t)).deep_link_id;return(s?Fr(Ur(s)).link:null)||s||n||e||t}class pu{constructor(e){var n,s,i,r,a,o;const c=Fr(Ur(e)),u=(n=c.apiKey)!==null&&n!==void 0?n:null,d=(s=c.oobCode)!==null&&s!==void 0?s:null,f=xE((i=c.mode)!==null&&i!==void 0?i:null);_e(u&&d&&f,"argument-error"),this.apiKey=u,this.operation=f,this.code=d,this.continueUrl=(r=c.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(a=c.lang)!==null&&a!==void 0?a:null,this.tenantId=(o=c.tenantId)!==null&&o!==void 0?o:null}static parseLink(e){const n=RE(e);try{return new pu(n)}catch{return null}}}/**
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
 */class Er{constructor(){this.providerId=Er.PROVIDER_ID}static credential(e,n){return la._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=pu.parseLink(n);return _e(s,"argument-error"),la._fromEmailAndCode(e,s.code,s.tenantId)}}Er.PROVIDER_ID="password";Er.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Er.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class gv{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Ta extends gv{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Ks extends Ta{constructor(){super("facebook.com")}static credential(e){return Oi._fromParams({providerId:Ks.PROVIDER_ID,signInMethod:Ks.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ks.credentialFromTaggedObject(e)}static credentialFromError(e){return Ks.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ks.credential(e.oauthAccessToken)}catch{return null}}}Ks.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ks.PROVIDER_ID="facebook.com";/**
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
 */class qs extends Ta{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Oi._fromParams({providerId:qs.PROVIDER_ID,signInMethod:qs.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return qs.credentialFromTaggedObject(e)}static credentialFromError(e){return qs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return qs.credential(n,s)}catch{return null}}}qs.GOOGLE_SIGN_IN_METHOD="google.com";qs.PROVIDER_ID="google.com";/**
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
 */class Gs extends Ta{constructor(){super("github.com")}static credential(e){return Oi._fromParams({providerId:Gs.PROVIDER_ID,signInMethod:Gs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gs.credentialFromTaggedObject(e)}static credentialFromError(e){return Gs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gs.credential(e.oauthAccessToken)}catch{return null}}}Gs.GITHUB_SIGN_IN_METHOD="github.com";Gs.PROVIDER_ID="github.com";/**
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
 */class Ys extends Ta{constructor(){super("twitter.com")}static credential(e,n){return Oi._fromParams({providerId:Ys.PROVIDER_ID,signInMethod:Ys.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Ys.credentialFromTaggedObject(e)}static credentialFromError(e){return Ys.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Ys.credential(n,s)}catch{return null}}}Ys.TWITTER_SIGN_IN_METHOD="twitter.com";Ys.PROVIDER_ID="twitter.com";/**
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
 */async function PE(t,e){return Ca(t,"POST","/v1/accounts:signUp",fi(t,e))}/**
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
 */class Di{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await Wn._fromIdTokenResponse(e,s,i),a=Sh(s);return new Di({user:r,providerId:a,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=Sh(s);return new Di({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function Sh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class Co extends hi{constructor(e,n,s,i){var r;super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,Co.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new Co(e,n,s,i)}}function yv(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?Co._fromErrorAndOperation(t,r,e,s):r})}async function ME(t,e,n=!1){const s=await oa(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Di._forOperation(t,"link",s)}/**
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
 */async function OE(t,e,n=!1){const{auth:s}=t;if(Nn(s.app))return Promise.reject(ks(s));const i="reauthenticate";try{const r=await oa(t,yv(s,i,e,t),n);_e(r.idToken,s,"internal-error");const a=du(r.idToken);_e(a,s,"internal-error");const{sub:o}=a;return _e(t.uid===o,s,"user-mismatch"),Di._forOperation(t,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&zn(s,"user-mismatch"),r}}/**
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
 */async function wv(t,e,n=!1){if(Nn(t.app))return Promise.reject(ks(t));const s="signIn",i=await yv(t,s,e),r=await Di._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}async function DE(t,e){return wv($i(t),e)}/**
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
 */async function bv(t){const e=$i(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function LE(t,e,n){if(Nn(t.app))return Promise.reject(ks(t));const s=$i(t),a=await yc(s,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",PE).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&bv(t),c}),o=await Di._fromIdTokenResponse(s,"signIn",a);return await s._updateCurrentUser(o.user),o}function FE(t,e,n){return Nn(t.app)?Promise.reject(ks(t)):DE(Qt(t),Er.credential(e,n)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&bv(t),s})}function UE(t,e,n,s){return Qt(t).onIdTokenChanged(e,n,s)}function BE(t,e,n){return Qt(t).beforeAuthStateChanged(e,n)}function WE(t,e,n,s){return Qt(t).onAuthStateChanged(e,n,s)}function $E(t){return Qt(t).signOut()}const To="__sak";/**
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
 */class Ev{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(To,"1"),this.storage.removeItem(To),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const HE=1e3,VE=10;class Iv extends Ev{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=fv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(s);!n&&this.localCache[s]===a||this.notifyListeners(s,a)},r=this.storage.getItem(s);aE()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,VE):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},HE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Iv.type="LOCAL";const jE=Iv;/**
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
 */class Sv extends Ev{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Sv.type="SESSION";const kv=Sv;/**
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
 */function zE(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Zo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new Zo(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,a=this.handlersMap[i];if(!a?.size)return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const o=Array.from(a).map(async u=>u(n.origin,r)),c=await zE(o);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Zo.receivers=[];/**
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
 */function vu(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class KE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,a;return new Promise((o,c)=>{const u=vu("",20);i.port1.start();const d=setTimeout(()=>{c(new Error("unsupported_event"))},s);a={messageChannel:i,onMessage(f){const v=f;if(v.data.eventId===u)switch(v.data.status){case"ack":clearTimeout(d),r=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),o(v.data.response);break;default:clearTimeout(d),clearTimeout(r),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function is(){return window}function qE(t){is().location.href=t}/**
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
 */function Cv(){return typeof is().WorkerGlobalScope<"u"&&typeof is().importScripts=="function"}async function GE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function YE(){var t;return((t=navigator?.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function QE(){return Cv()?self:null}/**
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
 */const Tv="firebaseLocalStorageDb",JE=1,Ao="firebaseLocalStorage",Av="fbase_key";class Aa{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function el(t,e){return t.transaction([Ao],e?"readwrite":"readonly").objectStore(Ao)}function XE(){const t=indexedDB.deleteDatabase(Tv);return new Aa(t).toPromise()}function wc(){const t=indexedDB.open(Tv,JE);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(Ao,{keyPath:Av})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(Ao)?e(s):(s.close(),await XE(),e(await wc()))})})}async function kh(t,e,n){const s=el(t,!0).put({[Av]:e,value:n});return new Aa(s).toPromise()}async function ZE(t,e){const n=el(t,!1).get(e),s=await new Aa(n).toPromise();return s===void 0?null:s.value}function Ch(t,e){const n=el(t,!0).delete(e);return new Aa(n).toPromise()}const eI=800,tI=3;class Nv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await wc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>tI)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Cv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Zo._getInstance(QE()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await GE(),!this.activeServiceWorker)return;this.sender=new KE(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||YE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await wc();return await kh(e,To,"1"),await Ch(e,To),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>kh(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>ZE(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Ch(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=el(i,!1).getAll();return new Aa(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),eI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Nv.type="LOCAL";const nI=Nv;new ka(3e4,6e4);/**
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
 */function sI(t,e){return e?Es(e):(_e(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class _u extends fu{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return nr(e,this._buildIdpRequest())}_linkToIdToken(e,n){return nr(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return nr(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function iI(t){return wv(t.auth,new _u(t),t.bypassAuthState)}function rI(t){const{auth:e,user:n}=t;return _e(n,e,"internal-error"),OE(n,new _u(t),t.bypassAuthState)}async function aI(t){const{auth:e,user:n}=t;return _e(n,e,"internal-error"),ME(n,new _u(t),t.bypassAuthState)}/**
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
 */class xv{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:a,type:o}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(c))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return iI;case"linkViaPopup":case"linkViaRedirect":return aI;case"reauthViaPopup":case"reauthViaRedirect":return rI;default:zn(this.auth,"internal-error")}}resolve(e){Ns(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ns(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const oI=new ka(2e3,1e4);class Yi extends xv{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,Yi.currentPopupAction&&Yi.currentPopupAction.cancel(),Yi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return _e(e,this.auth,"internal-error"),e}async onExecution(){Ns(this.filter.length===1,"Popup operations only handle one event");const e=vu();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ss(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ss(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Yi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ss(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,oI.get())};e()}}Yi.currentPopupAction=null;/**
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
 */const lI="pendingRedirect",io=new Map;class cI extends xv{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=io.get(this.auth._key());if(!e){try{const s=await uI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}io.set(this.auth._key(),e)}return this.bypassAuthState||io.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function uI(t,e){const n=fI(e),s=hI(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function dI(t,e){io.set(t._key(),e)}function hI(t){return Es(t._redirectPersistence)}function fI(t){return so(lI,t.config.apiKey,t.name)}async function pI(t,e,n=!1){if(Nn(t.app))return Promise.reject(ks(t));const s=$i(t),i=sI(s,e),a=await new cI(s,i,n).execute();return a&&!n&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}/**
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
 */const vI=600*1e3;class _I{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!mI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Rv(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(ss(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=vI&&this.cachedEventUids.clear(),this.cachedEventUids.has(Th(e))}saveEventToCache(e){this.cachedEventUids.add(Th(e)),this.lastProcessedEventTime=Date.now()}}function Th(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Rv({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function mI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Rv(t);default:return!1}}/**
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
 */async function gI(t,e={}){return pi(t,"GET","/v1/projects",e)}/**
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
 */const yI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,wI=/^https?/;async function bI(t){if(t.config.emulator)return;const{authorizedDomains:e}=await gI(t);for(const n of e)try{if(EI(n))return}catch{}zn(t,"unauthorized-domain")}function EI(t){const e=mc(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const a=new URL(t);return a.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&a.hostname===s}if(!wI.test(n))return!1;if(yI.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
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
 */const II=new ka(3e4,6e4);function Ah(){const t=is().___jsl;if(t?.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function SI(t){return new Promise((e,n)=>{var s,i,r;function a(){Ah(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ah(),n(ss(t,"network-request-failed"))},timeout:II.get()})}if(!((i=(s=is().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=is().gapi)===null||r===void 0)&&r.load)a();else{const o=vE("iframefcb");return is()[o]=()=>{gapi.load?a():n(ss(t,"network-request-failed"))},vv(`${pE()}?onload=${o}`).catch(c=>n(c))}}).catch(e=>{throw ro=null,e})}let ro=null;function kI(t){return ro=ro||SI(t),ro}/**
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
 */const CI=new ka(5e3,15e3),TI="__/auth/iframe",AI="emulator/auth/iframe",NI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},xI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function RI(t){const e=t.config;_e(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?uu(e,AI):`https://${t.config.authDomain}/${TI}`,s={apiKey:e.apiKey,appName:t.name,v:br},i=xI.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${wr(s).slice(1)}`}async function PI(t){const e=await kI(t),n=is().gapi;return _e(n,t,"internal-error"),e.open({where:document.body,url:RI(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:NI,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const a=ss(t,"network-request-failed"),o=is().setTimeout(()=>{r(a)},CI.get());function c(){is().clearTimeout(o),i(s)}s.ping(c).then(c,()=>{r(a)})}))}/**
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
 */const MI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},OI=500,DI=600,LI="_blank",FI="http://localhost";class Nh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function UI(t,e,n,s=OI,i=DI){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString();let o="";const c=Object.assign(Object.assign({},MI),{width:s.toString(),height:i.toString(),top:r,left:a}),u=ln().toLowerCase();n&&(o=lv(u)?LI:n),av(u)&&(e=e||FI,c.scrollbars="yes");const d=Object.entries(c).reduce((v,[g,b])=>`${v}${g}=${b},`,"");if(rE(u)&&o!=="_self")return BI(e||"",o),new Nh(null);const f=window.open(e||"",o,d);_e(f,t,"popup-blocked");try{f.focus()}catch{}return new Nh(f)}function BI(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const WI="__/auth/handler",$I="emulator/auth/handler",HI=encodeURIComponent("fac");async function xh(t,e,n,s,i,r){_e(t.config.authDomain,t,"auth-domain-config-required"),_e(t.config.apiKey,t,"invalid-api-key");const a={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:br,eventId:i};if(e instanceof gv){e.setDefaultLanguage(t.languageCode),a.providerId=e.providerId||"",dc(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,f]of Object.entries({}))a[d]=f}if(e instanceof Ta){const d=e.getScopes().filter(f=>f!=="");d.length>0&&(a.scopes=d.join(","))}t.tenantId&&(a.tid=t.tenantId);const o=a;for(const d of Object.keys(o))o[d]===void 0&&delete o[d];const c=await t._getAppCheckToken(),u=c?`#${HI}=${encodeURIComponent(c)}`:"";return`${VI(t)}?${wr(o).slice(1)}${u}`}function VI({config:t}){return t.emulator?uu(t,$I):`https://${t.authDomain}/${WI}`}/**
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
 */const Fl="webStorageSupport";class jI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=kv,this._completeRedirectFn=pI,this._overrideRedirectResult=dI}async _openPopup(e,n,s,i){var r;Ns((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const a=await xh(e,n,s,mc(),i);return UI(e,a,vu())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await xh(e,n,s,mc(),i);return qE(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(Ns(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await PI(e),s=new _I(e);return n.register("authEvent",i=>(_e(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Fl,{type:Fl},i=>{var r;const a=(r=i?.[0])===null||r===void 0?void 0:r[Fl];a!==void 0&&n(!!a),zn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=bI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return fv()||ov()||hu()}}const zI=jI;var Rh="@firebase/auth",Ph="1.10.8";/**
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
 */class KI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){_e(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function qI(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function GI(t){dr(new Mi("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=s.options;_e(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});const c={apiKey:a,authDomain:o,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:pv(t)},u=new dE(s,i,r,c);return bE(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),dr(new Mi("auth-internal",e=>{const n=$i(e.getProvider("auth").getImmediate());return(s=>new KI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),ni(Rh,Ph,qI(t)),ni(Rh,Ph,"esm2017")}/**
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
 */const YI=300,QI=$p("authIdTokenMaxAge")||YI;let Mh=null;const JI=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>QI)return;const i=n?.token;Mh!==i&&(Mh=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function XI(t=Yp()){const e=ou(t,"auth");if(e.isInitialized())return e.getImmediate();const n=wE(t,{popupRedirectResolver:zI,persistence:[nI,jE,kv]}),s=$p("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const a=JI(r.toString());BE(n,a,()=>a(n.currentUser)),UE(n,o=>a(o))}}const i=Bp("auth");return i&&EE(n,`http://${i}`),n}function ZI(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}hE({loadJS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=ss("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",ZI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});GI("Browser");var Oh={};const Dh="@firebase/database",Lh="1.0.20";/**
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
 */let Pv="";function e1(t){Pv=t}/**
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
 */class t1{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Rt(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:ra(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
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
 */class n1{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return us(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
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
 */const Mv=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new t1(e)}}catch{}return new n1},Ii=Mv("localStorage"),s1=Mv("sessionStorage");/**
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
 */const sr=new ru("@firebase/database"),i1=(function(){let t=1;return function(){return t++}})(),Ov=function(t){const e=xw(t),n=new Cw;n.update(e);const s=n.digest();return nu.encodeByteArray(s)},Na=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=Na.apply(null,s):typeof s=="object"?e+=Rt(s):e+=s,e+=" "}return e};let zr=null,Fh=!0;const r1=function(t,e){q(!0,"Can't turn on custom loggers persistently."),sr.logLevel=Ge.VERBOSE,zr=sr.log.bind(sr)},zt=function(...t){if(Fh===!0&&(Fh=!1,zr===null&&s1.get("logging_enabled")===!0&&r1()),zr){const e=Na.apply(null,t);zr(e)}},xa=function(t){return function(...e){zt(t,...e)}},bc=function(...t){const e="FIREBASE INTERNAL ERROR: "+Na(...t);sr.error(e)},xs=function(...t){const e=`FIREBASE FATAL ERROR: ${Na(...t)}`;throw sr.error(e),new Error(e)},on=function(...t){const e="FIREBASE WARNING: "+Na(...t);sr.warn(e)},a1=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&on("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},mu=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},o1=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Li="[MIN_NAME]",li="[MAX_NAME]",Hi=function(t,e){if(t===e)return 0;if(t===Li||e===li)return-1;if(e===Li||t===li)return 1;{const n=Uh(t),s=Uh(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},l1=function(t,e){return t===e?0:t<e?-1:1},xr=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Rt(e))},gu=function(t){if(typeof t!="object"||t===null)return Rt(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Rt(e[s]),n+=":",n+=gu(t[e[s]]);return n+="}",n},Dv=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function Kt(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Lv=function(t){q(!mu(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,a,o,c;t===0?(r=0,a=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(o=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=o+s,a=Math.round(t*Math.pow(2,n-o)-Math.pow(2,n))):(r=0,a=Math.round(t/Math.pow(2,1-s-n))));const u=[];for(c=n;c;c-=1)u.push(a%2?1:0),a=Math.floor(a/2);for(c=e;c;c-=1)u.push(r%2?1:0),r=Math.floor(r/2);u.push(i?1:0),u.reverse();const d=u.join("");let f="";for(c=0;c<64;c+=8){let v=parseInt(d.substr(c,8),2).toString(16);v.length===1&&(v="0"+v),f=f+v}return f.toLowerCase()},c1=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},u1=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function d1(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}const h1=new RegExp("^-?(0*)\\d{1,10}$"),f1=-2147483648,p1=2147483647,Uh=function(t){if(h1.test(t)){const e=Number(t);if(e>=f1&&e<=p1)return e}return null},Ir=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw on("Exception was thrown by user callback.",n),e},Math.floor(0))}},v1=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Kr=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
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
 */class _1{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Nn(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n?.getImmediate({optional:!0}),this.appCheck||n?.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){on(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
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
 */class m1{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(zt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',on(e)}}class ao{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}ao.OWNER="owner";/**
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
 */const yu="5",Fv="v",Uv="s",Bv="r",Wv="f",$v=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Hv="ls",Vv="p",Ec="ac",jv="websocket",zv="long_polling";/**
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
 */class Kv{constructor(e,n,s,i,r=!1,a="",o=!1,c=!1,u=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=a,this.includeNamespaceInQueryParams=o,this.isUsingEmulator=c,this.emulatorOptions=u,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=Ii.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&Ii.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function g1(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function qv(t,e,n){q(typeof e=="string","typeof type must == string"),q(typeof n=="object","typeof params must == object");let s;if(e===jv)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===zv)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);g1(t)&&(n.ns=t.namespace);const i=[];return Kt(n,(r,a)=>{i.push(r+"="+a)}),s+i.join("&")}/**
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
 */class y1{constructor(){this.counters_={}}incrementCounter(e,n=1){us(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return rw(this.counters_)}}/**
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
 */const Ul={},Bl={};function wu(t){const e=t.toString();return Ul[e]||(Ul[e]=new y1),Ul[e]}function w1(t,e){const n=t.toString();return Bl[n]||(Bl[n]=e()),Bl[n]}/**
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
 */class b1{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&Ir(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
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
 */const Bh="start",E1="close",I1="pLPCommand",S1="pRTLPCB",Gv="id",Yv="pw",Qv="ser",k1="cb",C1="seg",T1="ts",A1="d",N1="dframe",Jv=1870,Xv=30,x1=Jv-Xv,R1=25e3,P1=3e4;class Qi{constructor(e,n,s,i,r,a,o){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=a,this.lastSessionId=o,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=xa(e),this.stats_=wu(n),this.urlFn=c=>(this.appCheckToken&&(c[Ec]=this.appCheckToken),qv(n,zv,c))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new b1(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(P1)),o1(()=>{if(this.isClosed_)return;this.scriptTagHolder=new bu((...r)=>{const[a,o,c,u,d]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,a===Bh)this.id=o,this.password=c;else if(a===E1)o?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(o,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+a)},(...r)=>{const[a,o]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(a,o)},()=>{this.onClosed_()},this.urlFn);const s={};s[Bh]="t",s[Qv]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[k1]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Fv]=yu,this.transportSessionId&&(s[Uv]=this.transportSessionId),this.lastSessionId&&(s[Hv]=this.lastSessionId),this.applicationId&&(s[Vv]=this.applicationId),this.appCheckToken&&(s[Ec]=this.appCheckToken),typeof location<"u"&&location.hostname&&$v.test(location.hostname)&&(s[Bv]=Wv);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Qi.forceAllow_=!0}static forceDisallow(){Qi.forceDisallow_=!0}static isAvailable(){return Qi.forceAllow_?!0:!Qi.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!c1()&&!u1()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Rt(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Fp(n),i=Dv(s,x1);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[N1]="t",s[Gv]=e,s[Yv]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Rt(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class bu{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=i1(),window[I1+this.uniqueCallbackIdentifier]=e,window[S1+this.uniqueCallbackIdentifier]=n,this.myIFrame=bu.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const a="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(a),this.myIFrame.doc.close()}catch(o){zt("frame writing exception"),o.stack&&zt(o.stack),zt(o)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||zt("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Gv]=this.myID,e[Yv]=this.myPW,e[Qv]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Xv+s.length<=Jv;){const a=this.pendingSegs.shift();s=s+"&"+C1+i+"="+a.seg+"&"+T1+i+"="+a.ts+"&"+A1+i+"="+a.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(R1)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{zt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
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
 */const M1=16384,O1=45e3;let No=null;typeof MozWebSocket<"u"?No=MozWebSocket:typeof WebSocket<"u"&&(No=WebSocket);class Un{constructor(e,n,s,i,r,a,o){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=xa(this.connId),this.stats_=wu(n),this.connURL=Un.connectionURL_(n,a,o,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const a={};return a[Fv]=yu,typeof location<"u"&&location.hostname&&$v.test(location.hostname)&&(a[Bv]=Wv),n&&(a[Uv]=n),s&&(a[Hv]=s),i&&(a[Ec]=i),r&&(a[Vv]=r),qv(e,jv,a)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,Ii.set("previous_websocket_failure",!0);try{let s;gw(),this.mySock=new No(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Un.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&No!==null&&!Un.forceDisallow_}static previouslyFailed(){return Ii.isInMemoryStorage||Ii.get("previous_websocket_failure")===!0}markConnectionHealthy(){Ii.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=ra(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(q(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Rt(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Dv(n,M1);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(O1))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Un.responsesRequiredToBeHealthy=2;Un.healthyTimeout=3e4;/**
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
 */class ca{static get ALL_TRANSPORTS(){return[Qi,Un]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Un&&Un.isAvailable();let s=n&&!Un.previouslyFailed();if(e.webSocketOnly&&(n||on("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Un];else{const i=this.transports_=[];for(const r of ca.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);ca.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}ca.globalTransportInitialized_=!1;/**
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
 */const D1=6e4,L1=5e3,F1=10*1024,U1=100*1024,Wl="t",Wh="d",B1="s",$h="r",W1="e",Hh="o",Vh="a",jh="n",zh="p",$1="h";class H1{constructor(e,n,s,i,r,a,o,c,u,d){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=a,this.onReady_=o,this.onDisconnect_=c,this.onKill_=u,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=xa("c:"+this.id+":"),this.transportManager_=new ca(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Kr(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>U1?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>F1?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Wl in e){const n=e[Wl];n===Vh?this.upgradeIfSecondaryHealthy_():n===$h?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Hh&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=xr("t",e),s=xr("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:zh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Vh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:jh,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=xr("t",e),s=xr("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=xr(Wl,e);if(Wh in e){const s=e[Wh];if(n===$1){const i=Object.assign({},s);this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===jh){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===B1?this.onConnectionShutdown_(s):n===$h?this.onReset_(s):n===W1?bc("Server Error: "+s):n===Hh?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):bc("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),yu!==s&&on("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),Kr(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(D1))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Kr(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(L1))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:zh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(Ii.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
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
 */class Zv{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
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
 */class e_{constructor(e){this.allowedEvents_=e,this.listeners_={},q(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){q(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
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
 */class xo extends e_{static getInstance(){return new xo}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!iu()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return q(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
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
 */const Kh=32,qh=768;class Ke{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function $e(){return new Ke("")}function Ae(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function ci(t){return t.pieces_.length-t.pieceNum_}function nt(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Ke(t.pieces_,e)}function Eu(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function V1(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function ua(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function t_(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Ke(e,0)}function _t(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Ke)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Ke(n,0)}function Ne(t){return t.pieceNum_>=t.pieces_.length}function an(t,e){const n=Ae(t),s=Ae(e);if(n===null)return e;if(n===s)return an(nt(t),nt(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function j1(t,e){const n=ua(t,0),s=ua(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Hi(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function Iu(t,e){if(ci(t)!==ci(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function xn(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(ci(t)>ci(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class z1{constructor(e,n){this.errorPrefix_=n,this.parts_=ua(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Jo(this.parts_[s]);n_(this)}}function K1(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Jo(e),n_(t)}function q1(t){const e=t.parts_.pop();t.byteLength_-=Jo(e),t.parts_.length>0&&(t.byteLength_-=1)}function n_(t){if(t.byteLength_>qh)throw new Error(t.errorPrefix_+"has a key path longer than "+qh+" bytes ("+t.byteLength_+").");if(t.parts_.length>Kh)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Kh+") or object contains a cycle "+bi(t))}function bi(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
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
 */class Su extends e_{static getInstance(){return new Su}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return q(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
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
 */const Rr=1e3,G1=300*1e3,Gh=30*1e3,Y1=1.3,Q1=3e4,J1="server_kill",Yh=3;class Cs extends Zv{constructor(e,n,s,i,r,a,o,c){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=a,this.appCheckTokenProvider_=o,this.authOverride_=c,this.id=Cs.nextPersistentConnectionId_++,this.log_=xa("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Rr,this.maxReconnectDelay_=G1,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,c)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");Su.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&xo.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Rt(r)),q(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Ia,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:a=>{const o=a.d;a.s==="ok"?n.resolve(o):n.reject(o)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,a=e._path.toString();this.log_("Listen called for "+a+" "+r),this.listens.has(a)||this.listens.set(a,new Map),q(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),q(!this.listens.get(a).has(r),"listen() called twice for same path/queryId.");const o={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(a).set(r,o),this.connected_&&this.sendListen_(o)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},a="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(a,r,o=>{const c=o.d,u=o.s;Cs.warnOnListenWarnings_(c,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",o),u!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(u,c))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&us(e,"w")){const s=ur(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();on(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||kw(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Gh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=Sw(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,a=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,a))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),q(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},a="n";i&&(r.q=s,r.t=i),this.sendRequest(a,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,a=>{i&&setTimeout(()=>{i(a.s,a.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const a={p:n,d:s};r!==void 0&&(a.h=r),this.outstandingPuts_.push({action:e,request:a,onComplete:i}),this.outstandingPutCount_++;const o=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(o):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Rt(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):bc("Unrecognized action received from server: "+Rt(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){q(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Rr,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Rr,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>Q1&&(this.reconnectDelay_=Rr),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*Y1)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+Cs.nextConnectionId_++,r=this.lastSessionId;let a=!1,o=null;const c=function(){o?o.close():(a=!0,s())},u=function(f){q(o,"sendRequest call when we're not connected not allowed."),o.sendRequest(f)};this.realtime_={close:c,sendRequest:u};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[f,v]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);a?zt("getToken() completed but was canceled"):(zt("getToken() completed. Creating connection."),this.authToken_=f&&f.accessToken,this.appCheckToken_=v&&v.token,o=new H1(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,g=>{on(g+" ("+this.repoInfo_.toString()+")"),this.interrupt(J1)},r))}catch(f){this.log_("Failed to get token: "+f),a||(this.repoInfo_.nodeAdmin&&on(f),c())}}}interrupt(e){zt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){zt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],dc(this.interruptReasons_)&&(this.reconnectDelay_=Rr,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>gu(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Ke(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){zt("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Yh&&(this.reconnectDelay_=Gh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){zt("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Yh&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Pv.replace(/\./g,"-")]=1,iu()?e["framework.cordova"]=1:jp()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=xo.getInstance().currentlyOnline();return dc(this.interruptReasons_)&&e}}Cs.nextPersistentConnectionId_=0;Cs.nextConnectionId_=0;/**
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
 */class xe{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new xe(e,n)}}/**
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
 */class tl{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new xe(Li,e),i=new xe(Li,n);return this.compare(s,i)!==0}minPost(){return xe.MIN}}/**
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
 */let ja;class s_ extends tl{static get __EMPTY_NODE(){return ja}static set __EMPTY_NODE(e){ja=e}compare(e,n){return Hi(e.name,n.name)}isDefinedOn(e){throw gr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return xe.MIN}maxPost(){return new xe(li,ja)}makePost(e,n){return q(typeof e=="string","KeyIndex indexValue must always be a string."),new xe(e,ja)}toString(){return".key"}}const Ci=new s_;/**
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
 */class za{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let a=1;for(;!e.isEmpty();)if(e=e,a=n?s(e.key,n):1,i&&(a*=-1),a<0)this.isReverse_?e=e.left:e=e.right;else if(a===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Bt{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Bt.RED,this.left=i??hn.EMPTY_NODE,this.right=r??hn.EMPTY_NODE}copy(e,n,s,i,r){return new Bt(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return hn.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return hn.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Bt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Bt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Bt.RED=!0;Bt.BLACK=!1;class X1{copy(e,n,s,i,r){return this}insert(e,n,s){return new Bt(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class hn{constructor(e,n=hn.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new hn(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Bt.BLACK,null,null))}remove(e){return new hn(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Bt.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new za(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new za(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new za(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new za(this.root_,null,this.comparator_,!0,e)}}hn.EMPTY_NODE=new X1;/**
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
 */function Z1(t,e){return Hi(t.name,e.name)}function ku(t,e){return Hi(t,e)}/**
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
 */let Ic;function e0(t){Ic=t}const i_=function(t){return typeof t=="number"?"number:"+Lv(t):"string:"+t},r_=function(t){if(t.isLeafNode()){const e=t.val();q(typeof e=="string"||typeof e=="number"||typeof e=="object"&&us(e,".sv"),"Priority must be a string or number.")}else q(t===Ic||t.isEmpty(),"priority of unexpected type.");q(t===Ic||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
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
 */let Qh;class Ut{static set __childrenNodeConstructor(e){Qh=e}static get __childrenNodeConstructor(){return Qh}constructor(e,n=Ut.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,q(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),r_(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Ut(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Ut.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return Ne(e)?this:Ae(e)===".priority"?this.priorityNode_:Ut.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Ut.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=Ae(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(q(s!==".priority"||ci(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Ut.__childrenNodeConstructor.EMPTY_NODE.updateChild(nt(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+i_(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Lv(this.value_):e+=this.value_,this.lazyHash_=Ov(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Ut.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Ut.__childrenNodeConstructor?-1:(q(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Ut.VALUE_TYPE_ORDER.indexOf(n),r=Ut.VALUE_TYPE_ORDER.indexOf(s);return q(i>=0,"Unknown leaf type: "+n),q(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ut.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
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
 */let a_,o_;function t0(t){a_=t}function n0(t){o_=t}class s0 extends tl{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Hi(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return xe.MIN}maxPost(){return new xe(li,new Ut("[PRIORITY-POST]",o_))}makePost(e,n){const s=a_(e);return new xe(n,new Ut("[PRIORITY-POST]",s))}toString(){return".priority"}}const ut=new s0;/**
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
 */const i0=Math.log(2);class r0{constructor(e){const n=r=>parseInt(Math.log(r)/i0,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Ro=function(t,e,n,s){t.sort(e);const i=function(c,u){const d=u-c;let f,v;if(d===0)return null;if(d===1)return f=t[c],v=n?n(f):f,new Bt(v,f.node,Bt.BLACK,null,null);{const g=parseInt(d/2,10)+c,b=i(c,g),A=i(g+1,u);return f=t[g],v=n?n(f):f,new Bt(v,f.node,Bt.BLACK,b,A)}},r=function(c){let u=null,d=null,f=t.length;const v=function(b,A){const E=f-b,x=f;f-=b;const P=i(E+1,x),D=t[E],K=n?n(D):D;g(new Bt(K,D.node,A,null,P))},g=function(b){u?(u.left=b,u=b):(d=b,u=b)};for(let b=0;b<c.count;++b){const A=c.nextBitIsOne(),E=Math.pow(2,c.count-(b+1));A?v(E,Bt.BLACK):(v(E,Bt.BLACK),v(E,Bt.RED))}return d},a=new r0(t.length),o=r(a);return new hn(s||e,o)};/**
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
 */let $l;const Ki={};class Is{static get Default(){return q(Ki&&ut,"ChildrenNode.ts has not been loaded"),$l=$l||new Is({".priority":Ki},{".priority":ut}),$l}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ur(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof hn?n:null}hasIndex(e){return us(this.indexSet_,e.toString())}addIndex(e,n){q(e!==Ci,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(xe.Wrap);let a=r.getNext();for(;a;)i=i||e.isDefinedOn(a.node),s.push(a),a=r.getNext();let o;i?o=Ro(s,e.getCompare()):o=Ki;const c=e.toString(),u=Object.assign({},this.indexSet_);u[c]=e;const d=Object.assign({},this.indexes_);return d[c]=o,new Is(d,u)}addToIndexes(e,n){const s=bo(this.indexes_,(i,r)=>{const a=ur(this.indexSet_,r);if(q(a,"Missing index implementation for "+r),i===Ki)if(a.isDefinedOn(e.node)){const o=[],c=n.getIterator(xe.Wrap);let u=c.getNext();for(;u;)u.name!==e.name&&o.push(u),u=c.getNext();return o.push(e),Ro(o,a.getCompare())}else return Ki;else{const o=n.get(e.name);let c=i;return o&&(c=c.remove(new xe(e.name,o))),c.insert(e,e.node)}});return new Is(s,this.indexSet_)}removeFromIndexes(e,n){const s=bo(this.indexes_,i=>{if(i===Ki)return i;{const r=n.get(e.name);return r?i.remove(new xe(e.name,r)):i}});return new Is(s,this.indexSet_)}}/**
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
 */let Pr;class me{static get EMPTY_NODE(){return Pr||(Pr=new me(new hn(ku),null,Is.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&r_(this.priorityNode_),this.children_.isEmpty()&&q(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Pr}updatePriority(e){return this.children_.isEmpty()?this:new me(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?Pr:n}}getChild(e){const n=Ae(e);return n===null?this:this.getImmediateChild(n).getChild(nt(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(q(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new xe(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const a=i.isEmpty()?Pr:this.priorityNode_;return new me(i,a,r)}}updateChild(e,n){const s=Ae(e);if(s===null)return n;{q(Ae(e)!==".priority"||ci(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(nt(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(ut,(a,o)=>{n[a]=o.val(e),s++,r&&me.INTEGER_REGEXP_.test(a)?i=Math.max(i,Number(a)):r=!1}),!e&&r&&i<2*s){const a=[];for(const o in n)a[o]=n[o];return a}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+i_(this.getPriority().val())+":"),this.forEachChild(ut,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Ov(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new xe(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new xe(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new xe(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,xe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,xe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Ra?-1:0}withIndex(e){if(e===Ci||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new me(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Ci||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(ut),i=n.getIterator(ut);let r=s.getNext(),a=i.getNext();for(;r&&a;){if(r.name!==a.name||!r.node.equals(a.node))return!1;r=s.getNext(),a=i.getNext()}return r===null&&a===null}else return!1;else return!1}}resolveIndex_(e){return e===Ci?null:this.indexMap_.get(e.toString())}}me.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class a0 extends me{constructor(){super(new hn(ku),me.EMPTY_NODE,Is.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return me.EMPTY_NODE}isEmpty(){return!1}}const Ra=new a0;Object.defineProperties(xe,{MIN:{value:new xe(Li,me.EMPTY_NODE)},MAX:{value:new xe(li,Ra)}});s_.__EMPTY_NODE=me.EMPTY_NODE;Ut.__childrenNodeConstructor=me;e0(Ra);n0(Ra);/**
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
 */const o0=!0;function Nt(t,e=null){if(t===null)return me.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),q(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Ut(n,Nt(e))}if(!(t instanceof Array)&&o0){const n=[];let s=!1;if(Kt(t,(a,o)=>{if(a.substring(0,1)!=="."){const c=Nt(o);c.isEmpty()||(s=s||!c.getPriority().isEmpty(),n.push(new xe(a,c)))}}),n.length===0)return me.EMPTY_NODE;const r=Ro(n,Z1,a=>a.name,ku);if(s){const a=Ro(n,ut.getCompare());return new me(r,Nt(e),new Is({".priority":a},{".priority":ut}))}else return new me(r,Nt(e),Is.Default)}else{let n=me.EMPTY_NODE;return Kt(t,(s,i)=>{if(us(t,s)&&s.substring(0,1)!=="."){const r=Nt(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(Nt(e))}}t0(Nt);/**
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
 */class Cu extends tl{constructor(e){super(),this.indexPath_=e,q(!Ne(e)&&Ae(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Hi(e.name,n.name):r}makePost(e,n){const s=Nt(e),i=me.EMPTY_NODE.updateChild(this.indexPath_,s);return new xe(n,i)}maxPost(){const e=me.EMPTY_NODE.updateChild(this.indexPath_,Ra);return new xe(li,e)}toString(){return ua(this.indexPath_,0).join("/")}}/**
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
 */class l0 extends tl{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Hi(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return xe.MIN}maxPost(){return xe.MAX}makePost(e,n){const s=Nt(e);return new xe(n,s)}toString(){return".value"}}const l_=new l0;/**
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
 */function c_(t){return{type:"value",snapshotNode:t}}function hr(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function da(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function ha(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function c0(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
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
 */class Tu{constructor(e){this.index_=e}updateChild(e,n,s,i,r,a){q(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const o=e.getImmediateChild(n);return o.getChild(i).equals(s.getChild(i))&&o.isEmpty()===s.isEmpty()||(a!=null&&(s.isEmpty()?e.hasChild(n)?a.trackChildChange(da(n,o)):q(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):o.isEmpty()?a.trackChildChange(hr(n,s)):a.trackChildChange(ha(n,s,o))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(ut,(i,r)=>{n.hasChild(i)||s.trackChildChange(da(i,r))}),n.isLeafNode()||n.forEachChild(ut,(i,r)=>{if(e.hasChild(i)){const a=e.getImmediateChild(i);a.equals(r)||s.trackChildChange(ha(i,r,a))}else s.trackChildChange(hr(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?me.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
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
 */class fa{constructor(e){this.indexedFilter_=new Tu(e.getIndex()),this.index_=e.getIndex(),this.startPost_=fa.getStartPost_(e),this.endPost_=fa.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,a){return this.matches(new xe(n,s))||(s=me.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,a)}updateFullNode(e,n,s){n.isLeafNode()&&(n=me.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(me.EMPTY_NODE);const r=this;return n.forEachChild(ut,(a,o)=>{r.matches(new xe(a,o))||(i=i.updateImmediateChild(a,me.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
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
 */class u0{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new fa(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,a){return this.rangedFilter_.matches(new xe(n,s))||(s=me.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,a):this.fullLimitUpdateChild_(e,n,s,r,a)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=me.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=me.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let a=0;for(;r.hasNext()&&a<this.limit_;){const o=r.getNext();if(this.withinDirectionalStart(o))if(this.withinDirectionalEnd(o))i=i.updateImmediateChild(o.name,o.node),a++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(me.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let a=0;for(;r.hasNext();){const o=r.getNext();a<this.limit_&&this.withinDirectionalStart(o)&&this.withinDirectionalEnd(o)?a++:i=i.updateImmediateChild(o.name,me.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let a;if(this.reverse_){const f=this.index_.getCompare();a=(v,g)=>f(g,v)}else a=this.index_.getCompare();const o=e;q(o.numChildren()===this.limit_,"");const c=new xe(n,s),u=this.reverse_?o.getFirstChild(this.index_):o.getLastChild(this.index_),d=this.rangedFilter_.matches(c);if(o.hasChild(n)){const f=o.getImmediateChild(n);let v=i.getChildAfterChild(this.index_,u,this.reverse_);for(;v!=null&&(v.name===n||o.hasChild(v.name));)v=i.getChildAfterChild(this.index_,v,this.reverse_);const g=v==null?1:a(v,c);if(d&&!s.isEmpty()&&g>=0)return r?.trackChildChange(ha(n,s,f)),o.updateImmediateChild(n,s);{r?.trackChildChange(da(n,f));const A=o.updateImmediateChild(n,me.EMPTY_NODE);return v!=null&&this.rangedFilter_.matches(v)?(r?.trackChildChange(hr(v.name,v.node)),A.updateImmediateChild(v.name,v.node)):A}}else return s.isEmpty()?e:d&&a(u,c)>=0?(r!=null&&(r.trackChildChange(da(u.name,u.node)),r.trackChildChange(hr(n,s))),o.updateImmediateChild(n,s).updateImmediateChild(u.name,me.EMPTY_NODE)):e}}/**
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
 */class Au{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=ut}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return q(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return q(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Li}hasEnd(){return this.endSet_}getIndexEndValue(){return q(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return q(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:li}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return q(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===ut}copy(){const e=new Au;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function d0(t){return t.loadsAllData()?new Tu(t.getIndex()):t.hasLimit()?new u0(t):new fa(t)}function h0(t,e){const n=t.copy();return n.limitSet_=!0,n.limit_=e,n.viewFrom_="r",n}function f0(t,e){const n=t.copy();return n.index_=e,n}function Jh(t){const e={};if(t.isDefault())return e;let n;if(t.index_===ut?n="$priority":t.index_===l_?n="$value":t.index_===Ci?n="$key":(q(t.index_ instanceof Cu,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Rt(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Rt(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Rt(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Rt(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Rt(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Xh(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==ut&&(e.i=t.index_.toString()),e}/**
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
 */class Po extends Zv{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(q(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=xa("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const a=Po.getListenId_(e,s),o={};this.listens_[a]=o;const c=Jh(e._queryParams);this.restRequest_(r+".json",c,(u,d)=>{let f=d;if(u===404&&(f=null,u=null),u===null&&this.onDataUpdate_(r,f,!1,s),ur(this.listens_,a)===o){let v;u?u===401?v="permission_denied":v="rest_error:"+u:v="ok",i(v,null)}})}unlisten(e,n){const s=Po.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Jh(e._queryParams),s=e._path.toString(),i=new Ia;return this.restRequest_(s+".json",n,(r,a)=>{let o=a;r===404&&(o=null,r=null),r===null?(this.onDataUpdate_(s,o,!1,null),i.resolve(o)):i.reject(new Error(o))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const a=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+wr(n);this.log_("Sending REST request for "+a);const o=new XMLHttpRequest;o.onreadystatechange=()=>{if(s&&o.readyState===4){this.log_("REST Response for "+a+" received. status:",o.status,"response:",o.responseText);let c=null;if(o.status>=200&&o.status<300){try{c=ra(o.responseText)}catch{on("Failed to parse JSON response for "+a+": "+o.responseText)}s(null,c)}else o.status!==401&&o.status!==404&&on("Got unsuccessful REST response for "+a+" Status: "+o.status),s(o.status);s=null}},o.open("GET",a,!0),o.send()})}}/**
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
 */class p0{constructor(){this.rootNode_=me.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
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
 */function Mo(){return{value:null,children:new Map}}function u_(t,e,n){if(Ne(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=Ae(e);t.children.has(s)||t.children.set(s,Mo());const i=t.children.get(s);e=nt(e),u_(i,e,n)}}function Sc(t,e,n){t.value!==null?n(e,t.value):v0(t,(s,i)=>{const r=new Ke(e.toString()+"/"+s);Sc(i,r,n)})}function v0(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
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
 */class _0{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&Kt(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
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
 */const Zh=10*1e3,m0=30*1e3,g0=300*1e3;class y0{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new _0(e);const s=Zh+(m0-Zh)*Math.random();Kr(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;Kt(e,(i,r)=>{r>0&&us(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),Kr(this.reportStats_.bind(this),Math.floor(Math.random()*2*g0))}}/**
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
 */var $n;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})($n||($n={}));function Nu(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function xu(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Ru(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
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
 */class Oo{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=$n.ACK_USER_WRITE,this.source=Nu()}operationForChild(e){if(Ne(this.path)){if(this.affectedTree.value!=null)return q(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Ke(e));return new Oo($e(),n,this.revert)}}else return q(Ae(this.path)===e,"operationForChild called for unrelated child."),new Oo(nt(this.path),this.affectedTree,this.revert)}}/**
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
 */class pa{constructor(e,n){this.source=e,this.path=n,this.type=$n.LISTEN_COMPLETE}operationForChild(e){return Ne(this.path)?new pa(this.source,$e()):new pa(this.source,nt(this.path))}}/**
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
 */class Fi{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=$n.OVERWRITE}operationForChild(e){return Ne(this.path)?new Fi(this.source,$e(),this.snap.getImmediateChild(e)):new Fi(this.source,nt(this.path),this.snap)}}/**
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
 */class fr{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=$n.MERGE}operationForChild(e){if(Ne(this.path)){const n=this.children.subtree(new Ke(e));return n.isEmpty()?null:n.value?new Fi(this.source,$e(),n.value):new fr(this.source,$e(),n)}else return q(Ae(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new fr(this.source,nt(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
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
 */class ui{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(Ne(e))return this.isFullyInitialized()&&!this.filtered_;const n=Ae(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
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
 */class w0{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function b0(t,e,n,s){const i=[],r=[];return e.forEach(a=>{a.type==="child_changed"&&t.index_.indexedValueChanged(a.oldSnap,a.snapshotNode)&&r.push(c0(a.childName,a.snapshotNode))}),Mr(t,i,"child_removed",e,s,n),Mr(t,i,"child_added",e,s,n),Mr(t,i,"child_moved",r,s,n),Mr(t,i,"child_changed",e,s,n),Mr(t,i,"value",e,s,n),i}function Mr(t,e,n,s,i,r){const a=s.filter(o=>o.type===n);a.sort((o,c)=>I0(t,o,c)),a.forEach(o=>{const c=E0(t,o,r);i.forEach(u=>{u.respondsTo(o.type)&&e.push(u.createEvent(c,t.query_))})})}function E0(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function I0(t,e,n){if(e.childName==null||n.childName==null)throw gr("Should only compare child_ events.");const s=new xe(e.childName,e.snapshotNode),i=new xe(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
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
 */function nl(t,e){return{eventCache:t,serverCache:e}}function qr(t,e,n,s){return nl(new ui(e,n,s),t.serverCache)}function d_(t,e,n,s){return nl(t.eventCache,new ui(e,n,s))}function Do(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function Ui(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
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
 */let Hl;const S0=()=>(Hl||(Hl=new hn(l1)),Hl);class tt{static fromObject(e){let n=new tt(null);return Kt(e,(s,i)=>{n=n.set(new Ke(s),i)}),n}constructor(e,n=S0()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:$e(),value:this.value};if(Ne(e))return null;{const s=Ae(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(nt(e),n);return r!=null?{path:_t(new Ke(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(Ne(e))return this;{const n=Ae(e),s=this.children.get(n);return s!==null?s.subtree(nt(e)):new tt(null)}}set(e,n){if(Ne(e))return new tt(n,this.children);{const s=Ae(e),r=(this.children.get(s)||new tt(null)).set(nt(e),n),a=this.children.insert(s,r);return new tt(this.value,a)}}remove(e){if(Ne(e))return this.children.isEmpty()?new tt(null):new tt(null,this.children);{const n=Ae(e),s=this.children.get(n);if(s){const i=s.remove(nt(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new tt(null):new tt(this.value,r)}else return this}}get(e){if(Ne(e))return this.value;{const n=Ae(e),s=this.children.get(n);return s?s.get(nt(e)):null}}setTree(e,n){if(Ne(e))return n;{const s=Ae(e),r=(this.children.get(s)||new tt(null)).setTree(nt(e),n);let a;return r.isEmpty()?a=this.children.remove(s):a=this.children.insert(s,r),new tt(this.value,a)}}fold(e){return this.fold_($e(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(_t(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,$e(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(Ne(e))return null;{const r=Ae(e),a=this.children.get(r);return a?a.findOnPath_(nt(e),_t(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,$e(),n)}foreachOnPath_(e,n,s){if(Ne(e))return this;{this.value&&s(n,this.value);const i=Ae(e),r=this.children.get(i);return r?r.foreachOnPath_(nt(e),_t(n,i),s):new tt(null)}}foreach(e){this.foreach_($e(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(_t(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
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
 */class Hn{constructor(e){this.writeTree_=e}static empty(){return new Hn(new tt(null))}}function Gr(t,e,n){if(Ne(e))return new Hn(new tt(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const a=an(i,e);return r=r.updateChild(a,n),new Hn(t.writeTree_.set(i,r))}else{const i=new tt(n),r=t.writeTree_.setTree(e,i);return new Hn(r)}}}function kc(t,e,n){let s=t;return Kt(n,(i,r)=>{s=Gr(s,_t(e,i),r)}),s}function ef(t,e){if(Ne(e))return Hn.empty();{const n=t.writeTree_.setTree(e,new tt(null));return new Hn(n)}}function Cc(t,e){return Vi(t,e)!=null}function Vi(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(an(n.path,e)):null}function tf(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(ut,(s,i)=>{e.push(new xe(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new xe(s,i.value))}),e}function si(t,e){if(Ne(e))return t;{const n=Vi(t,e);return n!=null?new Hn(new tt(n)):new Hn(t.writeTree_.subtree(e))}}function Tc(t){return t.writeTree_.isEmpty()}function pr(t,e){return h_($e(),t.writeTree_,e)}function h_(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(q(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=h_(_t(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(_t(t,".priority"),s)),n}}/**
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
 */function sl(t,e){return __(e,t)}function k0(t,e,n,s,i){q(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Gr(t.visibleWrites,e,n)),t.lastWriteId=s}function C0(t,e,n,s){q(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=kc(t.visibleWrites,e,n),t.lastWriteId=s}function T0(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function A0(t,e){const n=t.allWrites.findIndex(o=>o.writeId===e);q(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,a=t.allWrites.length-1;for(;i&&a>=0;){const o=t.allWrites[a];o.visible&&(a>=n&&N0(o,s.path)?i=!1:xn(s.path,o.path)&&(r=!0)),a--}if(i){if(r)return x0(t),!0;if(s.snap)t.visibleWrites=ef(t.visibleWrites,s.path);else{const o=s.children;Kt(o,c=>{t.visibleWrites=ef(t.visibleWrites,_t(s.path,c))})}return!0}else return!1}function N0(t,e){if(t.snap)return xn(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&xn(_t(t.path,n),e))return!0;return!1}function x0(t){t.visibleWrites=f_(t.allWrites,R0,$e()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function R0(t){return t.visible}function f_(t,e,n){let s=Hn.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const a=r.path;let o;if(r.snap)xn(n,a)?(o=an(n,a),s=Gr(s,o,r.snap)):xn(a,n)&&(o=an(a,n),s=Gr(s,$e(),r.snap.getChild(o)));else if(r.children){if(xn(n,a))o=an(n,a),s=kc(s,o,r.children);else if(xn(a,n))if(o=an(a,n),Ne(o))s=kc(s,$e(),r.children);else{const c=ur(r.children,Ae(o));if(c){const u=c.getChild(nt(o));s=Gr(s,$e(),u)}}}else throw gr("WriteRecord should have .snap or .children")}}return s}function p_(t,e,n,s,i){if(!s&&!i){const r=Vi(t.visibleWrites,e);if(r!=null)return r;{const a=si(t.visibleWrites,e);if(Tc(a))return n;if(n==null&&!Cc(a,$e()))return null;{const o=n||me.EMPTY_NODE;return pr(a,o)}}}else{const r=si(t.visibleWrites,e);if(!i&&Tc(r))return n;if(!i&&n==null&&!Cc(r,$e()))return null;{const a=function(u){return(u.visible||i)&&(!s||!~s.indexOf(u.writeId))&&(xn(u.path,e)||xn(e,u.path))},o=f_(t.allWrites,a,e),c=n||me.EMPTY_NODE;return pr(o,c)}}}function P0(t,e,n){let s=me.EMPTY_NODE;const i=Vi(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(ut,(r,a)=>{s=s.updateImmediateChild(r,a)}),s;if(n){const r=si(t.visibleWrites,e);return n.forEachChild(ut,(a,o)=>{const c=pr(si(r,new Ke(a)),o);s=s.updateImmediateChild(a,c)}),tf(r).forEach(a=>{s=s.updateImmediateChild(a.name,a.node)}),s}else{const r=si(t.visibleWrites,e);return tf(r).forEach(a=>{s=s.updateImmediateChild(a.name,a.node)}),s}}function M0(t,e,n,s,i){q(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=_t(e,n);if(Cc(t.visibleWrites,r))return null;{const a=si(t.visibleWrites,r);return Tc(a)?i.getChild(n):pr(a,i.getChild(n))}}function O0(t,e,n,s){const i=_t(e,n),r=Vi(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const a=si(t.visibleWrites,i);return pr(a,s.getNode().getImmediateChild(n))}else return null}function D0(t,e){return Vi(t.visibleWrites,e)}function L0(t,e,n,s,i,r,a){let o;const c=si(t.visibleWrites,e),u=Vi(c,$e());if(u!=null)o=u;else if(n!=null)o=pr(c,n);else return[];if(o=o.withIndex(a),!o.isEmpty()&&!o.isLeafNode()){const d=[],f=a.getCompare(),v=r?o.getReverseIteratorFrom(s,a):o.getIteratorFrom(s,a);let g=v.getNext();for(;g&&d.length<i;)f(g,s)!==0&&d.push(g),g=v.getNext();return d}else return[]}function F0(){return{visibleWrites:Hn.empty(),allWrites:[],lastWriteId:-1}}function Lo(t,e,n,s){return p_(t.writeTree,t.treePath,e,n,s)}function Pu(t,e){return P0(t.writeTree,t.treePath,e)}function nf(t,e,n,s){return M0(t.writeTree,t.treePath,e,n,s)}function Fo(t,e){return D0(t.writeTree,_t(t.treePath,e))}function U0(t,e,n,s,i,r){return L0(t.writeTree,t.treePath,e,n,s,i,r)}function Mu(t,e,n){return O0(t.writeTree,t.treePath,e,n)}function v_(t,e){return __(_t(t.treePath,e),t.writeTree)}function __(t,e){return{treePath:t,writeTree:e}}/**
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
 */class B0{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;q(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),q(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,ha(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,da(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,hr(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,ha(s,e.snapshotNode,i.oldSnap));else throw gr("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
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
 */class W0{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const m_=new W0;class Ou{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new ui(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Mu(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Ui(this.viewCache_),r=U0(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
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
 */function $0(t){return{filter:t}}function H0(t,e){q(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),q(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function V0(t,e,n,s,i){const r=new B0;let a,o;if(n.type===$n.OVERWRITE){const u=n;u.source.fromUser?a=Ac(t,e,u.path,u.snap,s,i,r):(q(u.source.fromServer,"Unknown source."),o=u.source.tagged||e.serverCache.isFiltered()&&!Ne(u.path),a=Uo(t,e,u.path,u.snap,s,i,o,r))}else if(n.type===$n.MERGE){const u=n;u.source.fromUser?a=z0(t,e,u.path,u.children,s,i,r):(q(u.source.fromServer,"Unknown source."),o=u.source.tagged||e.serverCache.isFiltered(),a=Nc(t,e,u.path,u.children,s,i,o,r))}else if(n.type===$n.ACK_USER_WRITE){const u=n;u.revert?a=G0(t,e,u.path,s,i,r):a=K0(t,e,u.path,u.affectedTree,s,i,r)}else if(n.type===$n.LISTEN_COMPLETE)a=q0(t,e,n.path,s,r);else throw gr("Unknown operation type: "+n.type);const c=r.getChanges();return j0(e,a,c),{viewCache:a,changes:c}}function j0(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=Do(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(c_(Do(e)))}}function g_(t,e,n,s,i,r){const a=e.eventCache;if(Fo(s,n)!=null)return e;{let o,c;if(Ne(n))if(q(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const u=Ui(e),d=u instanceof me?u:me.EMPTY_NODE,f=Pu(s,d);o=t.filter.updateFullNode(e.eventCache.getNode(),f,r)}else{const u=Lo(s,Ui(e));o=t.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{const u=Ae(n);if(u===".priority"){q(ci(n)===1,"Can't have a priority with additional path components");const d=a.getNode();c=e.serverCache.getNode();const f=nf(s,n,d,c);f!=null?o=t.filter.updatePriority(d,f):o=a.getNode()}else{const d=nt(n);let f;if(a.isCompleteForChild(u)){c=e.serverCache.getNode();const v=nf(s,n,a.getNode(),c);v!=null?f=a.getNode().getImmediateChild(u).updateChild(d,v):f=a.getNode().getImmediateChild(u)}else f=Mu(s,u,e.serverCache);f!=null?o=t.filter.updateChild(a.getNode(),u,f,d,i,r):o=a.getNode()}}return qr(e,o,a.isFullyInitialized()||Ne(n),t.filter.filtersNodes())}}function Uo(t,e,n,s,i,r,a,o){const c=e.serverCache;let u;const d=a?t.filter:t.filter.getIndexedFilter();if(Ne(n))u=d.updateFullNode(c.getNode(),s,null);else if(d.filtersNodes()&&!c.isFiltered()){const g=c.getNode().updateChild(n,s);u=d.updateFullNode(c.getNode(),g,null)}else{const g=Ae(n);if(!c.isCompleteForPath(n)&&ci(n)>1)return e;const b=nt(n),E=c.getNode().getImmediateChild(g).updateChild(b,s);g===".priority"?u=d.updatePriority(c.getNode(),E):u=d.updateChild(c.getNode(),g,E,b,m_,null)}const f=d_(e,u,c.isFullyInitialized()||Ne(n),d.filtersNodes()),v=new Ou(i,f,r);return g_(t,f,n,i,v,o)}function Ac(t,e,n,s,i,r,a){const o=e.eventCache;let c,u;const d=new Ou(i,e,r);if(Ne(n))u=t.filter.updateFullNode(e.eventCache.getNode(),s,a),c=qr(e,u,!0,t.filter.filtersNodes());else{const f=Ae(n);if(f===".priority")u=t.filter.updatePriority(e.eventCache.getNode(),s),c=qr(e,u,o.isFullyInitialized(),o.isFiltered());else{const v=nt(n),g=o.getNode().getImmediateChild(f);let b;if(Ne(v))b=s;else{const A=d.getCompleteChild(f);A!=null?Eu(v)===".priority"&&A.getChild(t_(v)).isEmpty()?b=A:b=A.updateChild(v,s):b=me.EMPTY_NODE}if(g.equals(b))c=e;else{const A=t.filter.updateChild(o.getNode(),f,b,v,d,a);c=qr(e,A,o.isFullyInitialized(),t.filter.filtersNodes())}}}return c}function sf(t,e){return t.eventCache.isCompleteForChild(e)}function z0(t,e,n,s,i,r,a){let o=e;return s.foreach((c,u)=>{const d=_t(n,c);sf(e,Ae(d))&&(o=Ac(t,o,d,u,i,r,a))}),s.foreach((c,u)=>{const d=_t(n,c);sf(e,Ae(d))||(o=Ac(t,o,d,u,i,r,a))}),o}function rf(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Nc(t,e,n,s,i,r,a,o){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let c=e,u;Ne(n)?u=s:u=new tt(null).setTree(n,s);const d=e.serverCache.getNode();return u.children.inorderTraversal((f,v)=>{if(d.hasChild(f)){const g=e.serverCache.getNode().getImmediateChild(f),b=rf(t,g,v);c=Uo(t,c,new Ke(f),b,i,r,a,o)}}),u.children.inorderTraversal((f,v)=>{const g=!e.serverCache.isCompleteForChild(f)&&v.value===null;if(!d.hasChild(f)&&!g){const b=e.serverCache.getNode().getImmediateChild(f),A=rf(t,b,v);c=Uo(t,c,new Ke(f),A,i,r,a,o)}}),c}function K0(t,e,n,s,i,r,a){if(Fo(i,n)!=null)return e;const o=e.serverCache.isFiltered(),c=e.serverCache;if(s.value!=null){if(Ne(n)&&c.isFullyInitialized()||c.isCompleteForPath(n))return Uo(t,e,n,c.getNode().getChild(n),i,r,o,a);if(Ne(n)){let u=new tt(null);return c.getNode().forEachChild(Ci,(d,f)=>{u=u.set(new Ke(d),f)}),Nc(t,e,n,u,i,r,o,a)}else return e}else{let u=new tt(null);return s.foreach((d,f)=>{const v=_t(n,d);c.isCompleteForPath(v)&&(u=u.set(d,c.getNode().getChild(v)))}),Nc(t,e,n,u,i,r,o,a)}}function q0(t,e,n,s,i){const r=e.serverCache,a=d_(e,r.getNode(),r.isFullyInitialized()||Ne(n),r.isFiltered());return g_(t,a,n,s,m_,i)}function G0(t,e,n,s,i,r){let a;if(Fo(s,n)!=null)return e;{const o=new Ou(s,e,i),c=e.eventCache.getNode();let u;if(Ne(n)||Ae(n)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=Lo(s,Ui(e));else{const f=e.serverCache.getNode();q(f instanceof me,"serverChildren would be complete if leaf node"),d=Pu(s,f)}d=d,u=t.filter.updateFullNode(c,d,r)}else{const d=Ae(n);let f=Mu(s,d,e.serverCache);f==null&&e.serverCache.isCompleteForChild(d)&&(f=c.getImmediateChild(d)),f!=null?u=t.filter.updateChild(c,d,f,nt(n),o,r):e.eventCache.getNode().hasChild(d)?u=t.filter.updateChild(c,d,me.EMPTY_NODE,nt(n),o,r):u=c,u.isEmpty()&&e.serverCache.isFullyInitialized()&&(a=Lo(s,Ui(e)),a.isLeafNode()&&(u=t.filter.updateFullNode(u,a,r)))}return a=e.serverCache.isFullyInitialized()||Fo(s,$e())!=null,qr(e,u,a,t.filter.filtersNodes())}}/**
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
 */class Y0{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new Tu(s.getIndex()),r=d0(s);this.processor_=$0(r);const a=n.serverCache,o=n.eventCache,c=i.updateFullNode(me.EMPTY_NODE,a.getNode(),null),u=r.updateFullNode(me.EMPTY_NODE,o.getNode(),null),d=new ui(c,a.isFullyInitialized(),i.filtersNodes()),f=new ui(u,o.isFullyInitialized(),r.filtersNodes());this.viewCache_=nl(f,d),this.eventGenerator_=new w0(this.query_)}get query(){return this.query_}}function Q0(t){return t.viewCache_.serverCache.getNode()}function J0(t){return Do(t.viewCache_)}function X0(t,e){const n=Ui(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!Ne(e)&&!n.getImmediateChild(Ae(e)).isEmpty())?n.getChild(e):null}function af(t){return t.eventRegistrations_.length===0}function Z0(t,e){t.eventRegistrations_.push(e)}function of(t,e,n){const s=[];if(n){q(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const a=r.createCancelEvent(n,i);a&&s.push(a)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const a=t.eventRegistrations_[r];if(!a.matches(e))i.push(a);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function lf(t,e,n,s){e.type===$n.MERGE&&e.source.queryId!==null&&(q(Ui(t.viewCache_),"We should always have a full cache before handling merges"),q(Do(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=V0(t.processor_,i,e,n,s);return H0(t.processor_,r.viewCache),q(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,y_(t,r.changes,r.viewCache.eventCache.getNode(),null)}function eS(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(ut,(r,a)=>{s.push(hr(r,a))}),n.isFullyInitialized()&&s.push(c_(n.getNode())),y_(t,s,n.getNode(),e)}function y_(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return b0(t.eventGenerator_,e,n,i)}/**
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
 */let Bo;class w_{constructor(){this.views=new Map}}function tS(t){q(!Bo,"__referenceConstructor has already been defined"),Bo=t}function nS(){return q(Bo,"Reference.ts has not been loaded"),Bo}function sS(t){return t.views.size===0}function Du(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return q(r!=null,"SyncTree gave us an op for an invalid query."),lf(r,e,n,s)}else{let r=[];for(const a of t.views.values())r=r.concat(lf(a,e,n,s));return r}}function b_(t,e,n,s,i){const r=e._queryIdentifier,a=t.views.get(r);if(!a){let o=Lo(n,i?s:null),c=!1;o?c=!0:s instanceof me?(o=Pu(n,s),c=!1):(o=me.EMPTY_NODE,c=!1);const u=nl(new ui(o,c,!1),new ui(s,i,!1));return new Y0(e,u)}return a}function iS(t,e,n,s,i,r){const a=b_(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,a),Z0(a,n),eS(a,n)}function rS(t,e,n,s){const i=e._queryIdentifier,r=[];let a=[];const o=di(t);if(i==="default")for(const[c,u]of t.views.entries())a=a.concat(of(u,n,s)),af(u)&&(t.views.delete(c),u.query._queryParams.loadsAllData()||r.push(u.query));else{const c=t.views.get(i);c&&(a=a.concat(of(c,n,s)),af(c)&&(t.views.delete(i),c.query._queryParams.loadsAllData()||r.push(c.query)))}return o&&!di(t)&&r.push(new(nS())(e._repo,e._path)),{removed:r,events:a}}function E_(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function ii(t,e){let n=null;for(const s of t.views.values())n=n||X0(s,e);return n}function I_(t,e){if(e._queryParams.loadsAllData())return il(t);{const s=e._queryIdentifier;return t.views.get(s)}}function S_(t,e){return I_(t,e)!=null}function di(t){return il(t)!=null}function il(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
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
 */let Wo;function aS(t){q(!Wo,"__referenceConstructor has already been defined"),Wo=t}function oS(){return q(Wo,"Reference.ts has not been loaded"),Wo}let lS=1;class cf{constructor(e){this.listenProvider_=e,this.syncPointTree_=new tt(null),this.pendingWriteTree_=F0(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function k_(t,e,n,s,i){return k0(t.pendingWriteTree_,e,n,s,i),i?Sr(t,new Fi(Nu(),e,n)):[]}function cS(t,e,n,s){C0(t.pendingWriteTree_,e,n,s);const i=tt.fromObject(n);return Sr(t,new fr(Nu(),e,i))}function Js(t,e,n=!1){const s=T0(t.pendingWriteTree_,e);if(A0(t.pendingWriteTree_,e)){let r=new tt(null);return s.snap!=null?r=r.set($e(),!0):Kt(s.children,a=>{r=r.set(new Ke(a),!0)}),Sr(t,new Oo(s.path,r,n))}else return[]}function Pa(t,e,n){return Sr(t,new Fi(xu(),e,n))}function uS(t,e,n){const s=tt.fromObject(n);return Sr(t,new fr(xu(),e,s))}function dS(t,e){return Sr(t,new pa(xu(),e))}function hS(t,e,n){const s=Fu(t,n);if(s){const i=Uu(s),r=i.path,a=i.queryId,o=an(r,e),c=new pa(Ru(a),o);return Bu(t,r,c)}else return[]}function $o(t,e,n,s,i=!1){const r=e._path,a=t.syncPointTree_.get(r);let o=[];if(a&&(e._queryIdentifier==="default"||S_(a,e))){const c=rS(a,e,n,s);sS(a)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const u=c.removed;if(o=c.events,!i){const d=u.findIndex(v=>v._queryParams.loadsAllData())!==-1,f=t.syncPointTree_.findOnPath(r,(v,g)=>di(g));if(d&&!f){const v=t.syncPointTree_.subtree(r);if(!v.isEmpty()){const g=vS(v);for(let b=0;b<g.length;++b){const A=g[b],E=A.query,x=N_(t,A);t.listenProvider_.startListening(Yr(E),va(t,E),x.hashFn,x.onComplete)}}}!f&&u.length>0&&!s&&(d?t.listenProvider_.stopListening(Yr(e),null):u.forEach(v=>{const g=t.queryToTagMap.get(rl(v));t.listenProvider_.stopListening(Yr(v),g)}))}_S(t,u)}return o}function C_(t,e,n,s){const i=Fu(t,s);if(i!=null){const r=Uu(i),a=r.path,o=r.queryId,c=an(a,e),u=new Fi(Ru(o),c,n);return Bu(t,a,u)}else return[]}function fS(t,e,n,s){const i=Fu(t,s);if(i){const r=Uu(i),a=r.path,o=r.queryId,c=an(a,e),u=tt.fromObject(n),d=new fr(Ru(o),c,u);return Bu(t,a,d)}else return[]}function xc(t,e,n,s=!1){const i=e._path;let r=null,a=!1;t.syncPointTree_.foreachOnPath(i,(v,g)=>{const b=an(v,i);r=r||ii(g,b),a=a||di(g)});let o=t.syncPointTree_.get(i);o?(a=a||di(o),r=r||ii(o,$e())):(o=new w_,t.syncPointTree_=t.syncPointTree_.set(i,o));let c;r!=null?c=!0:(c=!1,r=me.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((g,b)=>{const A=ii(b,$e());A&&(r=r.updateImmediateChild(g,A))}));const u=S_(o,e);if(!u&&!e._queryParams.loadsAllData()){const v=rl(e);q(!t.queryToTagMap.has(v),"View does not exist, but we have a tag");const g=mS();t.queryToTagMap.set(v,g),t.tagToQueryMap.set(g,v)}const d=sl(t.pendingWriteTree_,i);let f=iS(o,e,n,d,r,c);if(!u&&!a&&!s){const v=I_(o,e);f=f.concat(gS(t,e,v))}return f}function Lu(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(a,o)=>{const c=an(a,e),u=ii(o,c);if(u)return u});return p_(i,e,r,n,!0)}function pS(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(u,d)=>{const f=an(u,n);s=s||ii(d,f)});let i=t.syncPointTree_.get(n);i?s=s||ii(i,$e()):(i=new w_,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,a=r?new ui(s,!0,!1):null,o=sl(t.pendingWriteTree_,e._path),c=b_(i,e,o,r?a.getNode():me.EMPTY_NODE,r);return J0(c)}function Sr(t,e){return T_(e,t.syncPointTree_,null,sl(t.pendingWriteTree_,$e()))}function T_(t,e,n,s){if(Ne(t.path))return A_(t,e,n,s);{const i=e.get($e());n==null&&i!=null&&(n=ii(i,$e()));let r=[];const a=Ae(t.path),o=t.operationForChild(a),c=e.children.get(a);if(c&&o){const u=n?n.getImmediateChild(a):null,d=v_(s,a);r=r.concat(T_(o,c,u,d))}return i&&(r=r.concat(Du(i,t,s,n))),r}}function A_(t,e,n,s){const i=e.get($e());n==null&&i!=null&&(n=ii(i,$e()));let r=[];return e.children.inorderTraversal((a,o)=>{const c=n?n.getImmediateChild(a):null,u=v_(s,a),d=t.operationForChild(a);d&&(r=r.concat(A_(d,o,c,u)))}),i&&(r=r.concat(Du(i,t,s,n))),r}function N_(t,e){const n=e.query,s=va(t,n);return{hashFn:()=>(Q0(e)||me.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?hS(t,n._path,s):dS(t,n._path);{const r=d1(i,n);return $o(t,n,null,r)}}}}function va(t,e){const n=rl(e);return t.queryToTagMap.get(n)}function rl(t){return t._path.toString()+"$"+t._queryIdentifier}function Fu(t,e){return t.tagToQueryMap.get(e)}function Uu(t){const e=t.indexOf("$");return q(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Ke(t.substr(0,e))}}function Bu(t,e,n){const s=t.syncPointTree_.get(e);q(s,"Missing sync point for query tag that we're tracking");const i=sl(t.pendingWriteTree_,e);return Du(s,n,i,null)}function vS(t){return t.fold((e,n,s)=>{if(n&&di(n))return[il(n)];{let i=[];return n&&(i=E_(n)),Kt(s,(r,a)=>{i=i.concat(a)}),i}})}function Yr(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(oS())(t._repo,t._path):t}function _S(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=rl(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function mS(){return lS++}function gS(t,e,n){const s=e._path,i=va(t,e),r=N_(t,n),a=t.listenProvider_.startListening(Yr(e),i,r.hashFn,r.onComplete),o=t.syncPointTree_.subtree(s);if(i)q(!di(o.value),"If we're adding a query, it shouldn't be shadowed");else{const c=o.fold((u,d,f)=>{if(!Ne(u)&&d&&di(d))return[il(d).query];{let v=[];return d&&(v=v.concat(E_(d).map(g=>g.query))),Kt(f,(g,b)=>{v=v.concat(b)}),v}});for(let u=0;u<c.length;++u){const d=c[u];t.listenProvider_.stopListening(Yr(d),va(t,d))}}return a}/**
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
 */class Wu{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Wu(n)}node(){return this.node_}}class $u{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=_t(this.path_,e);return new $u(this.syncTree_,n)}node(){return Lu(this.syncTree_,this.path_)}}const yS=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},uf=function(t,e,n){if(!t||typeof t!="object")return t;if(q(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return wS(t[".sv"],e,n);if(typeof t[".sv"]=="object")return bS(t[".sv"],e);q(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},wS=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:q(!1,"Unexpected server value: "+t)}},bS=function(t,e,n){t.hasOwnProperty("increment")||q(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&q(!1,"Unexpected increment value: "+s);const i=e.node();if(q(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const a=i.getValue();return typeof a!="number"?s:a+s},x_=function(t,e,n,s){return Hu(e,new $u(n,t),s)},R_=function(t,e,n){return Hu(t,new Wu(e),n)};function Hu(t,e,n){const s=t.getPriority().val(),i=uf(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const a=t,o=uf(a.getValue(),e,n);return o!==a.getValue()||i!==a.getPriority().val()?new Ut(o,Nt(i)):t}else{const a=t;return r=a,i!==a.getPriority().val()&&(r=r.updatePriority(new Ut(i))),a.forEachChild(ut,(o,c)=>{const u=Hu(c,e.getImmediateChild(o),n);u!==c&&(r=r.updateImmediateChild(o,u))}),r}}/**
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
 */class Vu{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function ju(t,e){let n=e instanceof Ke?e:new Ke(e),s=t,i=Ae(n);for(;i!==null;){const r=ur(s.node.children,i)||{children:{},childCount:0};s=new Vu(i,s,r),n=nt(n),i=Ae(n)}return s}function kr(t){return t.node.value}function P_(t,e){t.node.value=e,Rc(t)}function M_(t){return t.node.childCount>0}function ES(t){return kr(t)===void 0&&!M_(t)}function al(t,e){Kt(t.node.children,(n,s)=>{e(new Vu(n,t,s))})}function O_(t,e,n,s){n&&e(t),al(t,i=>{O_(i,e,!0)})}function IS(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function Ma(t){return new Ke(t.parent===null?t.name:Ma(t.parent)+"/"+t.name)}function Rc(t){t.parent!==null&&SS(t.parent,t.name,t)}function SS(t,e,n){const s=ES(n),i=us(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Rc(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Rc(t))}/**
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
 */const kS=/[\[\].#$\/\u0000-\u001F\u007F]/,CS=/[\[\].#$\u0000-\u001F\u007F]/,Vl=10*1024*1024,zu=function(t){return typeof t=="string"&&t.length!==0&&!kS.test(t)},D_=function(t){return typeof t=="string"&&t.length!==0&&!CS.test(t)},TS=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),D_(t)},Pc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!mu(t)||t&&typeof t=="object"&&us(t,".sv")},AS=function(t,e,n,s){ol(Qo(t,"value"),e,n)},ol=function(t,e,n){const s=n instanceof Ke?new z1(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+bi(s));if(typeof e=="function")throw new Error(t+"contains a function "+bi(s)+" with contents = "+e.toString());if(mu(e))throw new Error(t+"contains "+e.toString()+" "+bi(s));if(typeof e=="string"&&e.length>Vl/3&&Jo(e)>Vl)throw new Error(t+"contains a string greater than "+Vl+" utf8 bytes "+bi(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Kt(e,(a,o)=>{if(a===".value")i=!0;else if(a!==".priority"&&a!==".sv"&&(r=!0,!zu(a)))throw new Error(t+" contains an invalid key ("+a+") "+bi(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);K1(s,a),ol(t,o,s),q1(s)}),i&&r)throw new Error(t+' contains ".value" child '+bi(s)+" in addition to actual children.")}},NS=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=ua(s);for(let a=0;a<r.length;a++)if(!(r[a]===".priority"&&a===r.length-1)){if(!zu(r[a]))throw new Error(t+"contains an invalid key ("+r[a]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(j1);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&xn(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},xS=function(t,e,n,s){const i=Qo(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Kt(e,(a,o)=>{const c=new Ke(a);if(ol(i,o,_t(n,c)),Eu(c)===".priority"&&!Pc(o))throw new Error(i+"contains an invalid value for '"+c.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(c)}),NS(i,r)},Ku=function(t,e,n,s){if(!D_(n))throw new Error(Qo(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},RS=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Ku(t,e,n)},L_=function(t,e){if(Ae(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},PS=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!zu(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!TS(n))throw new Error(Qo(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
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
 */class MS{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function ll(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!Iu(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function F_(t,e,n){ll(t,n),U_(t,s=>Iu(s,e))}function Mn(t,e,n){ll(t,n),U_(t,s=>xn(s,e)||xn(e,s))}function U_(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(OS(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function OS(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();zr&&zt("event: "+n.toString()),Ir(s)}}}/**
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
 */const DS="repo_interrupt",LS=25;class FS{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new MS,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Mo(),this.transactionQueueTree_=new Vu,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function US(t,e,n){if(t.stats_=wu(t.repoInfo_),t.forceRestClient_||v1())t.server_=new Po(t.repoInfo_,(s,i,r,a)=>{df(t,s,i,r,a)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>hf(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Rt(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new Cs(t.repoInfo_,e,(s,i,r,a)=>{df(t,s,i,r,a)},s=>{hf(t,s)},s=>{WS(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=w1(t.repoInfo_,()=>new y0(t.stats_,t.server_)),t.infoData_=new p0,t.infoSyncTree_=new cf({startListening:(s,i,r,a)=>{let o=[];const c=t.infoData_.getNode(s._path);return c.isEmpty()||(o=Pa(t.infoSyncTree_,s._path,c),setTimeout(()=>{a("ok")},0)),o},stopListening:()=>{}}),qu(t,"connected",!1),t.serverSyncTree_=new cf({startListening:(s,i,r,a)=>(t.server_.listen(s,r,i,(o,c)=>{const u=a(o,c);Mn(t.eventQueue_,s._path,u)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function BS(t){const n=t.infoData_.getNode(new Ke(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function cl(t){return yS({timestamp:BS(t)})}function df(t,e,n,s,i){t.dataUpdateCount++;const r=new Ke(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let a=[];if(i)if(s){const c=bo(n,u=>Nt(u));a=fS(t.serverSyncTree_,r,c,i)}else{const c=Nt(n);a=C_(t.serverSyncTree_,r,c,i)}else if(s){const c=bo(n,u=>Nt(u));a=uS(t.serverSyncTree_,r,c)}else{const c=Nt(n);a=Pa(t.serverSyncTree_,r,c)}let o=r;a.length>0&&(o=vr(t,r)),Mn(t.eventQueue_,o,a)}function hf(t,e){qu(t,"connected",e),e===!1&&jS(t)}function WS(t,e){Kt(e,(n,s)=>{qu(t,n,s)})}function qu(t,e,n){const s=new Ke("/.info/"+e),i=Nt(n);t.infoData_.updateSnapshot(s,i);const r=Pa(t.infoSyncTree_,s,i);Mn(t.eventQueue_,s,r)}function Gu(t){return t.nextWriteId_++}function $S(t,e,n){const s=pS(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=Nt(i).withIndex(e._queryParams.getIndex());xc(t.serverSyncTree_,e,n,!0);let a;if(e._queryParams.loadsAllData())a=Pa(t.serverSyncTree_,e._path,r);else{const o=va(t.serverSyncTree_,e);a=C_(t.serverSyncTree_,e._path,r,o)}return Mn(t.eventQueue_,e._path,a),$o(t.serverSyncTree_,e,n,null,!0),r},i=>(Oa(t,"get for query "+Rt(e)+" failed: "+i),Promise.reject(new Error(i))))}function HS(t,e,n,s,i){Oa(t,"set",{path:e.toString(),value:n,priority:s});const r=cl(t),a=Nt(n,s),o=Lu(t.serverSyncTree_,e),c=R_(a,o,r),u=Gu(t),d=k_(t.serverSyncTree_,e,c,u,!0);ll(t.eventQueue_,d),t.server_.put(e.toString(),a.val(!0),(v,g)=>{const b=v==="ok";b||on("set at "+e+" failed: "+v);const A=Js(t.serverSyncTree_,u,!b);Mn(t.eventQueue_,e,A),Mc(t,i,v,g)});const f=Qu(t,e);vr(t,f),Mn(t.eventQueue_,f,[])}function VS(t,e,n,s){Oa(t,"update",{path:e.toString(),value:n});let i=!0;const r=cl(t),a={};if(Kt(n,(o,c)=>{i=!1,a[o]=x_(_t(e,o),Nt(c),t.serverSyncTree_,r)}),i)zt("update() called with empty data.  Don't do anything."),Mc(t,s,"ok",void 0);else{const o=Gu(t),c=cS(t.serverSyncTree_,e,a,o);ll(t.eventQueue_,c),t.server_.merge(e.toString(),n,(u,d)=>{const f=u==="ok";f||on("update at "+e+" failed: "+u);const v=Js(t.serverSyncTree_,o,!f),g=v.length>0?vr(t,e):e;Mn(t.eventQueue_,g,v),Mc(t,s,u,d)}),Kt(n,u=>{const d=Qu(t,_t(e,u));vr(t,d)}),Mn(t.eventQueue_,e,[])}}function jS(t){Oa(t,"onDisconnectEvents");const e=cl(t),n=Mo();Sc(t.onDisconnect_,$e(),(i,r)=>{const a=x_(i,r,t.serverSyncTree_,e);u_(n,i,a)});let s=[];Sc(n,$e(),(i,r)=>{s=s.concat(Pa(t.serverSyncTree_,i,r));const a=Qu(t,i);vr(t,a)}),t.onDisconnect_=Mo(),Mn(t.eventQueue_,$e(),s)}function zS(t,e,n){let s;Ae(e._path)===".info"?s=xc(t.infoSyncTree_,e,n):s=xc(t.serverSyncTree_,e,n),F_(t.eventQueue_,e._path,s)}function ff(t,e,n){let s;Ae(e._path)===".info"?s=$o(t.infoSyncTree_,e,n):s=$o(t.serverSyncTree_,e,n),F_(t.eventQueue_,e._path,s)}function KS(t){t.persistentConnection_&&t.persistentConnection_.interrupt(DS)}function Oa(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),zt(n,...e)}function Mc(t,e,n,s){e&&Ir(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const a=new Error(r);a.code=i,e(a)}})}function B_(t,e,n){return Lu(t.serverSyncTree_,e,n)||me.EMPTY_NODE}function Yu(t,e=t.transactionQueueTree_){if(e||ul(t,e),kr(e)){const n=$_(t,e);q(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&qS(t,Ma(e),n)}else M_(e)&&al(e,n=>{Yu(t,n)})}function qS(t,e,n){const s=n.map(u=>u.currentWriteId),i=B_(t,e,s);let r=i;const a=i.hash();for(let u=0;u<n.length;u++){const d=n[u];q(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const f=an(e,d.path);r=r.updateChild(f,d.currentOutputSnapshotRaw)}const o=r.val(!0),c=e;t.server_.put(c.toString(),o,u=>{Oa(t,"transaction put response",{path:c.toString(),status:u});let d=[];if(u==="ok"){const f=[];for(let v=0;v<n.length;v++)n[v].status=2,d=d.concat(Js(t.serverSyncTree_,n[v].currentWriteId)),n[v].onComplete&&f.push(()=>n[v].onComplete(null,!0,n[v].currentOutputSnapshotResolved)),n[v].unwatcher();ul(t,ju(t.transactionQueueTree_,e)),Yu(t,t.transactionQueueTree_),Mn(t.eventQueue_,e,d);for(let v=0;v<f.length;v++)Ir(f[v])}else{if(u==="datastale")for(let f=0;f<n.length;f++)n[f].status===3?n[f].status=4:n[f].status=0;else{on("transaction at "+c.toString()+" failed: "+u);for(let f=0;f<n.length;f++)n[f].status=4,n[f].abortReason=u}vr(t,e)}},a)}function vr(t,e){const n=W_(t,e),s=Ma(n),i=$_(t,n);return GS(t,i,s),s}function GS(t,e,n){if(e.length===0)return;const s=[];let i=[];const a=e.filter(o=>o.status===0).map(o=>o.currentWriteId);for(let o=0;o<e.length;o++){const c=e[o],u=an(n,c.path);let d=!1,f;if(q(u!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),c.status===4)d=!0,f=c.abortReason,i=i.concat(Js(t.serverSyncTree_,c.currentWriteId,!0));else if(c.status===0)if(c.retryCount>=LS)d=!0,f="maxretry",i=i.concat(Js(t.serverSyncTree_,c.currentWriteId,!0));else{const v=B_(t,c.path,a);c.currentInputSnapshot=v;const g=e[o].update(v.val());if(g!==void 0){ol("transaction failed: Data returned ",g,c.path);let b=Nt(g);typeof g=="object"&&g!=null&&us(g,".priority")||(b=b.updatePriority(v.getPriority()));const E=c.currentWriteId,x=cl(t),P=R_(b,v,x);c.currentOutputSnapshotRaw=b,c.currentOutputSnapshotResolved=P,c.currentWriteId=Gu(t),a.splice(a.indexOf(E),1),i=i.concat(k_(t.serverSyncTree_,c.path,P,c.currentWriteId,c.applyLocally)),i=i.concat(Js(t.serverSyncTree_,E,!0))}else d=!0,f="nodata",i=i.concat(Js(t.serverSyncTree_,c.currentWriteId,!0))}Mn(t.eventQueue_,n,i),i=[],d&&(e[o].status=2,(function(v){setTimeout(v,Math.floor(0))})(e[o].unwatcher),e[o].onComplete&&(f==="nodata"?s.push(()=>e[o].onComplete(null,!1,e[o].currentInputSnapshot)):s.push(()=>e[o].onComplete(new Error(f),!1,null))))}ul(t,t.transactionQueueTree_);for(let o=0;o<s.length;o++)Ir(s[o]);Yu(t,t.transactionQueueTree_)}function W_(t,e){let n,s=t.transactionQueueTree_;for(n=Ae(e);n!==null&&kr(s)===void 0;)s=ju(s,n),e=nt(e),n=Ae(e);return s}function $_(t,e){const n=[];return H_(t,e,n),n.sort((s,i)=>s.order-i.order),n}function H_(t,e,n){const s=kr(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);al(e,i=>{H_(t,i,n)})}function ul(t,e){const n=kr(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,P_(e,n.length>0?n:void 0)}al(e,s=>{ul(t,s)})}function Qu(t,e){const n=Ma(W_(t,e)),s=ju(t.transactionQueueTree_,e);return IS(s,i=>{jl(t,i)}),jl(t,s),O_(s,i=>{jl(t,i)}),n}function jl(t,e){const n=kr(e);if(n){const s=[];let i=[],r=-1;for(let a=0;a<n.length;a++)n[a].status===3||(n[a].status===1?(q(r===a-1,"All SENT items should be at beginning of queue."),r=a,n[a].status=3,n[a].abortReason="set"):(q(n[a].status===0,"Unexpected transaction status in abort"),n[a].unwatcher(),i=i.concat(Js(t.serverSyncTree_,n[a].currentWriteId,!0)),n[a].onComplete&&s.push(n[a].onComplete.bind(null,new Error("set"),!1,null))));r===-1?P_(e,void 0):n.length=r+1,Mn(t.eventQueue_,Ma(e),i);for(let a=0;a<s.length;a++)Ir(s[a])}}/**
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
 */function YS(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function QS(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):on(`Invalid query segment '${n}' in query '${t}'`)}return e}const pf=function(t,e){const n=JS(t),s=n.namespace;n.domain==="firebase.com"&&xs(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&xs("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||a1();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Kv(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Ke(n.pathString)}},JS=function(t){let e="",n="",s="",i="",r="",a=!0,o="https",c=443;if(typeof t=="string"){let u=t.indexOf("//");u>=0&&(o=t.substring(0,u-1),t=t.substring(u+2));let d=t.indexOf("/");d===-1&&(d=t.length);let f=t.indexOf("?");f===-1&&(f=t.length),e=t.substring(0,Math.min(d,f)),d<f&&(i=YS(t.substring(d,f)));const v=QS(t.substring(Math.min(t.length,f)));u=e.indexOf(":"),u>=0?(a=o==="https"||o==="wss",c=parseInt(e.substring(u+1),10)):u=e.length;const g=e.slice(0,u);if(g.toLowerCase()==="localhost")n="localhost";else if(g.split(".").length<=2)n=g;else{const b=e.indexOf(".");s=e.substring(0,b).toLowerCase(),n=e.substring(b+1),r=s}"ns"in v&&(r=v.ns)}return{host:e,port:c,domain:n,subdomain:s,secure:a,scheme:o,pathString:i,namespace:r}};/**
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
 */class XS{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Rt(this.snapshot.exportVal())}}class ZS{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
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
 */class V_{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return q(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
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
 */class Da{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return Ne(this._path)?null:Eu(this._path)}get ref(){return new Ps(this._repo,this._path)}get _queryIdentifier(){const e=Xh(this._queryParams),n=gu(e);return n==="{}"?"default":n}get _queryObject(){return Xh(this._queryParams)}isEqual(e){if(e=Qt(e),!(e instanceof Da))return!1;const n=this._repo===e._repo,s=Iu(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+V1(this._path)}}function ek(t,e){if(t._orderByCalled===!0)throw new Error(e+": You can't combine multiple orderBy calls.")}function tk(t){let e=null,n=null;if(t.hasStart()&&(e=t.getIndexStartValue()),t.hasEnd()&&(n=t.getIndexEndValue()),t.getIndex()===Ci){const s="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",i="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(t.hasStart()){if(t.getIndexStartName()!==Li)throw new Error(s);if(typeof e!="string")throw new Error(i)}if(t.hasEnd()){if(t.getIndexEndName()!==li)throw new Error(s);if(typeof n!="string")throw new Error(i)}}else if(t.getIndex()===ut){if(e!=null&&!Pc(e)||n!=null&&!Pc(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(q(t.getIndex()instanceof Cu||t.getIndex()===l_,"unknown index type."),e!=null&&typeof e=="object"||n!=null&&typeof n=="object")throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}class Ps extends Da{constructor(e,n){super(e,n,new Au,!1)}get parent(){const e=t_(this._path);return e===null?null:new Ps(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class _a{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Ke(e),s=Oc(this.ref,e);return new _a(this._node.getChild(n),s,ut)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new _a(i,Oc(this.ref,s),ut)))}hasChild(e){const n=new Ke(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function pt(t,e){return t=Qt(t),t._checkNotDeleted("ref"),e!==void 0?Oc(t._root,e):t._root}function Oc(t,e){return t=Qt(t),Ae(t._path)===null?RS("child","path",e):Ku("child","path",e),new Ps(t._repo,_t(t._path,e))}function Ju(t){return L_("remove",t._path),Cr(t,null)}function Cr(t,e){t=Qt(t),L_("set",t._path),AS("set",e,t._path);const n=new Ia;return HS(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Xu(t,e){xS("update",e,t._path);const n=new Ia;return VS(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function Ho(t){t=Qt(t);const e=new V_(()=>{}),n=new dl(e);return $S(t._repo,t,n).then(s=>new _a(s,new Ps(t._repo,t._path),t._queryParams.getIndex()))}class dl{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new XS("value",this,new _a(e.snapshotNode,new Ps(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new ZS(this,e,n):null}matches(e){return e instanceof dl?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function nk(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const c=n,u=(d,f)=>{ff(t._repo,t,o),c(d,f)};u.userCallback=n.userCallback,u.context=n.context,n=u}const a=new V_(n,r||void 0),o=new dl(a);return zS(t._repo,t,o),()=>ff(t._repo,t,o)}function js(t,e,n,s){return nk(t,"value",e,n,s)}class j_{}class sk extends j_{constructor(e){super(),this._limit=e,this.type="limitToLast"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new Da(e._repo,e._path,h0(e._queryParams,this._limit),e._orderByCalled)}}function zl(t){if(typeof t!="number"||Math.floor(t)!==t||t<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new sk(t)}class ik extends j_{constructor(e){super(),this._path=e,this.type="orderByChild"}_apply(e){ek(e,"orderByChild");const n=new Ke(this._path);if(Ne(n))throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");const s=new Cu(n),i=f0(e._queryParams,s);return tk(i),new Da(e._repo,e._path,i,!0)}}function Kl(t){if(t==="$key")throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if(t==="$priority")throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if(t==="$value")throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return Ku("orderByChild","path",t),new ik(t)}function ql(t,...e){let n=Qt(t);for(const s of e)n=s._apply(n);return n}tS(Ps);aS(Ps);/**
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
 */const rk="FIREBASE_DATABASE_EMULATOR_HOST",Dc={};let ak=!1;function ok(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),a=yr(r);t.repoInfo_=new Kv(e,a,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function lk(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||xs("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),zt("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let a=pf(r,i),o=a.repoInfo,c;typeof process<"u"&&Oh&&(c=Oh[rk]),c?(r=`http://${c}?ns=${o.namespace}`,a=pf(r,i),o=a.repoInfo):a.repoInfo.secure;const u=new m1(t.name,t.options,e);PS("Invalid Firebase Database URL",a),Ne(a.path)||xs("Database URL must point to the root of a Firebase Database (not including a child path).");const d=uk(o,t,u,new _1(t,n));return new dk(d,t)}function ck(t,e){const n=Dc[e];(!n||n[t.key]!==t)&&xs(`Database ${e}(${t.repoInfo_}) has already been deleted.`),KS(t),delete n[t.key]}function uk(t,e,n,s){let i=Dc[e.name];i||(i={},Dc[e.name]=i);let r=i[t.toURLString()];return r&&xs("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new FS(t,ak,n,s),i[t.toURLString()]=r,r}class dk{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(US(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ps(this._repo,$e())),this._rootInternal}_delete(){return this._rootInternal!==null&&(ck(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&xs("Cannot call "+e+" on a deleted database.")}}function hk(t=Yp(),e){const n=ou(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=dw("database");s&&fk(n,...s)}return n}function fk(t,e,n,s={}){t=Qt(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&Pi(s,r.repoInfo_.emulatorOptions))return;xs("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let a;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&xs('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),a=new ao(ao.OWNER);else if(s.mockUserToken){const o=typeof s.mockUserToken=="string"?s.mockUserToken:hw(s.mockUserToken,t.app.options.projectId);a=new ao(o)}yr(e)&&(Hp(e),Vp("Database",!0)),ok(r,i,s,a)}/**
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
 */function pk(t){e1(br),dr(new Mi("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return lk(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),ni(Dh,Lh,t),ni(Dh,Lh,"esm2017")}/**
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
 */const vk={".sv":"timestamp"};function ls(){return vk}Cs.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};Cs.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};pk();var _k="firebase",mk="11.10.0";/**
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
 */ni(_k,mk,"app");const gk={},qi=gk??{},yk={apiKey:qi.VITE_FIREBASE_API_KEY||"AIzaSyApiJhMKgnDLgJ3SP8GFIgoaq4AyG1SIk0",authDomain:qi.VITE_FIREBASE_AUTH_DOMAIN||"guardpulse-laptop-sg.firebaseapp.com",databaseURL:qi.VITE_FIREBASE_DATABASE_URL||"https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:qi.VITE_FIREBASE_PROJECT_ID||"guardpulse-laptop-sg",appId:qi.VITE_FIREBASE_APP_ID||void 0},wk=qi.VITE_UPDATE_MANIFEST_URL||"https://github.com/rohan-js/guardpulse-laptop/releases/latest/download/manifest.json",z_=Gp(yk),Ka=XI(z_),vt=hk(z_),Ue={SYNC_PROTOCOL_VERSION:2,MAX_DAILY_LIMIT_MINUTES:1440,MAX_CUSTOM_DOMAINS:100,WINDOWS_TASK_MANAGER:"guardpulse.windows.taskmgr",WINDOWS_COMMAND_LINE:"guardpulse.windows.commandline",WINDOWS_REGISTRY_EDITOR:"guardpulse.windows.registry",WINDOWS_SETTINGS:"guardpulse.windows.settings",WINDOWS_INSTALLERS:"guardpulse.windows.installers",COMMAND_RESCAN_APPS:"rescanApps",COMMAND_RESET_TODAY:"resetToday",COMMAND_UNPAIR:"unpair",COMMAND_OPEN_SETUP:"openSetup",COMMAND_FETCH_LOGS:"fetchLogs",COMMAND_CAPTURE_SNAPSHOT:"captureSnapshot",COMMAND_GRANT_BONUS:"grantBonus",COMMAND_CHECK_UPDATE:"checkUpdate",UNLOCK_PENDING:"pending",UNLOCK_APPROVED:"approved",UNLOCK_DENIED:"denied",UNLOCK_EXPIRED:"expired",UNLOCK_APPROVAL_ONE_VISIT:"oneVisit",UNLOCK_APPROVAL_TIMED:"timed",SYNC_STATUS_APPLIED:"applied",SYNC_STATUS_FAILED:"failed",UNLOCK_15:9e5,UNLOCK_30:18e5},Br=["mon","tue","wed","thu","fri","sat","sun"],K_=[{pkg:"com.guardpulse.policy.settings_apps",label:"Settings: Apps"},{pkg:"com.guardpulse.policy.settings_developer_options",label:"Settings: Developer options"},{pkg:"com.guardpulse.policy.settings_security_restrictions",label:"Settings: Security & restrictions"},{pkg:"com.guardpulse.policy.settings_accessibility",label:"Settings: Accessibility"},{pkg:"com.guardpulse.policy.settings_reset",label:"Settings: Reset"}],bk=[Ue.WINDOWS_TASK_MANAGER,Ue.WINDOWS_COMMAND_LINE,Ue.WINDOWS_REGISTRY_EDITOR,Ue.WINDOWS_SETTINGS,Ue.WINDOWS_INSTALLERS],Ek=[...K_.map(t=>t.pkg),...bk],vf={[Ue.WINDOWS_TASK_MANAGER]:"Task Manager",[Ue.WINDOWS_COMMAND_LINE]:"Command Prompt & PowerShell",[Ue.WINDOWS_REGISTRY_EDITOR]:"Registry Editor",[Ue.WINDOWS_SETTINGS]:"Windows Settings",[Ue.WINDOWS_INSTALLERS]:"Installers"};function La(t){if(vf[t])return vf[t];const e=K_.find(s=>s.pkg===t);if(e)return e.label;const n=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return n>=0?t.slice(n+1):t}function Ik(t){return t===Ue.COMMAND_OPEN_SETUP?6e4:t===Ue.COMMAND_UNPAIR?6e5:3e5}function ma(t){let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Qr(t){let e=t.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";const n=atob(e),s=new Uint8Array(n.length);for(let i=0;i<n.length;i++)s[i]=n.charCodeAt(i);return s}function Ss(t){return ma(new TextEncoder().encode(t))}function hl(t){try{const e=Qr(t),n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return/[\u0000-\u001f]/.test(n)?t:n}catch{return t}}function Fa(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{const e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}function ge(t){return typeof t=="string"?t.length?t:null:t!=null?String(t):null}function ve(t){if(t==null)return null;if(typeof t=="number")return Number.isFinite(t)?t:null;if(typeof t=="string"&&t.trim()!==""){const e=Number(t);return Number.isFinite(e)?e:null}return null}function je(t){if(t===!0||t===1)return!0;if(t===!1||t===0)return!1;if(typeof t=="string"){if(t==="true"||t==="1")return!0;if(t==="false"||t==="0")return!1}return null}const Sk=["chrome","edge","brave","vivaldi","firefox"],kk={chrome:"Chrome",edge:"Edge",brave:"Brave",vivaldi:"Vivaldi",firefox:"Firefox"};function Ck(t){return t==="protected"?"Protected":t==="basic"?"Basic Only":"Not Protected"}function q_(t){if(t===!0)return{level:"protected",rawStatus:"protected"};if(t===!1||t==null)return{level:"unprotected",rawStatus:"unprotected"};if(typeof t=="string"){const e=t.trim().toLowerCase().replace(/[\s-]+/g,"_");return e==="protected"||e==="full"||e==="extension"||e==="active"||e==="ok"?{level:"protected",rawStatus:t.trim()}:e==="basic"||e==="basic_only"||e==="basiconly"||e==="hosts"||e==="policy"||e==="partial"||e==="degraded"?{level:"basic",rawStatus:t.trim()}:{level:"unprotected",rawStatus:t.trim()||"unprotected"}}if(typeof t=="object"&&!Array.isArray(t)){const e=t,n=ge(e.status)??ge(e.level)??ge(e.state)??ge(e.mode);if(n)return q_(n);const s=je(e.extensionConnected),i=je(e.protected),r=je(e.basicOnly),a=je(e.policyApplied);return i===!0||s===!0?{level:"protected",rawStatus:"protected"}:r===!0||a===!0?{level:"basic",rawStatus:"basic"}:{level:"unprotected",rawStatus:"unprotected"}}return{level:"unprotected",rawStatus:"unprotected"}}function Tk(t){if(!t||typeof t!="object"||Array.isArray(t))return[];const e=t,n=new Map;for(const[s,i]of Object.entries(e))n.set(s.trim().toLowerCase(),i);return Sk.map(s=>{const{level:i,rawStatus:r}=q_(n.get(s));return{id:s,label:kk[s],level:i,badge:Ck(i),rawStatus:r}})}function _s(t){const e=t.trim().replace(/^https?:\/\//i,""),n=e.indexOf("/"),s=e.indexOf("?");let i=-1;if(n>=0&&s>=0?i=Math.min(n,s):n>=0?i=n:s>=0&&(i=s),i<0)return e.toLowerCase();const r=e.slice(0,i).toLowerCase(),a=e.slice(i);return a.startsWith("?")?`${r}/${a}`:`${r}${a}`}function Jr(t){let e=String(t??"").trim();if(/^https?:\/\//i.test(e)&&(e=e.replace(/^https?:\/\//i,"")),e.indexOf("?")<0&&(e=e.replace(/\/+$/,"")),!e||e.length>253||e.includes("..")||e.startsWith("-")||e.startsWith("."))return null;const n=e.indexOf("/"),s=e.indexOf("?");let i=-1;n>=0&&s>=0?i=Math.min(n,s):n>=0?i=n:s>=0&&(i=s);const r=(i>=0?e.slice(0,i):e).toLowerCase();let a="";i>=0&&(a=e.charAt(i)==="/"?e.slice(i+1):e.slice(i));const o=r.split(".");if(o.length<2)return null;for(const u of o)if(!u||u.length>63||u.startsWith("-")||u.endsWith("-")||!/^[a-z0-9-]+$/.test(u))return null;const c=o[o.length-1];return!/^(?:xn--[a-z0-9-]{2,59}|[a-z]{2,})$/.test(c)||a&&!/^[A-Za-z0-9/\-_.?=&%]+$/.test(a)?null:a?`${r}/${a}`:r}function G_(t){if(!t)return[];let e;if(Array.isArray(t))e=t;else if(typeof t=="object"){const i=Object.entries(t);i.sort(([r],[a])=>(parseInt(r,10)||0)-(parseInt(a,10)||0)),e=i.map(([,r])=>r)}else return[];const n=new Set,s=[];for(const i of e){if(typeof i!="string")continue;const r=i.trim();if(!r)continue;const a=Jr(r)??r,o=_s(a);if(!n.has(o)&&(n.add(o),s.push(a),s.length>=Ue.MAX_CUSTOM_DOMAINS))break}return s}function Ak(t,e){if(!t||!e)return!1;const n=a=>a.trim().replace(/^v/i,"").split("-")[0].split(".").map(o=>parseInt(o,10)||0),s=n(t),i=n(e),r=Math.max(s.length,i.length);for(let a=0;a<r;a++){const o=s[a]??0,c=i[a]??0;if(o!==c)return o>c}return!1}function _f(t){const e={};if(!t||typeof t!="object"||Array.isArray(t))return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=ge(i.packageName);if(!r)throw new Error("App package is missing");if(Ss(r)!==n)throw new Error("App policy key does not match package");const a=ge(i.packageKey);if(a&&a!==n)throw new Error("App package key does not match policy key");const o=je(i.manualBlocked);if(o==null)throw new Error("App manualBlocked flag is missing");let c=null;if(i.dailyLimitMinutes!=null){const d=ve(i.dailyLimitMinutes);if(d==null)throw new Error("App daily limit is invalid");if(d<1||d>Ue.MAX_DAILY_LIMIT_MINUTES)throw new Error("App daily limit is out of range");c=d}let u=null;if(i.sessionLimitMinutes!=null){const d=ve(i.sessionLimitMinutes);if(d==null)throw new Error("App session limit is invalid");if(d<1||d>Ue.MAX_DAILY_LIMIT_MINUTES)throw new Error("App session limit is out of range");u=d}e[r]={packageKey:n,packageName:r,manualBlocked:o,dailyLimitMinutes:c,sessionLimitMinutes:u,updatedAt:ve(i.updatedAt)}}return e}function Zu(t){if(t==null||t===""||t==="null")return{status:"missing",snapshot:null,error:null};let e=t;if(typeof t=="string"){if(t.trim()===""||t.trim()==="null")return{status:"missing",snapshot:null,error:null};try{e=JSON.parse(t)}catch(r){return{status:"invalid",snapshot:null,error:"Control payload is not valid JSON: "+r.message}}}if(!e||typeof e!="object"||Array.isArray(e))return{status:"invalid",snapshot:null,error:"Control snapshot is not an object"};const n=e,s=ve(n.schemaVersion);if(s!==Ue.SYNC_PROTOCOL_VERSION)return{status:"invalid",snapshot:null,error:`Unsupported control schema: ${s??"missing"}`};const i=ge(n.revisionId);if(!i)return{status:"invalid",snapshot:null,error:"Control revision is missing"};try{const r=_f(n.apps),a={};if(n.modes&&typeof n.modes=="object"&&!Array.isArray(n.modes))for(const[T,Z]of Object.entries(n.modes)){if(!Z||typeof Z!="object")continue;const V=Z,J=ge(V.modeId)??T;if(!J||J!==T)continue;const re=(ge(V.name)||"").trim();re&&(a[J]={modeId:J,name:re,apps:_f(V.apps),createdAt:ve(V.createdAt),updatedAt:ve(V.updatedAt)})}let o=null;if(n.activeMode&&typeof n.activeMode=="object"){const T=n.activeMode,Z=ge(T.modeId);Z&&a[Z]&&(o={modeId:Z,modeName:ge(T.modeName),activatedAt:ve(T.activatedAt)})}let c={enabled:!1,until:0,startedAt:null,startedBy:null};if(n.safeMode&&typeof n.safeMode=="object"){const T=n.safeMode,Z=je(T.enabled),V=ve(T.until);Z!=null&&V!=null&&!(Z&&V<=0)&&(c={enabled:Z,until:V,startedAt:ve(T.startedAt),startedBy:ge(T.startedBy)})}let u=null;if(n.pin&&typeof n.pin=="object"){const T=n.pin,Z=ge(T.salt),V=ge(T.hash),J=ve(T.version)??1,re=ge(T.algorithm),ee=ve(T.iterations);Z&&V&&(J===1||J===2)&&(J!==2||re==="PBKDF2WithHmacSHA256"&&ee!=null&&ee>=21e4&&ee<=1e6)&&(u={salt:Z,hash:V,version:J,algorithm:re,iterations:ee,updatedAt:ve(T.updatedAt)})}let d=null;if(n.schedule&&typeof n.schedule=="object"){const T=n.schedule,Z=je(T.enabled),V=ve(T.startMinute),J=ve(T.endMinute);if(Z==null||V==null||J==null)throw new Error("Schedule window is missing");if(V<0||V>1439||J<0||J>1439)throw new Error("Schedule window is out of range");let re=null;if(T.weeklyWindows&&typeof T.weeklyWindows=="object"&&!Array.isArray(T.weeklyWindows)){const ee=new Set(Br),N={};for(const[F,ue]of Object.entries(T.weeklyWindows)){const X=F.trim().toLowerCase();if(!ee.has(X))continue;const le=Array.isArray(ue)?ue:ue&&typeof ue=="object"?Object.values(ue):null;if(!le)continue;const ye=[];for(const te of le){if(!te||typeof te!="object")continue;const de=te,be=ve(de.startMinute),Re=ve(de.endMinute);if(be==null||Re==null)throw new Error("Schedule window is missing");if(be<0||be>1439||Re<0||Re>1439)throw new Error("Schedule window is out of range");ye.push({startMinute:be,endMinute:Re})}ye.length&&(N[X]=ye)}Object.keys(N).length&&(re=N)}d={enabled:Z,startMinute:V,endMinute:J,weeklyWindows:re}}let f=null;if(n.budget&&typeof n.budget=="object"){const T=ve(n.budget.dailyLimitMinutes);if(T==null)throw new Error("Budget limit is missing");if(T<1||T>1440)throw new Error("Budget limit is out of range");f={dailyLimitMinutes:T}}let v=null;if(n.contentFilter&&typeof n.contentFilter=="object"){const T=n.contentFilter;v={social:je(T.social)===!0,gambling:je(T.gambling)===!0,adult:je(T.adult)===!0,gaming:je(T.gaming)===!0}}let g=null;if(n.allowlist&&typeof n.allowlist=="object"){const T=je(n.allowlist.enabled);if(T==null)throw new Error("Allowlist enabled flag is missing");g={enabled:T}}let b=null;if(n.exemptAdmins&&typeof n.exemptAdmins=="object"){const T=je(n.exemptAdmins.enabled);T!=null&&(b={enabled:T})}let A=null;if(n.disableTaskManager&&typeof n.disableTaskManager=="object"){const T=je(n.disableTaskManager.enabled);T!=null&&(A={enabled:T})}const E=G_(n.customBlockedDomains),x=E.length?E:null;let P=null;const D=Array.isArray(n.autoModes)?n.autoModes:n.autoModes&&typeof n.autoModes=="object"?Object.values(n.autoModes):null;if(D){const T=[];for(const Z of D){if(!Z||typeof Z!="object")continue;const V=Z,J=(ge(V.modeId)||"").trim();if(!J)continue;const re=Array.isArray(V.days)?V.days:V.days&&typeof V.days=="object"?Object.values(V.days):null;if(!re)continue;const ee=re.filter(ue=>typeof ue=="string").map(ue=>ue.trim().toLowerCase()).filter(Boolean);if(!ee.length)continue;const N=ve(V.startMinute),F=ve(V.endMinute);N==null||F==null||N<0||N>1439||F<0||F>1439||T.push({modeId:J,days:ee,startMinute:N,endMinute:F})}T.length&&(P=T)}let K=null;if(n.siteRules&&typeof n.siteRules=="object"&&!Array.isArray(n.siteRules)){const T={};for(const Z of Object.values(n.siteRules)){if(!Z||typeof Z!="object")continue;const V=Z,J=Jr(V.domain);if(!J)continue;const re=je(V.blocked)===!0,ee=je(V.exactHost)===!0;let N=null;if(V.dailyLimitMinutes!=null){const ye=ve(V.dailyLimitMinutes);ye!=null&&ye>=1&&ye<=Ue.MAX_DAILY_LIMIT_MINUTES&&(N=ye)}let F=null,ue=null;const X=ve(V.startMinute),le=ve(V.endMinute);X!=null&&le!=null&&X>=0&&X<=1439&&le>=0&&le<=1439&&(F=X,ue=le),T[J]={domain:J,blocked:re,exactHost:ee,dailyLimitMinutes:N,startMinute:F,endMinute:ue}}Object.keys(T).length&&(K=T)}let S=null;if(n.strictFocus&&typeof n.strictFocus=="object"&&!Array.isArray(n.strictFocus)){const T=n.strictFocus,Z=je(T.challengeRequired);S={enabled:je(T.enabled)===!0,until:ve(T.until)??0,challengeRequired:Z!==null?Z:!0}}let L=null;if(n.guardFlags&&typeof n.guardFlags=="object"&&!Array.isArray(n.guardFlags)){const T=n.guardFlags,Z=ve(T.pomodoroMinutes)??0;L={safeSearch:je(T.safeSearch)===!0,blockPortableApps:je(T.blockPortableApps)===!0,blockUsbExecution:je(T.blockUsbExecution)===!0,strictBrowserGuard:je(T.strictBrowserGuard)===!0,websiteAllowlistOnly:je(T.websiteAllowlistOnly)===!0,blockOtherExtensions:je(T.blockOtherExtensions)===!0,blockUnsupportedBrowsers:je(T.blockUnsupportedBrowsers)===!0,pomodoroMinutes:Z>=0&&Z<=240?Z:0}}let ie=null;if(n.bonus&&typeof n.bonus=="object"&&!Array.isArray(n.bonus)){const T=n.bonus,Z=ve(T.deviceBonusMinutes)??0,V=Z>=0&&Z<=Ue.MAX_DAILY_LIMIT_MINUTES?Z:0;let J=null;if(T.appBonusMinutes&&typeof T.appBonusMinutes=="object"&&!Array.isArray(T.appBonusMinutes)){const re={};for(const[ee,N]of Object.entries(T.appBonusMinutes)){const F=ve(N);if(F==null||F<0||F>Ue.MAX_DAILY_LIMIT_MINUTES)continue;const ue=hl(ee)||ee;re[ue]=F}Object.keys(re).length&&(J=re)}ie={deviceBonusMinutes:V,appBonusMinutes:J,dayKey:ge(T.dayKey)}}return{status:"valid",snapshot:{revisionId:i,updatedAt:ve(n.updatedAt),updatedBy:ge(n.updatedBy),apps:r,modes:a,activeMode:o,safeMode:c,pin:u,schedule:d,budget:f,contentFilter:v,allowlist:g,exemptAdmins:b,disableTaskManager:A,customDomains:x,autoModes:P,siteRules:K,strictFocus:S,guardFlags:L,bonus:ie},error:null}}catch(r){return{status:"invalid",snapshot:null,error:r.message}}}function Nk(t){let e={};t.activeMode&&t.modes[t.activeMode.modeId]?e={...t.modes[t.activeMode.modeId].apps}:e={...t.apps};for(const n of Ek)n in e||(e[n]={packageName:n,manualBlocked:!0,dailyLimitMinutes:null,sessionLimitMinutes:null,updatedAt:null});return e}const xk={SENDING:"Offline — changes queued",WAITING:"Waiting for laptop",APPLIED:"Applied",DELAYED:"Laptop connection delayed",OFFLINE_PENDING:"Laptop offline — change pending",FAILED:"Laptop rejected latest change",TV_UPDATE_REQUIRED:"Laptop update required",IDLE:"Synchronized"};function Y_(t,e){if(!t)return"offline";const n=Math.max(0,e-t);return n>9e4?"offline":n>45e3?"delayed":"live"}function Rk(t,e,n,s,i,r){if(e==="invalid")return"FAILED";if(!t)return"SENDING";if(e==="valid"&&n<Ue.SYNC_PROTOCOL_VERSION)return"TV_UPDATE_REQUIRED";const a=s&&ge(s.revisionId),o=i&&ge(i.revisionId);return a&&o===a&&i?.status===Ue.SYNC_STATUS_FAILED?"FAILED":a&&o!==a&&r==="offline"?"OFFLINE_PENDING":a&&o!==a&&r==="delayed"?"DELAYED":a&&o!==a?"WAITING":a&&o===a?"APPLIED":r==="delayed"?"DELAYED":"IDLE"}function Pk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=ge(i.packageName)||hl(n)||n;e.push({key:n,packageName:r,label:ge(i.label)||La(r),blockable:i.blockable===void 0?null:!!i.blockable,protectedReason:ge(i.protectedReason)})}return e}function Mk(t,e){const n=[];if(!t||typeof t!="object")return n;for(const[s,i]of Object.entries(t)){if(!i||typeof i!="object")continue;const r=i;let a=ve(r.usageMsToday);a==null&&(a=ve(r.usageMs)),a==null&&(a=(ve(r.usageMinutesToday)??ve(r.minutes)??0)*6e4);const o=ge(r.packageName)||hl(s)||s;n.push({key:s,packageName:o,label:e&&e[o]||La(o),minutes:Math.floor(a/6e4),ms:a,lockBlocked:r.lockBlocked===!0,lockReason:ge(r.lockReason),controlRevisionId:ge(r.controlRevisionId)})}return n}function Ok(t,e){const n={};for(const s of e)n[s.key]={key:s.key,packageName:s.packageName,label:s.label,blockable:s.blockable,protectedReason:s.protectedReason,blocked:!1,dailyLimitMinutes:null,sessionLimitMinutes:null};if(t)for(const[s,i]of Object.entries(Nk(t))){const r=Ss(s),a=n[r];n[r]={key:r,packageName:s,label:a?.label||La(s),blockable:a?a.blockable:null,protectedReason:a?a.protectedReason:null,blocked:!!i.manualBlocked,dailyLimitMinutes:i.dailyLimitMinutes,sessionLimitMinutes:i.sessionLimitMinutes}}return Object.values(n).sort((s,i)=>s.label.localeCompare(i.label,void 0,{sensitivity:"base"}))}function Dk(t){const e=[],n=t?.activeMode?.modeId??null;for(const[i,r]of Object.entries(t?.modes??{})){const a=Object.entries(r.apps||{}).map(([o,c])=>({key:Ss(o),packageName:o,label:La(o),blocked:!!c.manualBlocked,dailyLimitMinutes:c.dailyLimitMinutes,sessionLimitMinutes:c.sessionLimitMinutes}));e.push({modeId:i,name:r.name,createdAt:r.createdAt,updatedAt:r.updatedAt,appCount:a.length,apps:a})}const s=n&&t?.modes[n]?t.modes[n].name:null;return{modes:e,activeId:n,activeName:s}}function Lk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:ge(i.type)||"app",appKey:ge(i.appKey),appLabel:ge(i.appLabel),title:ge(i.title),url:ge(i.url),startedAt:ve(i.startedAt)||0,endedAt:ve(i.endedAt)||0})}return e.sort((n,s)=>s.startedAt-n.startedAt)}function Fk(t,e,n){const s=[];if(!t||typeof t!="object")return s;for(const[i,r]of Object.entries(t)){if(!r||typeof r!="object")continue;const a=r;if(a.status!==Ue.UNLOCK_PENDING)continue;const o=ve(a.expiresAt);if(o!=null&&o<=n)continue;const c=ge(a.packageName)||"";s.push({requestId:i,packageName:c,label:e&&e[c]||La(c),reason:ge(a.reason),note:ge(a.note),createdAt:ve(a.createdAt),expiresAt:o})}return s.sort((i,r)=>(r.createdAt||0)-(i.createdAt||0)).slice(0,50)}function Uk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:ge(i.type)||"event",message:ge(i.message),createdAt:ve(i.createdAt)})}return e.sort((n,s)=>(s.createdAt||0)-(n.createdAt||0)).slice(0,50)}function Bk(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Object.entries(t).filter(([e,n])=>n===!0&&!!e).map(([e])=>e).sort()}function Wk(t){return!t||typeof t!="object"||typeof t.logs!="string"?null:{logs:t.logs,updatedAt:ve(t.updatedAt)}}function $k(t){if(!t||typeof t!="object")return null;let e=[];return Array.isArray(t.vpnAdapters)?e=t.vpnAdapters.map(String):t.vpnAdapters&&typeof t.vpnAdapters=="object"?e=Object.values(t.vpnAdapters).map(String):typeof t.vpnAdapters=="string"&&t.vpnAdapters.trim()?e=[t.vpnAdapters.trim()]:typeof t.vpnAdapters=="number"&&t.vpnAdapters>0&&(e=[`${t.vpnAdapters} detected`]),{bitlocker:je(t.bitlocker),secureBoot:je(t.secureBoot),uacEnabled:je(t.uacEnabled),standardAccount:je(t.standardAccount),vpnAdapters:e,score:ve(t.score),updatedAt:ve(t.updatedAt)}}function Hk(t){if(!t||typeof t!="object")return null;const e=typeof t.imageBase64=="string"&&t.imageBase64.length>0,n=typeof t.enc=="string"&&t.enc.length>0;return!e&&!n?null:{imageBase64:e?t.imageBase64:void 0,enc:n?t.enc:void 0,iv:typeof t.iv=="string"?t.iv:void 0,epk:typeof t.epk=="string"?t.epk:void 0,kid:typeof t.kid=="string"?t.kid:void 0,alg:typeof t.alg=="string"?t.alg:void 0,v:ve(t.v)??void 0,capturedAt:ve(t.capturedAt),expiresAt:ve(t.expiresAt)}}function Vk(t){if(!t||typeof t!="object")return[];const e=[];for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,domain:ge(i.domain)||"",blocked:je(i.blocked)===!0,timestamp:ve(i.timestamp)||0,reason:ge(i.reason)||""})}return e.sort((n,s)=>s.timestamp-n.timestamp)}function mf(t){const e=t.trim();if(!e)return null;const n=e.indexOf("?");if(n<0)return null;const s=new URLSearchParams(e.slice(n+1)),i=s.get("deviceId"),r=s.get("secret");return!i||!r?null:{deviceId:i,secret:r}}function Hs(t){const e=Math.max(0,Math.min(1439,Number(t)||0));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Vs(t){const e=/^(\d{1,2}):(\d{2})$/.exec(t.trim());if(!e)return null;const n=parseInt(e[1],10),s=parseInt(e[2],10);return n<0||n>23||s<0||s>59?null:n*60+s}function jk(t){const e=new Date(t),n=(e.getDay()+6)%7,s=new Date(e.getFullYear(),e.getMonth(),e.getDate()-n).getTime();return s>t?s-7*864e5:s}function Lc(t){const e=new Date(t);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function ws(t){if(!t||t<1e3)return"0s";const e=Math.floor(t/1e3),n=Math.floor(e/3600),s=Math.floor(e%3600/60),i=e%60,r=[];return n&&r.push(`${n}h`),s&&r.push(`${s}m`),i&&r.push(`${i}s`),r.join(" ")||"0s"}function Vo(t,e){if(!t)return"";const n=Math.max(0,e-t);if(n<6e4)return"just now";const s=Math.floor(n/6e4);return s<60?`${s} min ago`:`${Math.floor(s/60)}h ${s%60}m ago`}function gf(t,e){const n=t-e;return n<=0?"expiring…":`${ws(n)} left`}const zk=new TextEncoder().encode("GuardPulse-E2EE-v1");async function Kk(){const t=await crypto.subtle.generateKey({name:"X25519"},!0,["deriveBits"]),e=new Uint8Array(await crypto.subtle.exportKey("raw",t.publicKey));return{publicKeyBase64:ma(e),keyPair:t}}async function qk(t,e){const n=await crypto.subtle.deriveBits({name:"X25519",public:e},t,256),s=await crypto.subtle.importKey("raw",n,"HKDF",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(32),info:zk},s,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Gk(t,e){const n=Qr(t.epk),s=Qr(t.iv),i=Qr(t.enc),r=await crypto.subtle.importKey("raw",new Uint8Array(n),{name:"X25519"},!1,[]),a=await qk(e,r),o=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(s)},a,new Uint8Array(i));return new Uint8Array(o)}async function Yk(t,e){if(!t)return{imageBase64:null,encrypted:!1,error:null};if(t.imageBase64)return{imageBase64:t.imageBase64,encrypted:!1,error:null};if(t.enc&&t.iv&&t.epk){if(!e)return{imageBase64:null,encrypted:!0,error:"Encrypted snapshot received, but no local decryption key is loaded."};try{const n=await Gk({enc:t.enc,iv:t.iv,epk:t.epk,kid:t.kid,alg:t.alg,v:t.v},e);let s="";for(let i=0;i<n.length;i++)s+=String.fromCharCode(n[i]);return{imageBase64:btoa(s),encrypted:!0,error:null}}catch(n){return{imageBase64:null,encrypted:!0,error:"Failed to decrypt snapshot: "+n.message}}}return{imageBase64:null,encrypted:!1,error:null}}const Qk=6e5,Jk="PBKDF2WithHmacSHA256",Gl=16,Xk=32,Zk=/^[-_A-Za-z0-9]{22}$/,eC=/^[-_A-Za-z0-9]{43}$/;function tC(t){return Zk.test(t)}function nC(t){return eC.test(t)}function Q_(t){return/^\d{6}$/.test(t)}async function sC(t,e){if(!Q_(t))throw new Error("PIN must be exactly 6 digits.");const n=e?.iterations??Qk;if(n<21e4||n>1e6)throw new Error("PIN iterations must be between 210,000 and 1,000,000.");const s=crypto.getRandomValues(new Uint8Array(Gl));if(s.length!==Gl)throw new Error(`Salt must be exactly ${Gl} bytes.`);const i=new Uint8Array(s),r=await crypto.subtle.importKey("raw",new TextEncoder().encode(t),"PBKDF2",!1,["deriveBits"]),a=await crypto.subtle.deriveBits({name:"PBKDF2",salt:i,iterations:n,hash:"SHA-256"},r,Xk*8),o=ma(i),c=ma(new Uint8Array(a));if(!tC(o)||!nC(c))throw new Error("Derived PIN material failed format validation.");return{salt:o,hash:c,version:2,algorithm:Jk,iterations:n}}function J_(t){return t===void 0?t:JSON.parse(JSON.stringify(t))}function X_(t,e){for(const[n,s]of Object.entries(e||{})){if(s===null){delete t[n];continue}s&&typeof s=="object"&&!Array.isArray(s)&&t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])?X_(t[n],s):t[n]=J_(s)}}function iC(t,e){if(t.modes&&typeof t.modes=="object"){for(const[n,s]of Object.entries(t.modes))if(s&&typeof s=="object"&&!e.modes[n])return`Mode '${n}' was rejected: it needs a non-empty name and its id must match its key.`}if(t.activeMode&&typeof t.activeMode=="object"){const n=ge(t.activeMode.modeId);if(n&&(!e.activeMode||e.activeMode.modeId!==n))return`Cannot activate mode '${n}': no mode with that id exists.`}return null}function rC(t,e,n){const s={};if(t==="appPolicy"){const i=e?.apps??{},r=n.apps??{};for(const a of Object.keys(i)){const o=r[a];s[`policy/apps/${a}`]=o===void 0?null:o}}else if(t==="modeCreate"||t==="modeUpdate"||t==="modeDelete"||t==="modePolicy"){const i=e?.modes??{},r=n.modes??{};for(const a of Object.keys(i)){const o=r[a];s[`policy/modes/${a}`]=o===void 0?null:o}}else t==="activeMode"?s["policy/activeMode"]=!e||e.activeMode===null||!n.activeMode?null:n.activeMode:t==="safeMode"?s["security/safeMode"]=n.safeMode??null:t==="pin"&&(s["security/pin"]=n.pin??null);return s}async function Ti(t,e,n,s="appPolicy",i="",r){for(let a=0;a<3;a++){const o=pt(vt,`devices/${t}/control/v2`),c=await Ho(o);let u={};if(c.exists()){const A=c.val();A&&typeof A=="object"&&!Array.isArray(A)&&(u=J_(A))}X_(u,n);const d=Fa();u.schemaVersion=Ue.SYNC_PROTOCOL_VERSION,u.revisionId=d,u.updatedAt=ls(),u.updatedBy=e;const f=u.safeMode;(!f||typeof f!="object"||!("enabled"in f)||!("until"in f))&&(u.safeMode={enabled:!1,until:0});const v=Zu(u);if(v.status!=="valid"||!v.snapshot)return{ok:!1,error:v.error||"Invalid merged control snapshot (rejected by parser)"};const g=iC(u,v.snapshot);if(g)return{ok:!1,error:g};const b={"control/v2":u,"sync/desired":{revisionId:d,kind:s,target:i||"",requestedAt:ls(),requestedBy:e},...rC(s,n,u)};if(r)for(const[A,E]of Object.entries(r))b[A]=E;try{await Xu(pt(vt,`devices/${t}`),b);const A=await Ho(pt(vt,`devices/${t}/control/v2/revisionId`));if(A.exists()&&A.val()===d)return{ok:!0,error:null,revisionId:d}}catch(A){return{ok:!1,error:A.message||"Firebase write failed"}}}return{ok:!1,error:"Control write conflicted with another writer. Refresh and try again."}}async function Bi(t,e,n,s){const i=Fa(),r={type:n,requestedBy:e,createdAt:ls(),ttlMs:Ik(n),status:"pending"};return s&&(r.packageName=s),await Cr(pt(vt,`devices/${t}/commands/${i}`),r),i}async function aC(t,e,n,s){const i=pt(vt,`devices/${t}/unlockRequests/${n}`),r=await Ho(i);if(!r.exists())throw new Error("Unlock request not found (it may have expired).");const a=r.val();if(a.status!==Ue.UNLOCK_PENDING)throw new Error(`This request is no longer pending (status: ${String(a.status??"unknown")}).`);const o={status:Ue.UNLOCK_APPROVED,updatedAt:ls(),updatedBy:e};if(s==="approveOneVisit")o.approvalType=Ue.UNLOCK_APPROVAL_ONE_VISIT;else if(s==="approve15")o.approvalType=Ue.UNLOCK_APPROVAL_TIMED,o.approvalDurationMs=Ue.UNLOCK_15;else if(s==="approve30")o.approvalType=Ue.UNLOCK_APPROVAL_TIMED,o.approvalDurationMs=Ue.UNLOCK_30;else if(s==="deny")o.status=Ue.UNLOCK_DENIED;else throw new Error("Unknown unlock action.");await Xu(i,o)}async function oC(t,e,n){const i={...await sC(n),updatedAt:ls(),updatedBy:e};return await Ti(t,e,{pin:i},"pin","pin")}async function lC(t,e,n,s){await Cr(pt(vt,`devices/${t}/e2eeKeys/${n}`),{pubKey:s,algorithm:"X25519-HKDF-SHA256-AES-256-GCM",version:1,updatedAt:ls(),updatedBy:e})}async function cC(t,e,n){const s=n.trim();if(!s||s.length>500)throw new Error("Message must be 1–500 characters.");const i=Fa();return await Cr(pt(vt,`devices/${t}/messages/${i}`),{messageId:i,text:s,createdAt:ls(),sentBy:e}),i}async function uC(t,e,n,s,i){const r=e.trim(),a=n.trim(),o=s.trim();if(!r||!a)throw new Error("Device ID and secret are required.");if(!/^\d{6}$/.test(o))throw new Error("Enter the 6-digit pairing code.");const c=Fa();return await Cr(pt(vt,`pairRequests/${r}/${c}`),{parentUid:t,secret:a,code:o,createdAt:ls(),expiresAt:i+6e5,status:"pending"}),c}async function dC(t,e){const n=e.trim();if(!n||/[/.$#[\]]/.test(n))throw new Error("Invalid co-parent UID.");return await Cr(pt(vt,`devices/${t}/coOwners/${n}`),!0),n}async function hC(t,e){const n=e.trim();if(!n)throw new Error("Invalid co-parent UID.");await Ju(pt(vt,`devices/${t}/coOwners/${n}`))}async function fC(t,e){try{await Bi(t,e,"unpair")}catch{}await Ju(pt(vt,`users/${e}/devices/${t}`))}async function pC(t){await Ju(pt(vt,`devices/${t}/diagnostics/snapshot`))}async function vC(t,e){const n=async f=>{const v=await Ho(pt(vt,f));return v.exists()?v.val():null},[s,i,r,a,o]=await Promise.all([n(`devices/${t}/policy/apps`),n(`devices/${t}/policy/modes`),n(`devices/${t}/policy/activeMode`),n(`devices/${t}/security/safeMode`),n(`devices/${t}/security/pin`)]),c=Fa(),u={schemaVersion:Ue.SYNC_PROTOCOL_VERSION,revisionId:c,updatedAt:ls(),updatedBy:e,apps:s&&typeof s=="object"?s:{},modes:i&&typeof i=="object"?i:{}};r&&typeof r=="object"&&u.modes[r.modeId]&&(u.activeMode=r),u.safeMode=a&&typeof a=="object"&&"enabled"in a?{enabled:!!a.enabled,until:ve(a.until)||0,startedAt:ve(a.startedAt),startedBy:ge(a.startedBy)}:{enabled:!1,until:0},o&&typeof o=="object"&&o.salt&&o.hash&&(u.pin=o);const d=Zu(u);return d.status!=="valid"?{ok:!1,error:d.error||"Rebuilt snapshot is invalid"}:(await Xu(pt(vt,`devices/${t}`),{"control/v2":u,"sync/desired":{revisionId:c,kind:"migration",target:"migration",requestedAt:ls(),requestedBy:e}}),{ok:!0,error:null,revisionId:c})}class _C{#n=j(!1);get authReady(){return l(this.#n)}set authReady(e){w(this.#n,e,!0)}#l=j(null);get user(){return l(this.#l)}set user(e){w(this.#l,e,!0)}#e=j(!0);get connected(){return l(this.#e)}set connected(e){w(this.#e,e,!0)}#s=j(0);get serverOffsetMs(){return l(this.#s)}set serverOffsetMs(e){w(this.#s,e,!0)}#i=j(xt(Date.now()));get nowMs(){return l(this.#i)}set nowMs(e){w(this.#i,e,!0)}#r=j(null);get activeDeviceId(){return l(this.#r)}set activeDeviceId(e){w(this.#r,e,!0)}#t=j(xt([]));get devices(){return l(this.#t)}set devices(e){w(this.#t,e,!0)}#a=j(!1);get devicesLoading(){return l(this.#a)}set devicesLoading(e){w(this.#a,e,!0)}#o=j(null);get meta(){return l(this.#o)}set meta(e){w(this.#o,e,!0)}#k=j(null);get rawControl(){return l(this.#k)}set rawControl(e){w(this.#k,e,!0)}#u=j(null);get syncDesired(){return l(this.#u)}set syncDesired(e){w(this.#u,e,!0)}#y=j(null);get syncApplied(){return l(this.#y)}set syncApplied(e){w(this.#y,e,!0)}#d=j(null);get syncRuntime(){return l(this.#d)}set syncRuntime(e){w(this.#d,e,!0)}#p=j(null);get security(){return l(this.#p)}set security(e){w(this.#p,e,!0)}#h=j(null);get rawInventory(){return l(this.#h)}set rawInventory(e){w(this.#h,e,!0)}#w=j(null);get rawStateApps(){return l(this.#w)}set rawStateApps(e){w(this.#w,e,!0)}#v=j(null);get browser(){return l(this.#v)}set browser(e){w(this.#v,e,!0)}#_=j(null);get rawUnlocks(){return l(this.#_)}set rawUnlocks(e){w(this.#_,e,!0)}#b=j(null);get rawTamper(){return l(this.#b)}set rawTamper(e){w(this.#b,e,!0)}#C=j(null);get rawCustomSites(){return l(this.#C)}set rawCustomSites(e){w(this.#C,e,!0)}#E=j(null);get rawCoOwners(){return l(this.#E)}set rawCoOwners(e){w(this.#E,e,!0)}#m=j(null);get rawDiagLogs(){return l(this.#m)}set rawDiagLogs(e){w(this.#m,e,!0)}#c=j(null);get rawDiagHardening(){return l(this.#c)}set rawDiagHardening(e){w(this.#c,e,!0)}#T=j(null);get rawDiagSnapshot(){return l(this.#T)}set rawDiagSnapshot(e){w(this.#T,e,!0)}#I=j(null);get rawDiagDns(){return l(this.#I)}set rawDiagDns(e){w(this.#I,e,!0)}#g=j(null);get activity(){return l(this.#g)}set activity(e){w(this.#g,e,!0)}#S=j(null);get rawHistory(){return l(this.#S)}set rawHistory(e){w(this.#S,e,!0)}#A=j(null);get rawMessages(){return l(this.#A)}set rawMessages(e){w(this.#A,e,!0)}#f=j(null);get e2eePrivateKey(){return l(this.#f)}set e2eePrivateKey(e){w(this.#f,e,!0)}#N=j(null);get e2eeKeyId(){return l(this.#N)}set e2eeKeyId(e){w(this.#N,e,!0)}#x=j(null);get latestLaptopVersion(){return l(this.#x)}set latestLaptopVersion(e){w(this.#x,e,!0)}#R=j(null);get pendingRevision(){return l(this.#R)}set pendingRevision(e){w(this.#R,e,!0)}#P=j(null);get lastError(){return l(this.#P)}set lastError(e){w(this.#P,e,!0)}#M=j(null);get busyAction(){return l(this.#M)}set busyAction(e){w(this.#M,e,!0)}#O=j(xt([]));get toasts(){return l(this.#O)}set toasts(e){w(this.#O,e,!0)}#D=j(null);get modal(){return l(this.#D)}set modal(e){w(this.#D,e,!0)}#L=j(xt([]));get recentMessages(){return l(this.#L)}set recentMessages(e){w(this.#L,e,!0)}unsubs=[];deviceUnsubs=[];toastSeq=0;pendingTimer=null;clockTimer=null;started=!1;#F=Y(()=>this.nowMs+this.serverOffsetMs);get serverNow(){return l(this.#F)}set serverNow(e){w(this.#F,e)}#U=Y(()=>this.activeDeviceId?this.devices.find(e=>e.deviceId===this.activeDeviceId)??null:null);get activeSummary(){return l(this.#U)}set activeSummary(e){w(this.#U,e)}#B=Y(()=>Zu(this.rawControl));get parsedControl(){return l(this.#B)}set parsedControl(e){w(this.#B,e)}#W=Y(()=>this.parsedControl.status);get availability(){return l(this.#W)}set availability(e){w(this.#W,e)}#$=Y(()=>this.parsedControl.snapshot);get snapshot(){return l(this.#$)}set snapshot(e){w(this.#$,e)}#H=Y(()=>Pk(this.rawInventory));get inventory(){return l(this.#H)}set inventory(e){w(this.#H,e)}#V=Y(()=>{const e={};for(const n of this.inventory)e[n.packageName]=n.label;return e});get labelByPkg(){return l(this.#V)}set labelByPkg(e){w(this.#V,e)}#j=Y(()=>Mk(this.rawStateApps,this.labelByPkg));get usage(){return l(this.#j)}set usage(e){w(this.#j,e)}#z=Y(()=>Ok(this.snapshot,this.inventory));get apps(){return l(this.#z)}set apps(e){w(this.#z,e)}#K=Y(()=>Dk(this.snapshot));get modesInfo(){return l(this.#K)}set modesInfo(e){w(this.#K,e)}#q=Y(()=>G_(this.rawCustomSites));get customSites(){return l(this.#q)}set customSites(e){w(this.#q,e)}#G=Y(()=>this.snapshot?.customDomains??[]);get customDomains(){return l(this.#G)}set customDomains(e){w(this.#G,e)}#Y=Y(()=>Fk(this.rawUnlocks,this.labelByPkg,this.serverNow));get pendingUnlocks(){return l(this.#Y)}set pendingUnlocks(e){w(this.#Y,e)}#Q=Y(()=>Tk(this.security?.browserProtection));get browserProtection(){return l(this.#Q)}set browserProtection(e){w(this.#Q,e)}#J=Y(()=>Uk(this.rawTamper));get tamperEvents(){return l(this.#J)}set tamperEvents(e){w(this.#J,e)}#X=Y(()=>Bk(this.rawCoOwners));get coOwners(){return l(this.#X)}set coOwners(e){w(this.#X,e)}#Z=Y(()=>Wk(this.rawDiagLogs));get diagnosticsLogs(){return l(this.#Z)}set diagnosticsLogs(e){w(this.#Z,e)}#ee=Y(()=>$k(this.rawDiagHardening));get diagnosticsHardening(){return l(this.#ee)}set diagnosticsHardening(e){w(this.#ee,e)}#te=Y(()=>Hk(this.rawDiagSnapshot));get diagnosticsSnapshot(){return l(this.#te)}set diagnosticsSnapshot(e){w(this.#te,e)}#ne=Y(()=>Vk(this.rawDiagDns));get diagnosticsDnsQueries(){return l(this.#ne)}set diagnosticsDnsQueries(e){w(this.#ne,e)}#se=Y(()=>Lk(this.rawHistory));get history(){return l(this.#se)}set history(e){w(this.#se,e)}#ie=Y(()=>!this.rawMessages||typeof this.rawMessages!="object"?[]:Object.entries(this.rawMessages).map(([e,n])=>{const s=n||{};return{messageId:ge(s.messageId)||e,text:ge(s.text)||"",createdAt:ve(s.createdAt)||0,sentBy:ge(s.sentBy)||""}}).filter(e=>e.text.length>0).sort((e,n)=>n.createdAt-e.createdAt));get liveMessages(){return l(this.#ie)}set liveMessages(e){w(this.#ie,e)}#re=Y(()=>ve(this.syncRuntime?.protocolVersion)||0);get protocolVersion(){return l(this.#re)}set protocolVersion(e){w(this.#re,e)}#ae=Y(()=>Y_(this.activeSummary?.lastSeen,this.serverNow));get syncFreshness(){return l(this.#ae)}set syncFreshness(e){w(this.#ae,e)}#oe=Y(()=>Rk(this.connected,this.availability,this.protocolVersion,this.syncDesired,this.syncApplied,this.syncFreshness));get syncState(){return l(this.#oe)}set syncState(e){w(this.#oe,e)}#le=Y(()=>ge(this.meta?.appVersion));get appVersion(){return l(this.#le)}set appVersion(e){w(this.#le,e)}#ce=Y(()=>Ak(this.latestLaptopVersion,this.appVersion));get updateAvailable(){return l(this.#ce)}set updateAvailable(e){w(this.#ce,e)}#ue=Y(()=>!this.pendingRevision||!this.activeDeviceId?"idle":this.pendingRevision==="__timeout__"?"delayed":this.syncApplied?.status==="applied"&&this.syncApplied?.revisionId===this.pendingRevision?"idle":"waiting");get pendingStatus(){return l(this.#ue)}set pendingStatus(e){w(this.#ue,e)}start(){this.started||(this.started=!0,this.clockTimer=setInterval(()=>{this.nowMs=Date.now()},5e3),this.unsubs.push(js(pt(vt,".info/connected"),e=>{this.connected=e.val()===!0})),this.unsubs.push(js(pt(vt,".info/serverTimeOffset"),e=>{const n=ve(e.val());this.serverOffsetMs=n??0})),this.unsubs.push(WE(Ka,e=>{this.user=e,this.authReady=!0,e?(this.subscribeDevices(e.uid),this.fetchLatestLaptopVersion()):(this.unsubscribeDevices(),this.selectDevice(null),this.devices=[])})))}destroy(){this.unsubs.forEach(e=>e()),this.unsubs=[],this.unsubscribeDevices(),this.unsubscribeActiveDevice(),this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=null),this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null),this.started=!1}devicesUnsub=null;subscribeDevices(e){this.unsubscribeDevices(),this.devicesLoading=!0,this.devicesUnsub=js(pt(vt,`users/${e}/devices`),n=>{const s=n.val()??{},i=this.loadUnpairMarks(),r=Object.entries(s).map(([a,o])=>({deviceId:a,label:o&&ge(o.label)||a,online:!!(o&&o.online===!0),lastSeen:o&&ve(o.lastSeen)||0,platform:o?ge(o.platform):null,enforcementMode:o?ge(o.enforcementMode):null,protectionHealthy:o&&o.protectionHealthy!==void 0?!!o.protectionHealthy:void 0,stoppedBy:o?ge(o.stoppedBy):null,waitingForLaptop:i.has(a)})).sort((a,o)=>a.label.localeCompare(o.label,void 0,{sensitivity:"base"}));this.devices=r,this.devicesLoading=!1},n=>{this.devicesLoading=!1,this.toast(`Device list error: ${n.message}`,"err")})}unsubscribeDevices(){this.devicesUnsub&&(this.devicesUnsub(),this.devicesUnsub=null)}unsubscribeActiveDevice(){this.deviceUnsubs.forEach(e=>e()),this.deviceUnsubs=[]}resetActiveDeviceSlices(){this.meta=null,this.rawControl=null,this.syncDesired=null,this.syncApplied=null,this.syncRuntime=null,this.security=null,this.rawInventory=null,this.rawStateApps=null,this.browser=null,this.rawUnlocks=null,this.rawTamper=null,this.rawCustomSites=null,this.rawCoOwners=null,this.rawDiagLogs=null,this.rawDiagHardening=null,this.rawDiagSnapshot=null,this.rawDiagDns=null,this.activity=null,this.rawHistory=null,this.rawMessages=null,this.e2eePrivateKey=null,this.e2eeKeyId=null,this.pendingRevision=null}selectDevice(e){if(this.unsubscribeActiveDevice(),this.resetActiveDeviceSlices(),this.activeDeviceId=e,!e){this.recentMessages=[];return}this.recentMessages=this.loadRecentMessages(e);const n=(s,i)=>{this.deviceUnsubs.push(js(pt(vt,s),r=>i(r.exists()?r.val():null),r=>{console.warn("[RTDB]",s,r.message)}))};n(`devices/${e}/meta`,s=>this.meta=s??null),n(`devices/${e}/control/v2`,s=>this.rawControl=s),n(`devices/${e}/sync/desired`,s=>this.syncDesired=s??null),n(`devices/${e}/sync/applied`,s=>{this.syncApplied=s??null,this.pendingRevision&&this.pendingRevision!=="__timeout__"&&this.syncApplied?.revisionId===this.pendingRevision&&this.syncApplied?.status==="applied"&&(this.pendingRevision=null,this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null))}),n(`devices/${e}/sync/runtime`,s=>this.syncRuntime=s??null),n(`devices/${e}/security/runtime`,s=>this.security=s??null),n(`devices/${e}/apps`,s=>this.rawInventory=s??null),n(`devices/${e}/state/apps`,s=>this.rawStateApps=s??null),n(`devices/${e}/state/browser`,s=>this.browser=s??null),n(`devices/${e}/unlockRequests`,s=>this.rawUnlocks=s??null),n(`devices/${e}/tamperEvents`,s=>this.rawTamper=s??null),n(`devices/${e}/customSites`,s=>this.rawCustomSites=s),n(`devices/${e}/coOwners`,s=>this.rawCoOwners=s??null),n(`devices/${e}/diagnostics/logs`,s=>this.rawDiagLogs=s??null),n(`devices/${e}/diagnostics/hardening`,s=>this.rawDiagHardening=s??null),n(`devices/${e}/diagnostics/snapshot`,s=>this.rawDiagSnapshot=s??null),n(`devices/${e}/activity/current`,s=>this.activity=s??null),this.deviceUnsubs.push(js(ql(pt(vt,`devices/${e}/activity/history`),Kl("startedAt"),zl(500)),s=>this.rawHistory=s.exists()?s.val():null,s=>console.warn("[RTDB] history",s.message))),this.deviceUnsubs.push(js(ql(pt(vt,`devices/${e}/diagnostics/dnsQueries`),Kl("timestamp"),zl(50)),s=>this.rawDiagDns=s.exists()?s.val():null,s=>console.warn("[RTDB] dnsQueries",s.message))),this.deviceUnsubs.push(js(ql(pt(vt,`devices/${e}/messages`),Kl("createdAt"),zl(50)),s=>this.rawMessages=s.exists()?s.val():null,s=>console.warn("[RTDB] messages",s.message))),this.ensureE2eeKey(e)}async ensureE2eeKey(e){const n=this.user?.uid;if(!n||typeof crypto>"u"||!crypto.subtle||this.e2eePrivateKey&&this.e2eeKeyId)return;const s=`gp.e2ee.${n}`;try{let i=null,r="",a="";const o=localStorage.getItem(s);if(o){const c=JSON.parse(o);c.keyId&&c.pub&&c.pkcs8&&(i=await crypto.subtle.importKey("pkcs8",new Uint8Array(Qr(c.pkcs8)),{name:"X25519"},!1,["deriveBits"]),r=c.pub,a=c.keyId)}if(!i){const c=await Kk(),u=new Uint8Array(await crypto.subtle.exportKey("pkcs8",c.keyPair.privateKey));a=`web-${n.slice(0,8)}`,r=c.publicKeyBase64,i=c.keyPair.privateKey,localStorage.setItem(s,JSON.stringify({keyId:a,pub:r,pkcs8:ma(u)}))}this.e2eePrivateKey=i,this.e2eeKeyId=a,await lC(e,n,a,r)}catch(i){console.warn("[E2EE] X25519 key setup skipped:",i?.message||i)}}async fetchLatestLaptopVersion(){try{const e=await fetch(wk,{cache:"no-store"});if(!e.ok)return;const n=await e.json();typeof n.version=="string"&&n.version.trim()&&(this.latestLaptopVersion=n.version.trim())}catch{}}async signIn(e,n){await FE(Ka,e.trim(),n)}async signUp(e,n){await LE(Ka,e.trim(),n)}async signOut(){await $E(Ka)}noteWritten(e){!e||!this.activeDeviceId||(this.pendingRevision=e,this.pendingTimer&&clearTimeout(this.pendingTimer),this.pendingTimer=setTimeout(()=>{this.pendingRevision&&(this.pendingRevision="__timeout__")},3e4))}async runBusy(e,n){if(this.busyAction){this.toast(`Please wait — "${this.busyAction}" is still running.`,"err");return}this.busyAction=e,this.lastError=null;try{return await n()}catch(s){const i=s?.message||String(s);this.lastError=`[${e}] ${i}`,this.toast(i.slice(0,160),"err");return}finally{this.busyAction=null}}toast(e,n="info"){const s=++this.toastSeq;this.toasts=[...this.toasts,{id:s,message:e,tone:n}],setTimeout(()=>{this.toasts=this.toasts.filter(i=>i.id!==s)},3400)}askConfirm(e,n,s="Confirm",i=!1){return new Promise(r=>{this.modal={title:e,body:n,okLabel:s,danger:i,resolve:a=>{this.modal=null,r(a===!0)}}})}askText(e,n,s="",i,r="Save"){return new Promise(a=>{this.modal={title:e,input:!0,inputLabel:n,initialValue:s,okLabel:r,validate:i,resolve:o=>{this.modal=null,a(typeof o=="string"?o:null)}}})}showHtmlInfo(e,n){this.modal={title:e,body:n,okLabel:"Close",hideCancel:!0,resolve:()=>{this.modal=null}}}loadUnpairMarks(){try{const n=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]").filter(s=>Date.now()-s.at<=7*864e5);return new Set(n.map(s=>s.deviceId))}catch{return new Set}}markUnpairPending(e,n){try{const s=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]");s.push({deviceId:e,label:n,at:Date.now()}),localStorage.setItem("gp.unpair_pending",JSON.stringify(s.slice(-20)))}catch{}}loadRecentMessages(e){try{const n=JSON.parse(localStorage.getItem(`gp.msg.${e}`)||"[]");return Array.isArray(n)?n:[]}catch{return[]}}rememberMessage(e,n){const s=[n,...this.loadRecentMessages(e).filter(i=>i!==n)].slice(0,5);this.recentMessages=s;try{localStorage.setItem(`gp.msg.${e}`,JSON.stringify(s))}catch{}}}const h=new _C;var mC=C('<p class="err-text small" role="alert" style="margin: -4px 0 12px;"> </p>'),gC=C('<div class="auth-wrap svelte-hu4xkx"><img src="/icon.svg" alt="GuardPulse logo" class="logo svelte-hu4xkx"/> <h1 class="svelte-hu4xkx">GuardPulse</h1> <p class="subtitle svelte-hu4xkx">Real-time parental control console for Windows laptops. Sign in to manage rules, monitor activity, and respond to requests from anywhere.</p> <form class="card auth-card svelte-hu4xkx"><div class="field"><label for="gp-email">Email</label> <input id="gp-email" type="email" autocomplete="username" placeholder="parent@example.com" class="svelte-hu4xkx"/></div> <div class="field"><label for="gp-password">Password</label> <input id="gp-password" type="password" autocomplete="current-password" placeholder="••••••••" class="svelte-hu4xkx"/></div> <!> <div class="row"><button type="submit" class="primary"> </button> <button type="button" class="ghost">Create account</button></div> <p class="faint small" style="margin: 16px 0 0;">Connected directly to Firebase Realtime Database (<span class="mono">guardpulse-laptop-sg</span>) over WebSockets.</p></form></div>');function yC(t,e){fn(e,!0);let n=j(""),s=j(""),i=j(""),r=j(!1);async function a(){if(w(i,""),!l(n).trim()||!l(s)){w(i,"Email and password are required.");return}w(r,!0);try{await h.signIn(l(n),l(s))}catch(K){w(i,K.message||"Sign-in failed.",!0)}finally{w(r,!1)}}async function o(){if(w(i,""),!l(n).trim()||l(s).length<6){w(i,"Enter an email and a password of at least 6 characters.");return}w(r,!0);try{await h.signUp(l(n),l(s))}catch(K){w(i,K.message||"Account creation failed.",!0)}finally{w(r,!1)}}var c=gC(),u=p(_(c),6),d=_(u),f=p(_(d),2),v=p(d,2),g=p(_(v),2),b=p(v,2);{var A=K=>{var S=mC(),L=M(S,!0);z(()=>k(L,l(i))),y(K,S)};G(b,K=>{l(i)&&K(A)})}var E=p(b,2),x=_(E),P=M(x,!0),D=p(x,2);z(()=>{f.disabled=l(r),g.disabled=l(r),x.disabled=l(r),k(P,l(r)?"Signing in…":"Sign in"),D.disabled=l(r)}),Np("submit",u,K=>{K.preventDefault(),a()}),et(f,()=>l(n),K=>w(n,K)),et(g,()=>l(s),K=>w(s,K)),$("click",D,o),y(t,c),pn()}Kn(["click"]);var wC=Wt('<path d="M12 2l7 3v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V5l7-3z"></path><path d="M9 12l2 2 4-4"></path>',1),bC=Wt('<rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',1),EC=Wt('<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"></path><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',1),IC=Wt('<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>',1),SC=Wt('<line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>',1),kC=Wt('<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>'),CC=Wt('<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',1),TC=Wt('<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',1),AC=Wt('<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',1),NC=Wt('<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',1),xC=Wt('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',1),RC=Wt('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',1),PC=Wt('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',1),MC=Wt('<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>',1),OC=Wt('<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>',1),DC=Wt('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',1),LC=Wt('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><!></svg>');function Te(t,e){let n=Pp(e,"size",3,16);var s=LC(),i=_(s);{var r=S=>{var L=wC();y(S,L)},a=S=>{var L=bC();y(S,L)},o=S=>{var L=EC();y(S,L)},c=S=>{var L=IC();y(S,L)},u=S=>{var L=SC();y(S,L)},d=S=>{var L=kC();y(S,L)},f=S=>{var L=CC();y(S,L)},v=S=>{var L=TC();y(S,L)},g=S=>{var L=AC();y(S,L)},b=S=>{var L=NC();y(S,L)},A=S=>{var L=xC();y(S,L)},E=S=>{var L=RC();y(S,L)},x=S=>{var L=PC();y(S,L)},P=S=>{var L=MC();y(S,L)},D=S=>{var L=OC();y(S,L)},K=S=>{var L=DC();y(S,L)};G(i,S=>{e.name==="shield"?S(r):e.name==="devices"?S(a,1):e.name==="sync"?S(o,2):e.name==="apps"?S(c,3):e.name==="modes"||e.name==="rules"?S(u,4):e.name==="activity"?S(d,5):e.name==="globe"?S(f,6):e.name==="clock"?S(v,7):e.name==="plus"?S(g,8):e.name==="search"?S(b,9):e.name==="check"?S(A,10):e.name==="warning"?S(E,11):e.name==="logout"?S(x,12):e.name==="back"?S(P,13):e.name==="pause"?S(D,14):e.name==="download"&&S(K,15)})}z(()=>{wn(s,"width",n()),wn(s,"height",n())}),y(t,s)}var FC=C('<span class="muted small"> </span>'),UC=C('<p class="small muted" style="margin: 10px 0 0;"> </p>'),BC=C('<div class="card" style="padding: 40px; text-align: center;"><p class="muted">Loading devices…</p></div>'),WC=C('<div class="empty-dash svelte-1cs4wva"><b>No devices paired yet.</b> <p class="muted small" style="margin: 6px 0 0;">Pair a Windows laptop above or from the Android parent app to see it here in real time.</p></div>'),$C=C('<div class="mini-banner warn svelte-1cs4wva">Waiting for laptop — removal completes when it confirms.</div>'),HC=C('<div class="mini-banner info svelte-1cs4wva">Removed with parent PIN — protection ended cleanly.</div>'),VC=C('<div class="mini-banner warn svelte-1cs4wva">Not reporting for over 24 hours.</div>'),jC=C('<div class="mini-banner bad svelte-1cs4wva">POSSIBLE REMOVAL — protection appears stopped on this device.</div>'),zC=C('<div class="dev-card svelte-1cs4wva" role="button" tabindex="0"><div></div> <div class="row" style="justify-content: flex-end;"><span><span class="dot"></span> </span></div> <!> <div class="dev-name svelte-1cs4wva"> </div> <div class="dev-id mono svelte-1cs4wva"> </div> <div class="tiles svelte-1cs4wva"><div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Mode</span> <b class="svelte-1cs4wva"> </b></div> <div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Health</span> <b class="svelte-1cs4wva"> </b></div> <div class="tile svelte-1cs4wva"><span class="svelte-1cs4wva">Platform</span> <b class="svelte-1cs4wva"> </b></div></div> <div class="row"><span class="faint small"> </span> <span class="spacer"></span> <button class="ghost danger mini">Remove</button></div></div>'),KC=C('<div class="dev-grid svelte-1cs4wva"></div>'),qC=C('<div class="devices-page"><div class="page-head svelte-1cs4wva"><h1 class="svelte-1cs4wva">Your devices</h1> <!></div> <div class="card" style="margin-bottom: 20px;"><div class="card-head"><h2><!> Pair a new laptop</h2></div> <div class="card-body"><p class="muted small" style="margin: 0 0 12px;">Open setup on the laptop and paste its pairing payload (<span class="mono">guardpulse://pair?deviceId=…&amp;secret=…</span>), or enter the fields manually with the 6-digit code.</p> <div class="row" style="margin-bottom: 8px;"><input placeholder="guardpulse://pair?deviceId=…&amp;secret=…" style="flex: 1; min-width: 260px;" aria-label="Pairing payload"/></div> <div class="row"><input placeholder="Device ID" style="flex: 1; min-width: 200px;" aria-label="Device ID"/> <input placeholder="Secret" style="flex: 1; min-width: 160px;" aria-label="Pairing secret"/> <input placeholder="123456" maxlength="6" inputmode="numeric" style="width: 112px; letter-spacing: 0.14em;" class="mono" aria-label="6-digit pairing code"/> <button class="primary">Connect</button></div> <!></div></div> <!></div>');function GC(t,e){fn(e,!0);let n=j(""),s=j(""),i=j(""),r=j(""),a=j(""),o=null;Op(()=>{o&&o()});function c(){const X=mf(l(n));X&&(w(s,X.deviceId,!0),w(i,X.secret,!0))}async function u(){const X=h.user?.uid;if(!X)return;const le=mf(l(n)),ye=(le?.deviceId||l(s)).trim(),te=(le?.secret||l(i)).trim(),de=l(r).trim();if(!ye||!te){h.toast("Device ID and secret are required.","err");return}if(!/^\d{6}$/.test(de)){h.toast("Enter the 6-digit pairing code shown on the laptop.","err");return}await h.runBusy("pairLaptop",async()=>{o&&(o(),o=null),w(a,"Sending pairing request…");const be=await uC(X,ye,te,de,h.serverNow);w(a,"Status: pending — waiting for laptop…"),h.toast("Pairing request sent."),o=js(pt(vt,`pairRequests/${ye}/${be}`),Re=>{if(!Re.exists())return;const Me=Re.val(),he=String(Me.status||"pending").toLowerCase();he==="accepted"?(w(a,"Status: accepted — laptop paired!"),h.toast("Laptop paired!","ok"),w(n,""),w(s,""),w(i,""),w(r,""),o?.(),o=null):he==="rejected"||he==="expired"||he==="failed"?(w(a,`Status: ${he}${Me.error?` (${Me.error})`:""}`),h.toast(`Pairing ${he}`,"err"),o?.(),o=null):w(a,"Status: pending — waiting for laptop…")})})}async function d(X){const le=h.user?.uid;!le||!await h.askConfirm(`Remove ${X.label||X.deviceId}?`,"The laptop will be instructed to unpair the next time it checks in.","Remove",!0)||await h.runBusy("removeDevice",async()=>{await fC(X.deviceId,le),h.markUnpairPending(X.deviceId,X.label||X.deviceId),h.toast("Removal requested — completes when the laptop confirms.")})}var f=qC(),v=_(f),g=p(_(v),2);{var b=X=>{var le=FC(),ye=M(le);z(()=>k(ye,`· ${h.devices.length??""} paired`)),y(X,le)};G(g,X=>{h.devices.length>0&&X(b)})}var A=p(v,2),E=_(A),x=_(E),P=_(x);Te(P,{name:"plus",size:16});var D=p(E,2),K=p(_(D),2),S=_(K),L=p(K,2),ie=_(L),T=p(ie,2),Z=p(T,2),V=p(Z,2),J=p(L,2);{var re=X=>{var le=UC(),ye=M(le,!0);z(()=>k(ye,l(a))),y(X,le)};G(J,X=>{l(a)&&X(re)})}var ee=p(A,2);{var N=X=>{var le=BC();y(X,le)},F=X=>{var le=WC();y(X,le)},ue=X=>{var le=KC();Ve(le,21,()=>h.devices,ye=>ye.deviceId,(ye,te)=>{const de=Y(()=>l(te).protectionHealthy===void 0?"—":l(te).protectionHealthy?"Healthy":"Needs setup");var be=zC(),Re=_(be);let Me;var he=p(Re,2),U=_(he);let B;var pe=p(_(U),1,!0),Ce=p(he,2);{var Ee=ke=>{var Le=$C();y(ke,Le)},De=ke=>{var Le=HC();y(ke,Le)},qe=ke=>{var Le=VC();y(ke,Le)},it=ke=>{var Le=jC();y(ke,Le)};G(Ce,ke=>{l(te).waitingForLaptop?ke(Ee):l(te).stoppedBy==="parentPin"?ke(De,1):l(te).lastSeen&&h.serverNow-l(te).lastSeen>864e5?ke(qe,2):!l(te).online&&l(te).lastSeen&&ke(it,3)})}var at=p(Ce,2),It=M(at,!0),mt=p(at,2),Ot=M(mt,!0),Jt=p(mt,2),Dt=_(Jt),Oe=p(_(Dt),2),Je=M(Oe,!0),St=p(Dt,2),Tt=p(_(St),2),qt=M(Tt,!0),$t=p(St,2),ht=p(_($t),2),gt=M(ht,!0),Ht=p(Jt,2),vn=_(Ht),yt=M(vn,!0),oe=p(vn,4);z(ke=>{Me=Fe(Re,1,"strip svelte-1cs4wva",null,Me,{on:l(te).online}),B=Fe(U,1,"pill",null,B,{on:l(te).online}),k(pe,l(te).online?"online":"offline"),k(It,l(te).label||l(te).deviceId),k(Ot,l(te).deviceId),k(Je,l(te).enforcementMode||"—"),k(qt,l(de)),k(gt,l(te).platform||"—"),k(yt,ke)},[()=>l(te).lastSeen?`Last seen ${new Date(l(te).lastSeen).toLocaleString()}`:"Never seen"]),$("click",be,()=>h.selectDevice(l(te).deviceId)),$("keydown",be,ke=>ke.key==="Enter"&&h.selectDevice(l(te).deviceId)),$("click",oe,ke=>{ke.stopPropagation(),d(l(te))}),y(ye,be)}),y(X,le)};G(ee,X=>{h.devicesLoading?X(N):h.devices.length===0?X(F,1):X(ue,-1)})}z(()=>V.disabled=!!h.busyAction),$("input",S,c),et(S,()=>l(n),X=>w(n,X)),et(ie,()=>l(s),X=>w(s,X)),et(T,()=>l(i),X=>w(i,X)),et(Z,()=>l(r),X=>w(r,X)),$("click",V,u),y(t,f),pn()}Kn(["input","click","keydown"]);var nn=Zy(()=>h),YC=C('<div class="banner delayed" role="alert"><!> <span><b>Last Error:</b> </span> <span class="spacer"></span> <button class="mini ghost">Dismiss</button></div>'),QC=C('<div class="banner delayed"><!> <span>Device connection delayed — your change was written to Firebase but the laptop has not confirmed it yet. It will apply when the laptop reconnects.</span></div>'),JC=C('<div class="banner"><span class="spin"><!></span> <span>Waiting for the laptop to apply and confirm your change…</span></div>'),XC=C('<div class="banner update"><!> <span><b>Update Available:</b> Laptop is on <span class="mono"> </span>, latest release is <span class="mono"> </span>.</span> <span class="spacer"></span> <button class="mini" style="background: #fff; color: #0058be; border-color: #fff; font-weight: 700;">Update Now</button></div>'),ZC=C("<!> <!> <!>",1);function eT(t,e){fn(e,!1);async function n(){const f=nn().activeDeviceId,v=nn().user?.uid;!f||!v||await nn().runBusy("checkUpdate",async()=>{await Bi(f,v,"checkUpdate"),nn().toast("Update check sent to laptop.","ok")})}tu();var s=ZC(),i=ct(s);{var r=f=>{var v=YC(),g=_(v);Te(g,{name:"warning",size:18});var b=p(g,2),A=p(_(b)),E=p(b,4);z(()=>k(A,` ${nn().lastError??""}`)),$("click",E,()=>nn(nn().lastError=null)),y(f,v)};G(i,f=>{nn().lastError&&f(r)})}var a=p(i,2);{var o=f=>{var v=QC(),g=_(v);Te(g,{name:"warning",size:18}),y(f,v)},c=f=>{var v=JC(),g=_(v),b=_(g);Te(b,{name:"sync",size:17}),y(f,v)};G(a,f=>{nn().pendingStatus==="delayed"?f(o):nn().pendingStatus==="waiting"&&f(c,1)})}var u=p(a,2);{var d=f=>{var v=XC(),g=_(v);Te(g,{name:"download",size:18});var b=p(g,2),A=p(_(b),2),E=M(A),x=p(A,2),P=M(x),D=p(b,4);z(()=>{k(E,`v${nn().appVersion??""}`),k(P,`v${nn().latestLaptopVersion??""}`),D.disabled=!!nn().busyAction}),$("click",D,n),y(f,v)};G(u,f=>{nn().updateAvailable&&nn().latestLaptopVersion&&f(d)})}y(t,s),pn()}Kn(["click"]);var tT=C('<tr><td colspan="6" class="muted">No matching apps found.</td></tr>'),nT=C("<span> </span>"),sT=C('<span class="faint">—</span>'),iT=C('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span class="app-label svelte-czbdva"> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="inline-edit svelte-czbdva"><input type="number" min="1" max="1440" placeholder="—" aria-label="Daily limit minutes" class="svelte-czbdva"/> <button class="mini">Set</button></div></td><td><div class="inline-edit svelte-czbdva"><input type="number" min="1" max="1440" placeholder="—" aria-label="Session limit minutes" class="svelte-czbdva"/> <button class="mini">Set</button></div></td><td><!></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost" title="+15m bonus">+15m</button> <button class="mini ghost" title="+30m bonus">+30m</button> <button class="mini ghost">Reset</button></div></td></tr>'),rT=C('<div class="card"><div class="card-head"><h2><!> Apps</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini"><!> Rescan apps</button></div> <div class="card-body" style="padding-bottom: 10px;"><div class="search-wrap svelte-czbdva"><!> <input placeholder="Search apps by name or path…" aria-label="Search apps" class="svelte-czbdva"/></div></div> <div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit (min)</th><th>Session limit (min)</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <div class="card-body" style="border-top: 1px solid var(--highest);"><div class="row"><input placeholder="Add executable path or package key…" style="flex: 1; max-width: 340px;" aria-label="Add app"/> <button>Add app</button></div></div></div>');function yf(t,e){fn(e,!0);let n=j(""),s=j(""),i=xt({}),r=xt({}),a=j(xt({}));ai(()=>{h.snapshot?.revisionId,w(a,{},!0)});let o=Y(()=>{const U={};for(const B of h.usage)U[B.key]=B;return U}),c=Y(()=>{const U=l(n).trim().toLowerCase();return U?h.apps.filter(B=>B.label.toLowerCase().includes(U)||B.packageName.toLowerCase().includes(U)):h.apps});function u(U,B,pe,Ce){const Ee={packageKey:U.key,packageName:U.packageName,manualBlocked:B};return pe===null?Ee.dailyLimitMinutes=null:pe!==void 0&&(Ee.dailyLimitMinutes=pe),Ce===null?Ee.sessionLimitMinutes=null:Ce!==void 0&&(Ee.sessionLimitMinutes=Ce),{apps:{[U.key]:Ee}}}async function d(U,B){const pe=h.activeDeviceId,Ce=h.user?.uid;!pe||!Ce||await h.runBusy("appPolicy",async()=>{const Ee=await Ti(pe,Ce,U,"appPolicy",B);Ee.ok?(h.noteWritten(Ee.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(Ee.error||"Failed to update app policy.","err")})}async function f(U){const pe=!(l(a)[U.key]??U.blocked);w(a,{...l(a),[U.key]:pe},!0);const Ce=h.activeDeviceId,Ee=h.user?.uid;!Ce||!Ee||await h.runBusy("appPolicy",async()=>{const De=await Ti(Ce,Ee,u(U,pe),"appPolicy",U.packageName);if(De.ok)h.noteWritten(De.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok");else{const qe={...l(a)};delete qe[U.key],w(a,qe,!0),h.toast(De.error||"Failed to update app policy.","err")}})}async function v(U){const B=(i[U.key]??(U.dailyLimitMinutes!=null?String(U.dailyLimitMinutes):"")).trim();if(B!==""&&Number.isNaN(parseInt(B,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const pe=B===""?null:Math.max(1,Math.min(1440,parseInt(B,10)));await d(u(U,U.blocked,pe),U.packageName)}async function g(U){const B=(r[U.key]??(U.sessionLimitMinutes!=null?String(U.sessionLimitMinutes):"")).trim();if(B!==""&&Number.isNaN(parseInt(B,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const pe=B===""?null:Math.max(1,Math.min(1440,parseInt(B,10)));await d(u(U,U.blocked,void 0,pe),U.packageName)}async function b(U,B){const pe=h.activeDeviceId,Ce=h.user?.uid;!pe||!Ce||await h.runBusy("grantBonus",async()=>{const Ee=Lc(h.serverNow),De=h.snapshot?.bonus?.dayKey===Ee?h.snapshot.bonus:null,qe={};if(De?.appBonusMinutes)for(const[at,It]of Object.entries(De.appBonusMinutes))qe[Ss(at)]=It;qe[U.key]=Math.min(1440,(qe[U.key]||0)+B);const it=await Ti(pe,Ce,{bonus:{deviceBonusMinutes:De?.deviceBonusMinutes??0,appBonusMinutes:qe,dayKey:Ee}},"bonus",U.packageName);it.ok?(h.noteWritten(it.revisionId),h.toast(`Granted +${B}m bonus to ${U.label}`,"ok")):h.toast(it.error||"Bonus write failed.","err")})}async function A(U){const B=h.activeDeviceId,pe=h.user?.uid;!B||!pe||!await h.askConfirm("Reset today?",`Clears today's usage for ${U.label} so its daily limit restarts.`,"Reset")||await h.runBusy("resetToday",async()=>{await Bi(B,pe,"resetToday",U.packageName),h.toast(`Reset requested for ${U.label}.`,"ok")})}async function E(){const U=h.activeDeviceId,B=h.user?.uid;!U||!B||await h.runBusy("rescanApps",async()=>{await Bi(U,B,"rescanApps"),h.toast("Rescan command sent.","ok")})}async function x(){const U=l(s).trim();if(!U)return;const B=Ss(U);await d({apps:{[B]:{packageKey:B,packageName:U,manualBlocked:!1}}},U),w(s,"")}function P(U,B){const pe=h.syncDesired?.revisionId,Ce=!!(B&&B.controlRevisionId&&pe&&B.controlRevisionId!==pe),Ee=B!==void 0?!!B.lockBlocked:!!U.blocked,De=!!U.protectedReason&&!Ee;return Ce?{label:"Waiting for laptop",tone:"warn"}:De?{label:"Protected",tone:"off"}:B?.lockBlocked&&B.lockReason==="dailyLimit"?{label:"Daily limit lock",tone:"bad"}:Ee?{label:U.blocked?"Locked by parent":"Locked",tone:"bad"}:{label:"Allowed",tone:"on"}}let D=Y(()=>!!h.busyAction);var K=rT(),S=_(K),L=_(S),ie=_(L);Te(ie,{name:"apps",size:16});var T=p(L,2),Z=M(T,!0),V=p(T,4),J=_(V);Te(J,{name:"sync",size:13});var re=p(S,2),ee=_(re),N=_(ee);Te(N,{name:"search",size:15});var F=p(N,2),ue=p(re,2),X=_(ue),le=p(_(X)),ye=_(le);{var te=U=>{var B=tT();y(U,B)};G(ye,U=>{l(c).length===0&&U(te)})}var de=p(ye);Ve(de,17,()=>l(c),U=>U.key,(U,B)=>{const pe=Y(()=>l(o)[l(B).key]),Ce=Y(()=>l(a)[l(B).key]??l(B).blocked),Ee=Y(()=>P({...l(B),blocked:l(Ce)},l(pe))),De=Y(()=>!!l(B).protectedReason&&!(l(pe)?l(pe).lockBlocked:l(Ce))),qe=Y(()=>l(pe)?l(pe).ms:0);var it=iT();let at;var It=_(it),mt=_(It),Ot=_(mt),Jt=M(Ot,!0),Dt=p(Ot,2),Oe=M(Dt,!0),Je=p(It),St=_(Je);let Tt;var qt=p(_(St),1,!0),$t=p(Je),ht=_($t),gt=_(ht),Ht=p(gt,2),vn=p($t),yt=_(vn),oe=_(yt),ke=p(oe,2),Le=p(vn),cn=_(Le);{var Vt=wt=>{var tn=nT();let On;var mn=M(tn,!0);z(kn=>{On=Fe(tn,1,"chip",null,On,{bad:l(pe)?.lockBlocked}),k(mn,kn)},[()=>ws(l(qe))]),y(wt,tn)},Sn=wt=>{var tn=sT();y(wt,tn)};G(cn,wt=>{l(qe)>=1e3?wt(Vt):wt(Sn,-1)})}var Xt=p(Le),_n=_(Xt),Lt=_(_n),un=_(Lt),Zt=p(Lt,2),en=p(Zt,2),dn=p(en,2);z(wt=>{at=Fe(it,1,"",null,at,{rowbad:l(Ee).tone==="bad"}),wn(mt,"title",l(B).packageName),k(Jt,wt),k(Oe,l(B).label),Tt=Fe(St,1,"pill",null,Tt,{on:l(Ee).tone==="on",bad:l(Ee).tone==="bad",warn:l(Ee).tone==="warn"}),k(qt,l(Ee).label),go(gt,i[l(B).key]??l(B).dailyLimitMinutes??""),Ht.disabled=l(D),go(oe,r[l(B).key]??l(B).sessionLimitMinutes??""),ke.disabled=l(D),wn(Lt,"title",l(De)?l(B).protectedReason||"Protected":l(B).blocked?"Allow app":"Lock app"),ys(un,!l(Ce)),un.disabled=l(De),wn(un,"aria-label",`Allow ${l(B).label??""}`),Zt.disabled=l(D),en.disabled=l(D),dn.disabled=l(D)},[()=>(l(B).label||"?").charAt(0).toUpperCase()]),$("input",gt,wt=>i[l(B).key]=wt.currentTarget.value),$("click",Ht,()=>v(l(B))),$("input",oe,wt=>r[l(B).key]=wt.currentTarget.value),$("click",ke,()=>g(l(B))),$("change",un,()=>f(l(B))),$("click",Zt,()=>b(l(B),15)),$("click",en,()=>b(l(B),30)),$("click",dn,()=>A(l(B))),y(U,it)});var be=p(ue,2),Re=_(be),Me=_(Re),he=p(Me,2);z(U=>{k(Z,h.apps.length),V.disabled=l(D),he.disabled=U},[()=>l(D)||!l(s).trim()]),$("click",V,E),et(F,()=>l(n),U=>w(n,U)),et(Me,()=>l(s),U=>w(s,U)),$("click",he,x),y(t,K),pn()}Kn(["click","input","change"]);var aT=C('<p class="muted small">No modes created yet. Create a mode like “Homework” or “Weekend”.</p>'),oT=C('<span class="pill on"><span class="dot"></span>Active</span>'),lT=C('<button class="mini">Deactivate</button>'),cT=C('<button class="mini primary">Activate</button>'),uT=C('<tr><td colspan="6" class="muted">No app rules in this mode yet.</td></tr>'),wf=C('<button class="mini ghost">Clear</button>'),dT=C('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><span> </span></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost danger">Remove</button></div></td></tr>'),hT=C("<option> </option>"),fT=C('<div class="row" style="margin-top: 12px;"><select></select> <button class="mini">Add app to mode</button></div>'),pT=C('<div class="modebody svelte-jvl7ki"><div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit</th><th>Session limit</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <!></div>'),vT=C('<div><div class="row"><b style="font-size: 15px; color: var(--primary);"> </b> <!> <span class="muted small"> </span> <span class="spacer"></span> <!> <button class="mini ghost"> </button> <button class="mini ghost">Rename</button> <button class="mini ghost danger">Delete</button></div> <!></div>'),_T=C('<div class="card"><div class="card-head"><h2><!> Modes</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini primary"><!> New mode</button></div> <div class="card-body"><p class="muted small" style="margin: 0 0 14px;">When a mode is active, listed apps follow the mode rules and unlisted apps are allowed.</p> <!> <div class="modes-list svelte-jvl7ki"></div></div></div>');function mT(t,e){fn(e,!0);let n=j(null),s=xt({}),i=xt({}),r=xt({}),a=j(xt({}));ai(()=>{h.snapshot?.revisionId,w(a,{},!0)});let o=Y(()=>{const N={};for(const F of h.usage)N[F.key]=F;return N}),c=Y(()=>!!h.busyAction);async function u(N,F,ue){const X=h.activeDeviceId,le=h.user?.uid;!X||!le||await h.runBusy(F,async()=>{const ye=await Ti(X,le,N,F,ue);ye.ok?(h.noteWritten(ye.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(ye.error||"Mode update failed.","err")})}async function d(){const N=await h.askText("New mode","Mode name","",ue=>ue.trim()?null:"Mode name is required.");if(!N)return;const F="m_"+Date.now().toString(36);await u({modes:{[F]:{modeId:F,name:N.trim(),apps:{}}}},"modeCreate",F)}async function f(N){const F=await h.askText("Rename mode","Mode name",N.name,ue=>ue.trim()?null:"Mode name is required.");F&&await u({modes:{[N.modeId]:{modeId:N.modeId,name:F.trim()}}},"modeUpdate",N.modeId)}async function v(N){const F=h.modesInfo.activeId===N.modeId;if(!await h.askConfirm(`Delete mode "${N.name}"?`,"This removes the mode and all of its app rules."+(F?" It is currently active — the device will return to top-level rules.":""),"Delete",!0))return;const X={modes:{[N.modeId]:null}};F&&(X.activeMode=null),await u(X,"modeDelete",N.modeId)}async function g(N){await h.askConfirm(`Activate "${N.name}"?`,"Listed apps follow this mode’s rules; unlisted apps are allowed.","Activate")&&await u({activeMode:{modeId:N.modeId,modeName:N.name}},"activeMode","activeMode")}async function b(){await h.askConfirm("Deactivate mode?","The laptop will return to its normal (top-level) app rules.","Deactivate")&&await u({activeMode:null},"activeMode","activeMode")}async function A(N,F,ue,X,le,ye){const te={packageKey:F,packageName:ue,manualBlocked:X};le===null?te.dailyLimitMinutes=null:le!==void 0&&(te.dailyLimitMinutes=le),ye===null?te.sessionLimitMinutes=null:ye!==void 0&&(te.sessionLimitMinutes=ye),await u({modes:{[N]:{modeId:N,apps:{[F]:te}}}},"modePolicy",`${N}:${ue}`)}async function E(N,F){const ue=s[N.modeId]||F[0]?.key,X=F.find(le=>le.key===ue);X&&await A(N.modeId,X.key,X.packageName,!1)}async function x(N,F,ue){await u({modes:{[N]:{modeId:N,apps:{[F]:null}}}},"modePolicy",`${N}:${ue}`)}var P=_T(),D=_(P),K=_(D),S=_(K);Te(S,{name:"modes",size:16});var L=p(K,2),ie=M(L,!0),T=p(L,4),Z=_(T);Te(Z,{name:"plus",size:14});var V=p(D,2),J=p(_(V),2);{var re=N=>{var F=aT();y(N,F)};G(J,N=>{h.modesInfo.modes.length===0&&N(re)})}var ee=p(J,2);Ve(ee,21,()=>h.modesInfo.modes,N=>N.modeId,(N,F)=>{const ue=Y(()=>h.modesInfo.activeId===l(F).modeId),X=Y(()=>l(n)===l(F).modeId),le=Y(()=>new Set(l(F).apps.map(Oe=>Oe.key))),ye=Y(()=>h.apps.filter(Oe=>!l(le).has(Oe.key))),te=Y(()=>l(F).apps.filter(Oe=>Oe.blocked).length),de=Y(()=>l(F).apps.filter(Oe=>Oe.dailyLimitMinutes!=null).length);var be=vT();let Re;var Me=_(be),he=_(Me),U=M(he,!0),B=p(he,2);{var pe=Oe=>{var Je=oT();y(Oe,Je)};G(B,Oe=>{l(ue)&&Oe(pe)})}var Ce=p(B,2),Ee=M(Ce),De=p(Ce,4);{var qe=Oe=>{var Je=lT();z(()=>Je.disabled=l(c)),$("click",Je,b),y(Oe,Je)},it=Oe=>{var Je=cT();z(()=>Je.disabled=l(c)),$("click",Je,()=>g(l(F))),y(Oe,Je)};G(De,Oe=>{l(ue)?Oe(qe):Oe(it,-1)})}var at=p(De,2),It=M(at,!0),mt=p(at,2),Ot=p(mt,2),Jt=p(Me,2);{var Dt=Oe=>{var Je=pT(),St=_(Je),Tt=_(St),qt=p(_(Tt)),$t=_(qt);{var ht=yt=>{var oe=uT();y(yt,oe)};G($t,yt=>{l(F).apps.length===0&&yt(ht)})}var gt=p($t);Ve(gt,17,()=>l(F).apps,yt=>yt.key,(yt,oe)=>{const ke=Y(()=>l(o)[l(oe).key]),Le=Y(()=>`${l(F).modeId}:${l(oe).key}`);var cn=dT(),Vt=_(cn),Sn=_(Vt),Xt=_(Sn),_n=M(Xt,!0),Lt=p(Xt,2),un=M(Lt,!0),Zt=p(Vt),en=_(Zt);let dn;var wt=p(_(en),1,!0),tn=p(Zt),On=_(tn),mn=_(On),kn=p(mn,2),Ms=p(kn,2);{var vi=Q=>{var ce=wf();z(()=>ce.disabled=l(c)),$("click",ce,()=>A(l(F).modeId,l(oe).key,l(oe).packageName,l(oe).blocked,null,void 0)),y(Q,ce)};G(Ms,Q=>{l(oe).dailyLimitMinutes&&Q(vi)})}var qn=p(tn),ds=_(qn),gn=_(ds),Gn=p(gn,2),Os=p(Gn,2);{var Yn=Q=>{var ce=wf();z(()=>ce.disabled=l(c)),$("click",ce,()=>A(l(F).modeId,l(oe).key,l(oe).packageName,l(oe).blocked,void 0,null)),y(Q,ce)};G(Os,Q=>{l(oe).sessionLimitMinutes&&Q(Yn)})}var Qn=p(qn),Ds=_(Qn);let Cn;var Ls=M(Ds,!0),hs=p(Qn),_i=_(hs),O=_(_i),H=_(O),se=p(O,2);z((Q,ce)=>{k(_n,Q),k(un,l(oe).label),dn=Fe(en,1,"pill",null,dn,{bad:l(oe).blocked,on:!l(oe).blocked}),k(wt,l(oe).blocked?"Locked":"Allowed"),go(mn,i[l(Le)]??l(oe).dailyLimitMinutes??""),kn.disabled=l(c),go(gn,r[l(Le)]??l(oe).sessionLimitMinutes??""),Gn.disabled=l(c),Cn=Fe(Ds,1,"chip",null,Cn,{bad:l(ke)?.lockBlocked}),k(Ls,ce),ys(H,!(l(a)[l(Le)]??l(oe).blocked)),wn(H,"aria-label",`Allow ${l(oe).label??""} in ${l(F).name??""}`),se.disabled=l(c)},[()=>(l(oe).label||"?").charAt(0).toUpperCase(),()=>l(ke)?ws(l(ke).ms):"0s"]),$("input",mn,Q=>i[l(Le)]=Q.currentTarget.value),$("click",kn,()=>{const Q=(i[l(Le)]??(l(oe).dailyLimitMinutes!=null?String(l(oe).dailyLimitMinutes):"")).trim();if(Q===""){A(l(F).modeId,l(oe).key,l(oe).packageName,l(oe).blocked,null,void 0);return}const ce=parseInt(Q,10);Number.isNaN(ce)||A(l(F).modeId,l(oe).key,l(oe).packageName,l(oe).blocked,Math.max(1,Math.min(1440,ce)),void 0)}),$("input",gn,Q=>r[l(Le)]=Q.currentTarget.value),$("click",Gn,()=>{const Q=(r[l(Le)]??(l(oe).sessionLimitMinutes!=null?String(l(oe).sessionLimitMinutes):"")).trim();if(Q===""){A(l(F).modeId,l(oe).key,l(oe).packageName,l(oe).blocked,void 0,null);return}const ce=parseInt(Q,10);Number.isNaN(ce)||A(l(F).modeId,l(oe).key,l(oe).packageName,l(oe).blocked,void 0,Math.max(1,Math.min(1440,ce)))}),$("change",H,()=>{const Q=!(l(a)[l(Le)]??l(oe).blocked);w(a,{...l(a),[l(Le)]:Q},!0),A(l(F).modeId,l(oe).key,l(oe).packageName,Q)}),$("click",se,()=>x(l(F).modeId,l(oe).key,l(oe).packageName)),y(yt,cn)});var Ht=p(St,2);{var vn=yt=>{var oe=fT(),ke=_(oe);Ve(ke,21,()=>l(ye),Vt=>Vt.key,(Vt,Sn)=>{var Xt=hT(),_n=M(Xt,!0),Lt={};z(()=>{k(_n,l(Sn).label),Lt!==(Lt=l(Sn).key)&&(Xt.value=(Xt.__value=Lt)??"")}),y(Vt,Xt)});var Le;to(ke);var cn=p(ke,2);z(()=>{Le!==(Le=s[l(F).modeId]??l(ye)[0].key)&&(ke.value=(ke.__value=Le)??"",Zc(ke,Le)),cn.disabled=l(c)}),$("change",ke,Vt=>s[l(F).modeId]=Vt.currentTarget.value),$("click",cn,()=>E(l(F),l(ye))),y(yt,oe)};G(Ht,yt=>{l(ye).length>0&&yt(vn)})}y(Oe,Je)};G(Jt,Oe=>{l(X)&&Oe(Dt)})}z(()=>{Re=Fe(be,1,"modebox svelte-jvl7ki",null,Re,{active:l(ue)}),k(U,l(F).name),k(Ee,`${l(te)??""} locked · ${l(de)??""} limits`),k(It,l(X)?"Close":"Edit rules"),mt.disabled=l(c),Ot.disabled=l(c)}),$("click",at,()=>w(n,l(X)?null:l(F).modeId,!0)),$("click",mt,()=>f(l(F))),$("click",Ot,()=>v(l(F))),y(N,be)}),z(()=>{k(ie,h.modesInfo.modes.length),T.disabled=l(c)}),$("click",T,d),y(t,P),pn()}Kn(["click","input","change"]);var gT=C('<p class="muted small" style="margin: 0;">No per-browser status reported yet.</p>'),yT=C('<span role="listitem"><span class="dot"></span> </span>'),wT=C('<div class="bp-strip svelte-18d6pqf" role="list" aria-label="Per-browser protection status"></div>'),bT=C('<div class="status-row" role="listitem"><span class="label"> </span> <span><span class="dot"></span> </span></div>'),ET=C('<div class="bp-list svelte-18d6pqf" role="list" aria-label="Per-browser protection status"></div>');function Fc(t,e){fn(e,!0);let n=Pp(e,"compact",3,!1);function s(u){return u==="protected"?"on":u==="basic"?"warn":"bad"}var i=Bn(),r=ct(i);{var a=u=>{var d=gT();y(u,d)},o=u=>{var d=wT();Ve(d,21,()=>e.entries,f=>f.id,(f,v)=>{var g=yT(),b=p(_(g));z(A=>{Fe(g,1,`pill ${A??""}`,"svelte-18d6pqf"),wn(g,"title",`${l(v).label??""}: ${l(v).badge??""}${l(v).rawStatus?` (${l(v).rawStatus})`:""}`),k(b,`${l(v).label??""}: ${l(v).badge??""}`)},[()=>s(l(v).level)]),y(f,g)}),y(u,d)},c=u=>{var d=ET();Ve(d,21,()=>e.entries,f=>f.id,(f,v)=>{var g=bT(),b=_(g),A=M(b,!0),E=p(b,2),x=p(_(E),1,!0);z(P=>{k(A,l(v).label),Fe(E,1,`pill ${P??""}`,"svelte-18d6pqf"),k(x,l(v).badge)},[()=>s(l(v).level)]),y(f,g)}),y(u,d)};G(r,u=>{e.entries.length===0?u(a):n()?u(o,1):u(c,-1)})}y(t,i),pn()}var IT=C('<p class="ok-text small" style="margin: 0 0 10px;">All locks paused until <b> </b> </p> <button class="danger">Resume now</button>',1),ST=C('<div class="row"><select><option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select> <input type="number" min="1" max="1440" placeholder="Custom min" style="width: 112px;"/> <button class="primary">Pause</button></div>'),qa=C('<span class="muted small"> </span>'),Yl=C('<span class="chip"> </span>'),kT=C('<div class="row" style="margin-top: 8px;"><!> <!></div>'),bf=C('<div class="status-row"><span class="label"> </span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div>'),CT=C('<p class="ok-text small" style="margin: 0 0 8px;">Strict Focus active — <b> </b> remaining.</p> <button class="danger mini">End Strict Focus</button>',1),TT=C('<div class="row"><span class="small muted">Strict Focus:</span> <button class="mini primary">Start 45m</button> <button class="mini primary">Start 120m</button></div>'),AT=C('<span class="chip"> <button type="button" class="ghost mini" style="padding: 0 3px;">✕</button></span>'),NT=C('<div class="status-row" style="padding: 5px 0;"><span class="label"> </span> <span class="value" style="flex-wrap: wrap;"></span></div>'),Ef=C("<option> </option>"),xT=C('<div class="status-row"><span><b> </b> </span> <button class="mini ghost danger">Remove</button></div>'),RT=C('<p class="muted small" style="margin: 0 0 10px;">No auto-scheduled modes configured.</p>'),PT=C("<option>(Create a mode first)</option>"),MT=C('<label class="small" style="display: inline-flex; align-items: center; gap: 3px;"><input type="checkbox"/> </label>'),OT=C('<span class="pill bad" style="margin-left: 6px;">Blocked</span>'),DT=C('<span class="pill info" style="margin-left: 6px;">Exact host</span>'),LT=C('<span class="faint small">· whole site + subdomains</span>'),FT=C('<div class="status-row"><span><span class="mono small"> </span> <!> <!> <!> <!></span> <span class="value" style="gap: 10px;"><label class="switch" title="Exact host only (OFF = whole site + subdomains)"><input type="checkbox"/> <span class="track"><span class="knob"></span></span> <span class="small muted">Exact host only</span></label> <button class="mini ghost danger">Remove</button></span></div>'),UT=C('<div style="margin-bottom: 12px;"></div>'),BT=C('<div class="status-row" style="padding: 6px 0;"><span><span class="mono small"> </span> <span style="margin-left: 6px;"> </span></span> <span class="value"><button class="mini ghost">✕</button> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></span></div>'),WT=C('<div style="margin: 8px 0;"></div>'),$T=C('<p class="muted small" style="margin: 6px 0 10px;">No custom sites yet.</p>'),HT=C('<button class="ghost danger">Clear all</button>'),VT=C('<div class="status-row" style="padding: 5px 0;"><span class="mono small"> </span> <button class="mini ghost danger">Remove</button></div>'),jT=C('<p class="muted small" style="margin: 0 0 10px;">No co-parents added.</p>'),zT=C('<pre class="logbox mono small svelte-1kvlg11"> </pre>'),KT=C('<p class="muted small" style="margin: 0;">No remote logs fetched yet.</p>'),qT=C('<div class="rules-grid svelte-1kvlg11"><div class="card"><div class="card-head"><h2><!> Safe Mode (Pause)</h2></div> <div class="card-body"><!></div></div> <div class="card"><div class="card-head"><h2><!> Daily Screen Budget</h2></div> <div class="card-body"><div class="row"><input type="number" min="1" max="1440" placeholder="min/day" style="width: 100px;"/> <button class="primary">Save</button> <button class="ghost">Clear</button> <button class="mini ghost">+15m</button> <button class="mini ghost">+30m</button></div> <!></div></div> <div class="card"><div class="card-head"><h2><!> System Controls</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Allowlist Mode</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Exempt Admin Accounts</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Disable Task Manager</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div></div></div> <div class="card"><div class="card-head"><h2><!> Device Unlock PIN</h2></div> <div class="card-body"><div class="row"><input type="password" maxlength="6" inputmode="numeric" placeholder="New 6-digit PIN" class="mono" style="width: 160px; letter-spacing: 0.18em;"/> <button class="primary"> </button></div> <p class="faint small" style="margin: 8px 0 0;">Hashed locally in the browser using PBKDF2-HMAC-SHA256 (600,000 iterations).</p></div></div> <div class="card"><div class="card-head"><h2><!> Guard Flags &amp; Pomodoro</h2></div> <div class="card-body compact"><!> <div class="row" style="padding: 10px 0 4px;"><span class="small muted">Pomodoro break (min)</span> <input type="number" min="0" max="240" style="width: 72px;"/> <button class="mini">Save</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Content Filter &amp; Strict Focus</h2></div> <div class="card-body compact"><!> <div style="padding: 12px 0 4px; border-top: 1px dashed var(--highest); margin-top: 6px;"><!></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Allowed Hours &amp; Weekly Windows</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 12px;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span> <span class="small">Enable schedule</span></label> <input type="time" aria-label="Schedule start"/> <span class="muted small">to</span> <input type="time" aria-label="Schedule end"/> <button class="primary mini">Save</button> <button class="ghost mini">Clear</button></div> <!> <div class="row" style="margin-top: 10px;"><select></select> <input type="time"/> <input type="time"/> <button class="mini">Add window</button></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Auto-Scheduled Modes</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 10px;"><select><!><!></select> <!> <input type="time"/> <input type="time"/> <button class="mini">Add</button></div></div></div> <div class="card span2 svelte-1kvlg11"><div class="card-head"><h2><!> Per-Website Rules &amp; Custom Blocked Sites</h2></div> <div class="card-body"><div class="bp-section svelte-1kvlg11"><span class="small muted" style="font-weight: 600;">Browser Protection Status</span> <!></div> <!> <div class="row" style="margin-bottom: 16px;"><input placeholder="youtube.com" style="width: 180px;"/> <input type="number" min="1" max="1440" placeholder="min/day" style="width: 90px;"/> <input type="time"/> <input type="time"/> <label class="small" style="display: inline-flex; align-items: center; gap: 4px;"><input type="checkbox"/> Blocked</label> <label class="small" style="display: inline-flex; align-items: center; gap: 4px;" title="OFF matches whole site + subdomains"><input type="checkbox"/> Exact host only</label> <button class="mini">Save rule</button></div> <div style="border-top: 1px dashed var(--line); padding-top: 14px;"><b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Custom Sites Registry</b> <!> <div class="row"><input placeholder="example.com or youtube.com/shorts" style="flex: 1; max-width: 320px;"/> <button>Add</button> <!></div></div></div></div> <div class="card"><div class="card-head"><h2><!> Co-Parent Access</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 8px;"><input placeholder="Co-parent Firebase UID" style="flex: 1;"/> <button>Add</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Remote Diagnostics</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 10px;"><button class="mini">Fetch Logs</button> <button class="mini">Check Update</button> <button class="mini ghost">Open Setup</button></div> <div class="row" style="margin-bottom: 8px;"><!> <!> <!></div> <!> <div style="border-top: 1px dashed var(--line); margin-top: 12px; padding-top: 10px;"><b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Per-Browser Protection</b> <div style="margin-top: 6px;"><!></div></div></div></div></div>');function GT(t,e){fn(e,!0);let n=j(36e5),s=j(""),i=j(""),r=j(""),a=j(!1),o=j("07:00"),c=j("21:00"),u=j("mon"),d=j("08:00"),f=j("20:00"),v=j(""),g=xt({mon:!1,tue:!1,wed:!1,thu:!1,fri:!1,sat:!1,sun:!1}),b=j("15:00"),A=j("18:00"),E=j(""),x=j(""),P=j(""),D=j(""),K=j(!1),S=j(!1),L=j("0"),ie=j(""),T=j(""),Z=j(null),V=j(!1),J=j(!1),re=j(!1);ai(()=>{const m=h.activeDeviceId,I=h.snapshot;m!==l(Z)&&(w(Z,m,!0),w(V,!1),w(J,!1),w(re,!1)),I&&(l(V)||w(i,I.budget?String(I.budget.dailyLimitMinutes):"",!0),!l(J)&&I.schedule&&(w(a,I.schedule.enabled,!0),w(o,Hs(I.schedule.startMinute),!0),w(c,Hs(I.schedule.endMinute),!0)),l(re)||w(L,String(I.guardFlags?.pomodoroMinutes??0),!0))});let ee=Y(()=>!!h.busyAction||h.pendingStatus==="waiting"),N=Y(()=>h.snapshot),F=Y(()=>l(N)?.bonus?.dayKey===Lc(h.serverNow)&&l(N).bonus.deviceBonusMinutes||0),ue=Y(()=>!!(l(N)?.safeMode?.enabled&&l(N).safeMode.until>h.serverNow)),X=Y(()=>!!(l(N)?.strictFocus?.enabled&&l(N).strictFocus.until>h.serverNow)),le=Y(()=>[...new Set([...h.customSites||[],...h.customDomains||[]])].sort((m,I)=>m.localeCompare(I))),ye=Y(()=>Object.values(l(N)?.siteRules||{}).sort((m,I)=>m.domain.localeCompare(I.domain)));async function te(m,I,R="",W){const ne=h.activeDeviceId,fe=h.user?.uid;!ne||!fe||await h.runBusy(I,async()=>{const Ie=await Ti(ne,fe,m,I,R||I,W);Ie.ok?(h.noteWritten(Ie.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(Ie.error||"Write failed.","err")})}async function de(){const m=parseInt(l(s),10),I=!Number.isNaN(m)&&m>0?Math.min(1440,m)*6e4:l(n);if(!await h.askConfirm("Pause device?",`All app locks will be paused for ${Math.round(I/6e4)} minutes.`,"Pause"))return;const W=h.user?.uid;W&&await te({safeMode:{enabled:!0,until:h.serverNow+I,startedAt:{".sv":"timestamp"},startedBy:W}},"safeMode")}async function be(){await te({safeMode:{enabled:!1,until:0,startedAt:null,startedBy:null}},"safeMode")}async function Re(){const m=l(i).trim();if(m!==""&&Number.isNaN(parseInt(m,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const I=m===""?null:Math.max(1,Math.min(1440,parseInt(m,10)));w(V,!1),await te({budget:I==null?null:{dailyLimitMinutes:I}},"budget")}async function Me(m){const I=Lc(h.serverNow),R=l(N)?.bonus?.dayKey===I?l(N).bonus:null,W={deviceBonusMinutes:Math.min(1440,(R?.deviceBonusMinutes??0)+m),dayKey:I};if(R?.appBonusMinutes){const ne={};for(const[fe,Ie]of Object.entries(R.appBonusMinutes))ne[Ss(fe)]=Ie;W.appBonusMinutes=ne}await te({bonus:W},"bonus","budget")}async function he(){const m=!(l(N)?.allowlist?.enabled??!1);await h.askConfirm(`${m?"Enable":"Disable"} allowlist mode?`,m?"Every app without an explicit allow rule will be BLOCKED.":"Apps without rules return to normal allowed state.",m?"Enable":"Disable",m)&&await te({allowlist:{enabled:m}},"allowlist")}async function U(){const m=l(r).trim();if(!Q_(m)){h.toast("PIN must be exactly 6 digits.","err");return}if(!await h.askConfirm(l(N)?.pin?"Change PIN?":"Set PIN?","Uses PBKDF2-HMAC-SHA256 (600,000 iterations) to protect the device unlock PIN.",l(N)?.pin?"Change":"Set"))return;const R=h.activeDeviceId,W=h.user?.uid;!R||!W||await h.runBusy("setPin",async()=>{const ne=await oC(R,W,m);ne.ok?(w(r,""),h.noteWritten(ne.revisionId),h.toast("PIN updated (600k PBKDF2).","ok")):h.toast(ne.error||"PIN update failed.","err")})}async function B(){const m=Vs(l(o)),I=Vs(l(c));if(m==null||I==null){h.toast("Enter valid HH:MM times.","err");return}const R={enabled:l(a),startMinute:m,endMinute:I};l(N)?.schedule?.weeklyWindows&&(R.weeklyWindows=l(N).schedule.weeklyWindows),w(J,!1),await te({schedule:R},"schedule")}async function pe(){const m=Vs(l(d)),I=Vs(l(f));if(m==null||I==null){h.toast("Enter valid HH:MM times.","err");return}const R=l(N)?.schedule??{enabled:!0,startMinute:420,endMinute:1260,weeklyWindows:null},W=JSON.parse(JSON.stringify(R.weeklyWindows||{}));W[l(u)]=[...W[l(u)]||[],{startMinute:m,endMinute:I}],await te({schedule:{enabled:R.enabled,startMinute:R.startMinute,endMinute:R.endMinute,weeklyWindows:W}},"schedule")}async function Ce(m,I){const R=l(N)?.schedule;if(!R?.weeklyWindows?.[m])return;const W=JSON.parse(JSON.stringify(R.weeklyWindows));W[m]=W[m].filter((ne,fe)=>fe!==I),W[m].length||delete W[m],await te({schedule:{enabled:R.enabled,startMinute:R.startMinute,endMinute:R.endMinute,weeklyWindows:Object.keys(W).length?W:null}},"schedule")}async function Ee(){const m=l(v)||h.modesInfo.modes[0]?.modeId||"",I=Br.filter(fe=>g[fe]),R=Vs(l(b)),W=Vs(l(A));if(!m||I.length===0||R==null||W==null){h.toast("Select a mode, at least one day, and valid times.","err");return}const ne=[...l(N)?.autoModes||[],{modeId:m,days:I,startMinute:R,endMinute:W}];await te({autoModes:ne},"autoModes")}async function De(m){const I=(l(N)?.autoModes||[]).filter((R,W)=>W!==m);await te({autoModes:I.length?I:null},"autoModes")}async function qe(){const m=Jr(l(E));if(!m){h.toast("Enter a valid domain (e.g. youtube.com).","err");return}const I={domain:m,blocked:l(K),exactHost:l(S)},R=parseInt(l(x),10);!Number.isNaN(R)&&R>=1&&R<=1440&&(I.dailyLimitMinutes=R);const W=Vs(l(P)),ne=Vs(l(D));W!=null&&ne!=null&&(I.startMinute=W,I.endMinute=ne),await te({siteRules:{[Ss(m)]:I}},"siteRules",m),w(E,""),w(x,""),w(S,!1)}async function it(m,I){const R={domain:m.domain,blocked:m.blocked,exactHost:I};m.dailyLimitMinutes!=null&&(R.dailyLimitMinutes=m.dailyLimitMinutes),m.startMinute!=null&&m.endMinute!=null&&(R.startMinute=m.startMinute,R.endMinute=m.endMinute),await te({siteRules:{[Ss(m.domain)]:R}},"siteRules",m.domain)}async function at(m){await te({siteRules:{[Ss(m)]:null}},"siteRules",m)}async function It(m,I){const R=l(N)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,strictBrowserGuard:!1,websiteAllowlistOnly:!1,blockOtherExtensions:!1,blockUnsupportedBrowsers:!1,pomodoroMinutes:0};await te({guardFlags:{...R,[m]:I}},"guardFlags")}async function mt(){const m=Math.max(0,Math.min(240,parseInt(l(L),10)||0)),I=l(N)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,strictBrowserGuard:!1,websiteAllowlistOnly:!1,blockOtherExtensions:!1,blockUnsupportedBrowsers:!1,pomodoroMinutes:0};w(re,!1),await te({guardFlags:{...I,pomodoroMinutes:m}},"guardFlags")}async function Ot(m,I){const R=l(N)?.contentFilter??{social:!1,gambling:!1,adult:!1,gaming:!1};await te({contentFilter:{...R,[m]:I}},"contentFilter")}function Jt(m){const I=new Set,R=[];for(const W of m){const ne=W.trim();if(!ne)continue;const fe=Jr(ne)??ne,Ie=_s(fe);I.has(Ie)||(I.add(Ie),R.push(fe))}return R}async function Dt(m,I){const R=Jt(I),W=Jt(m);if(R.length>100){h.toast("Maximum 100 custom sites.","err");return}await te({customBlockedDomains:W.length?W:null},"customBlockedDomains","customBlockedDomains",{customSites:R.length?R:null})}async function Oe(){const m=Jr(l(ie));if(!m){h.toast("Enter a valid domain or path (e.g. youtube.com/shorts).","err");return}const I=_s(m);if(l(le).some(R=>_s(R)===I)){h.toast("Already on the list.","err");return}w(ie,""),await Dt([...h.customDomains||[],m],[...h.customSites||[],m])}async function Je(){const m=h.activeDeviceId;!m||!l(T).trim()||await h.runBusy("addCoOwner",async()=>{await dC(m,l(T)),w(T,""),h.toast("Co-parent added.","ok")})}async function St(m){const I=h.activeDeviceId;!I||!await h.askConfirm("Remove co-parent?",`UID ${m} will lose access to this device.`,"Remove",!0)||await h.runBusy("removeCoOwner",async()=>{await hC(I,m),h.toast("Co-parent removed.","ok")})}async function Tt(m,I){const R=h.activeDeviceId,W=h.user?.uid;!R||!W||await h.runBusy(m,async()=>{await Bi(R,W,m),h.toast(`${I} sent.`,"ok")})}var qt=qT(),$t=_(qt),ht=_($t),gt=_(ht),Ht=_(gt);Te(Ht,{name:"pause",size:16});var vn=p(ht,2),yt=_(vn);{var oe=m=>{var I=IT(),R=ct(I),W=p(_(R)),ne=M(W,!0),fe=p(W),Ie=p(R,2);z((Xe,Ze)=>{k(ne,Xe),k(fe,` (${Ze??""}).`),Ie.disabled=l(ee)},[()=>new Date(l(N).safeMode.until).toLocaleTimeString(),()=>gf(l(N).safeMode.until,h.serverNow)]),$("click",Ie,be),y(m,I)},ke=m=>{var I=ST(),R=_(I),W=_(R);W.value=W.__value=9e5;var ne=p(W);ne.value=ne.__value=18e5;var fe=p(ne);fe.value=fe.__value=36e5;var Ie=p(fe);Ie.value=Ie.__value=72e5,to(R);var Xe=p(R,2),Ze=p(Xe,2);z(()=>Ze.disabled=l(ee)),Al(R,()=>l(n),ot=>w(n,R.multiple?kl(l(n),ot):ot)),et(Xe,()=>l(s),ot=>w(s,ot)),$("click",Ze,de),y(m,I)};G(yt,m=>{l(ue)&&l(N)?m(oe):m(ke,-1)})}var Le=p($t,2),cn=_(Le),Vt=_(cn),Sn=_(Vt);Te(Sn,{name:"clock",size:16});var Xt=p(cn,2),_n=_(Xt),Lt=_(_n),un=p(Lt,2),Zt=p(un,2),en=p(Zt,2),dn=p(en,2),wt=p(_n,2);{var tn=m=>{var I=kT(),R=_(I);{var W=Ie=>{var Xe=qa(),Ze=M(Xe);z(()=>k(Ze,`Current: ${l(N).budget.dailyLimitMinutes??""} min/day`)),y(Ie,Xe)};G(R,Ie=>{l(N)?.budget&&Ie(W)})}var ne=p(R,2);{var fe=Ie=>{var Xe=Yl(),Ze=M(Xe);z(()=>k(Ze,`+${l(F)??""}m bonus today`)),y(Ie,Xe)};G(ne,Ie=>{l(F)>0&&Ie(fe)})}y(m,I)};G(wt,m=>{(l(N)?.budget||l(F)>0)&&m(tn)})}var On=p(Le,2),mn=_(On),kn=_(mn),Ms=_(kn);Te(Ms,{name:"shield",size:16});var vi=p(mn,2),qn=_(vi),ds=p(_(qn),2),gn=_(ds),Gn=p(qn,2),Os=p(_(Gn),2),Yn=_(Os),Qn=p(Gn,2),Ds=p(_(Qn),2),Cn=_(Ds),Ls=p(On,2),hs=_(Ls),_i=_(hs),O=_(_i);Te(O,{name:"check",size:16});var H=p(hs,2),se=_(H),Q=_(se),ce=p(Q,2),Be=M(ce,!0),ae=p(Ls,2),we=_(ae),Se=_(we),Pe=_(Se);Te(Pe,{name:"shield",size:16});var Ye=p(we,2),At=_(Ye);Ve(At,16,()=>[["safeSearch","SafeSearch & YouTube Restricted"],["blockPortableApps","Block Portable Apps"],["blockUsbExecution","Block USB Execution"],["strictBrowserGuard","Strict Browser Guard (Extension)"],["websiteAllowlistOnly","Allow-Only Mode — block everything except approved sites"],["blockOtherExtensions","Block Other Extensions / VPN add-ons"],["blockUnsupportedBrowsers","Block Unsupported / Portable Browsers"]],yn,(m,I)=>{let R=Ni(()=>Xr(I,2)),W=()=>l(R)[0],ne=()=>l(R)[1];var fe=bf(),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2),ot=_(Ze);z(Ft=>{k(Xe,ne()),ys(ot,Ft),ot.disabled=l(ee)},[()=>!!l(N)?.guardFlags?.[W()]]),$("change",ot,Ft=>It(W(),Ft.currentTarget.checked)),y(m,fe)});var jt=p(At,2),bt=p(_(jt),2),He=p(bt,2),kt=p(ae,2),Tn=_(kt),Fs=_(Tn),mi=_(Fs);Te(mi,{name:"globe",size:16});var fl=p(Tn,2),Ua=_(fl);Ve(Ua,16,()=>[["social","Block Social"],["gambling","Block Gambling"],["adult","Block Adult"],["gaming","Block Gaming"]],yn,(m,I)=>{let R=Ni(()=>Xr(I,2)),W=()=>l(R)[0],ne=()=>l(R)[1];var fe=bf(),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2),ot=_(Ze);z(Ft=>{k(Xe,ne()),ys(ot,Ft),ot.disabled=l(ee)},[()=>!!l(N)?.contentFilter?.[W()]]),$("change",ot,Ft=>Ot(W(),Ft.currentTarget.checked)),y(m,fe)});var fs=p(Ua,2),gi=_(fs);{var pl=m=>{var I=CT(),R=ct(I),W=p(_(R)),ne=M(W,!0),fe=p(R,2);z(Ie=>{k(ne,Ie),fe.disabled=l(ee)},[()=>gf(l(N).strictFocus.until,h.serverNow)]),$("click",fe,()=>te({strictFocus:{enabled:!1,until:0,challengeRequired:!0}},"strictFocus")),y(m,I)},vl=m=>{var I=TT(),R=p(_(I),2),W=p(R,2);z(()=>{R.disabled=l(ee),W.disabled=l(ee)}),$("click",R,()=>te({strictFocus:{enabled:!0,until:h.serverNow+27e5,challengeRequired:!0}},"strictFocus")),$("click",W,()=>te({strictFocus:{enabled:!0,until:h.serverNow+72e5,challengeRequired:!0}},"strictFocus")),y(m,I)};G(gi,m=>{l(X)&&l(N)?.strictFocus?m(pl):m(vl,-1)})}var ed=p(kt,2),td=_(ed),em=_(td),tm=_(em);Te(tm,{name:"clock",size:16});var nm=p(td,2),nd=_(nm),sd=_(nd),_l=_(sd),ml=p(sd,2),gl=p(ml,4),yl=p(gl,2),id=p(yl,2),rd=p(nd,2);{var sm=m=>{var I=Bn(),R=ct(I);Ve(R,17,()=>Br,yn,(W,ne)=>{const fe=Y(()=>l(N).schedule.weeklyWindows[l(ne)]||[]);var Ie=Bn(),Xe=ct(Ie);{var Ze=ot=>{var Ft=NT(),ps=_(Ft),Us=M(ps,!0),Jn=p(ps,2);Ve(Jn,21,()=>l(fe),yn,(Dn,Bs,yi)=>{var vs=AT(),Xn=_(vs),Ws=p(Xn);z((ji,rt)=>{k(Xn,`${ji??""}–${rt??""} `),Ws.disabled=l(ee)},[()=>Hs(l(Bs).startMinute),()=>Hs(l(Bs).endMinute)]),$("click",Ws,()=>Ce(l(ne),yi)),y(Dn,vs)}),z(Dn=>k(Us,Dn),[()=>l(ne).toUpperCase()]),y(ot,Ft)};G(Xe,ot=>{l(fe).length>0&&ot(Ze)})}y(W,Ie)}),y(m,I)};G(rd,m=>{l(N)?.schedule?.weeklyWindows&&m(sm)})}var im=p(rd,2),Tr=_(im);Ve(Tr,21,()=>Br,yn,(m,I)=>{var R=Ef(),W=M(R,!0),ne={};z(fe=>{k(W,fe),ne!==(ne=l(I))&&(R.value=(R.__value=ne)??"")},[()=>l(I).toUpperCase()]),y(m,R)}),to(Tr);var ad=p(Tr,2),od=p(ad,2),ld=p(od,2),cd=p(ed,2),ud=_(cd),rm=_(ud),am=_(rm);Te(am,{name:"modes",size:16});var om=p(ud,2),dd=_(om);{var lm=m=>{var I=Bn(),R=ct(I);Ve(R,17,()=>l(N)?.autoModes||[],yn,(W,ne,fe)=>{const Ie=Y(()=>h.modesInfo.modes.find(Jn=>Jn.modeId===l(ne).modeId)?.name||l(ne).modeId);var Xe=xT(),Ze=_(Xe),ot=_(Ze),Ft=M(ot,!0),ps=p(ot),Us=p(Ze,2);z((Jn,Dn,Bs)=>{k(Ft,l(Ie)),k(ps,` · ${Jn??""} · ${Dn??""}–${Bs??""}`),Us.disabled=l(ee)},[()=>l(ne).days.join(", ").toUpperCase(),()=>Hs(l(ne).startMinute),()=>Hs(l(ne).endMinute)]),$("click",Us,()=>De(fe)),y(W,Xe)}),y(m,I)},cm=m=>{var I=RT();y(m,I)};G(dd,m=>{(l(N)?.autoModes||[]).length>0?m(lm):m(cm,-1)})}var um=p(dd,2),Ar=_(um),hd=_(Ar);{var dm=m=>{var I=PT();I.value=I.__value="",y(m,I)};G(hd,m=>{h.modesInfo.modes.length===0&&m(dm)})}var hm=p(hd);Ve(hm,17,()=>h.modesInfo.modes,m=>m.modeId,(m,I)=>{var R=Ef(),W=M(R,!0),ne={};z(()=>{k(W,l(I).name),ne!==(ne=l(I).modeId)&&(R.value=(R.__value=ne)??"")}),y(m,R)}),to(Ar);var fd=p(Ar,2);Ve(fd,17,()=>Br,yn,(m,I)=>{var R=MT(),W=_(R),ne=p(W,1,!0);z(fe=>k(ne,fe),[()=>l(I).toUpperCase()]),Ha(W,()=>g[l(I)],fe=>g[l(I)]=fe),y(m,R)});var pd=p(fd,2),vd=p(pd,2),_d=p(vd,2),md=p(cd,2),gd=_(md),fm=_(gd),pm=_(fm);Te(pm,{name:"globe",size:16});var vm=p(gd,2),yd=_(vm),_m=p(_(yd),2);Fc(_m,{get entries(){return h.browserProtection},compact:!0});var wd=p(yd,2);{var mm=m=>{var I=UT();Ve(I,21,()=>l(ye),R=>R.domain,(R,W)=>{var ne=FT(),fe=_(ne),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2);{var ot=rt=>{var Ln=OT();y(rt,Ln)};G(Ze,rt=>{l(W).blocked&&rt(ot)})}var Ft=p(Ze,2);{var ps=rt=>{var Ln=DT();y(rt,Ln)},Us=rt=>{var Ln=LT();y(rt,Ln)};G(Ft,rt=>{l(W).exactHost?rt(ps):rt(Us,-1)})}var Jn=p(Ft,2);{var Dn=rt=>{var Ln=qa(),Il=M(Ln);z(()=>k(Il,`· ${l(W).dailyLimitMinutes??""} min/day`)),y(rt,Ln)};G(Jn,rt=>{l(W).dailyLimitMinutes!=null&&rt(Dn)})}var Bs=p(Jn,2);{var yi=rt=>{var Ln=qa(),Il=M(Ln);z((zm,Km)=>k(Il,`· ${zm??""}–${Km??""}`),[()=>Hs(l(W).startMinute),()=>Hs(l(W).endMinute)]),y(rt,Ln)};G(Bs,rt=>{l(W).startMinute!=null&&l(W).endMinute!=null&&rt(yi)})}var vs=p(fe,2),Xn=_(vs),Ws=_(Xn),ji=p(Xn,2);z(rt=>{k(Xe,l(W).domain),ys(Ws,rt),Ws.disabled=l(ee),ji.disabled=l(ee)},[()=>!!l(W).exactHost]),$("change",Ws,rt=>it(l(W),rt.currentTarget.checked)),$("click",ji,()=>at(l(W).domain)),y(R,ne)}),y(m,I)};G(wd,m=>{l(ye).length>0&&m(mm)})}var bd=p(wd,2),Ed=_(bd),Id=p(Ed,2),Sd=p(Id,2),kd=p(Sd,2),Cd=p(kd,2),gm=_(Cd),Td=p(Cd,2),ym=_(Td),Ad=p(Td,2),wm=p(bd,2),Nd=p(_(wm),2);{var bm=m=>{var I=WT();Ve(I,20,()=>l(le),R=>R,(R,W)=>{const ne=Y(()=>_s(W)),fe=Y(()=>h.customDomains.some(vs=>_s(vs)===l(ne)));var Ie=BT(),Xe=_(Ie),Ze=_(Xe),ot=M(Ze,!0),Ft=p(Ze,2);let ps;var Us=M(Ft,!0),Jn=p(Xe,2),Dn=_(Jn),Bs=p(Dn,2),yi=_(Bs);z(()=>{k(ot,W),ps=Fe(Ft,1,"small",null,ps,{"err-text":l(fe),muted:!l(fe)}),k(Us,l(fe)?"Blocked":"Allowed"),Dn.disabled=l(ee),ys(yi,!l(fe)),yi.disabled=l(ee)}),$("click",Dn,async()=>{await h.askConfirm(`Remove ${W}?`,"It will be forgotten and unblocked.","Remove",!0)&&await Dt(h.customDomains.filter(Xn=>_s(Xn)!==l(ne)),h.customSites.filter(Xn=>_s(Xn)!==l(ne)))}),$("change",yi,vs=>{const Ws=vs.currentTarget.checked?h.customDomains.filter(ji=>_s(ji)!==l(ne)):[...h.customDomains,W];Dt(Ws,l(le))}),y(R,Ie)}),y(m,I)},Em=m=>{var I=$T();y(m,I)};G(Nd,m=>{l(le).length>0?m(bm):m(Em,-1)})}var Im=p(Nd,2),xd=_(Im),wl=p(xd,2),Sm=p(wl,2);{var km=m=>{var I=HT();z(()=>I.disabled=l(ee)),$("click",I,async()=>{await h.askConfirm("Remove all custom sites?","Every saved site will be forgotten and unblocked.","Clear all",!0)&&await Dt([],[])}),y(m,I)};G(Sm,m=>{l(le).length>0&&m(km)})}var Rd=p(md,2),Pd=_(Rd),Cm=_(Pd),Tm=_(Cm);Te(Tm,{name:"devices",size:16});var Am=p(Pd,2),Md=_(Am);{var Nm=m=>{var I=Bn(),R=ct(I);Ve(R,16,()=>h.coOwners,W=>W,(W,ne)=>{var fe=VT(),Ie=_(fe),Xe=M(Ie,!0),Ze=p(Ie,2);z(()=>{k(Xe,ne),Ze.disabled=l(ee)}),$("click",Ze,()=>St(ne)),y(W,fe)}),y(m,I)},xm=m=>{var I=jT();y(m,I)};G(Md,m=>{h.coOwners.length>0?m(Nm):m(xm,-1)})}var Rm=p(Md,2),Od=_(Rm),Dd=p(Od,2),Pm=p(Rd,2),Ld=_(Pm),Mm=_(Ld),Om=_(Mm);Te(Om,{name:"sync",size:16});var Dm=p(Ld,2),Fd=_(Dm),bl=_(Fd),El=p(bl,2),Ud=p(El,2),Bd=p(Fd,2),Wd=_(Bd);{var Lm=m=>{var I=Yl(),R=M(I);z(()=>k(R,`Laptop v${h.appVersion??""}`)),y(m,I)};G(Wd,m=>{h.appVersion&&m(Lm)})}var $d=p(Wd,2);{var Fm=m=>{var I=Yl(),R=M(I);z(()=>k(R,`Latest v${h.latestLaptopVersion??""}`)),y(m,I)};G($d,m=>{h.latestLaptopVersion&&m(Fm)})}var Um=p($d,2);{var Bm=m=>{var I=qa(),R=M(I);z(W=>k(R,`Updated ${W??""}`),[()=>Vo(h.diagnosticsLogs.updatedAt,h.serverNow)]),y(m,I)};G(Um,m=>{h.diagnosticsLogs?.updatedAt&&m(Bm)})}var Hd=p(Bd,2);{var Wm=m=>{var I=zT(),R=M(I,!0);z(()=>k(R,h.diagnosticsLogs.logs)),y(m,I)},$m=m=>{var I=KT();y(m,I)};G(Hd,m=>{h.diagnosticsLogs?.logs?m(Wm):m($m,-1)})}var Hm=p(Hd,2),Vm=p(_(Hm),2),jm=_(Vm);Fc(jm,{get entries(){return h.browserProtection}}),z(m=>{un.disabled=l(ee),Zt.disabled=l(ee),en.disabled=l(ee),dn.disabled=l(ee),ys(gn,!!l(N)?.allowlist?.enabled),gn.disabled=l(ee),ys(Yn,!!l(N)?.exemptAdmins?.enabled),Yn.disabled=l(ee),ys(Cn,!!l(N)?.disableTaskManager?.enabled),Cn.disabled=l(ee),ce.disabled=l(ee),k(Be,l(N)?.pin?"Change PIN":"Set PIN"),He.disabled=l(ee),_l.disabled=l(ee),yl.disabled=l(ee),id.disabled=l(ee),ld.disabled=l(ee),_d.disabled=l(ee),Ad.disabled=l(ee),wl.disabled=l(ee),Dd.disabled=m,bl.disabled=l(ee),El.disabled=l(ee),Ud.disabled=l(ee)},[()=>l(ee)||!l(T).trim()]),$("input",Lt,()=>w(V,!0)),et(Lt,()=>l(i),m=>w(i,m)),$("click",un,Re),$("click",Zt,()=>te({budget:null},"budget")),$("click",en,()=>Me(15)),$("click",dn,()=>Me(30)),$("change",gn,he),$("change",Yn,m=>te({exemptAdmins:{enabled:m.currentTarget.checked}},"exemptAdmins")),$("change",Cn,m=>te({disableTaskManager:{enabled:m.currentTarget.checked}},"disableTaskManager")),et(Q,()=>l(r),m=>w(r,m)),$("click",ce,U),$("input",bt,()=>w(re,!0)),et(bt,()=>l(L),m=>w(L,m)),$("click",He,mt),$("change",_l,()=>w(J,!0)),Ha(_l,()=>l(a),m=>w(a,m)),$("input",ml,()=>w(J,!0)),et(ml,()=>l(o),m=>w(o,m)),$("input",gl,()=>w(J,!0)),et(gl,()=>l(c),m=>w(c,m)),$("click",yl,B),$("click",id,()=>te({schedule:null},"schedule")),Al(Tr,()=>l(u),m=>w(u,Tr.multiple?kl(l(u),m):m)),et(ad,()=>l(d),m=>w(d,m)),et(od,()=>l(f),m=>w(f,m)),$("click",ld,pe),Al(Ar,()=>l(v),m=>w(v,Ar.multiple?kl(l(v),m):m)),et(pd,()=>l(b),m=>w(b,m)),et(vd,()=>l(A),m=>w(A,m)),$("click",_d,Ee),et(Ed,()=>l(E),m=>w(E,m)),et(Id,()=>l(x),m=>w(x,m)),et(Sd,()=>l(P),m=>w(P,m)),et(kd,()=>l(D),m=>w(D,m)),Ha(gm,()=>l(K),m=>w(K,m)),Ha(ym,()=>l(S),m=>w(S,m)),$("click",Ad,qe),et(xd,()=>l(ie),m=>w(ie,m)),$("click",wl,Oe),et(Od,()=>l(T),m=>w(T,m)),$("click",Dd,Je),$("click",bl,()=>Tt("fetchLogs","Fetch logs")),$("click",El,()=>Tt("checkUpdate","Check update")),$("click",Ud,()=>Tt("openSetup","Open setup")),y(t,qt),pn()}Kn(["click","input","change"]);var YT=C('<p class="muted small">Waiting for laptop activity report.</p>'),QT=C('<div class="status-row"><span class="label">Overlay</span> <span class="pill bad"><span class="dot"></span>PIN Lock Wall</span></div>'),JT=C('<div class="status-row"><span class="label">Current App</span> <span class="value"> </span></div> <!> <div class="status-row"><span class="label">Session</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Updated</span> <span class="value"> </span></div>',1),XT=C('<div class="status-row"><span class="small"> </span> <span class="chip"> </span></div>'),ZT=C('<span class="spacer"></span> <span> </span>',1),eA=C('<p class="muted small">Waiting for hardening report.</p>'),tA=C('<div class="status-row"><span class="label"> </span> <span><span class="dot"></span> </span></div>'),nA=C('<span class="pill warn"> </span>'),sA=C('<span class="pill on">None</span>'),iA=C('<!> <div class="status-row"><span class="label">VPN Adapters</span> <!></div>',1),rA=C('<button class="mini">View tabs</button>'),aA=C('<div class="status-row"><span class="label">URL</span> <span class="value mono small"> </span></div>'),oA=C('<div class="card col-6"><div class="card-head"><h2><!> Browser now</h2> <span class="count"> </span> <span><span class="dot"></span> </span> <span class="spacer"></span> <!></div> <div class="card-body compact"><div class="status-row"><span class="label">Browser</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Active Tab</span> <span class="value"> </span></div> <!></div></div>'),lA=C('<p class="muted small">No site activity recorded today.</p>'),cA=C('<div class="status-row"><span class="mono small"> </span> <span class="chip"> </span></div>'),uA=C('<span class="pill info"> </span>'),dA=C('<img alt="Laptop screen snapshot" style="width: 100%; border-radius: 8px; border: 1px solid var(--line);"/> <div class="row" style="margin-top: 8px;"><span class="muted small"> </span> <!> <span class="spacer"></span> <button class="mini ghost danger">Clear</button></div>',1),hA=C('<p class="err-text small" style="margin: 0;"> </p>'),fA=C('<p class="muted small" style="margin: 0;">Opt-in snapshot on demand. Click Capture Screen to request one.</p>'),pA=C('<p class="muted small">No DNS queries logged yet.</p>'),vA=C('<br/><span class="faint small"> </span>',1),_A=C('<div class="status-row"><span><span class="mono small"> </span> <!></span> <span><span class="dot"></span> </span></div>'),mA=C("<button> </button>"),gA=Wt('<rect rx="2" fill="var(--accent)"><title> </title></rect>'),yA=C('<p class="muted small" style="margin: 0;">No activity recorded in this window.</p>'),wA=C('<span class="mono faint small"> </span>'),bA=C('<div class="status-row"><span style="text-align: left;"><b> </b> <!> <br/> <span class="faint small"> </span></span> <span class="chip"> </span></div>'),EA=C('<div style="max-height: 360px; overflow: auto;"></div>'),IA=C('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Now on laptop</h2> <span class="spacer"></span> <span><span class="dot"></span> </span></div> <div class="card-body compact"><!></div></div> <div class="card col-4"><div class="card-head"><h2><!> This week</h2> <span class="spacer"></span> <span class="faint small"> </span></div> <div class="card-body compact"><div class="status-row"><span class="label">Total Time</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Tamper Events</span> <span class="value"> </span></div> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Hardening</h2> <!></div> <div class="card-body compact"><!></div></div> <!> <div><div class="card-head"><h2><!> Today by site</h2></div> <div class="card-body compact"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Screen snapshot</h2> <span class="spacer"></span> <button class="mini primary">Capture Screen</button></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> DNS Query Log</h2> <span class="count"> </span></div> <div class="card-body compact" style="max-height: 290px; overflow: auto;"><!></div></div> <div class="card col-12"><div class="card-head"><h2><!> History</h2> <span class="spacer"></span> <!></div> <div class="card-body"><div class="muted small" style="margin-bottom: 6px;"> </div> <svg viewBox="0 0 320 76" style="width: 100%; max-height: 92px; display: block; margin-bottom: 14px;"></svg> <!></div></div></div>');function SA(t,e){fn(e,!0);let n=j("today"),s=j(null),i=j(null);ai(()=>{const O=h.diagnosticsSnapshot,H=h.e2eePrivateKey;if(!O){w(s,null),w(i,null);return}let se=!1;return Yk(O,H).then(Q=>{se||(w(s,Q.imageBase64,!0),w(i,Q.error||(Q.encrypted?"Decrypted with X25519 E2EE":null),!0))}),()=>{se=!0}});let r=Y(()=>Y_(h.activity?.updatedAt,h.serverNow)),a=Y(()=>!h.browser?.updatedAt||h.serverNow-h.browser.updatedAt>3e5),o=Y(()=>{const O=h.browser?.domainsToday;return!O||typeof O!="object"?[]:Object.entries(O).map(([H,se])=>({domain:hl(H)||H,ms:Number(se)||0})).sort((H,se)=>se.ms-H.ms).slice(0,15)}),c=Y(()=>jk(h.serverNow)),u=Y(()=>h.history.filter(O=>O.startedAt>=l(c))),d=Y(()=>l(u).reduce((O,H)=>O+Math.max(0,(H.endedAt||0)-H.startedAt),0)),f=Y(()=>{const O={};for(const H of l(u)){const se=H.appLabel||H.appKey||"?";O[se]=(O[se]||0)+Math.max(0,(H.endedAt||0)-H.startedAt)}return Object.entries(O).sort((H,se)=>se[1]-H[1]).slice(0,4)}),v=Y(()=>h.tamperEvents.filter(O=>(O.createdAt||0)>=l(c)).length),g=Y(()=>{const O=new Date(h.serverNow).setHours(0,0,0,0),H=l(n)==="today"?O:l(n)==="7d"?h.serverNow-7*864e5:h.serverNow-30*864e5;return h.history.filter(se=>se.startedAt>=H)}),b=Y(()=>l(n)==="30d"?30:7),A=Y(()=>{const O=new Date(h.serverNow);O.setHours(0,0,0,0);const H=[];for(let se=l(b)-1;se>=0;se--){const Q=O.getTime()-se*864e5,ce=Q+864e5,Be=Math.round(h.history.filter(ae=>ae.startedAt>=Q&&ae.startedAt<ce).reduce((ae,we)=>ae+Math.max(0,(we.endedAt||0)-we.startedAt),0)/6e4);H.push({label:new Date(Q).toLocaleDateString(void 0,{month:"numeric",day:"numeric"}),mins:Be})}return H}),E=Y(()=>Math.max(1,...l(A).map(O=>O.mins)));async function x(){const O=h.activeDeviceId,H=h.user?.uid;!O||!H||await h.runBusy("captureSnapshot",async()=>{await h.ensureE2eeKey(O),await Bi(O,H,"captureSnapshot"),h.toast("Screen capture requested.","ok")})}async function P(){const O=h.activeDeviceId;O&&await h.runBusy("clearSnapshot",async()=>{await pC(O),h.toast("Snapshot cleared.","ok")})}function D(){const O=h.browser?.tabs||[];if(!O.length){h.toast("No open tabs reported.");return}const H=O.map((se,Q)=>`${Q+1}. ${se.title||"(untitled)"}${se.url?`
   ${se.url}`:""}`).join(`

`);h.showHtmlInfo(`Open browser tabs (${O.length})`,H)}var K=IA(),S=_(K),L=_(S),ie=_(L),T=_(ie);Te(T,{name:"clock",size:16});var Z=p(ie,4);let V;var J=p(_(Z),1,!0),re=p(L,2),ee=_(re);{var N=O=>{var H=YT();y(O,H)},F=O=>{var H=JT(),se=ct(H),Q=p(_(se),2),ce=M(Q,!0),Be=p(se,2);{var ae=bt=>{var He=QT();y(bt,He)};G(Be,bt=>{h.activity.overlayState==="locked"&&bt(ae)})}var we=p(Be,2),Se=p(_(we),2),Pe=M(Se,!0),Ye=p(we,2),At=p(_(Ye),2),jt=M(At,!0);z((bt,He)=>{k(ce,h.activity.appLabel),k(Pe,bt),k(jt,He)},[()=>h.activity.appStartedAt?ws(Math.max(0,h.serverNow-h.activity.appStartedAt)):"—",()=>Vo(h.activity.updatedAt,h.serverNow)||"—"]),y(O,H)};G(ee,O=>{h.activity?.appLabel?O(F,-1):O(N)})}var ue=p(S,2),X=_(ue),le=_(X),ye=_(le);Te(ye,{name:"activity",size:16});var te=p(le,4),de=M(te),be=p(X,2),Re=_(be),Me=p(_(Re),2),he=M(Me,!0),U=p(Re,2),B=p(_(U),2),pe=M(B,!0),Ce=p(U,2);Ve(Ce,17,()=>l(f),yn,(O,H)=>{let se=Ni(()=>Xr(l(H),2)),Q=()=>l(se)[0],ce=()=>l(se)[1];var Be=XT(),ae=_(Be),we=M(ae,!0),Se=p(ae,2),Pe=M(Se,!0);z(Ye=>{k(we,Q()),k(Pe,Ye)},[()=>ws(ce())]),y(O,Be)});var Ee=p(ue,2),De=_(Ee),qe=_(De),it=_(qe);Te(it,{name:"shield",size:16});var at=p(qe,2);{var It=O=>{var H=ZT(),se=p(ct(H),2);let Q;var ce=M(se);z(()=>{Q=Fe(se,1,"pill",null,Q,{on:h.diagnosticsHardening.score>=80,warn:h.diagnosticsHardening.score>=50&&h.diagnosticsHardening.score<80,bad:h.diagnosticsHardening.score<50}),k(ce,`${h.diagnosticsHardening.score??""} / 100`)}),y(O,H)};G(at,O=>{h.diagnosticsHardening?.score!=null&&O(It)})}var mt=p(De,2),Ot=_(mt);{var Jt=O=>{var H=eA();y(O,H)},Dt=O=>{const H=Y(()=>h.diagnosticsHardening);var se=iA(),Q=ct(se);Ve(Q,17,()=>[["BitLocker",l(H).bitlocker],["Secure Boot",l(H).secureBoot],["UAC",l(H).uacEnabled],["Standard Account",l(H).standardAccount]],yn,(Se,Pe)=>{let Ye=Ni(()=>Xr(l(Pe),2)),At=()=>l(Ye)[0],jt=()=>l(Ye)[1];var bt=tA(),He=_(bt),kt=M(He,!0),Tn=p(He,2);let Fs;var mi=p(_(Tn),1,!0);z(()=>{k(kt,At()),Fs=Fe(Tn,1,"pill",null,Fs,{on:jt()===!0,warn:jt()===!1}),k(mi,jt()===!0?"Enabled":jt()===!1?"Off":"—")}),y(Se,bt)});var ce=p(Q,2),Be=p(_(ce),2);{var ae=Se=>{var Pe=nA(),Ye=M(Pe,!0);z(At=>k(Ye,At),[()=>l(H).vpnAdapters.join(", ")]),y(Se,Pe)},we=Se=>{var Pe=sA();y(Se,Pe)};G(Be,Se=>{l(H).vpnAdapters.length>0?Se(ae):Se(we,-1)})}y(O,se)};G(Ot,O=>{h.diagnosticsHardening?O(Dt,-1):O(Jt)})}var Oe=p(Ee,2);{var Je=O=>{var H=oA(),se=_(H),Q=_(se),ce=_(Q);Te(ce,{name:"globe",size:16});var Be=p(Q,2),ae=M(Be,!0),we=p(Be,2);let Se;var Pe=p(_(we),1,!0),Ye=p(we,4);{var At=fs=>{var gi=rA();$("click",gi,D),y(fs,gi)};G(Ye,fs=>{(h.browser.tabs?.length??0)>0&&fs(At)})}var jt=p(se,2),bt=_(jt),He=p(_(bt),2),kt=M(He,!0),Tn=p(bt,2),Fs=p(_(Tn),2),mi=M(Fs,!0),fl=p(Tn,2);{var Ua=fs=>{var gi=aA(),pl=p(_(gi),2),vl=M(pl,!0);z(()=>k(vl,h.browser.activeUrl)),y(fs,gi)};G(fl,fs=>{h.browser.activeUrl&&fs(Ua)})}z(()=>{k(ae,h.browser.tabCount??h.browser.tabs?.length??0),Se=Fe(we,1,"pill",null,Se,{on:!l(a),warn:l(a)}),k(Pe,l(a)?"stale":"live"),k(kt,h.browser.label||h.browser.browser||"—"),k(mi,h.browser.activeTab||"—")}),y(O,H)};G(Oe,O=>{h.browser&&O(Je)})}var St=p(Oe,2);let Tt;var qt=_(St),$t=_(qt),ht=_($t);Te(ht,{name:"globe",size:16});var gt=p(qt,2),Ht=_(gt);{var vn=O=>{var H=lA();y(O,H)},yt=O=>{var H=Bn(),se=ct(H);Ve(se,17,()=>l(o),Q=>Q.domain,(Q,ce)=>{var Be=cA(),ae=_(Be),we=M(ae,!0),Se=p(ae,2),Pe=M(Se,!0);z(Ye=>{k(we,l(ce).domain),k(Pe,Ye)},[()=>ws(l(ce).ms)]),y(Q,Be)}),y(O,H)};G(Ht,O=>{l(o).length===0?O(vn):O(yt,-1)})}var oe=p(St,2),ke=_(oe),Le=_(ke),cn=_(Le);Te(cn,{name:"devices",size:16});var Vt=p(Le,4),Sn=p(ke,2),Xt=_(Sn);{var _n=O=>{var H=dA(),se=ct(H),Q=p(se,2),ce=_(Q),Be=M(ce,!0),ae=p(ce,2);{var we=Pe=>{var Ye=uA(),At=M(Ye,!0);z(()=>k(At,l(i))),y(Pe,Ye)};G(ae,Pe=>{l(i)&&Pe(we)})}var Se=p(ae,4);z(Pe=>{wn(se,"src",`data:image/jpeg;base64,${l(s)??""}`),k(Be,Pe)},[()=>h.diagnosticsSnapshot?.capturedAt?`Captured ${Vo(h.diagnosticsSnapshot.capturedAt,h.serverNow)}`:""]),$("click",Se,P),y(O,H)},Lt=O=>{var H=hA(),se=M(H,!0);z(()=>k(se,l(i))),y(O,H)},un=O=>{var H=fA();y(O,H)};G(Xt,O=>{l(s)?O(_n):l(i)?O(Lt,1):O(un,-1)})}var Zt=p(oe,2),en=_(Zt),dn=_(en),wt=_(dn);Te(wt,{name:"globe",size:16});var tn=p(dn,2),On=M(tn,!0),mn=p(en,2),kn=_(mn);{var Ms=O=>{var H=pA();y(O,H)},vi=O=>{var H=Bn(),se=ct(H);Ve(se,17,()=>h.diagnosticsDnsQueries,Q=>Q.id,(Q,ce)=>{var Be=_A(),ae=_(Be),we=_(ae),Se=M(we,!0),Pe=p(we,2);{var Ye=He=>{var kt=vA(),Tn=p(ct(kt)),Fs=M(Tn,!0);z(mi=>k(Fs,mi),[()=>new Date(l(ce).timestamp).toLocaleTimeString()]),y(He,kt)};G(Pe,He=>{l(ce).timestamp&&He(Ye)})}var At=p(ae,2);let jt;var bt=p(_(At),1,!0);z(()=>{k(Se,l(ce).domain),jt=Fe(At,1,"pill",null,jt,{bad:l(ce).blocked,on:!l(ce).blocked}),k(bt,l(ce).blocked?"Blocked":"Allowed")}),y(Q,Be)}),y(O,H)};G(kn,O=>{h.diagnosticsDnsQueries.length===0?O(Ms):O(vi,-1)})}var qn=p(Zt,2),ds=_(qn),gn=_(ds),Gn=_(gn);Te(Gn,{name:"activity",size:16});var Os=p(gn,4);Ve(Os,16,()=>["today","7d","30d"],yn,(O,H)=>{var se=mA();let Q;var ce=M(se,!0);z(Be=>{Q=Fe(se,1,"mini",null,Q,{primary:l(n)===H,ghost:l(n)!==H}),k(ce,Be)},[()=>H==="today"?"Today":H.toUpperCase()]),$("click",se,()=>w(n,H,!0)),y(O,se)});var Yn=p(ds,2),Qn=_(Yn),Ds=M(Qn),Cn=p(Qn,2);Ve(Cn,21,()=>l(A),yn,(O,H,se)=>{const Q=Y(()=>Math.floor(310/l(b))),ce=Y(()=>Math.max(1,Math.floor(l(Q)*.2))),Be=Y(()=>Math.max(2,Math.round(l(H).mins/l(E)*54)));var ae=gA(),we=_(ae),Se=M(we);z(Pe=>{wn(ae,"x",5+se*l(Q)),wn(ae,"y",58-l(Be)),wn(ae,"width",Pe),wn(ae,"height",l(Be)),k(Se,`${l(H).label??""}: ${l(H).mins??""} min`)},[()=>Math.max(2,l(Q)-l(ce))]),y(O,ae)});var Ls=p(Cn,2);{var hs=O=>{var H=yA();y(O,H)},_i=O=>{var H=EA();Ve(H,21,()=>l(g).slice(0,100),se=>se.id,(se,Q)=>{var ce=bA(),Be=_(ce),ae=_(Be),we=M(ae,!0),Se=p(ae,2);{var Pe=He=>{var kt=wA(),Tn=M(kt,!0);z(()=>k(Tn,l(Q).url)),y(He,kt)};G(Se,He=>{l(Q).url&&He(Pe)})}var Ye=p(Se,4),At=M(Ye,!0),jt=p(Be,2),bt=M(jt,!0);z((He,kt)=>{k(we,l(Q).title||l(Q).appLabel||l(Q).appKey||"(activity)"),k(At,He),k(bt,kt)},[()=>l(Q).startedAt?new Date(l(Q).startedAt).toLocaleString():"",()=>ws(Math.max(0,(l(Q).endedAt||0)-l(Q).startedAt))]),y(se,ce)}),y(O,H)};G(Ls,O=>{l(g).length===0?O(hs):O(_i,-1)})}z((O,H)=>{V=Fe(Z,1,"pill",null,V,{on:l(r)==="live",warn:l(r)==="delayed"}),k(J,l(r)),k(de,`since ${O??""}`),k(he,H),k(pe,l(v)),Tt=Fe(St,1,"card",null,Tt,{"col-6":!!h.browser,"col-12":!h.browser}),Vt.disabled=!!h.busyAction,k(On,h.diagnosticsDnsQueries.length),k(Ds,`Daily screen time (${l(b)??""}d)`)},[()=>new Date(l(c)).toLocaleDateString(),()=>ws(l(d))]),$("click",Vt,x),y(t,K),pn()}Kn(["click"]);var kA=C('<p class="muted small" style="margin: 0;">No pending unlock requests.</p>'),CA=C('<div class="small" style="font-style: italic; margin-top: 4px;"> </div>'),TA=C('<div><div class="row" style="align-items: flex-start;"><span class="app-tile"> </span> <div><b> </b> <div class="muted small"> <!></div> <!></div></div> <div class="row" style="margin-top: 10px;"><button class="mini">One visit</button> <button class="mini">15 min</button> <button class="mini">30 min</button> <button class="mini ghost danger">Deny</button></div></div>'),AA=C('<span class="faint small"> </span>'),NA=C('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span> <!></div>'),If=C('<div class="faint small" style="margin: 12px 0 4px;">Recent messages</div> <!>',1),xA=C('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span></div>'),RA=C('<p class="muted small" style="margin: 0;">No tamper or protection events reported.</p>'),PA=C('<div><div class="row" style="margin-bottom: 4px;"><span> </span> <span class="faint small"> </span></div> <div class="small"> </div></div>'),MA=C('<div class="overview-grid"><div class="card col-6"><div class="card-head"><h2><!> Pending unlock requests</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Message to laptop</h2></div> <div class="card-body"><div class="row"><input maxlength="500" placeholder="Shown as a toast on the laptop screen…" style="flex: 1;"/> <button class="primary">Send</button></div> <!></div></div> <div class="card col-12"><div class="card-head"><h2><!> Protection &amp; tamper events</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div></div>');function OA(t,e){fn(e,!0);let n=j("");async function s(de,be){const Re=h.activeDeviceId,Me=h.user?.uid;!Re||!Me||await h.runBusy("unlock",async()=>{await aC(Re,Me,de,be),h.toast("Unlock response sent.","ok")})}async function i(){const de=h.activeDeviceId,be=h.user?.uid;if(!de||!be)return;const Re=l(n).trim();Re&&await h.runBusy("sendMessage",async()=>{await cC(de,be,Re),h.rememberMessage(de,Re),w(n,""),h.toast("Message sent to laptop.","ok")})}var r=MA(),a=_(r),o=_(a),c=_(o),u=_(c);Te(u,{name:"apps",size:16});var d=p(c,2),f=M(d,!0),v=p(o,2),g=_(v);{var b=de=>{var be=kA();y(de,be)},A=de=>{var be=Bn(),Re=ct(be);Ve(Re,17,()=>h.pendingUnlocks,Me=>Me.requestId,(Me,he)=>{const U=Y(()=>!!(l(he).expiresAt&&l(he).expiresAt-h.serverNow<12e4));var B=TA();let pe;var Ce=_(B),Ee=_(Ce),De=M(Ee,!0),qe=p(Ee,2),it=_(qe),at=M(it,!0),It=p(it,2),mt=_(It),Ot=p(mt);{var Jt=ht=>{var gt=eo();z(Ht=>k(gt,`· expires in ${Ht??""}`),[()=>ws(Math.max(0,l(he).expiresAt-h.serverNow))]),y(ht,gt)};G(Ot,ht=>{l(he).expiresAt&&ht(Jt)})}var Dt=p(It,2);{var Oe=ht=>{var gt=CA(),Ht=M(gt);z(()=>k(Ht,`Note: ${l(he).note??""}`)),y(ht,gt)};G(Dt,ht=>{l(he).note&&ht(Oe)})}var Je=p(Ce,2),St=_(Je),Tt=p(St,2),qt=p(Tt,2),$t=p(qt,2);z((ht,gt)=>{pe=Fe(B,1,"reqrow",null,pe,{critical:l(U)}),k(De,ht),k(at,l(he).label||l(he).packageName),k(mt,`${(l(he).reason||"")??""} · requested ${gt??""} `)},[()=>(l(he).label||"?").charAt(0).toUpperCase(),()=>Vo(l(he).createdAt,h.serverNow)]),$("click",St,()=>s(l(he).requestId,"approveOneVisit")),$("click",Tt,()=>s(l(he).requestId,"approve15")),$("click",qt,()=>s(l(he).requestId,"approve30")),$("click",$t,()=>s(l(he).requestId,"deny")),y(Me,B)}),y(de,be)};G(g,de=>{h.pendingUnlocks.length===0?de(b):de(A,-1)})}var E=p(a,2),x=_(E),P=_(x),D=_(P);Te(D,{name:"devices",size:16});var K=p(x,2),S=_(K),L=_(S),ie=p(L,2),T=p(S,2);{var Z=de=>{var be=If(),Re=p(ct(be),2);Ve(Re,17,()=>h.liveMessages.slice(0,10),Me=>Me.messageId,(Me,he)=>{var U=NA(),B=_(U),pe=M(B,!0),Ce=p(B,2);{var Ee=De=>{var qe=AA(),it=M(qe,!0);z(at=>k(it,at),[()=>new Date(l(he).createdAt).toLocaleTimeString()]),y(De,qe)};G(Ce,De=>{l(he).createdAt&&De(Ee)})}z(()=>k(pe,l(he).text)),y(Me,U)}),y(de,be)},V=de=>{var be=If(),Re=p(ct(be),2);Ve(Re,17,()=>h.recentMessages,yn,(Me,he)=>{var U=xA(),B=_(U),pe=M(B,!0);z(()=>k(pe,l(he))),y(Me,U)}),y(de,be)};G(T,de=>{h.liveMessages.length>0?de(Z):h.recentMessages.length>0&&de(V,1)})}var J=p(E,2),re=_(J),ee=_(re),N=_(ee);Te(N,{name:"warning",size:16});var F=p(ee,2),ue=M(F,!0),X=p(re,2),le=_(X);{var ye=de=>{var be=RA();y(de,be)},te=de=>{var be=Bn(),Re=ct(be);Ve(Re,17,()=>h.tamperEvents,Me=>Me.id,(Me,he)=>{const U=Y(()=>/disabled|risky|killed|tamper/i.test(l(he).type));var B=PA();let pe;var Ce=_(B),Ee=_(Ce);let De;var qe=M(Ee,!0),it=p(Ee,2),at=M(it,!0),It=p(Ce,2),mt=M(It,!0);z(Ot=>{pe=Fe(B,1,"reqrow",null,pe,{critical:l(U)}),De=Fe(Ee,1,"pill",null,De,{bad:l(U),warn:!l(U)}),k(qe,l(he).type),k(at,Ot),k(mt,l(he).message||"")},[()=>l(he).createdAt?new Date(l(he).createdAt).toLocaleString():""]),y(Me,B)}),y(de,be)};G(le,de=>{h.tamperEvents.length===0?de(ye):de(te,-1)})}z(de=>{k(f,h.pendingUnlocks.length),ie.disabled=de,k(ue,h.tamperEvents.length)},[()=>!!h.busyAction||!l(n).trim()]),$("keydown",L,de=>de.key==="Enter"&&i()),et(L,()=>l(n),de=>w(n,de)),$("click",ie,i),y(t,r),pn()}Kn(["click","keydown"]);var DA=C('<span class="badge svelte-146pixd"> </span>'),LA=C('<button role="tab"><!> <!></button>'),FA=C('<div class="status-row"><span class="label">Pipeline Latency</span> <span class="chip"> <!></span></div>'),UA=C('<div class="status-row"><span class="label">Last Policy Apply</span> <span class="small"> </span></div>'),BA=C('<div class="status-row"><span class="label">Sync Error</span> <span class="err-text small"> </span></div>'),WA=C('<div class="status-row"><span class="label">Last Applied</span> <span class="small"> </span></div>'),$A=C('<div style="margin-top: 10px;"><button class="danger mini">Repair synchronized control</button></div>'),HA=C('<div style="padding: 8px 0; border-bottom: 1px dashed var(--highest);"><div class="label" style="color: var(--muted); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">Browser Protection</div> <!></div>'),VA=C('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Synchronization</h2> <span class="spacer"></span> <button class="mini">Write test</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Status</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Connection</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">WebSocket</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Protocol</span> <span class="value mono small"> </span></div> <!> <!> <!> <!> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Device status</h2> <span class="spacer"></span> <button class="mini">Open setup</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Online</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Agent Version</span> <span class="chip"> </span></div> <div class="status-row"><span class="label">Enforcement</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Health</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Active Mode</span> <span class="value"> </span></div></div></div> <div class="card col-4"><div class="card-head"><h2><!> Protection health</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Parent PIN</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Safe Mode</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Allowlist</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Browser Extension</span> <span><span class="dot"></span> </span></div> <!> <div class="status-row"><span class="label">Foreground</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Pending Unlocks</span> <span class="count"> </span></div></div></div> <div class="col-12"><!></div></div>'),jA=C('<!> <div class="tab-bar" role="tablist" aria-label="Device console sections"></div> <!>',1);function zA(t,e){fn(e,!0);let n=j("overview"),s=Y(()=>xk[h.syncState]||"Synchronized"),i=Y(()=>h.syncState==="APPLIED"||h.syncState==="IDLE"&&h.syncFreshness==="live"?"on":h.syncState==="FAILED"||h.syncState==="TV_UPDATE_REQUIRED"?"bad":"warn");async function r(){const P=h.activeDeviceId,D=h.user?.uid;!P||!D||!await h.askConfirm("Repair synchronized control?","Rebuilds control/v2 from the legacy policy nodes.","Repair",!0)||await h.runBusy("repairControl",async()=>{const S=await vC(P,D);S.ok?(h.noteWritten(S.revisionId),h.toast("Control repaired from legacy nodes.","ok")):h.toast(S.error||"Repair failed.","err")})}async function a(){const P=h.activeDeviceId,D=h.user?.uid;!P||!D||await h.runBusy("writeTest",async()=>{const K=await Ti(P,D,{},"migration","writeTest");K.ok?(h.noteWritten(K.revisionId),h.toast(`Write test sent (${K.revisionId?.slice(0,8)}…) — waiting for laptop…`,"ok")):h.toast(K.error||"Write test failed.","err")})}async function o(){const P=h.activeDeviceId,D=h.user?.uid;!P||!D||await h.runBusy("openSetup",async()=>{await Bi(P,D,"openSetup"),h.toast("Setup request sent to laptop.","ok")})}var c=jA(),u=ct(c);eT(u,{});var d=p(u,2);Ve(d,20,()=>[["overview","Overview","devices"],["apps","Apps","apps"],["modes","Modes","modes"],["rules","Rules","rules"],["activity","Activity","activity"],["events","Events","warning"]],yn,(P,D)=>{let K=Ni(()=>Xr(D,3)),S=()=>l(K)[0],L=()=>l(K)[1],ie=()=>l(K)[2];var T=LA();let Z;var V=_(T);Te(V,{get name(){return ie()},size:15});var J=p(V),re=p(J);{var ee=N=>{var F=DA(),ue=M(F,!0);z(()=>k(ue,h.pendingUnlocks.length)),y(N,F)};G(re,N=>{S()==="events"&&h.pendingUnlocks.length>0&&N(ee)})}z(()=>{wn(T,"aria-selected",l(n)===S()),Z=Fe(T,1,"tab-btn",null,Z,{active:l(n)===S()}),k(J,` ${L()??""} `)}),$("click",T,()=>w(n,S(),!0)),y(P,T)});var f=p(d,2);{var v=P=>{var D=VA(),K=_(D),S=_(K),L=_(S),ie=_(L);Te(ie,{name:"sync",size:16});var T=p(L,4),Z=p(S,2),V=_(Z),J=p(_(V),2);let re;var ee=p(_(J),1,!0),N=p(V,2),F=p(_(N),2);let ue;var X=p(_(F),1,!0),le=p(N,2),ye=p(_(le),2);let te;var de=p(_(ye),1,!0),be=p(le,2),Re=p(_(be),2),Me=M(Re,!0),he=p(be,2);{var U=ae=>{var we=FA(),Se=p(_(we),2),Pe=_(Se),Ye=p(Pe);{var At=He=>{var kt=eo("(fast)");y(He,kt)},jt=He=>{var kt=eo("(normal)");y(He,kt)},bt=He=>{var kt=eo("(slow)");y(He,kt)};G(Ye,He=>{h.syncRuntime.pipelineLatencyMs<2e3?He(At):h.syncRuntime.pipelineLatencyMs<6e3?He(jt,1):He(bt,-1)})}z(()=>k(Pe,`${h.syncRuntime.pipelineLatencyMs??""} ms `)),y(ae,we)};G(he,ae=>{h.syncRuntime?.pipelineLatencyMs!=null&&ae(U)})}var B=p(he,2);{var pe=ae=>{var we=UA(),Se=p(_(we),2),Pe=M(Se,!0);z(Ye=>k(Pe,Ye),[()=>new Date(h.syncRuntime.lastPolicyAppliedAt).toLocaleTimeString()]),y(ae,we)};G(B,ae=>{h.syncRuntime?.lastPolicyAppliedAt&&ae(pe)})}var Ce=p(B,2);{var Ee=ae=>{var we=BA(),Se=p(_(we),2),Pe=M(Se,!0);z(()=>k(Pe,h.syncRuntime.lastError)),y(ae,we)};G(Ce,ae=>{h.syncRuntime?.lastError&&ae(Ee)})}var De=p(Ce,2);{var qe=ae=>{var we=WA(),Se=p(_(we),2),Pe=M(Se,!0);z(Ye=>k(Pe,Ye),[()=>new Date(h.syncApplied.appliedAt).toLocaleTimeString()]),y(ae,we)};G(De,ae=>{h.syncApplied?.appliedAt&&ae(qe)})}var it=p(De,2);{var at=ae=>{var we=$A(),Se=M(we);$("click",Se,r),y(ae,we)};G(it,ae=>{h.availability==="invalid"&&ae(at)})}var It=p(K,2),mt=_(It),Ot=_(mt),Jt=_(Ot);Te(Jt,{name:"devices",size:16});var Dt=p(Ot,4),Oe=p(mt,2),Je=_(Oe),St=p(_(Je),2);let Tt;var qt=p(_(St),1,!0),$t=p(Je,2),ht=p(_($t),2),gt=M(ht,!0),Ht=p($t,2),vn=p(_(Ht),2),yt=M(vn,!0),oe=p(Ht,2),ke=p(_(oe),2);let Le;var cn=p(_(ke)),Vt=p(oe,2),Sn=p(_(Vt),2),Xt=M(Sn,!0),_n=p(It,2),Lt=_(_n),un=_(Lt),Zt=_(un);Te(Zt,{name:"shield",size:16});var en=p(Lt,2),dn=_(en),wt=p(_(dn),2);let tn;var On=p(_(wt),1,!0),mn=p(dn,2),kn=p(_(mn),2);let Ms;var vi=p(_(kn)),qn=p(mn,2),ds=p(_(qn),2);let gn;var Gn=p(_(ds),1,!0),Os=p(qn,2),Yn=p(_(Os),2);let Qn;var Ds=p(_(Yn)),Cn=p(Os,2);{var Ls=ae=>{var we=HA(),Se=p(_(we),2);Fc(Se,{get entries(){return h.browserProtection},compact:!0}),y(ae,we)};G(Cn,ae=>{h.browserProtection.length>0&&ae(Ls)})}var hs=p(Cn,2),_i=p(_(hs),2),O=M(_i,!0),H=p(hs,2),se=p(_(H),2),Q=M(se,!0),ce=p(_n,2),Be=_(ce);yf(Be,{}),z((ae,we,Se)=>{T.disabled=!!h.busyAction,re=Fe(J,1,"pill",null,re,{on:l(i)==="on",warn:l(i)==="warn",bad:l(i)==="bad"}),k(ee,l(s)),ue=Fe(F,1,"pill",null,ue,{on:h.syncFreshness==="live",warn:h.syncFreshness==="delayed"}),k(X,h.syncFreshness),te=Fe(ye,1,"pill",null,te,{on:h.connected,bad:!h.connected}),k(de,h.connected?"Live":"Disconnected"),k(Me,h.protocolVersion>=Ue.SYNC_PROTOCOL_VERSION?"V2":`v${h.protocolVersion||0}`),Dt.disabled=!!h.busyAction,Tt=Fe(St,1,"pill",null,Tt,{on:!!h.activeSummary?.online}),k(qt,h.activeSummary?.online?"Online":"Offline"),k(gt,h.appVersion?`v${h.appVersion}`:"—"),k(yt,h.activeSummary?.enforcementMode||"—"),Le=Fe(ke,1,"pill",null,Le,{on:h.activeSummary?.protectionHealthy===!0,warn:h.activeSummary?.protectionHealthy===!1}),k(cn,` ${h.activeSummary?.protectionHealthy===!0?"Healthy":h.activeSummary?.protectionHealthy===!1?"Needs setup":"—"}`),k(Xt,h.modesInfo.activeName||"Normal policy"),tn=Fe(wt,1,"pill",null,tn,{on:ae,warn:!h.snapshot?.pin}),k(On,h.snapshot?.pin?"Configured":"Missing"),Ms=Fe(kn,1,"pill",null,Ms,{warn:we,on:!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow)}),k(vi,` ${h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow?"Paused":"Off"}`),gn=Fe(ds,1,"pill",null,gn,{info:Se}),k(Gn,h.snapshot?.allowlist?.enabled?"On":"Off"),Qn=Fe(Yn,1,"pill",null,Qn,{on:h.security?.browserExtensionConnected===!0,warn:h.security?.browserExtensionConnected!==!0}),k(Ds,` ${h.security?.browserExtensionConnected===!0?"Connected":"Not Installed"}`),k(O,h.security?.lastForegroundPackage||"—"),k(Q,h.pendingUnlocks.length)},[()=>!!h.snapshot?.pin,()=>!!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow),()=>!!h.snapshot?.allowlist?.enabled]),$("click",T,a),$("click",Dt,o),y(P,D)},g=P=>{yf(P,{})},b=P=>{mT(P,{})},A=P=>{GT(P,{})},E=P=>{SA(P,{})},x=P=>{OA(P,{})};G(f,P=>{l(n)==="overview"?P(v):l(n)==="apps"?P(g,1):l(n)==="modes"?P(b,2):l(n)==="rules"?P(A,3):l(n)==="activity"?P(E,4):l(n)==="events"&&P(x,5)})}y(t,c),pn()}Kn(["click"]);var KA=C('<p class="muted small" style="margin: 0 0 14px; white-space: pre-wrap;"> </p>'),qA=C('<label for="gp-modal-input"> </label>'),GA=C('<div class="field"><!> <input id="gp-modal-input"/></div>'),YA=C('<p class="err-text small" style="margin: -6px 0 12px;" role="alert"> </p>'),QA=C('<button class="ghost"> </button>'),JA=C('<div class="backdrop svelte-1bxxaoh" role="dialog" aria-modal="true" aria-labelledby="gp-modal-title"><div class="box svelte-1bxxaoh"><h3 id="gp-modal-title" class="svelte-1bxxaoh"> </h3> <!> <!> <!> <div class="row" style="justify-content: flex-end;"><!> <button> </button></div></div></div>');function XA(t,e){fn(e,!0);let n=j(""),s=j("");ai(()=>{h.modal&&(w(n,h.modal.initialValue??"",!0),w(s,""))});function i(){const d=h.modal;if(d)if(d.input){if(d.validate){const f=d.validate(l(n));if(f){w(s,f,!0);return}}d.resolve(l(n))}else d.resolve(!0)}function r(){h.modal?.resolve(null)}function a(d){d.key==="Escape"&&h.modal&&r()}var o=Bn();Np("keydown",rc,a);var c=ct(o);{var u=d=>{var f=JA(),v=_(f),g=_(v),b=M(g,!0),A=p(g,2);{var E=V=>{var J=KA(),re=M(J,!0);z(()=>k(re,h.modal.body)),y(V,J)};G(A,V=>{h.modal.body&&V(E)})}var x=p(A,2);{var P=V=>{var J=GA(),re=_(J);{var ee=F=>{var ue=qA(),X=M(ue,!0);z(()=>k(X,h.modal.inputLabel)),y(F,ue)};G(re,F=>{h.modal.inputLabel&&F(ee)})}var N=p(re,2);$("keydown",N,F=>F.key==="Enter"&&i()),et(N,()=>l(n),F=>w(n,F)),y(V,J)};G(x,V=>{h.modal.input&&V(P)})}var D=p(x,2);{var K=V=>{var J=YA(),re=M(J,!0);z(()=>k(re,l(s))),y(V,J)};G(D,V=>{l(s)&&V(K)})}var S=p(D,2),L=_(S);{var ie=V=>{var J=QA(),re=M(J,!0);z(()=>k(re,h.modal.cancelLabel||"Cancel")),$("click",J,r),y(V,J)};G(L,V=>{h.modal.hideCancel||V(ie)})}var T=p(L,2),Z=M(T,!0);z(()=>{k(b,h.modal.title),Fe(T,1,By(h.modal.danger?"danger":"primary")),k(Z,h.modal.okLabel||"OK")}),$("click",T,i),y(d,f)};G(c,d=>{h.modal&&d(u)})}y(t,o),pn()}Kn(["keydown","click"]);var ZA=C("<div> </div>"),eN=C('<div class="toast-stack svelte-1ig2a9j" aria-live="polite"></div>');function tN(t,e){fn(e,!1),tu();var n=Bn(),s=ct(n);{var i=r=>{var a=eN();Ve(a,5,()=>h.toasts,o=>o.id,(o,c)=>{var u=ZA();let d;var f=M(u,!0);z(()=>{d=Fe(u,1,"toast svelte-1ig2a9j",null,d,{ok:l(c).tone==="ok",err:l(c).tone==="err"}),k(f,l(c).message)}),y(o,u)}),y(r,a)};G(s,r=>{h.toasts.length>0&&r(i)})}y(t,n),pn()}var nN=C('<span class="mono"> </span>'),sN=C('<span class="muted small" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"> <!></span>'),iN=C('<span title="Firebase Realtime Database WebSocket status"><span class="dot"></span> </span>'),rN=C('<button class="ghost mini"><!> Devices</button>'),aN=C('<button class="ghost mini"><!> Sign out</button>'),oN=C('<div style="text-align: center; padding: 80px 20px;"><p class="muted">Connecting to GuardPulse…</p></div>'),lN=C('<header class="topbar"><span class="brand"><img src="/icon.svg" alt="" width="28" height="28" style="border-radius: 6px;"/> GuardPulse</span> <!> <span class="spacer"></span> <!> <!> <!></header> <main class="main-container"><!></main> <!> <!>',1);function cN(t,e){fn(e,!1),Mp(()=>{h.start()}),Op(()=>{h.destroy()});async function n(){await h.askConfirm("Sign out?","You will need to sign in again to control your devices.","Sign out")&&await h.signOut()}tu();var s=lN(),i=ct(s),r=p(_(i),2);{var a=S=>{var L=sN(),ie=_(L),T=p(ie);{var Z=V=>{var J=nN(),re=M(J);z(()=>k(re,`(v${h.appVersion??""})`)),y(V,J)};G(T,V=>{h.appVersion&&V(Z)})}z(()=>k(ie,`· ${(h.activeSummary?.label||h.activeDeviceId)??""} `)),y(S,L)};G(r,S=>{h.activeDeviceId&&S(a)})}var o=p(r,4);{var c=S=>{var L=iN();let ie;var T=p(_(L),1,!0);z(()=>{ie=Fe(L,1,"pill",null,ie,{on:h.connected,bad:!h.connected}),k(T,h.connected?"live":"offline")}),y(S,L)};G(o,S=>{h.user&&S(c)})}var u=p(o,2);{var d=S=>{var L=rN(),ie=_(L);Te(ie,{name:"back",size:14}),$("click",L,()=>h.selectDevice(null)),y(S,L)};G(u,S=>{h.activeDeviceId&&S(d)})}var f=p(u,2);{var v=S=>{var L=aN(),ie=_(L);Te(ie,{name:"logout",size:14}),$("click",L,n),y(S,L)};G(f,S=>{h.user&&S(v)})}var g=p(i,2),b=_(g);{var A=S=>{var L=oN();y(S,L)},E=S=>{yC(S,{})},x=S=>{GC(S,{})},P=S=>{zA(S,{})};G(b,S=>{h.authReady?h.user?h.activeDeviceId?S(P,-1):S(x,2):S(E,1):S(A)})}var D=p(g,2);XA(D,{});var K=p(D,2);tN(K,{}),y(t,s),pn()}Kn(["click"]);const Z_=document.getElementById("app");if(!Z_)throw new Error("Root #app element not found");Oy(cN,{target:Z_});
