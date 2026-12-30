(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const ff=!1;var Oi=Array.isArray,Nm=Array.prototype.indexOf,hr=Array.prototype.includes,Ua=Array.from,pf=Object.defineProperty,_s=Object.getOwnPropertyDescriptor,vf=Object.getOwnPropertyDescriptors,Md=Object.prototype,Rm=Array.prototype,Mc=Object.getPrototypeOf,jl=Object.isExtensible,xm=Object.prototype.hasOwnProperty;const Mm=()=>{};function Pm(t){return t()}function zl(t){for(var e=0;e<t.length;e++)t[e]()}function Dm(){var t,e,n=new Promise((s,i)=>{t=s,e=i});return{promise:n,resolve:t,reject:e}}function qr(t,e){if(Array.isArray(t))return t;if(e===void 0)return Array.from(t);if(!(Symbol.iterator in Object(t))){const s=Math.min(e,t.length);return Array.from({length:s},(i,r)=>t[r])}const n=[];for(const s of t)if(n.push(s),n.length===e)break;return n}const Ve=2,Ii=4,Om=1<<24,Hn=16,bn=32,yn=64,_f=128,na=256,wn=512,lt=2048,Zt=4096,qt=8192,xt=16384,ti=32768,sa=1<<25,er=65536,Kl=1<<17,po=1<<19,Ct=1<<28,Lm=1<<20,Gr=1<<21,tr=1<<22,Rn=1<<23,Fm=1<<27,xn=1<<26,yi=Symbol("$state"),mf=Symbol("component"),gf=Symbol("attributes"),ql=Symbol("class"),Um=Symbol("style"),Gl=Symbol("text"),Vo=Symbol("form reset"),OA=Symbol("hmr anchor"),Bm=1,Wm=2,yf=4,$m=8,Hm=16,wf=1,bf={},Kt=Symbol("uninitialized"),Vm="http://www.w3.org/1999/xhtml";function jm(t){console.warn("https://svelte.dev/e/derived_inert")}function zm(t){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Km(t){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Ef(t){return t===this.v}function qm(t,e){return t!=t?e==e:t!==e||t!==null&&typeof t=="object"||typeof t=="function"}function If(t){return!qm(t,this.v)}function Sf(t){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Gm(t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Ym(t){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Qm(t){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Jm(t){throw new Error("https://svelte.dev/e/effect_orphan")}function Xm(t){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function kf(t){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function Zm(t){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function eg(t){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function tg(t){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function ng(t){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let nr=!1,vo=!1,sg=!1,Cf=!1;function ig(){vo=!0}let mi=[];function Tf(){var t=mi;mi=[],zl(t)}function Pc(t){if(mi.length===0&&!Lr){var e=mi;queueMicrotask(()=>{e===mi&&Tf()})}mi.push(t)}function rg(){for(;mi.length>0;)Tf()}const og=-6145;function en(t,e){t.f=t.f&og|e}function _o(t){(t.f&wn)!==0||t.edges===null?en(t,0):en(t,Zt)}let ut=null;function ia(t){ut=t}function En(t,e=!1,n){ut={p:ut,i:!1,c:null,e:null,s:t,x:null,r:Ge,l:vo&&!e?{s:null,u:null,$:[]}:null}}function In(t){var e=ut,n=e.e;if(n!==null){e.e=null;for(var s of n)zf(s)}return e.i=!0,ut=e.p,Af(t)}function Af(t={}){return pf(t,mf,{value:!0}),t}function mo(){return!vo||ut!==null&&ut.l===null}let Nf=null;function ag(t,e,n,s){var i=e.map(mo()?Ba:Si);{s(i);return}}function lg(t){for(;t.merged!==null;)t=t.merged;return t}function Ba(t){var e=Ve|lt;return Ge!==null&&(Ge.f|=po),{ctx:ut,deps:null,dv:null,edges:null,effects:null,equals:Ef,f:e,fn:t,reactions:null,mv:0,rv:0,v:Kt,wv:0,parent:Ge,ac:null}}function X(t){const e=Ba(t);return tp(e),e}function Si(t){const e=Ba(t);return e.equals=If,e}function cg(t){var e=t.effects;if(e!==null){t.effects=null;for(var n=0;n<e.length;n+=1)Vn(e[n])}}function Dc(t){var e=Ge,n=t.parent;if(!ls&&n!==null&&t.v!==Kt&&(n.f&(xt|qt))!==0)return jm(),_o(t),t.v;si(n);try{return cg(t),cp(t)}finally{si(e)}}function ra(t){var e=t;if(zc(e)){var n=Mt?.records,s=n?.get(e),i=s===void 0?null:ap(e);if(s!==void 0&&ec(s.deps,s.dv,i)){if(Ci(i))return;n.delete(e),dp(e,s)}else Dc(e)}}function ug(t){if(t.effects!==null)for(const e of t.effects)(e.teardown||(e.f&Fm)!==0)&&(e.teardown?.(),e.fn!==null&&(e.teardown=Mm),Kc(e),Wc(e))}function Rf(t){if(t.effects!==null)for(const e of t.effects)e.teardown&&e.fn!==null&&Zr(e)}let ki=null,$i=null,nt=null,Oo=null,Et=null;function Yl(t){Et=t}function oa(t){var e=Et={reverted_values:new Map(Et?.reverted_values),derived_cache:null,parent:Et};for(const[n,s]of t??[])e.reverted_values.set(n,s);return e}function Oc(t,e){for(var n=Et;n!==null;n=n.parent){var s=n.reverted_values;if(e!==void 0){var i=s.get(t);if(i===void 0||i.v===Rr(t))continue;s.set(e,{v:e.v,wv:jc(),e:!1,assigned:!1})}s.delete(t),n.derived_cache?.clear()}}let is=null;function Rr(t){return t.v}let Mt=null,Ql=null;var dg=new Set;let Lr=!1,Fr=null,jo=null;var Pd=0,zo=0;function Lc(){return++zo}let hg=1,ml=null,fg=0;const Jl=[],aa=[];function pg(t){for(let e=aa.length-1;e>=0;e--)t.wv>=aa[e]&&Jl[e].push(t)}class rs{id=hg++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#n=null;#l=null;#e=null;#s=[];#i=null;#r=null;#t=[];#o=null;#a=null;is_fork=!1;merged=null;merge_requests=null;#k=!1;#u=!1;constructor(){$i===null?ki=$i=this:($i.next=this,this.prev=$i),$i=this}#y(){return!1}#d(e){if(this.#o?.has(e))return!0;if(this.#a?.has(e))return!1;if((e.f&Ct)!==0)return!0;for(var n=this.folded.length-1;n>=0;n--){var s=this.folded[n];if(s.#o?.has(e))return!0;if(s.#a?.has(e))return!1}return!1}is_skipped(e){for(var n=e;n!==null;n=n.parent)if(this.#d(n))return!0;return!1}is_blocked_by(e,n=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#o??=new Set).add(e),this.#a?.delete(e)}unskip_effect(e){(this.#o?.delete(e)||!this.#a?.has(e)&&((e.f&Ct)!==0||nr))&&this.revalidate_branch(e),(this.#a??=new Set).add(e)}get has_skipped_branches(){return this.#o!==null&&this.#o.size>0}unskip_new_effect(e){(this.#a??=new Set).add(e)}revalidate_branch(e){for(var n=e.first;n!==null;n=n.next){var s=n.f;(s&(xt|qt))===0&&!this.#d(n)&&((s&(bn|yn|Kl))===0&&n.fn!==null&&this.schedule(n,Zt),this.revalidate_branch(n))}}#p(e){var n=[];for(const o of this.#t)if(!((o.f&(xt|qt))!==0||(o.f&(lt|Zt))===0)){for(var s=o,i=!1;s.parent!==null;){s=s.parent;var r=s.f;if((r&(yn|bn))!==0){if(s.wv===e){i=!0;break}s.wv=e}}i||n.push(s)}return this.#t=[],n}#h(){for(var e=this;e!==null;)e=e.#w()}#w(){if(nt=Oo=this,this.#e!==null&&this.#s.length>0){for(const N of this.#s){var e=this.#e.get(N)??0;e<=1?this.#e.delete(N):this.#e.set(N,e-1)}this.#s.length=0}if(Et?.derived_cache?.clear(),this.started=!0,ml=this.id,this.#r!==null){for(const[N,R]of this.#r)this.#g(N,R);this.#r.clear()}this.activate();for(var n=Fr=[],s=[],i=jo=[];this.#t.length>0;){Pd++>1e3&&(this.#f(),gg());var r=++fg,o=this.#p(r);Jl.push(o),aa.push(r);try{for(let N=0;N<o.length;N++){var a=o[N];(a.f&xt)===0&&this.#_(a,n,s,r)}}catch(N){const R=this.#y();if(R)this.#c(s),this.#c(n),this.#c(this.#t),this.#c(i);else{for(const D of this.#t)en(D,0);for(const D of i)en(D,0)}this.#t=[];for(const D of o)xf(D);throw R||this.discard(),N}finally{Jl.pop(),aa.pop()}if(this.#t.length>0){for(const N of s)this.#t.push(N);for(const N of n)this.#t.push(N);s.length=0,n.length=0}}if(nt=null,i.length>0){var c=rs.ensure();for(const N of i)(N.f&(lt|Zt))!==0&&c.schedule(N,Zt)}if(Fr=null,jo=null,this.merge_requests!==null&&this.merge_requests.size>0){const N=Array.from(this.merge_requests,lg).filter(R=>R!==this&&R.linked&&!R.is_fork).sort((R,D)=>R.id-D.id);if(this.merge_requests.clear(),N.length>0){this.#c(s),this.#c(n);for(var u=this,d=N.length;d--;){var f=N[d];f!==u&&(f.#E(u),u=f)}return u}}const v=this.#b();if(v)return this.#c(s),this.#c(n),v.#E(this),v;this.#S(!0),this.#I(this.#n);var g=Lo,b=qi;try{Lo=!0;var T=Dd(s);Dd(n,T)}finally{Lo=g,qi=b}this.#i?.resolve();var E=nt;if(!this.#e?.size&&(this.#t.length===0||E!==null)&&this.#f(),E!==null&&Et!==null)for(const[N,R]of Et.reverted_values)E.previous.get(N)?.wv!==R.wv&&Et.reverted_values.delete(N);return E}#v(e){}#_(e,n,s,i){e.wv=i-1;for(var r=e.first;r!==null;){var o=r.f,a=(o&(bn|yn))!==0,c=a&&r.wv<i,u=c||(o&(qt|Kl))!==0||this.#d(r);if(!u&&r.fn!==null){a?(o&yn)!==0&&(r.wv=i-1):(o&Ii)!==0?n.push(r):(o&Lm)!==0?s.push(r):zc(r)&&Zr(r);var d=r.first;if(d!==null){r=d;continue}}for(;r!==null;){var f=r.next;if(f!==null){r=f;break}r=r.parent}}}#b(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#C(e))return e;return null}#C(e){for(const n of this.current.keys())if(e.current.has(n))return!0;return!1}#E(e){if(e.merge_requests!==null){for(const s of e.merge_requests)(this.merge_requests??=new Set).add(s);e.merge_requests.clear()}for(const[s,i]of e.current){if(!this.previous.has(s)){const r=e.previous.get(s);r&&this.previous.set(s,r)}this.current.set(s,i)}for(const[s,i]of e.records??[])(s.f&Hn)===0&&(this.records?.get(s),(this.records??=new Map).set(s,i),e.records?.delete(s));if(e.#s.length>0){for(const s of e.#s)this.#s.push(s);e.#s.length=0}if(e.#r!==null){for(const[s,i]of e.#r)this.#m(s,i);e.#r.clear()}const n=()=>e.discard();this.oncommit(n),this.ondiscard(n),e.merged=this,e.#f()}#m(e,n){(n===lt||this.#r?.get(e)!==lt)&&(this.#r??=new Map).set(e,n)}#c(e){for(var n=0;n<e.length;n+=1){var s=e[n],i=s.f&(lt|Zt);i!==0&&(this.#m(s,s.dv===null?Zt:i),en(s,0))}}capture(e,n,s,i=!1,r=null){var o=this.previous.get(e),a=wg(this,e);o===void 0&&(o=a?.previous.get(e),o===void 0&&(e.v!==Kt||(e.f&(Ve|tr))===0)&&(o={v:e.v,wv:e.wv,e:(e.f&Rn)!==0,assigned:(e.f&xn)!==0}),o!==void 0&&this.previous.set(e,o)),ls?Oc(e):o!==void 0&&(Et?.reverted_values.set(e,o),Et?.derived_cache?.clear());var c={v:n,wv:s?e.wv:jc(),e:i,assigned:(e.f&Ve)!==0,async:(e.f&tr)!==0};this.current.set(e,c),Lo&&(qi??=new Set).add(e),s&&Vc(),!this.is_fork&&a!==null&&a.previous.set(e,c),!this.is_fork&&!s&&a===null&&bg(e,c),s||(zo++,this.mark(e,lt,r))}deactivate(){nt=Oo=Mt=null}flush(){var e=oa(this.previous);try{this.#h(),nr&&dg.size>0}finally{Pd=0,Ql=null,Fr=null,jo=null,Et=e.parent,this.deactivate()}}discard(){this.#I(this.#l),this.#f(),this.#i?.resolve()}#T(){}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#n??=new Map).set(e,zs?.size?zs:null)}ondiscard(e){(this.#l??=new Map).set(e,zs?.size?zs:null)}#I(e){e===null||e.size===0||(fr(()=>{for(const[s,i]of e){if(i===null){s(this);continue}var n=oa();for(const[r,o]of i)n.reverted_values.has(r)&&n.reverted_values.set(r,o);try{s(this)}finally{Et=n.parent}}}),e.clear())}settled(){return(this.#i??=Dm()).promise}static ensure(){if(nt===null){const e=nt=new rs;Oo===null&&!Lr&&Pc(()=>{e.started||e.flush()})}return nt}activate(){nt=this,Mt=this,ml!==this.id&&(ml=null)}with_view(e){return Mt===this?e():Ig(()=>(this.activate(),e()))}get_record(e){var n=this.records?.get(e);return n}mark(e,n,s=null){var i=e.reactions;if(i!==null)for(var r=mo(),o=i.length,a=0;a<o;a++){var c=i[a],u=c.f;if(!(!r&&c===Ge)){var d=(u&lt)===0;if((u&Ve)!==0){d&&en(c,n);var f=c;f.mv!==zo&&(f.mv=zo,this.mark(f,Zt,s))}else if(d){var v=c;(u&Hn)!==0&&ms!==null&&(en(v,n),ms.add(v)),s!==null?(en(v,n),s.push(v)):this.schedule(v,n)}}}}schedule(e,n){if(Ql=e,Oo===this||!this.started&&!this.is_fork&&e===Be){this.#g(e,n);return}if(!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&Mt===null){this.#g(e,n);return}(e.f&Gr)===0&&(n=Zt),this.#m(e,n)}#g(e,n){(e.f&lt)===0&&en(e,n),this.#t.push(e)}#S(e=!1){var n=this.records;if(n!==null){this.records=null;for(const[i,r]of n)if((i.f&(Ve|xt))===0){var s=!1;e&&!s&&dp(i,r),ny(i)}}}#A(){}#f(){if(this.linked){var e=this.prev,n=this.next;e===null?ki=n:e.next=n,n===null?$i=e:n.prev=e,this.linked=!1,this.#S()}}}let vg=null;function _g(t){return mg(t)}function mg(t){var e=Lr,n=Mt!==nt?Mt:null;Lr=!0;try{for(var s;;){if(rg(),nt===null)return s;nt.flush()}}finally{Lr=e,Mt=n}}function gg(){try{Xm()}catch(t){$a(t,Ql)}}var Lo=!1,qi=null;let ms=null,zs=null;function yg(t){if((t.f&(Ii|ti))!==Ii)return!1;for(var e=t.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(t),!0;return!1}function Dd(t,e=null){var n=t.length;if(n===0)return e;for(var s=0;s<n;){var i=t[s++];if((i.f&(xt|qt))===0&&!nt?.is_skipped(i)&&!yg(i)&&zc(i)){ms=new Set;var r=Jr;if(Zr(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&Ha(i),ms?.size>0){var o=Et;e!==null&&oa(e);var a=zs;zs=new Map(e);try{for(const u of ms){if((u.f&(xt|qt))!==0||nt?.is_skipped(u))continue;const d=[u];let f=u.parent;for(;f!==null;)ms.has(f)&&(ms.delete(f),d.push(f)),f=f.parent;for(let v=d.length-1;v>=0;v--){const g=d[v];(g.f&(xt|qt))!==0||nt?.is_skipped(g)||Zr(g)}}}finally{zs=a,ms?.clear(),Et=o}}if(Jr!==r&&nt!==null&&qi!==null)for(const u of qi){var c=nt.current.get(u);c!==void 0&&c.wv>r&&(e??=new Map).set(u,c)}}qi?.clear()}return ms=null,e}function wg(t,e){for(var n=t.next;n!==null&&(n.is_fork||!n.current.has(e));)n=n.next;return n}function bg(t,e){Vc(),t.v=e.v,t.wv=e.wv,t.f=e.e?t.f|Rn:t.f&~Rn,(t.f&Ve)!==0&&(t.f|=xn,_o(t))}let Eg=!1;function Ig(t){var e=Mt;Mt=null;try{return t()}finally{Mt=e}}function xf(t,e){en(t,0);for(var n=t.first;n!==null;)xf(n),n=n.next}function Yr(t,e){var n={f:0,v:t,reactions:null,equals:Ef,rv:0,wv:0};return n}function j(t,e){const n=Yr(t);return tp(n),n}function Sg(t,e=!1,n=!0){const s=Yr(t);return e||(s.equals=If),vo&&n&&ut!==null&&ut.l!==null&&(ut.l.s??=[]).push(s),s}function Ko(t){if(Be!==null){var e=Be.f;((e&Kl)!==0||!Zn&&(e&(Ve|Hn|tr))!==0)&&mo()&&(ts===null||!ts.has(t))&&tg()}}function w(t,e,n=!1){return Ko(t),Bs(t,e,n)}function Bs(t,e,n=!1){let s=n?Nt(e):e;return Xl(t,s,jo)}function Xl(t,e,n=null){var s=t.equals(e)&&(t.f&Rn)===0,i=is?.get(t);if(!s||i!==void 0){var r=rs.ensure();(t.f&(Ve|lt|xn))===(Ve|lt)&&Dc(t),r.capture(t,e,s,!1,n),mo()&&Ge!==null&&(Ge.f&(lt|Zt|bn|yn))===0&&Yg(t)}else ls&&Oc(t);return e}function Od(t){Bs(t,t.v+1)}function Ld(t){var e=ls&&t.wv<=Va?Et?.reverted_values.get(t):void 0;return(e??is?.get(t)??t).v}function Nt(t){if(typeof t!="object"||t===null||yi in t||mf in t)return t;const e=Mc(t);if(e!==Md&&e!==Rm)return t;var n=new Map,s=Oi(t),i=j(0),r=wi,o=u=>{if(wi===r)return u();var d=Be,f=wi;os(null),Bd(r);var v=u();return os(d),Bd(f),v},a=t;s&&n.set("length",j(t.length));var c=(u,d)=>o(()=>{var f=d?.writable?d.value:Kt,v=j(f);try{v.v=Nt(f)}catch{}return v});return new Proxy(a,{defineProperty(u,d,f){(!("value"in f)||f.configurable===!1||f.enumerable===!1||f.writable===!1)&&Zm(),Ko(i);var v=n.get(d);return v===void 0?o(()=>{var g=j(f.value);return n.set(d,g),g}):Bs(v,f.value,!0),!0},deleteProperty(u,d){Ko(i);var f=n.get(d);if(f===void 0){var v=_s(u,d);if(v===void 0)return!0;f=c(d,v),n.set(d,f)}else if(Rr(f)===Kt)return ls&&Oc(f,i),!0;return Bs(f,Kt),Od(i),!0},get(u,d,f){if(d===yi)return t;var v=n.get(d);if(v===void 0){var g=d in u,b=g?_s(u,d):void 0;(!g||b?.writable||!b&&Be!==null)&&(v=o(()=>{var E=b?Nt(u[d]):Kt,N=j(E);return N}),n.set(d,v))}if(v!==void 0){var T=l(v);return T!==Kt?T:Reflect.get(e,d,f)}return Reflect.get(u,d,f)},getOwnPropertyDescriptor(u,d){this.has?.(u,d);var f=Reflect.getOwnPropertyDescriptor(u,d),v=n.get(d);if(v===void 0&&f===void 0&&Be!==null&&(v=c(d,f),n.set(d,v)),v!==void 0){var g=l(v);if(g===Kt)return;if(f&&"value"in f)f.value=g;else return{enumerable:!0,configurable:!0,value:g,writable:!0}}return f},has(u,d){if(d===yi)return!0;var f=n.get(d),v=f===void 0&&Reflect.has(u,d);if(f!==void 0||(Ge!==null||Be!==null)&&(!v||_s(u,d)?.writable)){f===void 0&&(f=o(()=>{var b=v?Nt(u[d]):Kt,T=j(b);return T}),n.set(d,f));var g=l(f);return g!==Kt||d in e}return v},set(u,d,f,v){Ko(i);var g=n.get(d),b=_s(u,d),T=g===void 0?b!==void 0:Rr(g)!==Kt;if(!T&&b===void 0&&d in u){var E=_s(e,d)??_s(Md,d);if(!E?.writable||!jl(u))return!0}if(s&&d==="length")for(var N=f;N<Rr(g);N+=1){var R=n.get(N+"");R===void 0&&N in u&&(R=c(N+"",_s(u,N)),n.set(N+"",R)),R!==void 0&&Bs(R,Kt)}if(g===void 0)(!T||b?.writable)&&(g=c(d,b),Bs(g,Nt(f)),n.set(d,g));else{var D=o(()=>Nt(f));Bs(g,D)}if(b?.set&&b.set.call(v,f),!T){if(s&&typeof d=="string"){var z=n.get("length"),I=Number(d);Number.isInteger(I)&&I>=Rr(z)&&Bs(z,I+1)}Od(i)}return!0},ownKeys(u){l(i);var d=Reflect.ownKeys(u).filter(g=>{var b=n.get(g);return b===void 0||Ld(b)!==Kt});for(var[f,v]of n)Ld(v)!==Kt&&!xm.call(u,f)&&d.push(f);return d},setPrototypeOf(){eg()}})}function la(t){try{if(t!==null&&typeof t=="object"&&yi in t)return t[yi]}catch{}return t}function Mf(t,e){return Object.is(la(t),la(e))}var Zl,Pf=kf,Df=kf;function kg(){if(Zl===void 0){Zl=window;var t=Element.prototype,e=Node.prototype,n=Text.prototype;Pf=_s(e,"firstChild").get,Df=_s(e,"nextSibling").get,jl(t)&&(t[ql]=void 0,t[gf]=null,t[Um]=void 0,t.__e=void 0),jl(n)&&(n[Gl]=void 0)}}function Cg(t){return document.createTextNode(t)}function sr(){return document.createTextNode("")}function Xn(t){return Pf.call(t)}function go(t){return Df.call(t)}function _(t,e){return Xn(t)}function pt(t,e=!1){{var n=Xn(t);return Rg(n)&&Wf(n)===""?go(n):n}}function M(t,e=!1){return Xn(t)}function p(t,e=1,n=!1){let s=t;for(;e--;)s=go(s);return s}function Tg(t){t.textContent=""}function Of(){if(zs===null)return!1;var t=Ge.f;return(t&ti)!==0}function Ag(t,e,n){return n?document.createElement(t,{is:n}):document.createElement(t)}function Qr(){return document.createDocumentFragment()}function Ng(t=""){return document.createComment(t)}function Lf(t,e,n=""){if(e.startsWith("xlink:")){t.setAttributeNS("http://www.w3.org/1999/xlink",e,n);return}return t.setAttribute(e,n)}function Rg(t){return t instanceof Comment}function Ff(t){return t.nodeName}function Fc(t){return t.lastChild}function Uf(t){return t.parentNode}function Ss(t,e){return t.appendChild(e)}function Wa(t,e){t.before(e)}function Bf(t){t.remove()}function xg(t,e){return t.removeChild(e)}function Mg(t,e){t.nodeValue=e}function Wf(t){return t.nodeValue}function Pg(t,e){t.value=e??""}function Dg(t,e){t.checked=e}function Og(t,e){return t.getAttribute(e)}function Uc(t,e){t.removeAttribute(e)}function Lg(t,e){return t.hasAttribute(e)}function Fg(t,e){t.innerHTML=e}function $f(t,e){return document.importNode(t,e)}function Hf(t,e,n,s){t.addEventListener(e,n,s)}function Ug(t,e,n,s){t.removeEventListener(e,n,s)}function Bg(t,e,n){t.classList.toggle(e,n)}function Wg(t){var e=Ge;if(e===null)return t;if((e.f&ti)===0&&(e.f&Ii)===0)throw t;$a(t,e)}function $a(t,e){if(t===bf)throw t;if(!(e!==null&&(e.f&xt)!==0)){for(;e!==null;){if((e.f&_f)!==0&&(e.f&(xt|sa))===0){if((e.f&ti)===0)throw t;try{e.b.error(t);return}catch(n){t=n}}e=e.parent}throw t}}function Vf(t){Ge===null&&(Be===null&&Jm(),Qm()),ls&&Ym()}function $g(t,e){var n=e.last;n===null?e.last=e.first=t:(n.next=t,t.prev=n,e.last=t)}function As(t,e){var n=Ge;n!==null&&(n.f&qt)!==0&&(t|=qt);var s={ctx:ut,deps:null,dv:null,edges:null,nodes:null,f:t|lt|wn,first:null,fn:e,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:Nf},i=s;if((t&Ii)!==0)Fr!==null?Fr.push(s):rs.ensure().schedule(s,lt);else if(e!==null){try{Zr(s)}catch(o){throw Vn(s),o}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&po)===0&&(i=i.first,(t&Hn)!==0&&(t&er)!==0&&i!==null&&(i.f|=er))}if(i!==null&&(i.parent=n,n!==null&&$g(i,n),Be!==null&&(Be.f&Ve)!==0&&(t&yn)===0)){var r=Be;(r.effects??=[]).push(i)}return s}function Hg(){return Be!==null&&!Zn}function jf(t){const e=As(0,null);return en(e,0),e.teardown=t,e}function ni(t){Vf();var e=Ge.f,n=!Be&&(e&bn)!==0&&ut!==null&&!ut.i;if(n){var s=ut;(s.e??=[]).push(t)}else return zf(t)}function zf(t){return As(Ii,t)}function Vg(t){return Vf(),As(0,t)}function jg(t){rs.ensure();const e=As(yn|po,t);return(n={})=>new Promise(s=>{n.outro?ir(e,()=>{Vn(e),s(void 0)}):(Vn(e),s(void 0))})}function zg(t){return As(Ii,t)}function Kf(t,e=0){return As(e,t)}function K(t,e=[],n=[],s=[]){ag(s,e,n,i=>{As(0,()=>{t(...i.map(l))})})}function Bc(t,e=0){var n=As(Hn|e,t);return n}function qs(t){return As(bn|po,t)}function qf(t){var e=t.teardown;if(e!==null){t.teardown=null;const n=ls,s=Va,i=Et,r=Be;Ud(!0),os(null);try{e.call(null)}catch(o){$a(o,t.parent)}finally{Ud(n,s),Yl(i),os(r)}}}function Wc(t,e=!1,n=null){var s=n===null?t.first:n.next;for(n===null&&(t.first=t.last=null);s!==null;){var i=s.next;(s.f&yn)!==0?(n!==null&&Ha(s),Gf(s)):Vn(s,e),s=i}}function Kg(t){for(var e=t.first;e!==null;){var n=e.next;(e.f&yn)!==0?(Ha(e),Gf(e)):(e.f&bn)===0&&Vn(e),e=n}}function Gf(t){t.parent=t.prev=t.next=null,pg(t)}function Vn(t,e=!0){var n=!1;try{e&&t.nodes!==null&&t.nodes.end!==null&&(qg(t.nodes.start,t.nodes.end),n=!0),t.f|=sa,Wc(t,e&&!n),Kc(t);var s=t.nodes&&t.nodes.t;if(s!==null)for(const r of s)r.stop();qf(t)}finally{}t.f^=sa,t.f|=xt;var i=t.parent;i!==null&&i.first!==null&&Ha(t),t.next=t.prev=t.teardown=t.ctx=t.deps=t.dv=t.edges=t.fn=t.nodes=t.ac=t.b=t.r=null}function qg(t,e){for(;t!==null;){var n=t===e?null:go(t);Bf(t),t=n}}function Ha(t){var e=t.parent,n=t.prev,s=t.next;n!==null&&(n.next=s),s!==null&&(s.prev=n),e!==null&&(e.first===t&&(e.first=s),e.last===t&&(e.last=n))}function ir(t,e,n=!0){var s=[];t.f|=na,Yf(t,s,!0);var i=()=>{n&&Vn(t),e&&e()},r=s.length;if(r>0){var o=Et,a=()=>{if(!--r){var u=Et;try{o&&(o.derived_cache?.clear(),Yl(o)),i()}finally{o&&Yl(u)}}};for(var c of s)c.out(a)}else i()}function Yf(t,e,n){if((t.f&qt)===0){t.f^=qt;var s=t.nodes&&t.nodes.t;if(s!==null)for(const a of s)(a.is_global||n)&&e.push(a);for(var i=t.first;i!==null;){var r=i.next;if((i.f&(yn|Ct))===0){var o=(i.f&er)!==0||(i.f&bn)!==0&&(t.f&Hn)!==0;Yf(i,e,o?n:!1)}i=r}}}function Gs(t){if((t.f&(na|qt))!==0){var e=(t.f&Ct)===0;e&&(t.f&=~na),Qf(t,!0,e)}}function Qf(t,e,n){t.f&=~qt;var s=nr;((t.f&(lt|Zt))!==0||s)&&rs.ensure().schedule(t,Zt);for(var i=t.first;i!==null;){var r=i.next,o=(i.f&er)!==0||(i.f&bn)!==0;(i.f&(na|yn|Ct))===0&&Qf(i,o?e:!1,n),i=r}var a=t.nodes&&t.nodes.t;if(n&&a!==null)for(const c of a)(c.is_global||e)&&c.in()}function Jf(t,e){if(t.nodes)try{for(var n=t.nodes.start,s=t.nodes.end;n!==null;){var i=n===s?null:go(n);Ss(e,n),n=i}}finally{}}let Fd=!1;function Gg(){Fd||(Fd=!0,Hf(document,"reset",t=>{if(!(t.target instanceof HTMLFormElement))return;const e=t.target;Promise.resolve().then(function n(){if(t.eventPhase!==Event.NONE){setTimeout(n);return}if(!t.defaultPrevented){var s=Reflect.get(HTMLFormElement.prototype,"elements",e);for(const i of s)i[Vo]?.()}})},{capture:!0}))}function Xf(t){var e=Be,n=Ge;os(null),si(null);try{return t()}finally{os(e),si(n)}}function $c(t,e,n,s=n){t.addEventListener(e,()=>Xf(n));const i=t[Vo];i?t[Vo]=()=>{i(),s(!0)}:t[Vo]=()=>s(!0),Gg()}function Zf(t,e){return e!==null&&typeof e=="object"?t.some(n=>n===e||la(n)===e):t.includes(e)}function gl(t,e){if(Oi(t)&&e.some(o=>o!==null&&typeof o=="object")){var n=new Map;for(var s of t){var i=la(s);i!==s&&n.set(i,s)}for(var r=0;r<e.length;r++)e[r]=n.get(e[r])??e[r]}return Nt(e)}let ls=!1,Va=0;function Ud(t,e=Jr){ls=t,Va=e}let ep={v:void 0,wv:0,e:!1,assigned:!1},Be=null,qo=null,Zn=!1;function os(t){Be=t}let Ge=null;function si(t){Ge=t}let ts=null;function tp(t){Be!==null&&((Be.f&Gr)!==0||(Be.f&Ve)!==0)&&(ts??=new Set).add(t)}let vt=null,Ur=null,Jn=null;function Yg(t){qo!==null&&(Jn??=[]).push(t)}let Jr=1;const np=[];let Cn=1,Gi=1;function Hc(){return Gi-Cn-(vt===null?0:vt.length)}let Qg=0,wi=0;function Bd(t){wi=t}let Xr=0,sp=null,ca=0;function Vc(){(Xr!==0||is!==null)&&(sp?.clear(),ca=Lc())}function Jg(){Xr=0,sp=null}function jc(t=!1){return t||Vc(),++Jr}function ip(t){return ra(t),t.wv}function ec(t,e,n=null){if(t!==null)for(var s=0;s<e.length;s++){var i=ip(t[s]);if(Ci(n))return!0;if(i!==e[s])return!1}return!0}function rp(t,e,n=null,s=null){if(t!==null)for(var i=0;i<t.length;i++){if(Ci(n))return!1;var r=t[i];if((r.f&Ve)===0){if(ip(r)>e)return!0;continue}var o=r;if(ra(r),Ci(n))return!1;if(o.wv>e){var a=o===r?(r.f&xn)!==0:!("dv"in o);if(a)return!0;if(s===null)s=new Set;else if(s.has(o))continue;if(rp(o.deps,e,n,s))return!0;s.add(o)}}return!1}function op(t){return(t.f&(Hn|tr))!==0&&Mt?.get_record(t)||t}function ap(t){var e=(t.f&Ve)!==0?t.parent:t;return Ci(e)?null:e}function Ci(t){return t!==null&&(t.f&xt)!==0}function zc(t){var e=t.f;if((e&(lt|Zt))===0)return!1;if((e&(lt|xn))===lt)return!0;var n=ap(t);if((e&xn)!==0){if(rp(t.deps,t.wv,n))return!0}else{var s=op(t),i=s.deps,r=s.dv;if(r===null)return!0;if(Xr!==0&&(e&(wn|Ve))===Ve&&is===null){var o=t,a=ca;if(o.mv===a)return!1;if(!ec(i,r,n))return!0;a===ca&&!Ci(n)&&(o.mv=a)}else if(!ec(i,r,n))return!0}return Ci(n)||(e&wn)!==0&&en(t,0),!1}function lp(t,e,n,s=lt){var i=t.reactions;if(i!==null&&!(ts!==null&&ts.has(t)))for(var r=0;r<i.length;r++){var o=i[r];if((o.f&Ve)!==0){var a=o;if(a.mv===n)continue;a.mv=n,lp(a,e,n,Zt)}else e===o&&rs.ensure().schedule(e,s)}}let ji=null;function Xg(t){return(t&tr)===0&&(t&(Hn|ti))!==(Hn|ti)?!1:Mt!==null&&Mt===nt}function cp(t){var e=vt,n=Cn,s=Ur,i=Jn,r=Be,o=qo,a=ts,c=ut,u=Zn,d=wi,f=t.f,v=t.deps;Cn=Gi,vt=null,Ur=null,Jn=null,Be=(f&(bn|yn))===0?t:null,ts=null,qo=t,ia(t.ctx),Zn=!1,wi=++Qg;var g=ji;ji=null;try{t.f|=Gr;var b=t.fn,T=b();if(t.f|=ti,$d(t,f,T,!1),Jn!==null&&mo()&&!Zn&&Gi>Cn&&(t.f&(Ve|Zt|lt))===0)for(var E=Lc(),N=0;N<Jn.length;N++)lp(Jn[N],t,E);return Jn!==null&&r!==null&&r===o&&r!==t&&(i===null?i=Jn:i.push(...Jn)),T}catch(D){var R=D;try{Eg&&f&Ve,R=Wg(D)}finally{$d(t,f,R,R===D)}return R}finally{ji?.signal,vt!==null&&Wd(vt,vt.length),v!==null&&Wd(v,Hc()),t.f^=Gr,Gi=Cn,Cn=n,vt=e,Ur=s,Jn=i,Be=r,qo=o,ts=a,ia(c),Zn=u,wi=d,ji=g}}function Wd(t,e){if(Cn===1)for(let n=0;n<e;n++)t[n].rv=0;else for(let n=e-1;n>=0;n--)t[n].rv=np.pop()}function $d(t,e,n,s){var i=t.deps,r=Gi-Cn,o=t.dv;if((t.f&xt)===0){if((e&Ve)!==0&&ls){ry(i,r,e,n,s);return}if((e&Ve)!==0&&is===null&&ki!==null&&ki.next!==null&&ey(t,e),vt===null&&is===null&&o!==null&&r===i?.length&&t.edges===i&&(e&(Hn|tr))===0){for(var a=0;a<r;a++)o[a]=i[a].wv;o.length!==r&&(o.length=r),(e&Ve)!==0&&up(t,n,s);return}Zg(t,e,r,n,s)}}function up(t,e,n){var s=t.f&~xn;(n||(s&Rn)!==0||!t.equals(e))&&(t.v=e,t.wv=jc(!0),s=n?s|Rn:s&~Rn),t.f=s,_o(t)}function Zg(t,e,n,s,i){var r=Xg(e),o=t.deps,a=o,c=Hc();(vt!==null||c!==o?.length)&&(a=c===0?vt:o.slice(0,c).concat(vt??[]));for(var u=(!r&&is===null?t.dv:Ur)??[],d,f=0;f<n;f++)u[f]=a[f].wv;u.length!==n&&(u.length=n);var v=r||hp(t),g=Hg()&&(t.f&wn)!==0,b=t.edges;if(r&&b!==null){if(vt!==null){t.edges=b=b.slice();for(d of vt)hr.call(b,d)||(b.push(d),g&&(d.reactions??=[]).push(t))}}else if(!v&&b===o){if(b!==null)for(f=c;f<b.length;f++)ua(t,b[f]);if(g&&vt!==null)for(d of vt)(d.reactions??=[]).push(t);t.edges=a}else{var T=new Set(a);if(v)for(var E=ki;E!==null;E=E.next)for(d of E.records?.get(t)?.deps??[])T.add(d);var N=v?Array.from(T):a;for(d of b??[])T.delete(d)||ua(t,d);if(g)for(d of T)(d.reactions??=[]).push(t);t.edges=N}if(r){var R=Mt;(R.records??=new Map).set(t,(e&Ve)!==0?{deps:a,dv:u,v:s,e:i,wv:ty(t),ac:ji}:{deps:a,dv:u,ac:ji})}else t.deps=a,t.dv=u,(e&Ve)!==0&&(up(t,s,i),Mt?.records?.delete(t))}function ey(t,e){var n=t.dv;if(!(n===null||n.length===0||(e&xn)!==0))for(var s,i=ki;i!==null;i=i.next)i!==Mt&&!i.records?.has(t)&&(s??={deps:t.deps,dv:n.slice(),v:t.v,wv:t.wv,e:(e&Rn)!==0},(i.records??=new Map).set(t,s))}function ty(t,e,n,s){return t.wv}function dp(t,e){if(t.deps=e.deps,t.dv=(t.f&Ve)!==0?e.dv.slice():e.dv,(t.f&Ve)!==0){var n=t;n.v=e.v,n.wv=e.wv,n.f=(e.e?n.f|Rn:n.f&~Rn)&~xn,_o(n)}t.ac=e.ac??null,e.ac=null}function hp(t){for(var e=ki;e!==null;e=e.next)if(e.records?.has(t))return!0;return!1}function ny(t){var e=t.edges,n=t.deps;if(!(e===n||hp(t))){for(var s of e)(n===null||!hr.call(n,s))&&ua(t,s);t.edges=n}}function fp(t,e){var n=t.reactions??=[];hr.call(n,e)||n.push(e)}function ua(t,e){let n=e.reactions;if(n!==null){var s=Nm.call(n,t);if(s!==-1){var i=n.length-1;i===0?n=e.reactions=null:(n[s]=n[i],n.pop())}}if(n===null&&(e.f&Ve)!==0&&(vt===null||!hr.call(vt,e))){var r=e;(r.f&wn)!==0&&(r.f^=wn),r.v!==Kt&&_o(r),ug(r),Kc(r)}}function Kc(t){var e=t.edges;if(e!==null)for(var n=0;n<e.length;n++)ua(t,e[n])}function Zr(t){var e=t.f;if((e&xt)===0){en(t,0);var n=Ge;Ge=t;try{if((e&(Hn|Om))!==0?Kg(t):Wc(t),qf(t),(t.f&xt)!==0)return;var s=cp(t);t.teardown=typeof s=="function"?s:null,(e&(bn|yn))===0&&(t.wv=Jr);var i;ff&&sg&&(t.f&lt)!==0&&t.edges}finally{Ge=n}}}async function sy(){await Promise.resolve(),_g()}function l(t){var e=t.f,n=(e&Ve)!==0,s=!1,i=null,r=!1;if(Be!==null&&!Zn){var o=Ge!==null&&(Ge.f&xt)!==0;if(!o&&(ts===null||!ts.has(t))){s=n&&(t.f&wn)===0&&(Be.f&wn)!==0;var a=Be.deps;if((Be.f&Gr)!==0)t.rv<Cn&&(Cn!==1&&np.push(t.rv),t.rv=Gi++,vt!==null?vt.push(t):(a===null||a[t.rv-Cn]!==t)&&(vt=[t])),r=!0;else{i=Be;var c=Be.edges;(c===null||!hr.call(c,t))&&(Be.edges=c===null?[t]:[...c,t]),fp(t,Be)}}}if(ls){var u=vp(t);if(u!==void 0){if(u.e)throw u.v;return u.v}}var d;if(n){var f=t,v=(e&ti)===0&&f.edges===null;if(s&&(f.f|=wn),(e&wn)===0&&!v){var g=Xr===0;g&&(Xr=1,ca=Lc());try{is===null&&ra(f)}finally{g&&Jg(),s&&(Rf(f),pp(f))}}else ra(f);if(d!==void 0&&r){var b=t.rv-Cn,T=Ur??=new Array(b+1),E=T[b];E===void 0?T[b]=d.wv:E!==d.wv&&(T[b]=-1)}}if(i!==null&&iy(i,t,d===void 0?t.wv:d.wv),d!==void 0&&d!==t){if(d.e)throw d.v;return d.v}if((t.f&Rn)!==0)throw t.v;return t.v}function iy(t,e,n){var s=op(t),i=s.deps;s.dv!==null&&(i===null||!hr.call(i,e))&&(s.deps=i===null?[e]:[...i,e],s.dv.push(n))}function pp(t){if(t.f|=wn,t.edges!==null)for(const e of t.edges)fp(e,t),(e.f&Ve)!==0&&(e.f&wn)===0&&(Rf(e),pp(e))}function ry(t,e,n,s,i){for(var r=0,o=Hc(),a=0;a<e;a++){var c=a<o?t[a]:vt[a-o];r=Math.max(r,_p(c))}ep={v:s,wv:r,e:i,assigned:(n&xn)!==0}}function vp(t){var e=t.wv>Va?void 0:Et?.reverted_values.get(t);if((t.f&Ve)===0)return e;var n=t,s=(Et??oa()).derived_cache??=new Map,i=s.get(n);if(i!==void 0)return i;var r=e??is?.get(n),o=r===void 0?(n.f&xn)!==0:r.assigned,a=r===void 0&&!o?n.dv:null,c=n.deps??[],u=o||a!==null,d=a?.length??c.length;r??={v:n.v,wv:n.wv,e:(n.f&Rn)!==0,assigned:(n.f&xn)!==0};for(var f=0;u&&f<d;f++){var v=_p(c[f]);u=a===null?v<=r.wv:v===a[f]}return u?i=r:(Dc(n),i=ep,r.wv<i.wv&&!r.e&&!i.e&&n.equals.call(r,i.v)&&(i.wv=r.wv)),s.set(n,i),i}function _p(t){return(vp(t)??is?.get(t)??t).wv}function fr(t){var e=Zn;try{return Zn=!0,t()}finally{Zn=e}}function oy(t){if(!(typeof t!="object"||!t||t instanceof EventTarget)){if(yi in t)tc(t);else if(!Array.isArray(t))for(let e in t){const n=t[e];typeof n=="object"&&n&&yi in n&&tc(n)}}}function tc(t,e=new Set){if(typeof t=="object"&&t!==null&&!(t instanceof EventTarget)&&!e.has(t)){e.add(t),t instanceof Date&&t.getTime();for(let s in t)try{tc(t[s],e)}catch{}const n=Mc(t);if(n!==Object.prototype&&n!==Array.prototype&&n!==Map.prototype&&n!==Set.prototype&&n!==Date.prototype){const s=vf(n);for(let i in s){const r=s[i].get;if(r)try{r.call(t)}catch{}}}}}const ay=["touchstart","touchmove"];function ly(t){return ay.includes(t)}const xr=Symbol("events"),Go=Symbol("propagation stopped at"),mp=new Set,nc=new Set;function cy(t,e,n,s={}){function i(...r){var o=r[0];if(s.capture||sc.call(e,o),s.capture||o[Go]!==e)return Xf(()=>n?.call(this,o))}return Hf(e,t,i,s),i}function gp(t,e,n,s,i){var r={capture:s,passive:i},o=cy(t,e,n,r);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&jf(()=>{Ug(e,t,o,r)})}function H(t,e,n){(e[xr]??={})[t]=n}function zn(t){for(var e=0;e<t.length;e++)mp.add(t[e]);for(var n of nc)n(t)}const Fo=new Map;function uy(t){var e=new Set,n=s=>{for(var i=0;i<s.length;i++){var r=s[i];if(!e.has(r)){e.add(r);var o=ly(r);for(const u of[t,document]){var a=Fo.get(u);a===void 0&&(a=new Map,Fo.set(u,a));var c=a.get(r);c===void 0?(u.addEventListener(r,sc,{passive:o}),a.set(r,1)):a.set(r,c+1)}}}};return n(Ua(mp)),nc.add(n),()=>{for(var s of e)for(const o of[t,document]){var i=Fo.get(o),r=i.get(s);--r==0?(o.removeEventListener(s,sc),i.delete(s),i.size===0&&Fo.delete(o)):i.set(s,r)}nc.delete(n)}}let yl=null,wl=!1;function sc(t){var e=this,n=t.cancelBubble;if(!(n&&t[Go]===e)){n||delete t[Go];var s=e.ownerDocument,i=t.type,r=t.composedPath?.()||[],o=r[0]||t.target;yl=t,wl||(wl=!0,setTimeout(()=>{wl=!1,yl=null}));var a=0,c=yl===t&&t[xr];if(c){var u=r.indexOf(c);if(u!==-1&&(e===document||e===window)){t[xr]=e;return}var d=r.indexOf(e);if(d===-1)return;u<=d&&(a=u)}if(o=r[a]||t.target,o!==e){pf(t,"currentTarget",{configurable:!0,get(){return o||s}});var f=Be,v=Ge;os(null),si(null);try{for(var g,b=[];o!==null&&o!==e;){try{var T=o[xr]?.[i];T!=null&&(!o.disabled||t.target===o)&&T.call(o,t)}catch(E){g?b.push(E):g=E}if(t.cancelBubble){n||(t[Go]=e);break}a++,o=a<r.length?r[a]:null}if(g){for(let E of b)queueMicrotask(()=>{throw E});throw g}}finally{o=null,t[xr]=e,delete t.currentTarget,os(f),si(v)}}}}const dy=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:t=>t});function hy(t){return dy?.createHTML(t)??t}function yp(t){var e=Ag("template");return Fg(e,hy(t.replaceAll("<!>","<!---->"))),e.content}function rr(t,e){var n=Ge;n.nodes===null&&(n.nodes={start:t,end:e,a:null,t:null})}function C(t,e){var n=(e&wf)!==0,s,i=!t.startsWith("<!>");return()=>{s===void 0&&(s=yp(i?t:"<!>"+t),n||(s=Xn(s)));var r=$f(s,!0);if(n){var o=Xn(r),a=Fc(r);rr(o,a)}else rr(r,r);return r}}function fy(t,e,n="svg"){var s=!t.startsWith("<!>"),i=(e&wf)!==0,r=`<${n}>${s?t:"<!>"+t}</${n}>`,o;return()=>{if(!o){var a=yp(r),c=Xn(a);if(i)for(o=Qr();Xn(c);)Ss(o,Xn(c));else o=Xn(c)}var u=$f(o,!0);if(i){var d=Xn(u),f=Fc(u);rr(d,f)}else rr(u,u);return u}}function Wt(t,e){return fy(t,e,"svg")}function Yo(t=""){{var e=Cg(t+"");return rr(e,e),e}}function es(){var t=Qr(),e=Ng(""),n=sr();return Ss(t,e),Ss(t,n),rr(e,n),t}function y(t,e){t!==null&&Wa(t,e)}var py=er|po;class vy{parent;is_pending=!1;transform_error;#n;#l=null;#e;#s;#i;#r=null;#t=null;#o=null;#a=null;local_pending_count=0;#k=!1;#u=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,n,s,i){this.#n=e,this.#e=n,this.#s=r=>{var o=Ge;o.b=this,o.f|=_f,s(r)},this.parent=Ge.b,this.transform_error=i??this.parent?.transform_error??(r=>r),this.#i=Bc(()=>{this.#v()},py)}#y(){try{this.#r=qs(()=>this.#s(this.#n))}catch(e){this.error(e)}}#d(e){const n=this.#e.failed,{reset:s,invoke_onerror:i}=this.#p(e);Pc(i),n&&(this.#o=qs(()=>{n(this.#n,()=>e,()=>s)}))}#p(e){var n=!1,s=!1;const i=()=>{if(!this.#h()){if(n){Km();return}n=!0,s&&ng(),this.#o!==null&&ir(this.#o,()=>{this.#o=null}),this.#_(()=>{this.#v()})}};return{reset:i,invoke_onerror:()=>{if(!this.#h())try{s=!0,this.#e.onerror?.(e,i),s=!1}catch(o){$a(o,this.#i&&this.#i.parent)}}}}#h(){return(this.#i.f&(xt|sa))!==0}#w(){this.#e.pending}#v(){try{this.local_pending_count=0,this.#r=qs(()=>{this.#s(this.#n)});const s=nr?this.#e.pending:void 0;var e=rs.ensure(),n;s&&this.is_ready(e)}catch(s){this.error(s)}}defer_effect(e){this.#u.push(e)}#_(e){var n=Ge,s=Be,i=ut;si(this.#i),os(this.#i),ia(this.#i.ctx);try{return rs.ensure().with_view(e)}finally{si(n),os(s),ia(i)}}is_ready(e){return e.is_boundary_ready(this.#r)}reveal(){if(this.is_pending=!1,this.#t&&ir(this.#t,()=>{this.#t=null}),this.#a)try{Wa(this.#n,this.#a),this.#a=null}finally{}}queue_effects(e){for(const n of this.#u)en(n,lt),e.push(n);this.#u.length=0}update_effect_pending(e){}error(e){throw e}#b(e){}}function k(t,e){var n=e==null?"":typeof e=="object"?`${e}`:e;n!==(t[Gl]??=Wf(t))&&(t[Gl]=n,Mg(t,`${n}`))}function _y(t,e){return my(t,e)}function my(t,e){try{return gy(t,e)}finally{}}function gy(t,{target:e,anchor:n,props:s={},events:i,context:r,intro:o=!0,transformError:a,renderer:c}){var u=void 0,d=jg(()=>{var f=n??Ss(e,sr());new vy(f,{pending:()=>{}},g=>{En({});var b=ut;r&&(b.c=r),i&&(s.$$events=i),u=t(g,s)||Af(),In()},a);var v=c?null:uy(e);return()=>{if(v?.(),f!==n){var g=Uf(f);g&&xg(g,f)}}});return yy.set(u,d),u}let yy=new WeakMap;class wy{anchor;#n=new Map;#l=new Map;#e=new Map;#s=new Set;#i=!0;#r=null;#t=null;constructor(e,n=!0){this.anchor=e,this.#i=n,this.#r=Nf}#o(e,n){if(this.#n.has(n)){if(e&&n.is_skipped(e)){en(e,lt),this.#a(n);return}try{var s=this.#n.get(n),i=this.#l.get(s);if(i)Gs(i),this.#s.delete(s);else{var r=this.#e.get(s);r&&(this.#l.set(s,r.effect),this.#e.delete(s),Bf(Fc(r.fragment)),Wa(this.anchor,r.fragment),i=r.effect,i.f&=~Ct,Gs(i))}this.#a(n);for(const[o,a]of this.#l){if(o===s||this.#s.has(o))continue;const c=()=>{if(Array.from(this.#n.values()).includes(o)){var d=Qr();Jf(a,d),a.f|=Ct,Gs(a),Ss(d,sr()),this.#e.set(o,{effect:a,fragment:d})}else Vn(a);this.#s.delete(o),this.#l.delete(o)};this.#i||!i?(this.#s.add(o),ir(a,c,!1)):c()}}finally{}}}#a=e=>{for(const s of this.#n.keys())(s===e||!s.linked)&&this.#n.delete(s);const n=Array.from(this.#n.values());for(const[s,i]of this.#e)n.includes(s)||(Vn(i.effect),this.#e.delete(s))};ensure(e,n){var s=nt,i=Of();if(n&&!this.#l.has(e)&&!this.#e.has(e))if(i){var r=Qr(),o=sr();Ss(r,o);var a=qs(()=>n(o));a.f|=Ct,s.unskip_new_effect(a),this.#e.set(e,{effect:a,fragment:r})}else this.#l.set(e,qs(()=>n(this.anchor)));if(this.#n.set(s,e),i||nr){for(const[u,d]of this.#l)u===e?s.unskip_effect(d):s.skip_effect(d);for(const[u,d]of this.#e)u===e?s.unskip_effect(d.effect):s.skip_effect(d.effect);this.#t??=this.#o.bind(this,Ge),s.oncommit(this.#t),s.ondiscard(this.#a)}else if(this.#o(null,s),s!==null&&s.has_skipped_branches){var c=this.#l.get(e);c!==void 0&&s.unskip_effect(c)}}}function Y(t,e,n=!1){var s=new wy(t),i=n?er:0;function r(o,a){s.ensure(o,a)}Bc(()=>{var o=!1;e((a,c=0)=>{o=!0,r(c,a)}),o||r(-1,null)},i)}function by(t){return typeof t=="object"?Ey(t):t??""}const da=/[ \t\n\r\f\v\u00a0\ufeff]+/;function Ey(t){var e=[],n=new Map;function s(o){var a=e.length;if(e.push(o),!da.test(o)){var c=n.get(o);c?c.push(a):n.set(o,[a])}}function i(){for(e.pop();e[e.length-1]==="";)e.pop()}function r(o){if(o){if(typeof o=="string"||typeof o=="number"){e.length&&s(" ");for(var a of(""+o).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])s(a)}else if(Oi(o))for(var c=0;c<o.length;c++)r(o[c]);else if(typeof o=="object")for(var u in o){var d=o[u];if(d&&u)r(u);else if(d===!1)for(var f of u.split(da)){var v=n.get(f);if(v){n.delete(f);for(var g of v)g<e.length-2?e[g]=e[g+1]="":(i(),i())}}}}}return r(t),e.join("")}function Iy(t,e){for(var n=0;(n=t.indexOf(e,n))>=0;){var s=n+e.length;if((n===0||da.test(t[n-1]))&&(s===t.length||da.test(t[s]))){if(s===t.length)return t.substring(0,n-1);t=t.substring(0,n)+t.substring(s+1)}else n=s}return t}function Sy(t,e,n){var s=t==null?"":""+t;if(e&&(s=s?s+" "+e:e),n)for(var i of Object.keys(n))n[i]?s=s?s+" "+i:i:s.length&&(s=Iy(s,i));return s===""?null:s}function gn(t,e){return e}function ky(t,e,n){for(var s=[],i=e.length,r,o=0;o<i;o++){let d=e[o];ir(d,()=>{if(r){if(r.pending.delete(d),r.done.add(d),r.pending.size===0){var f=t.outrogroups;ic(t,Ua(r.done)),f.delete(r),f.size===0&&(t.outrogroups=null)}}else s.push(d)},!1)}if(s.length===i){var a=n!==null&&t.pending.size===0;if(a){var c=n,u=Uf(c);Tg(u),Ss(u,c),t.items.clear()}ic(t,e,!a)}else{r={pending:new Set(e),done:new Set(s)};for(const d of s)r.pending.delete(d);(t.outrogroups??=new Set).add(r)}}function wp(t){var e=new Set;for(const n of t.pending.values())for(const s of n)e.add(t.items.get(s).e);return e}function ic(t,e,n=!0){for(var s=t.pending.size>0?wp(t):void 0,i=0;i<e.length;i++){var r=e[i];if(s?.has(r)){r.f|=Ct;const o=Qr();Jf(r,o),Gs(r),r!==t.effect.last&&(Fn(t,r.prev,r.next),Fn(t,t.effect.last,r),Fn(t,r,null))}else Vn(e[i],n)}}function Cy(t,e){if(t.outrogroups!==null){for(const n of t.outrogroups)if(n.pending.has(e)||n.done.has(e))return!0}return!1}var Hd=new WeakMap,Vd={};function jd(){var t=Hd.get(Vd);if(t)return t;var e=sr();return Hd.set(Vd,e),e}function He(t,e,n,s,i,r=null){var o=t,a=new Map,c=(e&yf)!==0;if(c){var u=t;o=Ss(u,sr())}var d=null,f=Si(()=>{var D=n();return Oi(D)?D:D==null?[]:Ua(D)}),v=new Map,g=0;function b(D){if((R.effect.f&xt)===0){try{if(R.pending.delete(D),g===1)return;var z=l(f);R.fallback=d,Ty(R,z,o,e,s),d!==null&&(z.length===0?(d.f&Ct)===0?Gs(d):(d.f^=Ct,Mr(d,null,o)):ir(d,()=>{d=null}))}finally{}E()}}function T(D){R.pending.delete(D),(R.effect.f&xt)===0&&E()}function E(){for(var D,z=R.effect.last;z!==null;){var I=z.prev;if((z.f&bn)!==0&&z!==d){if((z.f&Ct)===0)break;D??=wp(R),!D.has(z)&&!Cy(R,z)&&Vn(z)}z=I}}var N=Bc(()=>{for(var D=++g===1,z=l(f),I=z.length,O=new Set,se=nt,A=Of()||nr,Z=0;Z<I;Z+=1){var W=z[Z],te=s(W,Z),$=D?null:a.get(te);$?($.v&&Xl($.v,W),$.i&&Xl($.i,Z),A&&se.unskip_effect($.e)):($=Ay(a,D?o:jd(),W,te,Z,i,e,n),D||($.e.f|=Ct),A&&se.unskip_new_effect($.e),a.set(te,$)),O.add(te)}if(I===0&&r&&!d&&(D?d=qs(()=>r(o)):(d=qs(()=>r(jd())),d.f|=Ct,A&&se.unskip_new_effect(d))),A&&d!==null&&(I===0?se.unskip_effect(d):se.skip_effect(d)),I>O.size&&Gm(),!D||A){if(v.set(se,O),A){if(a.size!==O.size)for(const[G,L]of a)O.has(G)||se.skip_effect(L.e);se.oncommit(b),se.ondiscard(T)}else if(b(se),se!==null&&se.has_skipped_branches){for(const G of O){var ee=a.get(G);ee!==void 0&&se.unskip_effect(ee.e)}I===0&&d!==null&&se.unskip_effect(d)}}l(f)}),R={effect:N,flags:e,items:a,pending:v,outrogroups:null,fallback:d}}function kr(t){for(;t!==null&&(t.f&bn)===0;)t=t.next;return t}function Ty(t,e,n,s,i){var r=(s&$m)!==0,o=e.length,a=t.items,c=kr(t.effect.first),u,d=null,f,v=[],g=[],b,T,E,N;if(r)for(N=0;N<o;N+=1)b=e[N],T=i(b,N),E=a.get(T).e,(E.f&Ct)===0&&(E.nodes?.a?.measure(),(f??=new Set).add(E));for(N=0;N<o;N+=1){if(b=e[N],T=i(b,N),E=a.get(T).e,t.outrogroups!==null)for(const te of t.outrogroups)te.pending.delete(E),te.done.delete(E);if((E.f&qt)!==0&&(Gs(E),r&&(E.nodes?.a?.unfix(),(f??=new Set).delete(E))),(E.f&Ct)!==0)if(E.f^=Ct,r&&E.nodes?.a?.unfix(),E===c)Mr(E,null,n),Gs(E);else{var R=d?d.next:c;E===t.effect.last&&(t.effect.last=E.prev),E.prev&&(E.prev.next=E.next),E.next&&(E.next.prev=E.prev),Fn(t,d,E),Fn(t,E,R),Mr(E,R,n),Gs(E),d=E,v=[],g=[],c=kr(d.next);continue}if(E!==c){if(u!==void 0&&u.has(E)){if(v.length<g.length){var D=g[0],z;d=D.prev;var I=v[0],O=v[v.length-1];for(z=0;z<v.length;z+=1)Mr(v[z],D,n);for(z=0;z<g.length;z+=1)u.delete(g[z]);Fn(t,I.prev,O.next),Fn(t,d,I),Fn(t,O,D),c=D,d=O,N-=1,v=[],g=[]}else u.delete(E),Mr(E,c,n),Fn(t,E.prev,E.next),Fn(t,E,d===null?t.effect.first:d.next),Fn(t,d,E),d=E;continue}for(v=[],g=[];c!==null&&c!==E;)(u??=new Set).add(c),g.push(c),c=kr(c.next);if(c===null)continue}(E.f&Ct)===0&&v.push(E),d=E,c=kr(E.next)}if(t.outrogroups!==null){for(const te of t.outrogroups)te.pending.size===0&&(ic(t,Ua(te.done)),t.outrogroups?.delete(te));t.outrogroups.size===0&&(t.outrogroups=null)}if(c!==null||u!==void 0){var se=[];if(u!==void 0)for(E of u)(E.f&qt)===0&&se.push(E);for(;c!==null;)(c.f&(qt|Ct))===0&&c!==t.fallback&&se.push(c),c=kr(c.next);var A=se.length;if(A>0){var Z=(s&yf)!==0&&o===0?n:null;if(r){for(N=0;N<A;N+=1){var W=se[N].nodes?.a;W?.measure(),W?.capture_size()}for(N=0;N<A;N+=1)se[N].nodes?.a?.set_position();for(N=0;N<A;N+=1)se[N].nodes?.a?.set_transform()}ky(t,se,Z)}}r&&Pc(()=>{if(f!==void 0)for(E of f)E.nodes?.a?.apply()})}function Ay(t,e,n,s,i,r,o,a){var c=(o&Bm)!==0?(o&Hm)===0?Sg(n,!1,!1):Yr(n):null,u=(o&Wm)!==0?Yr(i):null;return{v:c,i:u,e:qs(()=>(r(e,c??n,u??i,a),()=>{t.delete(s)}))}}function Mr(t,e,n){if(t.nodes)for(var s=t.nodes.start,i=t.nodes.end,r=e&&(e.f&Ct)===0?e.nodes.start:n;s!==null;){var o=go(s);if(Wa(r,s),s===i)return;s=o}}function Fn(t,e,n){e===null?t.effect.first=n:e.next=n,n===null?t.effect.last=e:n.prev=e}function Ue(t,e,n,s,i,r){var o=t[ql];if(o!==n||o===void 0||Cf){var a=Sy(n,s,r);a==null?Uc(t,"class"):t.className=a,t[ql]=n}else if(r&&i!==r)for(var c in r){var u=!!r[c];(i==null||u!==!!i[c])&&Bg(t,c,u)}return r}function Ny(t,e){e?Lg(t,"selected")||Lf(t,"selected",""):Uc(t,"selected")}function Ry(t,e){var n=t.__defaultValue,s=t.multiple,i=s?n??[]:null;if(!(s&&!Oi(i))){t.selectedIndex;for(var r of t.options){var o=Yi(r);Ny(r,s?Zf(i,o):Mf(o,n))}}}function qc(t,e,n=!1){if(t.multiple){if(e==null)return;if(!Oi(e))return zm();for(var s of t.options)s.selected=Zf(e,Yi(s));return}for(s of t.options){var i=Yi(s);if(Mf(i,e)){t.size>1&&!s.selected?t.selectedIndex=s.index:s.selected=!0;return}}(!n||e!==void 0)&&(t.selectedIndex=-1)}function Qo(t){var e=new MutationObserver(n=>{n.every(xy)||("__defaultValue"in t&&Ry(t),"__value"in t&&qc(t,t.__value))});e.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),jf(()=>{e.disconnect()})}function bl(t,e,n=e){var s=new WeakSet,i=!0;$c(t,"change",r=>{var o=r?"[selected]":":checked",a;if(t.multiple)a=[].map.call(t.querySelectorAll(o),Yi);else{var c=t.querySelector(o)??t.querySelector("option:not([disabled])");a=c&&Yi(c)}n(a),t.__value=a,nt!==null&&s.add(nt)}),zg(()=>{var r=e();if(t===document.activeElement&&s.has(Mt)){if(t.multiple&&Oi(r))for(let a=0;a<r.length;a++)r[a];return}if(qc(t,r,i),i&&r===void 0){var o=t.querySelector(":checked");o!==null&&(r=Yi(o),n(r))}t.__value=r,i=!1})}function Yi(t){return"__value"in t?t.__value:t.value}function xy(t){if(t.target.closest("selectedcontent")!==null)return!0;if(t.type==="childList"){var e=[...t.addedNodes,...t.removedNodes];return e.length>0&&e.every(n=>n.nodeName==="SELECTEDCONTENT")}return!1}const My=Symbol("is custom element"),Py=Symbol("is html");function ha(t,e){var n=Gc(t);n.value===(n.value=e??void 0)||typeof e=="string"&&t.value===e||Pg(t,e)}function Ws(t,e){var n=Gc(t);n.checked!==(n.checked=e??void 0)&&Dg(t,e)}function Tn(t,e,n,s){var i=Gc(t),r=i[e];r!==(i[e]=n)&&(n==null?Uc(t,e):typeof n!="string"&&Dy(t).has(e)?t[e]=n:Lf(t,e,n))}function Gc(t){return t[gf]??={[My]:Ff(t).includes("-"),[Py]:t.namespaceURI===Vm}}var zd=new Map;function Dy(t){var e=Og(t,"is"),n=e||Ff(t),s=zd.get(n);if(s)return s;s=new Set,(!customElements||!(e||n.includes("-"))||customElements.get(e||n.toLowerCase()))&&zd.set(n,s);for(var i,r=t,o=Element.prototype;o!==r;){i=vf(r);for(var a in i)i[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&s.add(a);r=Mc(r)}return s}function Je(t,e,n=e){var s=new WeakSet;$c(t,"input",async i=>{var r=i?t.defaultValue:t.value;if(r=Il(t)?Sl(r):r,n(r),nt!==null&&s.add(nt),await sy(),r!==(r=e())){var o=t.selectionStart,a=t.selectionEnd,c=t.value.length;if(t.value=r??"",a!==null){var u=t.value.length;o===a&&a===c&&u>c?(t.selectionStart=u,t.selectionEnd=u):(t.selectionStart=o,t.selectionEnd=Math.min(a,u))}}}),fr(e)==null&&t.value&&(n(Il(t)?Sl(t.value):t.value),nt!==null&&s.add(nt)),Kf(()=>{var i=e();t===document.activeElement&&s.has(Mt)||Il(t)&&i===Sl(t.value)||t.type==="date"&&!i&&!t.value||i!==t.value&&(t.value=i??"")})}function El(t,e,n=e){$c(t,"change",s=>{var i=s?t.defaultChecked:t.checked;n(i)}),fr(e)==null&&n(t.checked),Kf(()=>{var s=e();t.checked=!!s})}function Il(t){var e=t.type;return e==="number"||e==="range"}function Sl(t){return t===""?null:+t}function Yc(t=!1){const e=ut,n=e.l.u;if(!n)return;let s=()=>oy(e.s);if(t){let i=0,r={};const o=Ba(()=>{let a=!1;const c=e.s;for(const u in c)c[u]!==r[u]&&(r[u]=c[u],a=!0);return a&&i++,i});s=()=>l(o)}n.b.length&&Vg(()=>{Kd(e,s),zl(n.b)}),ni(()=>{const i=fr(()=>n.m.map(Pm));return()=>{for(const r of i)typeof r=="function"&&r()}}),n.a.length&&ni(()=>{Kd(e,s),zl(n.a)})}function Kd(t,e){if(t.l.s)for(const n of t.l.s)l(n);e()}function Oy(t){var e=Yr(0);return function(){return arguments.length===1?(w(e,l(e)+1),arguments[0]):(l(e),t())}}function Ly(t,e,n,s){var i=s,r=!0,o=()=>(r&&(r=!1,i=s),i),a;a=t[e],a===void 0&&s!==void 0&&(a=o());var c;return c=()=>{var u=t[e];return u===void 0?o():(r=!0,u)},c}function bp(t){ut===null&&Sf(),vo&&ut.l!==null?Fy(ut).m.push(t):ni(()=>{const e=fr(t);if(typeof e=="function")return e})}function Ep(t){ut===null&&Sf(),bp(()=>()=>fr(t))}function Fy(t){var e=t.l;return e.u??={a:[],b:[],m:[]}}kg();const Uy="5";typeof window<"u"&&((globalThis.__svelte??={}).v??=new Set).add(Uy);ig();const By=()=>{};var qd={};/**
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
 */const Ip={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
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
 */const q=function(t,e){if(!t)throw pr(e)},pr=function(t){return new Error("Firebase Database ("+Ip.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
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
 */const Sp=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Wy=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],c=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Qc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,c=i+2<t.length,u=c?t[i+2]:0,d=r>>2,f=(r&3)<<4|a>>4;let v=(a&15)<<2|u>>6,g=u&63;c||(g=64,o||(v=64)),s.push(n[d],n[f],n[v],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Sp(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Wy(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const u=i<t.length?n[t.charAt(i)]:64;++i;const f=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||u==null||f==null)throw new $y;const v=r<<2|a>>4;if(s.push(v),u!==64){const g=a<<4&240|u>>2;if(s.push(g),f!==64){const b=u<<6&192|f;s.push(b)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class $y extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const kp=function(t){const e=Sp(t);return Qc.encodeByteArray(e,!0)},fa=function(t){return kp(t).replace(/\./g,"")},pa=function(t){try{return Qc.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Hy(t){return Cp(void 0,t)}function Cp(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Vy(n)||(t[n]=Cp(t[n],e[n]));return t}function Vy(t){return t!=="__proto__"}/**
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
 */function jy(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const zy=()=>jy().__FIREBASE_DEFAULTS__,Ky=()=>{if(typeof process>"u"||typeof qd>"u")return;const t=qd.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},qy=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&pa(t[1]);return e&&JSON.parse(e)},Jc=()=>{try{return By()||zy()||Ky()||qy()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Tp=t=>{var e,n;return(n=(e=Jc())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Gy=t=>{const e=Tp(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Ap=()=>{var t;return(t=Jc())===null||t===void 0?void 0:t.config},Np=t=>{var e;return(e=Jc())===null||e===void 0?void 0:e[`_${t}`]};/**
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
 */class yo{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function vr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Rp(t){return(await fetch(t,{credentials:"include"})).ok}/**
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
 */function Yy(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t);return[fa(JSON.stringify(n)),fa(JSON.stringify(o)),""].join(".")}const Br={};function Qy(){const t={prod:[],emulator:[]};for(const e of Object.keys(Br))Br[e]?t.emulator.push(e):t.prod.push(e);return t}function Jy(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Gd=!1;function xp(t,e){if(typeof window>"u"||typeof document>"u"||!vr(window.location.host)||Br[t]===e||Br[t]||Gd)return;Br[t]=e;function n(v){return`__firebase__banner__${v}`}const s="__firebase__banner",r=Qy().prod.length>0;function o(){const v=document.getElementById(s);v&&v.remove()}function a(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function c(v,g){v.setAttribute("width","24"),v.setAttribute("id",g),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function u(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Gd=!0,o()},v}function d(v,g){v.setAttribute("id",g),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function f(){const v=Jy(s),g=n("text"),b=document.getElementById(g)||document.createElement("span"),T=n("learnmore"),E=document.getElementById(T)||document.createElement("a"),N=n("preprendIcon"),R=document.getElementById(N)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const D=v.element;a(D),d(E,T);const z=u();c(R,N),D.append(R,b,E,z),document.body.appendChild(D)}r?(b.innerText="Preview backend disconnected.",R.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(R.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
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
 */function sn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Xc(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(sn())}function Xy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Zy(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Mp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ew(){const t=sn();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function tw(){return Ip.NODE_ADMIN===!0}function nw(){try{return typeof indexedDB=="object"}catch{return!1}}function sw(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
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
 */const iw="FirebaseError";class li extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=iw,Object.setPrototypeOf(this,li.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,wo.prototype.create)}}class wo{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?rw(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new li(i,a,s)}}function rw(t,e){return t.replace(ow,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const ow=/\{\$([^}]+)}/g;/**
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
 */function eo(t){return JSON.parse(t)}function Rt(t){return JSON.stringify(t)}/**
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
 */const Pp=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=eo(pa(r[0])||""),n=eo(pa(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},aw=function(t){const e=Pp(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},lw=function(t){const e=Pp(t).claims;return typeof e=="object"&&e.admin===!0};/**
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
 */function cs(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function or(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function rc(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function va(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function Ti(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(Yd(r)&&Yd(o)){if(!Ti(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Yd(t){return t!==null&&typeof t=="object"}/**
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
 */function _r(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Pr(t){const e={};return t.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function Dr(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}/**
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
 */class cw{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let f=0;f<16;f++)s[f]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let f=0;f<16;f++)s[f]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let f=16;f<80;f++){const v=s[f-3]^s[f-8]^s[f-14]^s[f-16];s[f]=(v<<1|v>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],c=this.chain_[4],u,d;for(let f=0;f<80;f++){f<40?f<20?(u=a^r&(o^a),d=1518500249):(u=r^o^a,d=1859775393):f<60?(u=r&o|a&(r|o),d=2400959708):(u=r^o^a,d=3395469782);const v=(i<<5|i>>>27)+u+c+d+s[f]&4294967295;c=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=v}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+c&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function uw(t,e){const n=new dw(t,e);return n.subscribe.bind(n)}class dw{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");hw(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=kl),i.error===void 0&&(i.error=kl),i.complete===void 0&&(i.complete=kl);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function hw(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function kl(){}function ja(t,e){return`${t} failed: ${e} argument `}/**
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
 */const fw=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,q(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},za=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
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
 */function Gt(t){return t&&t._delegate?t._delegate:t}class Ai{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const vi="[DEFAULT]";/**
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
 */class pw{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new yo;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e?.identifier),i=(n=e?.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(_w(e))try{this.getOrInitializeService({instanceIdentifier:vi})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=vi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=vi){return this.instances.has(e)}getOptions(e=vi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const o=this.instances.get(i);return o&&e(o,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:vw(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=vi){return this.component?this.component.multipleInstances?e:vi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function vw(t){return t===vi?void 0:t}function _w(t){return t.instantiationMode==="EAGER"}/**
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
 */class mw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new pw(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Ke;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ke||(Ke={}));const gw={debug:Ke.DEBUG,verbose:Ke.VERBOSE,info:Ke.INFO,warn:Ke.WARN,error:Ke.ERROR,silent:Ke.SILENT},yw=Ke.INFO,ww={[Ke.DEBUG]:"log",[Ke.VERBOSE]:"log",[Ke.INFO]:"info",[Ke.WARN]:"warn",[Ke.ERROR]:"error"},bw=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=ww[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Zc{constructor(e){this.name=e,this._logLevel=yw,this._logHandler=bw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ke))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?gw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ke.DEBUG,...e),this._logHandler(this,Ke.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ke.VERBOSE,...e),this._logHandler(this,Ke.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ke.INFO,...e),this._logHandler(this,Ke.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ke.WARN,...e),this._logHandler(this,Ke.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ke.ERROR,...e),this._logHandler(this,Ke.ERROR,...e)}}const Ew=(t,e)=>e.some(n=>t instanceof n);let Qd,Jd;function Iw(){return Qd||(Qd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Sw(){return Jd||(Jd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Dp=new WeakMap,oc=new WeakMap,Op=new WeakMap,Cl=new WeakMap,eu=new WeakMap;function kw(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Ys(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Dp.set(n,t)}).catch(()=>{}),eu.set(e,t),e}function Cw(t){if(oc.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});oc.set(t,e)}let ac={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return oc.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Op.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Ys(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Tw(t){ac=t(ac)}function Aw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Tl(this),e,...n);return Op.set(s,e.sort?e.sort():[e]),Ys(s)}:Sw().includes(t)?function(...e){return t.apply(Tl(this),e),Ys(Dp.get(this))}:function(...e){return Ys(t.apply(Tl(this),e))}}function Nw(t){return typeof t=="function"?Aw(t):(t instanceof IDBTransaction&&Cw(t),Ew(t,Iw())?new Proxy(t,ac):t)}function Ys(t){if(t instanceof IDBRequest)return kw(t);if(Cl.has(t))return Cl.get(t);const e=Nw(t);return e!==t&&(Cl.set(t,e),eu.set(e,t)),e}const Tl=t=>eu.get(t);function Rw(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Ys(o);return s&&o.addEventListener("upgradeneeded",c=>{s(Ys(o.result),c.oldVersion,c.newVersion,Ys(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{r&&c.addEventListener("close",()=>r()),i&&c.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}const xw=["get","getKey","getAll","getAllKeys","count"],Mw=["put","add","delete","clear"],Al=new Map;function Xd(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Al.get(e))return Al.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Mw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||xw.includes(n)))return;const r=async function(o,...a){const c=this.transaction(o,i?"readwrite":"readonly");let u=c.store;return s&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&c.done]))[0]};return Al.set(e,r),r}Tw(t=>({...t,get:(e,n,s)=>Xd(e,n)||t.get(e,n,s),has:(e,n)=>!!Xd(e,n)||t.has(e,n)}));/**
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
 */class Pw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Dw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Dw(t){const e=t.getComponent();return e?.type==="VERSION"}const lc="@firebase/app",Zd="0.13.2";/**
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
 */const ks=new Zc("@firebase/app"),Ow="@firebase/app-compat",Lw="@firebase/analytics-compat",Fw="@firebase/analytics",Uw="@firebase/app-check-compat",Bw="@firebase/app-check",Ww="@firebase/auth",$w="@firebase/auth-compat",Hw="@firebase/database",Vw="@firebase/data-connect",jw="@firebase/database-compat",zw="@firebase/functions",Kw="@firebase/functions-compat",qw="@firebase/installations",Gw="@firebase/installations-compat",Yw="@firebase/messaging",Qw="@firebase/messaging-compat",Jw="@firebase/performance",Xw="@firebase/performance-compat",Zw="@firebase/remote-config",eb="@firebase/remote-config-compat",tb="@firebase/storage",nb="@firebase/storage-compat",sb="@firebase/firestore",ib="@firebase/ai",rb="@firebase/firestore-compat",ob="firebase",ab="11.10.0";/**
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
 */const cc="[DEFAULT]",lb={[lc]:"fire-core",[Ow]:"fire-core-compat",[Fw]:"fire-analytics",[Lw]:"fire-analytics-compat",[Bw]:"fire-app-check",[Uw]:"fire-app-check-compat",[Ww]:"fire-auth",[$w]:"fire-auth-compat",[Hw]:"fire-rtdb",[Vw]:"fire-data-connect",[jw]:"fire-rtdb-compat",[zw]:"fire-fn",[Kw]:"fire-fn-compat",[qw]:"fire-iid",[Gw]:"fire-iid-compat",[Yw]:"fire-fcm",[Qw]:"fire-fcm-compat",[Jw]:"fire-perf",[Xw]:"fire-perf-compat",[Zw]:"fire-rc",[eb]:"fire-rc-compat",[tb]:"fire-gcs",[nb]:"fire-gcs-compat",[sb]:"fire-fst",[rb]:"fire-fst-compat",[ib]:"fire-vertex","fire-js":"fire-js",[ob]:"fire-js-all"};/**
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
 */const _a=new Map,cb=new Map,uc=new Map;function eh(t,e){try{t.container.addComponent(e)}catch(n){ks.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function ar(t){const e=t.name;if(uc.has(e))return ks.debug(`There were multiple attempts to register component ${e}.`),!1;uc.set(e,t);for(const n of _a.values())eh(n,t);for(const n of cb.values())eh(n,t);return!0}function tu(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function An(t){return t==null?!1:t.settings!==void 0}/**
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
 */const ub={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Qs=new wo("app","Firebase",ub);/**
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
 */class db{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Ai("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Qs.create("app-deleted",{appName:this._name})}}/**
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
 */const mr=ab;function Lp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:cc,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw Qs.create("bad-app-name",{appName:String(i)});if(n||(n=Ap()),!n)throw Qs.create("no-options");const r=_a.get(i);if(r){if(Ti(n,r.options)&&Ti(s,r.config))return r;throw Qs.create("duplicate-app",{appName:i})}const o=new mw(i);for(const c of uc.values())o.addComponent(c);const a=new db(n,s,o);return _a.set(i,a),a}function Fp(t=cc){const e=_a.get(t);if(!e&&t===cc&&Ap())return Lp();if(!e)throw Qs.create("no-app",{appName:t});return e}function Js(t,e,n){var s;let i=(s=lb[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${i}" with version "${e}":`];r&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ks.warn(a.join(" "));return}ar(new Ai(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const hb="firebase-heartbeat-database",fb=1,to="firebase-heartbeat-store";let Nl=null;function Up(){return Nl||(Nl=Rw(hb,fb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(to)}catch(n){console.warn(n)}}}}).catch(t=>{throw Qs.create("idb-open",{originalErrorMessage:t.message})})),Nl}async function pb(t){try{const n=(await Up()).transaction(to),s=await n.objectStore(to).get(Bp(t));return await n.done,s}catch(e){if(e instanceof li)ks.warn(e.message);else{const n=Qs.create("idb-get",{originalErrorMessage:e?.message});ks.warn(n.message)}}}async function th(t,e){try{const s=(await Up()).transaction(to,"readwrite");await s.objectStore(to).put(e,Bp(t)),await s.done}catch(n){if(n instanceof li)ks.warn(n.message);else{const s=Qs.create("idb-set",{originalErrorMessage:n?.message});ks.warn(s.message)}}}function Bp(t){return`${t.name}!${t.options.appId}`}/**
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
 */const vb=1024,_b=30;class mb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new yb(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=nh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>_b){const o=wb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){ks.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=nh(),{heartbeatsToSend:s,unsentEntries:i}=gb(this._heartbeatsCache.heartbeats),r=fa(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return ks.warn(n),""}}}function nh(){return new Date().toISOString().substring(0,10)}function gb(t,e=vb){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),sh(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),sh(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class yb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return nw()?sw().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await pb(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return th(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return th(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function sh(t){return fa(JSON.stringify({version:2,heartbeats:t})).length}function wb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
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
 */function bb(t){ar(new Ai("platform-logger",e=>new Pw(e),"PRIVATE")),ar(new Ai("heartbeat",e=>new mb(e),"PRIVATE")),Js(lc,Zd,t),Js(lc,Zd,"esm2017"),Js("fire-js","")}bb("");function nu(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(t);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(t,s[i])&&(n[s[i]]=t[s[i]]);return n}function Wp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Eb=Wp,$p=new wo("auth","Firebase",Wp());/**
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
 */const ma=new Zc("@firebase/auth");function Ib(t,...e){ma.logLevel<=Ke.WARN&&ma.warn(`Auth (${mr}): ${t}`,...e)}function Jo(t,...e){ma.logLevel<=Ke.ERROR&&ma.error(`Auth (${mr}): ${t}`,...e)}/**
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
 */function jn(t,...e){throw su(t,...e)}function ns(t,...e){return su(t,...e)}function Hp(t,e,n){const s=Object.assign(Object.assign({},Eb()),{[e]:n});return new wo("auth","Firebase",s).create(e,{appName:t.name})}function Es(t){return Hp(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function su(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return $p.create(t,...e)}function pe(t,e,...n){if(!t)throw su(e,...n)}function ys(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Jo(e),new Error(e)}function Cs(t,e){t||ys(e)}/**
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
 */function dc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function Sb(){return ih()==="http:"||ih()==="https:"}function ih(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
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
 */function kb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sb()||Zy()||"connection"in navigator)?navigator.onLine:!0}function Cb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class bo{constructor(e,n){this.shortDelay=e,this.longDelay=n,Cs(n>e,"Short delay should be less than long delay!"),this.isMobile=Xc()||Mp()}get(){return kb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function iu(t,e){Cs(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class Vp{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ys("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ys("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ys("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Tb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Ab=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Nb=new bo(3e4,6e4);function ci(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function ui(t,e,n,s,i={}){return jp(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=_r(Object.assign({key:t.config.apiKey},o)).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const u=Object.assign({method:e,headers:c},r);return Xy()||(u.referrerPolicy="no-referrer"),t.emulatorConfig&&vr(t.emulatorConfig.host)&&(u.credentials="include"),Vp.fetch()(await zp(t,t.config.apiHost,n,a),u)})}async function jp(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},Tb),e);try{const i=new xb(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Uo(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[c,u]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Uo(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Uo(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Uo(t,"user-disabled",o);const d=s[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Hp(t,d,u);jn(t,d)}}catch(i){if(i instanceof li)throw i;jn(t,"network-request-failed",{message:String(i)})}}async function Eo(t,e,n,s,i={}){const r=await ui(t,e,n,s,i);return"mfaPendingCredential"in r&&jn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function zp(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?iu(t.config,i):`${t.config.apiScheme}://${i}`;return Ab.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}function Rb(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class xb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(ns(this.auth,"network-request-failed")),Nb.get())})}}function Uo(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=ns(t,e,s);return i.customData._tokenResponse=n,i}function rh(t){return t!==void 0&&t.enterprise!==void 0}class Mb{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return Rb(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Pb(t,e){return ui(t,"GET","/v2/recaptchaConfig",ci(t,e))}/**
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
 */async function Db(t,e){return ui(t,"POST","/v1/accounts:delete",e)}async function ga(t,e){return ui(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Wr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ob(t,e=!1){const n=Gt(t),s=await n.getIdToken(e),i=ru(s);pe(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r?.sign_in_provider;return{claims:i,token:s,authTime:Wr(Rl(i.auth_time)),issuedAtTime:Wr(Rl(i.iat)),expirationTime:Wr(Rl(i.exp)),signInProvider:o||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Rl(t){return Number(t)*1e3}function ru(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Jo("JWT malformed, contained fewer than 3 sections"),null;try{const i=pa(n);return i?JSON.parse(i):(Jo("Failed to decode base64 JWT payload"),null)}catch(i){return Jo("Caught error parsing JWT payload as JSON",i?.toString()),null}}function oh(t){const e=ru(t);return pe(e,"internal-error"),pe(typeof e.exp<"u","internal-error"),pe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function no(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof li&&Lb(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Lb({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class Fb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class hc{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Wr(this.lastLoginAt),this.creationTime=Wr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ya(t){var e;const n=t.auth,s=await t.getIdToken(),i=await no(t,ga(n,{idToken:s}));pe(i?.users.length,n,"internal-error");const r=i.users[0];t._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?Kp(r.providerUserInfo):[],a=Bb(t.providerData,o),c=t.isAnonymous,u=!(t.email&&r.passwordHash)&&!a?.length,d=c?u:!1,f={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new hc(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(t,f)}async function Ub(t){const e=Gt(t);await ya(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Bb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Kp(t){return t.map(e=>{var{providerId:n}=e,s=nu(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function Wb(t,e){const n=await jp(t,{},async()=>{const s=_r({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await zp(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:s};return t.emulatorConfig&&vr(t.emulatorConfig.host)&&(c.credentials="include"),Vp.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function $b(t,e){return ui(t,"POST","/v2/accounts:revokeToken",ci(t,e))}/**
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
 */class Qi{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){pe(e.idToken,"internal-error"),pe(typeof e.idToken<"u","internal-error"),pe(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):oh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){pe(e.length!==0,"internal-error");const n=oh(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(pe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Wb(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Qi;return s&&(pe(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(pe(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(pe(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Qi,this.toJSON())}_performRefresh(){return ys("not implemented")}}/**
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
 */function Os(t,e){pe(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Bn{constructor(e){var{uid:n,auth:s,stsTokenManager:i}=e,r=nu(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Fb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new hc(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await no(this,this.stsTokenManager.getToken(this.auth,e));return pe(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Ob(this,e)}reload(){return Ub(this)}_assign(e){this!==e&&(pe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Bn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){pe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await ya(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(An(this.auth.app))return Promise.reject(Es(this.auth));const e=await this.getIdToken();return await no(this,Db(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,i,r,o,a,c,u,d;const f=(s=n.displayName)!==null&&s!==void 0?s:void 0,v=(i=n.email)!==null&&i!==void 0?i:void 0,g=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,b=(o=n.photoURL)!==null&&o!==void 0?o:void 0,T=(a=n.tenantId)!==null&&a!==void 0?a:void 0,E=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,N=(u=n.createdAt)!==null&&u!==void 0?u:void 0,R=(d=n.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:D,emailVerified:z,isAnonymous:I,providerData:O,stsTokenManager:se}=n;pe(D&&se,e,"internal-error");const A=Qi.fromJSON(this.name,se);pe(typeof D=="string",e,"internal-error"),Os(f,e.name),Os(v,e.name),pe(typeof z=="boolean",e,"internal-error"),pe(typeof I=="boolean",e,"internal-error"),Os(g,e.name),Os(b,e.name),Os(T,e.name),Os(E,e.name),Os(N,e.name),Os(R,e.name);const Z=new Bn({uid:D,auth:e,email:v,emailVerified:z,displayName:f,isAnonymous:I,photoURL:b,phoneNumber:g,tenantId:T,stsTokenManager:A,createdAt:N,lastLoginAt:R});return O&&Array.isArray(O)&&(Z.providerData=O.map(W=>Object.assign({},W))),E&&(Z._redirectEventId=E),Z}static async _fromIdTokenResponse(e,n,s=!1){const i=new Qi;i.updateFromServerResponse(n);const r=new Bn({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await ya(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];pe(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Kp(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!r?.length,a=new Qi;a.updateFromIdToken(s);const c=new Bn({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new hc(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(c,u),c}}/**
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
 */const ah=new Map;function ws(t){Cs(t instanceof Function,"Expected a class definition");let e=ah.get(t);return e?(Cs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,ah.set(t,e),e)}/**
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
 */class qp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}qp.type="NONE";const lh=qp;/**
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
 */function Xo(t,e,n){return`firebase:${t}:${e}:${n}`}class Ji{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=Xo(this.userKey,i.apiKey,r),this.fullPersistenceKey=Xo("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await ga(this.auth,{idToken:e}).catch(()=>{});return n?Bn._fromGetAccountInfoResponse(this.auth,n,e):null}return Bn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Ji(ws(lh),e,s);const i=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let r=i[0]||ws(lh);const o=Xo(s,e.config.apiKey,e.name);let a=null;for(const u of n)try{const d=await u._get(o);if(d){let f;if(typeof d=="string"){const v=await ga(e,{idToken:d}).catch(()=>{});if(!v)break;f=await Bn._fromGetAccountInfoResponse(e,v,d)}else f=Bn._fromJSON(e,d);u!==r&&(a=f),r=u;break}}catch{}const c=i.filter(u=>u._shouldAllowMigration);return!r._shouldAllowMigration||!c.length?new Ji(r,e,s):(r=c[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async u=>{if(u!==r)try{await u._remove(o)}catch{}})),new Ji(r,e,s))}}/**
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
 */function ch(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Jp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Gp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Zp(e))return"Blackberry";if(ev(e))return"Webos";if(Yp(e))return"Safari";if((e.includes("chrome/")||Qp(e))&&!e.includes("edge/"))return"Chrome";if(Xp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if(s?.length===2)return s[1]}return"Other"}function Gp(t=sn()){return/firefox\//i.test(t)}function Yp(t=sn()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Qp(t=sn()){return/crios\//i.test(t)}function Jp(t=sn()){return/iemobile/i.test(t)}function Xp(t=sn()){return/android/i.test(t)}function Zp(t=sn()){return/blackberry/i.test(t)}function ev(t=sn()){return/webos/i.test(t)}function ou(t=sn()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Hb(t=sn()){var e;return ou(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Vb(){return ew()&&document.documentMode===10}function tv(t=sn()){return ou(t)||Xp(t)||ev(t)||Zp(t)||/windows phone/i.test(t)||Jp(t)}/**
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
 */function nv(t,e=[]){let n;switch(t){case"Browser":n=ch(sn());break;case"Worker":n=`${ch(sn())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${mr}/${s}`}/**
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
 */class jb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const c=e(r);o(c)}catch(c){a(c)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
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
 */async function zb(t,e={}){return ui(t,"GET","/v2/passwordPolicy",ci(t,e))}/**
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
 */const Kb=6;class qb{constructor(e){var n,s,i,r;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:Kb,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,i,r,o,a;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(s=c.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(r=c.containsUppercaseLetter)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(o=c.containsNumericCharacter)!==null&&o!==void 0?o:!0),c.isValid&&(c.isValid=(a=c.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),c}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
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
 */class Gb{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new uh(this),this.idTokenSubscription=new uh(this),this.beforeStateQueue=new jb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=$p,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=ws(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Ji.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await ga(this,{idToken:e}),s=await Bn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(An(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=i?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&c?.user&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return pe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await ya(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Cb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(An(this.app))return Promise.reject(Es(this));const n=e?Gt(e):null;return n&&pe(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&pe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return An(this.app)?Promise.reject(Es(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return An(this.app)?Promise.reject(Es(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ws(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await zb(this),n=new qb(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new wo("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await $b(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&ws(e)||this._popupRedirectResolver;pe(n,this,"argument-error"),this.redirectPersistenceManager=await Ji.create(this,[ws(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(pe(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,s,i);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return pe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=nv(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;if(An(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n?.error&&Ib(`Error while retrieving App Check token: ${n.error}`),n?.token}}function Li(t){return Gt(t)}class uh{constructor(e){this.auth=e,this.observer=null,this.addObserver=uw(n=>this.observer=n)}get next(){return pe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Ka={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Yb(t){Ka=t}function sv(t){return Ka.loadJS(t)}function Qb(){return Ka.recaptchaEnterpriseScript}function Jb(){return Ka.gapiScript}function Xb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class Zb{constructor(){this.enterprise=new eE}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class eE{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const tE="recaptcha-enterprise",iv="NO_RECAPTCHA";class nE{constructor(e){this.type=tE,this.auth=Li(e)}async verify(e="verify",n=!1){async function s(r){if(!n){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(o,a)=>{Pb(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const u=new Mb(c);return r.tenantId==null?r._agentRecaptchaConfig=u:r._tenantRecaptchaConfigs[r.tenantId]=u,o(u.siteKey)}}).catch(c=>{a(c)})})}function i(r,o,a){const c=window.grecaptcha;rh(c)?c.enterprise.ready(()=>{c.enterprise.execute(r,{action:e}).then(u=>{o(u)}).catch(()=>{o(iv)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Zb().execute("siteKey",{action:"verify"}):new Promise((r,o)=>{s(this.auth).then(a=>{if(!n&&rh(window.grecaptcha))i(a,r,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=Qb();c.length!==0&&(c+=a),sv(c).then(()=>{i(a,r,o)}).catch(u=>{o(u)})}}).catch(a=>{o(a)})})}}async function dh(t,e,n,s=!1,i=!1){const r=new nE(t);let o;if(i)o=iv;else try{o=await r.verify(n)}catch{o=await r.verify(n,!0)}const a=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,u=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return s?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function fc(t,e,n,s,i){var r;if(!((r=t._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await dh(t,e,n,n==="getOobCode");return s(t,o)}else return s(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await dh(t,e,n,n==="getOobCode");return s(t,a)}else return Promise.reject(o)})}/**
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
 */function sE(t,e){const n=tu(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(Ti(r,e??{}))return i;jn(i,"already-initialized")}return n.initialize({options:e})}function iE(t,e){const n=e?.persistence||[],s=(Array.isArray(n)?n:[n]).map(ws);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e?.popupRedirectResolver)}function rE(t,e,n){const s=Li(t);pe(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=rv(e),{host:o,port:a}=oE(e),c=a===null?"":`:${a}`,u={url:`${r}//${o}${c}/`},d=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){pe(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),pe(Ti(u,s.config.emulator)&&Ti(d,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=d,s.settings.appVerificationDisabledForTesting=!0,vr(o)?(Rp(`${r}//${o}${c}`),xp("Auth",!0)):aE()}function rv(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function oE(t){const e=rv(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:hh(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:hh(o)}}}function hh(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function aE(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class au{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ys("not implemented")}_getIdTokenResponse(e){return ys("not implemented")}_linkToIdToken(e,n){return ys("not implemented")}_getReauthenticationResolver(e){return ys("not implemented")}}async function lE(t,e){return ui(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function cE(t,e){return Eo(t,"POST","/v1/accounts:signInWithPassword",ci(t,e))}/**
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
 */async function uE(t,e){return Eo(t,"POST","/v1/accounts:signInWithEmailLink",ci(t,e))}async function dE(t,e){return Eo(t,"POST","/v1/accounts:signInWithEmailLink",ci(t,e))}/**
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
 */class so extends au{constructor(e,n,s,i=null){super("password",s),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new so(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new so(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fc(e,n,"signInWithPassword",cE);case"emailLink":return uE(e,{email:this._email,oobCode:this._password});default:jn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const s={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fc(e,s,"signUpPassword",lE);case"emailLink":return dE(e,{idToken:n,email:this._email,oobCode:this._password});default:jn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function Xi(t,e){return Eo(t,"POST","/v1/accounts:signInWithIdp",ci(t,e))}/**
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
 */const hE="http://localhost";class Ni extends au{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Ni(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):jn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=n,r=nu(n,["providerId","signInMethod"]);if(!s||!i)return null;const o=new Ni(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Xi(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Xi(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Xi(e,n)}buildRequest(){const e={requestUri:hE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=_r(n)}return e}}/**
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
 */function fE(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function pE(t){const e=Pr(Dr(t)).link,n=e?Pr(Dr(e)).deep_link_id:null,s=Pr(Dr(t)).deep_link_id;return(s?Pr(Dr(s)).link:null)||s||n||e||t}class lu{constructor(e){var n,s,i,r,o,a;const c=Pr(Dr(e)),u=(n=c.apiKey)!==null&&n!==void 0?n:null,d=(s=c.oobCode)!==null&&s!==void 0?s:null,f=fE((i=c.mode)!==null&&i!==void 0?i:null);pe(u&&d&&f,"argument-error"),this.apiKey=u,this.operation=f,this.code=d,this.continueUrl=(r=c.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(o=c.lang)!==null&&o!==void 0?o:null,this.tenantId=(a=c.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=pE(e);try{return new lu(n)}catch{return null}}}/**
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
 */class gr{constructor(){this.providerId=gr.PROVIDER_ID}static credential(e,n){return so._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=lu.parseLink(n);return pe(s,"argument-error"),so._fromEmailAndCode(e,s.code,s.tenantId)}}gr.PROVIDER_ID="password";gr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";gr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class ov{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Io extends ov{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class $s extends Io{constructor(){super("facebook.com")}static credential(e){return Ni._fromParams({providerId:$s.PROVIDER_ID,signInMethod:$s.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $s.credentialFromTaggedObject(e)}static credentialFromError(e){return $s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $s.credential(e.oauthAccessToken)}catch{return null}}}$s.FACEBOOK_SIGN_IN_METHOD="facebook.com";$s.PROVIDER_ID="facebook.com";/**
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
 */class Hs extends Io{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Ni._fromParams({providerId:Hs.PROVIDER_ID,signInMethod:Hs.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Hs.credentialFromTaggedObject(e)}static credentialFromError(e){return Hs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Hs.credential(n,s)}catch{return null}}}Hs.GOOGLE_SIGN_IN_METHOD="google.com";Hs.PROVIDER_ID="google.com";/**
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
 */class Vs extends Io{constructor(){super("github.com")}static credential(e){return Ni._fromParams({providerId:Vs.PROVIDER_ID,signInMethod:Vs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Vs.credentialFromTaggedObject(e)}static credentialFromError(e){return Vs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Vs.credential(e.oauthAccessToken)}catch{return null}}}Vs.GITHUB_SIGN_IN_METHOD="github.com";Vs.PROVIDER_ID="github.com";/**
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
 */class js extends Io{constructor(){super("twitter.com")}static credential(e,n){return Ni._fromParams({providerId:js.PROVIDER_ID,signInMethod:js.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return js.credentialFromTaggedObject(e)}static credentialFromError(e){return js.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return js.credential(n,s)}catch{return null}}}js.TWITTER_SIGN_IN_METHOD="twitter.com";js.PROVIDER_ID="twitter.com";/**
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
 */async function vE(t,e){return Eo(t,"POST","/v1/accounts:signUp",ci(t,e))}/**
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
 */class Ri{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await Bn._fromIdTokenResponse(e,s,i),o=fh(s);return new Ri({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=fh(s);return new Ri({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function fh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class wa extends li{constructor(e,n,s,i){var r;super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,wa.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new wa(e,n,s,i)}}function av(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?wa._fromErrorAndOperation(t,r,e,s):r})}async function _E(t,e,n=!1){const s=await no(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Ri._forOperation(t,"link",s)}/**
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
 */async function mE(t,e,n=!1){const{auth:s}=t;if(An(s.app))return Promise.reject(Es(s));const i="reauthenticate";try{const r=await no(t,av(s,i,e,t),n);pe(r.idToken,s,"internal-error");const o=ru(r.idToken);pe(o,s,"internal-error");const{sub:a}=o;return pe(t.uid===a,s,"user-mismatch"),Ri._forOperation(t,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&jn(s,"user-mismatch"),r}}/**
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
 */async function lv(t,e,n=!1){if(An(t.app))return Promise.reject(Es(t));const s="signIn",i=await av(t,s,e),r=await Ri._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}async function gE(t,e){return lv(Li(t),e)}/**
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
 */async function cv(t){const e=Li(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function yE(t,e,n){if(An(t.app))return Promise.reject(Es(t));const s=Li(t),o=await fc(s,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",vE).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&cv(t),c}),a=await Ri._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(a.user),a}function wE(t,e,n){return An(t.app)?Promise.reject(Es(t)):gE(Gt(t),gr.credential(e,n)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&cv(t),s})}function bE(t,e,n,s){return Gt(t).onIdTokenChanged(e,n,s)}function EE(t,e,n){return Gt(t).beforeAuthStateChanged(e,n)}function IE(t,e,n,s){return Gt(t).onAuthStateChanged(e,n,s)}function SE(t){return Gt(t).signOut()}const ba="__sak";/**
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
 */class uv{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(ba,"1"),this.storage.removeItem(ba),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const kE=1e3,CE=10;class dv extends uv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=tv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);Vb()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,CE):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},kE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}dv.type="LOCAL";const TE=dv;/**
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
 */class hv extends uv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}hv.type="SESSION";const fv=hv;/**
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
 */function AE(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class qa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new qa(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!o?.size)return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async u=>u(n.origin,r)),c=await AE(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}qa.receivers=[];/**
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
 */function cu(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class NE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,c)=>{const u=cu("",20);i.port1.start();const d=setTimeout(()=>{c(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(f){const v=f;if(v.data.eventId===u)switch(v.data.status){case"ack":clearTimeout(d),r=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(v.data.response);break;default:clearTimeout(d),clearTimeout(r),c(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function ss(){return window}function RE(t){ss().location.href=t}/**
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
 */function pv(){return typeof ss().WorkerGlobalScope<"u"&&typeof ss().importScripts=="function"}async function xE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function ME(){var t;return((t=navigator?.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function PE(){return pv()?self:null}/**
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
 */const vv="firebaseLocalStorageDb",DE=1,Ea="firebaseLocalStorage",_v="fbase_key";class So{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Ga(t,e){return t.transaction([Ea],e?"readwrite":"readonly").objectStore(Ea)}function OE(){const t=indexedDB.deleteDatabase(vv);return new So(t).toPromise()}function pc(){const t=indexedDB.open(vv,DE);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(Ea,{keyPath:_v})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(Ea)?e(s):(s.close(),await OE(),e(await pc()))})})}async function ph(t,e,n){const s=Ga(t,!0).put({[_v]:e,value:n});return new So(s).toPromise()}async function LE(t,e){const n=Ga(t,!1).get(e),s=await new So(n).toPromise();return s===void 0?null:s.value}function vh(t,e){const n=Ga(t,!0).delete(e);return new So(n).toPromise()}const FE=800,UE=3;class mv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await pc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>UE)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return pv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=qa._getInstance(PE()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await xE(),!this.activeServiceWorker)return;this.sender=new NE(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||ME()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await pc();return await ph(e,ba,"1"),await vh(e,ba),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>ph(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>LE(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>vh(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=Ga(i,!1).getAll();return new So(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),FE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}mv.type="LOCAL";const BE=mv;new bo(3e4,6e4);/**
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
 */function WE(t,e){return e?ws(e):(pe(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class uu extends au{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Xi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Xi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Xi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function $E(t){return lv(t.auth,new uu(t),t.bypassAuthState)}function HE(t){const{auth:e,user:n}=t;return pe(n,e,"internal-error"),mE(n,new uu(t),t.bypassAuthState)}async function VE(t){const{auth:e,user:n}=t;return pe(n,e,"internal-error"),_E(n,new uu(t),t.bypassAuthState)}/**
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
 */class gv{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return $E;case"linkViaPopup":case"linkViaRedirect":return VE;case"reauthViaPopup":case"reauthViaRedirect":return HE;default:jn(this.auth,"internal-error")}}resolve(e){Cs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Cs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const jE=new bo(2e3,1e4);class zi extends gv{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,zi.currentPopupAction&&zi.currentPopupAction.cancel(),zi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return pe(e,this.auth,"internal-error"),e}async onExecution(){Cs(this.filter.length===1,"Popup operations only handle one event");const e=cu();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ns(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ns(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,zi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ns(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,jE.get())};e()}}zi.currentPopupAction=null;/**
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
 */const zE="pendingRedirect",Zo=new Map;class KE extends gv{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Zo.get(this.auth._key());if(!e){try{const s=await qE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Zo.set(this.auth._key(),e)}return this.bypassAuthState||Zo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function qE(t,e){const n=QE(e),s=YE(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function GE(t,e){Zo.set(t._key(),e)}function YE(t){return ws(t._redirectPersistence)}function QE(t){return Xo(zE,t.config.apiKey,t.name)}async function JE(t,e,n=!1){if(An(t.app))return Promise.reject(Es(t));const s=Li(t),i=WE(s,e),o=await new KE(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const XE=600*1e3;class ZE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!eI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!yv(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(ns(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=XE&&this.cachedEventUids.clear(),this.cachedEventUids.has(_h(e))}saveEventToCache(e){this.cachedEventUids.add(_h(e)),this.lastProcessedEventTime=Date.now()}}function _h(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function yv({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function eI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return yv(t);default:return!1}}/**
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
 */async function tI(t,e={}){return ui(t,"GET","/v1/projects",e)}/**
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
 */const nI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,sI=/^https?/;async function iI(t){if(t.config.emulator)return;const{authorizedDomains:e}=await tI(t);for(const n of e)try{if(rI(n))return}catch{}jn(t,"unauthorized-domain")}function rI(t){const e=dc(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!sI.test(n))return!1;if(nI.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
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
 */const oI=new bo(3e4,6e4);function mh(){const t=ss().___jsl;if(t?.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function aI(t){return new Promise((e,n)=>{var s,i,r;function o(){mh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{mh(),n(ns(t,"network-request-failed"))},timeout:oI.get()})}if(!((i=(s=ss().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=ss().gapi)===null||r===void 0)&&r.load)o();else{const a=Xb("iframefcb");return ss()[a]=()=>{gapi.load?o():n(ns(t,"network-request-failed"))},sv(`${Jb()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw ea=null,e})}let ea=null;function lI(t){return ea=ea||aI(t),ea}/**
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
 */const cI=new bo(5e3,15e3),uI="__/auth/iframe",dI="emulator/auth/iframe",hI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},fI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function pI(t){const e=t.config;pe(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?iu(e,dI):`https://${t.config.authDomain}/${uI}`,s={apiKey:e.apiKey,appName:t.name,v:mr},i=fI.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${_r(s).slice(1)}`}async function vI(t){const e=await lI(t),n=ss().gapi;return pe(n,t,"internal-error"),e.open({where:document.body,url:pI(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hI,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=ns(t,"network-request-failed"),a=ss().setTimeout(()=>{r(o)},cI.get());function c(){ss().clearTimeout(a),i(s)}s.ping(c).then(c,()=>{r(o)})}))}/**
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
 */const _I={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},mI=500,gI=600,yI="_blank",wI="http://localhost";class gh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function bI(t,e,n,s=mI,i=gI){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const c=Object.assign(Object.assign({},_I),{width:s.toString(),height:i.toString(),top:r,left:o}),u=sn().toLowerCase();n&&(a=Qp(u)?yI:n),Gp(u)&&(e=e||wI,c.scrollbars="yes");const d=Object.entries(c).reduce((v,[g,b])=>`${v}${g}=${b},`,"");if(Hb(u)&&a!=="_self")return EI(e||"",a),new gh(null);const f=window.open(e||"",a,d);pe(f,t,"popup-blocked");try{f.focus()}catch{}return new gh(f)}function EI(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const II="__/auth/handler",SI="emulator/auth/handler",kI=encodeURIComponent("fac");async function yh(t,e,n,s,i,r){pe(t.config.authDomain,t,"auth-domain-config-required"),pe(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:mr,eventId:i};if(e instanceof ov){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",rc(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,f]of Object.entries({}))o[d]=f}if(e instanceof Io){const d=e.getScopes().filter(f=>f!=="");d.length>0&&(o.scopes=d.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const d of Object.keys(a))a[d]===void 0&&delete a[d];const c=await t._getAppCheckToken(),u=c?`#${kI}=${encodeURIComponent(c)}`:"";return`${CI(t)}?${_r(a).slice(1)}${u}`}function CI({config:t}){return t.emulator?iu(t,SI):`https://${t.authDomain}/${II}`}/**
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
 */const xl="webStorageSupport";class TI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=fv,this._completeRedirectFn=JE,this._overrideRedirectResult=GE}async _openPopup(e,n,s,i){var r;Cs((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const o=await yh(e,n,s,dc(),i);return bI(e,o,cu())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await yh(e,n,s,dc(),i);return RE(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(Cs(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await vI(e),s=new ZE(e);return n.register("authEvent",i=>(pe(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(xl,{type:xl},i=>{var r;const o=(r=i?.[0])===null||r===void 0?void 0:r[xl];o!==void 0&&n(!!o),jn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=iI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return tv()||Yp()||ou()}}const AI=TI;var wh="@firebase/auth",bh="1.10.8";/**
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
 */class NI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){pe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function RI(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function xI(t){ar(new Ai("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;pe(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:nv(t)},u=new Gb(s,i,r,c);return iE(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),ar(new Ai("auth-internal",e=>{const n=Li(e.getProvider("auth").getImmediate());return(s=>new NI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Js(wh,bh,RI(t)),Js(wh,bh,"esm2017")}/**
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
 */const MI=300,PI=Np("authIdTokenMaxAge")||MI;let Eh=null;const DI=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>PI)return;const i=n?.token;Eh!==i&&(Eh=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function OI(t=Fp()){const e=tu(t,"auth");if(e.isInitialized())return e.getImmediate();const n=sE(t,{popupRedirectResolver:AI,persistence:[BE,TE,fv]}),s=Np("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=DI(r.toString());EE(n,o,()=>o(n.currentUser)),bE(n,a=>o(a))}}const i=Tp("auth");return i&&rE(n,`http://${i}`),n}function LI(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}Yb({loadJS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=ns("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",LI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});xI("Browser");var Ih={};const Sh="@firebase/database",kh="1.0.20";/**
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
 */let wv="";function FI(t){wv=t}/**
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
 */class UI{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Rt(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:eo(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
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
 */class BI{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return cs(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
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
 */const bv=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new UI(e)}}catch{}return new BI},gi=bv("localStorage"),WI=bv("sessionStorage");/**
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
 */const Zi=new Zc("@firebase/database"),$I=(function(){let t=1;return function(){return t++}})(),Ev=function(t){const e=fw(t),n=new cw;n.update(e);const s=n.digest();return Qc.encodeByteArray(s)},ko=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=ko.apply(null,s):typeof s=="object"?e+=Rt(s):e+=s,e+=" "}return e};let $r=null,Ch=!0;const HI=function(t,e){q(!0,"Can't turn on custom loggers persistently."),Zi.logLevel=Ke.VERBOSE,$r=Zi.log.bind(Zi)},Vt=function(...t){if(Ch===!0&&(Ch=!1,$r===null&&WI.get("logging_enabled")===!0&&HI()),$r){const e=ko.apply(null,t);$r(e)}},Co=function(t){return function(...e){Vt(t,...e)}},vc=function(...t){const e="FIREBASE INTERNAL ERROR: "+ko(...t);Zi.error(e)},Ts=function(...t){const e=`FIREBASE FATAL ERROR: ${ko(...t)}`;throw Zi.error(e),new Error(e)},nn=function(...t){const e="FIREBASE WARNING: "+ko(...t);Zi.warn(e)},VI=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&nn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},du=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},jI=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},xi="[MIN_NAME]",ii="[MAX_NAME]",Fi=function(t,e){if(t===e)return 0;if(t===xi||e===ii)return-1;if(e===xi||t===ii)return 1;{const n=Th(t),s=Th(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},zI=function(t,e){return t===e?0:t<e?-1:1},Cr=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Rt(e))},hu=function(t){if(typeof t!="object"||t===null)return Rt(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Rt(e[s]),n+=":",n+=hu(t[e[s]]);return n+="}",n},Iv=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function jt(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Sv=function(t){q(!du(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,c;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const u=[];for(c=n;c;c-=1)u.push(o%2?1:0),o=Math.floor(o/2);for(c=e;c;c-=1)u.push(r%2?1:0),r=Math.floor(r/2);u.push(i?1:0),u.reverse();const d=u.join("");let f="";for(c=0;c<64;c+=8){let v=parseInt(d.substr(c,8),2).toString(16);v.length===1&&(v="0"+v),f=f+v}return f.toLowerCase()},KI=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},qI=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function GI(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}const YI=new RegExp("^-?(0*)\\d{1,10}$"),QI=-2147483648,JI=2147483647,Th=function(t){if(YI.test(t)){const e=Number(t);if(e>=QI&&e<=JI)return e}return null},yr=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw nn("Exception was thrown by user callback.",n),e},Math.floor(0))}},XI=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Hr=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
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
 */class ZI{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,An(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n?.getImmediate({optional:!0}),this.appCheck||n?.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){nn(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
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
 */class e1{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(Vt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',nn(e)}}class ta{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}ta.OWNER="owner";/**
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
 */const fu="5",kv="v",Cv="s",Tv="r",Av="f",Nv=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Rv="ls",xv="p",_c="ac",Mv="websocket",Pv="long_polling";/**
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
 */class Dv{constructor(e,n,s,i,r=!1,o="",a=!1,c=!1,u=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=c,this.emulatorOptions=u,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=gi.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&gi.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function t1(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Ov(t,e,n){q(typeof e=="string","typeof type must == string"),q(typeof n=="object","typeof params must == object");let s;if(e===Mv)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Pv)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);t1(t)&&(n.ns=t.namespace);const i=[];return jt(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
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
 */class n1{constructor(){this.counters_={}}incrementCounter(e,n=1){cs(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Hy(this.counters_)}}/**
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
 */const Ml={},Pl={};function pu(t){const e=t.toString();return Ml[e]||(Ml[e]=new n1),Ml[e]}function s1(t,e){const n=t.toString();return Pl[n]||(Pl[n]=e()),Pl[n]}/**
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
 */class i1{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&yr(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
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
 */const Ah="start",r1="close",o1="pLPCommand",a1="pRTLPCB",Lv="id",Fv="pw",Uv="ser",l1="cb",c1="seg",u1="ts",d1="d",h1="dframe",Bv=1870,Wv=30,f1=Bv-Wv,p1=25e3,v1=3e4;class Ki{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=Co(e),this.stats_=pu(n),this.urlFn=c=>(this.appCheckToken&&(c[_c]=this.appCheckToken),Ov(n,Pv,c))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new i1(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(v1)),jI(()=>{if(this.isClosed_)return;this.scriptTagHolder=new vu((...r)=>{const[o,a,c,u,d]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Ah)this.id=a,this.password=c;else if(o===r1)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[Ah]="t",s[Uv]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[l1]=this.scriptTagHolder.uniqueCallbackIdentifier),s[kv]=fu,this.transportSessionId&&(s[Cv]=this.transportSessionId),this.lastSessionId&&(s[Rv]=this.lastSessionId),this.applicationId&&(s[xv]=this.applicationId),this.appCheckToken&&(s[_c]=this.appCheckToken),typeof location<"u"&&location.hostname&&Nv.test(location.hostname)&&(s[Tv]=Av);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Ki.forceAllow_=!0}static forceDisallow(){Ki.forceDisallow_=!0}static isAvailable(){return Ki.forceAllow_?!0:!Ki.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!KI()&&!qI()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Rt(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=kp(n),i=Iv(s,f1);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[h1]="t",s[Lv]=e,s[Fv]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Rt(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class vu{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=$I(),window[o1+this.uniqueCallbackIdentifier]=e,window[a1+this.uniqueCallbackIdentifier]=n,this.myIFrame=vu.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){Vt("frame writing exception"),a.stack&&Vt(a.stack),Vt(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||Vt("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Lv]=this.myID,e[Fv]=this.myPW,e[Uv]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Wv+s.length<=Bv;){const o=this.pendingSegs.shift();s=s+"&"+c1+i+"="+o.seg+"&"+u1+i+"="+o.ts+"&"+d1+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(p1)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{Vt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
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
 */const _1=16384,m1=45e3;let Ia=null;typeof MozWebSocket<"u"?Ia=MozWebSocket:typeof WebSocket<"u"&&(Ia=WebSocket);class Un{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=Co(this.connId),this.stats_=pu(n),this.connURL=Un.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[kv]=fu,typeof location<"u"&&location.hostname&&Nv.test(location.hostname)&&(o[Tv]=Av),n&&(o[Cv]=n),s&&(o[Rv]=s),i&&(o[_c]=i),r&&(o[xv]=r),Ov(e,Mv,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,gi.set("previous_websocket_failure",!0);try{let s;tw(),this.mySock=new Ia(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Un.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Ia!==null&&!Un.forceDisallow_}static previouslyFailed(){return gi.isInMemoryStorage||gi.get("previous_websocket_failure")===!0}markConnectionHealthy(){gi.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=eo(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(q(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Rt(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Iv(n,_1);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(m1))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Un.responsesRequiredToBeHealthy=2;Un.healthyTimeout=3e4;/**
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
 */class io{static get ALL_TRANSPORTS(){return[Ki,Un]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Un&&Un.isAvailable();let s=n&&!Un.previouslyFailed();if(e.webSocketOnly&&(n||nn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Un];else{const i=this.transports_=[];for(const r of io.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);io.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}io.globalTransportInitialized_=!1;/**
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
 */const g1=6e4,y1=5e3,w1=10*1024,b1=100*1024,Dl="t",Nh="d",E1="s",Rh="r",I1="e",xh="o",Mh="a",Ph="n",Dh="p",S1="h";class k1{constructor(e,n,s,i,r,o,a,c,u,d){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=c,this.onKill_=u,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=Co("c:"+this.id+":"),this.transportManager_=new io(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Hr(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>b1?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>w1?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Dl in e){const n=e[Dl];n===Mh?this.upgradeIfSecondaryHealthy_():n===Rh?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===xh&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=Cr("t",e),s=Cr("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Dh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Mh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Ph,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=Cr("t",e),s=Cr("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=Cr(Dl,e);if(Nh in e){const s=e[Nh];if(n===S1){const i=Object.assign({},s);this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Ph){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===E1?this.onConnectionShutdown_(s):n===Rh?this.onReset_(s):n===I1?vc("Server Error: "+s):n===xh?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):vc("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),fu!==s&&nn("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),Hr(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(g1))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Hr(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(y1))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Dh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(gi.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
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
 */class $v{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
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
 */class Hv{constructor(e){this.allowedEvents_=e,this.listeners_={},q(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){q(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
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
 */class Sa extends Hv{static getInstance(){return new Sa}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Xc()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return q(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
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
 */const Oh=32,Lh=768;class je{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function We(){return new je("")}function Ae(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function ri(t){return t.pieces_.length-t.pieceNum_}function Ze(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new je(t.pieces_,e)}function _u(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function C1(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function ro(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function Vv(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new je(e,0)}function gt(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof je)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new je(n,0)}function Ne(t){return t.pieceNum_>=t.pieces_.length}function tn(t,e){const n=Ae(t),s=Ae(e);if(n===null)return e;if(n===s)return tn(Ze(t),Ze(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function T1(t,e){const n=ro(t,0),s=ro(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Fi(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function mu(t,e){if(ri(t)!==ri(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function Nn(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(ri(t)>ri(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class A1{constructor(e,n){this.errorPrefix_=n,this.parts_=ro(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=za(this.parts_[s]);jv(this)}}function N1(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=za(e),jv(t)}function R1(t){const e=t.parts_.pop();t.byteLength_-=za(e),t.parts_.length>0&&(t.byteLength_-=1)}function jv(t){if(t.byteLength_>Lh)throw new Error(t.errorPrefix_+"has a key path longer than "+Lh+" bytes ("+t.byteLength_+").");if(t.parts_.length>Oh)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Oh+") or object contains a cycle "+_i(t))}function _i(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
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
 */class gu extends Hv{static getInstance(){return new gu}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return q(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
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
 */const Tr=1e3,x1=300*1e3,Fh=30*1e3,M1=1.3,P1=3e4,D1="server_kill",Uh=3;class Is extends $v{constructor(e,n,s,i,r,o,a,c){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=c,this.id=Is.nextPersistentConnectionId_++,this.log_=Co("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Tr,this.maxReconnectDelay_=x1,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,c)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");gu.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Sa.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Rt(r)),q(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new yo,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),q(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),q(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const c=a.d,u=a.s;Is.warnOnListenWarnings_(c,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),u!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(u,c))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&cs(e,"w")){const s=or(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();nn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||lw(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Fh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=aw(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),q(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Rt(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):vc("Unrecognized action received from server: "+Rt(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){q(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Tr,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Tr,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>P1&&(this.reconnectDelay_=Tr),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*M1)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+Is.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const c=function(){a?a.close():(o=!0,s())},u=function(f){q(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(f)};this.realtime_={close:c,sendRequest:u};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[f,v]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);o?Vt("getToken() completed but was canceled"):(Vt("getToken() completed. Creating connection."),this.authToken_=f&&f.accessToken,this.appCheckToken_=v&&v.token,a=new k1(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,g=>{nn(g+" ("+this.repoInfo_.toString()+")"),this.interrupt(D1)},r))}catch(f){this.log_("Failed to get token: "+f),o||(this.repoInfo_.nodeAdmin&&nn(f),c())}}}interrupt(e){Vt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){Vt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],rc(this.interruptReasons_)&&(this.reconnectDelay_=Tr,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>hu(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new je(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){Vt("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Uh&&(this.reconnectDelay_=Fh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){Vt("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Uh&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+wv.replace(/\./g,"-")]=1,Xc()?e["framework.cordova"]=1:Mp()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Sa.getInstance().currentlyOnline();return rc(this.interruptReasons_)&&e}}Is.nextPersistentConnectionId_=0;Is.nextConnectionId_=0;/**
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
 */class Re{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new Re(e,n)}}/**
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
 */class Ya{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new Re(xi,e),i=new Re(xi,n);return this.compare(s,i)!==0}minPost(){return Re.MIN}}/**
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
 */let Bo;class zv extends Ya{static get __EMPTY_NODE(){return Bo}static set __EMPTY_NODE(e){Bo=e}compare(e,n){return Fi(e.name,n.name)}isDefinedOn(e){throw pr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return Re.MIN}maxPost(){return new Re(ii,Bo)}makePost(e,n){return q(typeof e=="string","KeyIndex indexValue must always be a string."),new Re(e,Bo)}toString(){return".key"}}const bi=new zv;/**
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
 */class Wo{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Bt{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Bt.RED,this.left=i??cn.EMPTY_NODE,this.right=r??cn.EMPTY_NODE}copy(e,n,s,i,r){return new Bt(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return cn.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return cn.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Bt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Bt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Bt.RED=!0;Bt.BLACK=!1;class O1{copy(e,n,s,i,r){return this}insert(e,n,s){return new Bt(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class cn{constructor(e,n=cn.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new cn(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Bt.BLACK,null,null))}remove(e){return new cn(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Bt.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Wo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Wo(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Wo(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Wo(this.root_,null,this.comparator_,!0,e)}}cn.EMPTY_NODE=new O1;/**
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
 */function L1(t,e){return Fi(t.name,e.name)}function yu(t,e){return Fi(t,e)}/**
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
 */let mc;function F1(t){mc=t}const Kv=function(t){return typeof t=="number"?"number:"+Sv(t):"string:"+t},qv=function(t){if(t.isLeafNode()){const e=t.val();q(typeof e=="string"||typeof e=="number"||typeof e=="object"&&cs(e,".sv"),"Priority must be a string or number.")}else q(t===mc||t.isEmpty(),"priority of unexpected type.");q(t===mc||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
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
 */let Bh;class Ut{static set __childrenNodeConstructor(e){Bh=e}static get __childrenNodeConstructor(){return Bh}constructor(e,n=Ut.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,q(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),qv(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Ut(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Ut.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return Ne(e)?this:Ae(e)===".priority"?this.priorityNode_:Ut.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Ut.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=Ae(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(q(s!==".priority"||ri(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Ut.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ze(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Kv(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Sv(this.value_):e+=this.value_,this.lazyHash_=Ev(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Ut.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Ut.__childrenNodeConstructor?-1:(q(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Ut.VALUE_TYPE_ORDER.indexOf(n),r=Ut.VALUE_TYPE_ORDER.indexOf(s);return q(i>=0,"Unknown leaf type: "+n),q(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ut.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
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
 */let Gv,Yv;function U1(t){Gv=t}function B1(t){Yv=t}class W1 extends Ya{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Fi(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return Re.MIN}maxPost(){return new Re(ii,new Ut("[PRIORITY-POST]",Yv))}makePost(e,n){const s=Gv(e);return new Re(n,new Ut("[PRIORITY-POST]",s))}toString(){return".priority"}}const ct=new W1;/**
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
 */const $1=Math.log(2);class H1{constructor(e){const n=r=>parseInt(Math.log(r)/$1,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const ka=function(t,e,n,s){t.sort(e);const i=function(c,u){const d=u-c;let f,v;if(d===0)return null;if(d===1)return f=t[c],v=n?n(f):f,new Bt(v,f.node,Bt.BLACK,null,null);{const g=parseInt(d/2,10)+c,b=i(c,g),T=i(g+1,u);return f=t[g],v=n?n(f):f,new Bt(v,f.node,Bt.BLACK,b,T)}},r=function(c){let u=null,d=null,f=t.length;const v=function(b,T){const E=f-b,N=f;f-=b;const R=i(E+1,N),D=t[E],z=n?n(D):D;g(new Bt(z,D.node,T,null,R))},g=function(b){u?(u.left=b,u=b):(d=b,u=b)};for(let b=0;b<c.count;++b){const T=c.nextBitIsOne(),E=Math.pow(2,c.count-(b+1));T?v(E,Bt.BLACK):(v(E,Bt.BLACK),v(E,Bt.RED))}return d},o=new H1(t.length),a=r(o);return new cn(s||e,a)};/**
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
 */let Ol;const Hi={};class bs{static get Default(){return q(Hi&&ct,"ChildrenNode.ts has not been loaded"),Ol=Ol||new bs({".priority":Hi},{".priority":ct}),Ol}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=or(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof cn?n:null}hasIndex(e){return cs(this.indexSet_,e.toString())}addIndex(e,n){q(e!==bi,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(Re.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=ka(s,e.getCompare()):a=Hi;const c=e.toString(),u=Object.assign({},this.indexSet_);u[c]=e;const d=Object.assign({},this.indexes_);return d[c]=a,new bs(d,u)}addToIndexes(e,n){const s=va(this.indexes_,(i,r)=>{const o=or(this.indexSet_,r);if(q(o,"Missing index implementation for "+r),i===Hi)if(o.isDefinedOn(e.node)){const a=[],c=n.getIterator(Re.Wrap);let u=c.getNext();for(;u;)u.name!==e.name&&a.push(u),u=c.getNext();return a.push(e),ka(a,o.getCompare())}else return Hi;else{const a=n.get(e.name);let c=i;return a&&(c=c.remove(new Re(e.name,a))),c.insert(e,e.node)}});return new bs(s,this.indexSet_)}removeFromIndexes(e,n){const s=va(this.indexes_,i=>{if(i===Hi)return i;{const r=n.get(e.name);return r?i.remove(new Re(e.name,r)):i}});return new bs(s,this.indexSet_)}}/**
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
 */let Ar;class ve{static get EMPTY_NODE(){return Ar||(Ar=new ve(new cn(yu),null,bs.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&qv(this.priorityNode_),this.children_.isEmpty()&&q(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Ar}updatePriority(e){return this.children_.isEmpty()?this:new ve(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?Ar:n}}getChild(e){const n=Ae(e);return n===null?this:this.getImmediateChild(n).getChild(Ze(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(q(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new Re(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?Ar:this.priorityNode_;return new ve(i,o,r)}}updateChild(e,n){const s=Ae(e);if(s===null)return n;{q(Ae(e)!==".priority"||ri(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Ze(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(ct,(o,a)=>{n[o]=a.val(e),s++,r&&ve.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Kv(this.getPriority().val())+":"),this.forEachChild(ct,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Ev(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new Re(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new Re(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new Re(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,Re.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,Re.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===To?-1:0}withIndex(e){if(e===bi||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new ve(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===bi||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(ct),i=n.getIterator(ct);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===bi?null:this.indexMap_.get(e.toString())}}ve.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class V1 extends ve{constructor(){super(new cn(yu),ve.EMPTY_NODE,bs.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ve.EMPTY_NODE}isEmpty(){return!1}}const To=new V1;Object.defineProperties(Re,{MIN:{value:new Re(xi,ve.EMPTY_NODE)},MAX:{value:new Re(ii,To)}});zv.__EMPTY_NODE=ve.EMPTY_NODE;Ut.__childrenNodeConstructor=ve;F1(To);B1(To);/**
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
 */const j1=!0;function At(t,e=null){if(t===null)return ve.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),q(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Ut(n,At(e))}if(!(t instanceof Array)&&j1){const n=[];let s=!1;if(jt(t,(o,a)=>{if(o.substring(0,1)!=="."){const c=At(a);c.isEmpty()||(s=s||!c.getPriority().isEmpty(),n.push(new Re(o,c)))}}),n.length===0)return ve.EMPTY_NODE;const r=ka(n,L1,o=>o.name,yu);if(s){const o=ka(n,ct.getCompare());return new ve(r,At(e),new bs({".priority":o},{".priority":ct}))}else return new ve(r,At(e),bs.Default)}else{let n=ve.EMPTY_NODE;return jt(t,(s,i)=>{if(cs(t,s)&&s.substring(0,1)!=="."){const r=At(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(At(e))}}U1(At);/**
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
 */class wu extends Ya{constructor(e){super(),this.indexPath_=e,q(!Ne(e)&&Ae(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Fi(e.name,n.name):r}makePost(e,n){const s=At(e),i=ve.EMPTY_NODE.updateChild(this.indexPath_,s);return new Re(n,i)}maxPost(){const e=ve.EMPTY_NODE.updateChild(this.indexPath_,To);return new Re(ii,e)}toString(){return ro(this.indexPath_,0).join("/")}}/**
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
 */class z1 extends Ya{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Fi(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return Re.MIN}maxPost(){return Re.MAX}makePost(e,n){const s=At(e);return new Re(n,s)}toString(){return".value"}}const Qv=new z1;/**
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
 */function Jv(t){return{type:"value",snapshotNode:t}}function lr(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function oo(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function ao(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function K1(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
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
 */class bu{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){q(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(oo(n,a)):q(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(lr(n,s)):o.trackChildChange(ao(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(ct,(i,r)=>{n.hasChild(i)||s.trackChildChange(oo(i,r))}),n.isLeafNode()||n.forEachChild(ct,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(ao(i,r,o))}else s.trackChildChange(lr(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?ve.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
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
 */class lo{constructor(e){this.indexedFilter_=new bu(e.getIndex()),this.index_=e.getIndex(),this.startPost_=lo.getStartPost_(e),this.endPost_=lo.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new Re(n,s))||(s=ve.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=ve.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(ve.EMPTY_NODE);const r=this;return n.forEachChild(ct,(o,a)=>{r.matches(new Re(o,a))||(i=i.updateImmediateChild(o,ve.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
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
 */class q1{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new lo(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new Re(n,s))||(s=ve.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=ve.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=ve.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(ve.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,ve.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const f=this.index_.getCompare();o=(v,g)=>f(g,v)}else o=this.index_.getCompare();const a=e;q(a.numChildren()===this.limit_,"");const c=new Re(n,s),u=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),d=this.rangedFilter_.matches(c);if(a.hasChild(n)){const f=a.getImmediateChild(n);let v=i.getChildAfterChild(this.index_,u,this.reverse_);for(;v!=null&&(v.name===n||a.hasChild(v.name));)v=i.getChildAfterChild(this.index_,v,this.reverse_);const g=v==null?1:o(v,c);if(d&&!s.isEmpty()&&g>=0)return r?.trackChildChange(ao(n,s,f)),a.updateImmediateChild(n,s);{r?.trackChildChange(oo(n,f));const T=a.updateImmediateChild(n,ve.EMPTY_NODE);return v!=null&&this.rangedFilter_.matches(v)?(r?.trackChildChange(lr(v.name,v.node)),T.updateImmediateChild(v.name,v.node)):T}}else return s.isEmpty()?e:d&&o(u,c)>=0?(r!=null&&(r.trackChildChange(oo(u.name,u.node)),r.trackChildChange(lr(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(u.name,ve.EMPTY_NODE)):e}}/**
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
 */class Eu{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=ct}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return q(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return q(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:xi}hasEnd(){return this.endSet_}getIndexEndValue(){return q(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return q(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:ii}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return q(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===ct}copy(){const e=new Eu;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function G1(t){return t.loadsAllData()?new bu(t.getIndex()):t.hasLimit()?new q1(t):new lo(t)}function Y1(t,e){const n=t.copy();return n.limitSet_=!0,n.limit_=e,n.viewFrom_="r",n}function Q1(t,e){const n=t.copy();return n.index_=e,n}function Wh(t){const e={};if(t.isDefault())return e;let n;if(t.index_===ct?n="$priority":t.index_===Qv?n="$value":t.index_===bi?n="$key":(q(t.index_ instanceof wu,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Rt(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Rt(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Rt(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Rt(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Rt(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function $h(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==ct&&(e.i=t.index_.toString()),e}/**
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
 */class Ca extends $v{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(q(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=Co("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=Ca.getListenId_(e,s),a={};this.listens_[o]=a;const c=Wh(e._queryParams);this.restRequest_(r+".json",c,(u,d)=>{let f=d;if(u===404&&(f=null,u=null),u===null&&this.onDataUpdate_(r,f,!1,s),or(this.listens_,o)===a){let v;u?u===401?v="permission_denied":v="rest_error:"+u:v="ok",i(v,null)}})}unlisten(e,n){const s=Ca.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Wh(e._queryParams),s=e._path.toString(),i=new yo;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+_r(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let c=null;if(a.status>=200&&a.status<300){try{c=eo(a.responseText)}catch{nn("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,c)}else a.status!==401&&a.status!==404&&nn("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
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
 */class J1{constructor(){this.rootNode_=ve.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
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
 */function Ta(){return{value:null,children:new Map}}function Xv(t,e,n){if(Ne(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=Ae(e);t.children.has(s)||t.children.set(s,Ta());const i=t.children.get(s);e=Ze(e),Xv(i,e,n)}}function gc(t,e,n){t.value!==null?n(e,t.value):X1(t,(s,i)=>{const r=new je(e.toString()+"/"+s);gc(i,r,n)})}function X1(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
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
 */class Z1{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&jt(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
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
 */const Hh=10*1e3,e0=30*1e3,t0=300*1e3;class n0{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new Z1(e);const s=Hh+(e0-Hh)*Math.random();Hr(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;jt(e,(i,r)=>{r>0&&cs(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),Hr(this.reportStats_.bind(this),Math.floor(Math.random()*2*t0))}}/**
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
 */var Wn;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Wn||(Wn={}));function Iu(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Su(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function ku(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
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
 */class Aa{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Wn.ACK_USER_WRITE,this.source=Iu()}operationForChild(e){if(Ne(this.path)){if(this.affectedTree.value!=null)return q(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new je(e));return new Aa(We(),n,this.revert)}}else return q(Ae(this.path)===e,"operationForChild called for unrelated child."),new Aa(Ze(this.path),this.affectedTree,this.revert)}}/**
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
 */class co{constructor(e,n){this.source=e,this.path=n,this.type=Wn.LISTEN_COMPLETE}operationForChild(e){return Ne(this.path)?new co(this.source,We()):new co(this.source,Ze(this.path))}}/**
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
 */class Mi{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Wn.OVERWRITE}operationForChild(e){return Ne(this.path)?new Mi(this.source,We(),this.snap.getImmediateChild(e)):new Mi(this.source,Ze(this.path),this.snap)}}/**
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
 */class cr{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Wn.MERGE}operationForChild(e){if(Ne(this.path)){const n=this.children.subtree(new je(e));return n.isEmpty()?null:n.value?new Mi(this.source,We(),n.value):new cr(this.source,We(),n)}else return q(Ae(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new cr(this.source,Ze(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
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
 */class oi{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(Ne(e))return this.isFullyInitialized()&&!this.filtered_;const n=Ae(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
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
 */class s0{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function i0(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(K1(o.childName,o.snapshotNode))}),Nr(t,i,"child_removed",e,s,n),Nr(t,i,"child_added",e,s,n),Nr(t,i,"child_moved",r,s,n),Nr(t,i,"child_changed",e,s,n),Nr(t,i,"value",e,s,n),i}function Nr(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,c)=>o0(t,a,c)),o.forEach(a=>{const c=r0(t,a,r);i.forEach(u=>{u.respondsTo(a.type)&&e.push(u.createEvent(c,t.query_))})})}function r0(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function o0(t,e,n){if(e.childName==null||n.childName==null)throw pr("Should only compare child_ events.");const s=new Re(e.childName,e.snapshotNode),i=new Re(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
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
 */function Qa(t,e){return{eventCache:t,serverCache:e}}function Vr(t,e,n,s){return Qa(new oi(e,n,s),t.serverCache)}function Zv(t,e,n,s){return Qa(t.eventCache,new oi(e,n,s))}function Na(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function Pi(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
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
 */let Ll;const a0=()=>(Ll||(Ll=new cn(zI)),Ll);class Xe{static fromObject(e){let n=new Xe(null);return jt(e,(s,i)=>{n=n.set(new je(s),i)}),n}constructor(e,n=a0()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:We(),value:this.value};if(Ne(e))return null;{const s=Ae(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Ze(e),n);return r!=null?{path:gt(new je(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(Ne(e))return this;{const n=Ae(e),s=this.children.get(n);return s!==null?s.subtree(Ze(e)):new Xe(null)}}set(e,n){if(Ne(e))return new Xe(n,this.children);{const s=Ae(e),r=(this.children.get(s)||new Xe(null)).set(Ze(e),n),o=this.children.insert(s,r);return new Xe(this.value,o)}}remove(e){if(Ne(e))return this.children.isEmpty()?new Xe(null):new Xe(null,this.children);{const n=Ae(e),s=this.children.get(n);if(s){const i=s.remove(Ze(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Xe(null):new Xe(this.value,r)}else return this}}get(e){if(Ne(e))return this.value;{const n=Ae(e),s=this.children.get(n);return s?s.get(Ze(e)):null}}setTree(e,n){if(Ne(e))return n;{const s=Ae(e),r=(this.children.get(s)||new Xe(null)).setTree(Ze(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Xe(this.value,o)}}fold(e){return this.fold_(We(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(gt(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,We(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(Ne(e))return null;{const r=Ae(e),o=this.children.get(r);return o?o.findOnPath_(Ze(e),gt(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,We(),n)}foreachOnPath_(e,n,s){if(Ne(e))return this;{this.value&&s(n,this.value);const i=Ae(e),r=this.children.get(i);return r?r.foreachOnPath_(Ze(e),gt(n,i),s):new Xe(null)}}foreach(e){this.foreach_(We(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(gt(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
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
 */class $n{constructor(e){this.writeTree_=e}static empty(){return new $n(new Xe(null))}}function jr(t,e,n){if(Ne(e))return new $n(new Xe(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=tn(i,e);return r=r.updateChild(o,n),new $n(t.writeTree_.set(i,r))}else{const i=new Xe(n),r=t.writeTree_.setTree(e,i);return new $n(r)}}}function yc(t,e,n){let s=t;return jt(n,(i,r)=>{s=jr(s,gt(e,i),r)}),s}function Vh(t,e){if(Ne(e))return $n.empty();{const n=t.writeTree_.setTree(e,new Xe(null));return new $n(n)}}function wc(t,e){return Ui(t,e)!=null}function Ui(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(tn(n.path,e)):null}function jh(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(ct,(s,i)=>{e.push(new Re(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new Re(s,i.value))}),e}function Xs(t,e){if(Ne(e))return t;{const n=Ui(t,e);return n!=null?new $n(new Xe(n)):new $n(t.writeTree_.subtree(e))}}function bc(t){return t.writeTree_.isEmpty()}function ur(t,e){return e_(We(),t.writeTree_,e)}function e_(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(q(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=e_(gt(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(gt(t,".priority"),s)),n}}/**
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
 */function Ja(t,e){return i_(e,t)}function l0(t,e,n,s,i){q(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=jr(t.visibleWrites,e,n)),t.lastWriteId=s}function c0(t,e,n,s){q(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=yc(t.visibleWrites,e,n),t.lastWriteId=s}function u0(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function d0(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);q(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&h0(a,s.path)?i=!1:Nn(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return f0(t),!0;if(s.snap)t.visibleWrites=Vh(t.visibleWrites,s.path);else{const a=s.children;jt(a,c=>{t.visibleWrites=Vh(t.visibleWrites,gt(s.path,c))})}return!0}else return!1}function h0(t,e){if(t.snap)return Nn(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&Nn(gt(t.path,n),e))return!0;return!1}function f0(t){t.visibleWrites=t_(t.allWrites,p0,We()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function p0(t){return t.visible}function t_(t,e,n){let s=$n.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)Nn(n,o)?(a=tn(n,o),s=jr(s,a,r.snap)):Nn(o,n)&&(a=tn(o,n),s=jr(s,We(),r.snap.getChild(a)));else if(r.children){if(Nn(n,o))a=tn(n,o),s=yc(s,a,r.children);else if(Nn(o,n))if(a=tn(o,n),Ne(a))s=yc(s,We(),r.children);else{const c=or(r.children,Ae(a));if(c){const u=c.getChild(Ze(a));s=jr(s,We(),u)}}}else throw pr("WriteRecord should have .snap or .children")}}return s}function n_(t,e,n,s,i){if(!s&&!i){const r=Ui(t.visibleWrites,e);if(r!=null)return r;{const o=Xs(t.visibleWrites,e);if(bc(o))return n;if(n==null&&!wc(o,We()))return null;{const a=n||ve.EMPTY_NODE;return ur(o,a)}}}else{const r=Xs(t.visibleWrites,e);if(!i&&bc(r))return n;if(!i&&n==null&&!wc(r,We()))return null;{const o=function(u){return(u.visible||i)&&(!s||!~s.indexOf(u.writeId))&&(Nn(u.path,e)||Nn(e,u.path))},a=t_(t.allWrites,o,e),c=n||ve.EMPTY_NODE;return ur(a,c)}}}function v0(t,e,n){let s=ve.EMPTY_NODE;const i=Ui(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(ct,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Xs(t.visibleWrites,e);return n.forEachChild(ct,(o,a)=>{const c=ur(Xs(r,new je(o)),a);s=s.updateImmediateChild(o,c)}),jh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Xs(t.visibleWrites,e);return jh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function _0(t,e,n,s,i){q(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=gt(e,n);if(wc(t.visibleWrites,r))return null;{const o=Xs(t.visibleWrites,r);return bc(o)?i.getChild(n):ur(o,i.getChild(n))}}function m0(t,e,n,s){const i=gt(e,n),r=Ui(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Xs(t.visibleWrites,i);return ur(o,s.getNode().getImmediateChild(n))}else return null}function g0(t,e){return Ui(t.visibleWrites,e)}function y0(t,e,n,s,i,r,o){let a;const c=Xs(t.visibleWrites,e),u=Ui(c,We());if(u!=null)a=u;else if(n!=null)a=ur(c,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const d=[],f=o.getCompare(),v=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let g=v.getNext();for(;g&&d.length<i;)f(g,s)!==0&&d.push(g),g=v.getNext();return d}else return[]}function w0(){return{visibleWrites:$n.empty(),allWrites:[],lastWriteId:-1}}function Ra(t,e,n,s){return n_(t.writeTree,t.treePath,e,n,s)}function Cu(t,e){return v0(t.writeTree,t.treePath,e)}function zh(t,e,n,s){return _0(t.writeTree,t.treePath,e,n,s)}function xa(t,e){return g0(t.writeTree,gt(t.treePath,e))}function b0(t,e,n,s,i,r){return y0(t.writeTree,t.treePath,e,n,s,i,r)}function Tu(t,e,n){return m0(t.writeTree,t.treePath,e,n)}function s_(t,e){return i_(gt(t.treePath,e),t.writeTree)}function i_(t,e){return{treePath:t,writeTree:e}}/**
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
 */class E0{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;q(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),q(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,ao(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,oo(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,lr(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,ao(s,e.snapshotNode,i.oldSnap));else throw pr("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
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
 */class I0{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const r_=new I0;class Au{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new oi(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Tu(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Pi(this.viewCache_),r=b0(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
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
 */function S0(t){return{filter:t}}function k0(t,e){q(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),q(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function C0(t,e,n,s,i){const r=new E0;let o,a;if(n.type===Wn.OVERWRITE){const u=n;u.source.fromUser?o=Ec(t,e,u.path,u.snap,s,i,r):(q(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered()&&!Ne(u.path),o=Ma(t,e,u.path,u.snap,s,i,a,r))}else if(n.type===Wn.MERGE){const u=n;u.source.fromUser?o=A0(t,e,u.path,u.children,s,i,r):(q(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered(),o=Ic(t,e,u.path,u.children,s,i,a,r))}else if(n.type===Wn.ACK_USER_WRITE){const u=n;u.revert?o=x0(t,e,u.path,s,i,r):o=N0(t,e,u.path,u.affectedTree,s,i,r)}else if(n.type===Wn.LISTEN_COMPLETE)o=R0(t,e,n.path,s,r);else throw pr("Unknown operation type: "+n.type);const c=r.getChanges();return T0(e,o,c),{viewCache:o,changes:c}}function T0(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=Na(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(Jv(Na(e)))}}function o_(t,e,n,s,i,r){const o=e.eventCache;if(xa(s,n)!=null)return e;{let a,c;if(Ne(n))if(q(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const u=Pi(e),d=u instanceof ve?u:ve.EMPTY_NODE,f=Cu(s,d);a=t.filter.updateFullNode(e.eventCache.getNode(),f,r)}else{const u=Ra(s,Pi(e));a=t.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{const u=Ae(n);if(u===".priority"){q(ri(n)===1,"Can't have a priority with additional path components");const d=o.getNode();c=e.serverCache.getNode();const f=zh(s,n,d,c);f!=null?a=t.filter.updatePriority(d,f):a=o.getNode()}else{const d=Ze(n);let f;if(o.isCompleteForChild(u)){c=e.serverCache.getNode();const v=zh(s,n,o.getNode(),c);v!=null?f=o.getNode().getImmediateChild(u).updateChild(d,v):f=o.getNode().getImmediateChild(u)}else f=Tu(s,u,e.serverCache);f!=null?a=t.filter.updateChild(o.getNode(),u,f,d,i,r):a=o.getNode()}}return Vr(e,a,o.isFullyInitialized()||Ne(n),t.filter.filtersNodes())}}function Ma(t,e,n,s,i,r,o,a){const c=e.serverCache;let u;const d=o?t.filter:t.filter.getIndexedFilter();if(Ne(n))u=d.updateFullNode(c.getNode(),s,null);else if(d.filtersNodes()&&!c.isFiltered()){const g=c.getNode().updateChild(n,s);u=d.updateFullNode(c.getNode(),g,null)}else{const g=Ae(n);if(!c.isCompleteForPath(n)&&ri(n)>1)return e;const b=Ze(n),E=c.getNode().getImmediateChild(g).updateChild(b,s);g===".priority"?u=d.updatePriority(c.getNode(),E):u=d.updateChild(c.getNode(),g,E,b,r_,null)}const f=Zv(e,u,c.isFullyInitialized()||Ne(n),d.filtersNodes()),v=new Au(i,f,r);return o_(t,f,n,i,v,a)}function Ec(t,e,n,s,i,r,o){const a=e.eventCache;let c,u;const d=new Au(i,e,r);if(Ne(n))u=t.filter.updateFullNode(e.eventCache.getNode(),s,o),c=Vr(e,u,!0,t.filter.filtersNodes());else{const f=Ae(n);if(f===".priority")u=t.filter.updatePriority(e.eventCache.getNode(),s),c=Vr(e,u,a.isFullyInitialized(),a.isFiltered());else{const v=Ze(n),g=a.getNode().getImmediateChild(f);let b;if(Ne(v))b=s;else{const T=d.getCompleteChild(f);T!=null?_u(v)===".priority"&&T.getChild(Vv(v)).isEmpty()?b=T:b=T.updateChild(v,s):b=ve.EMPTY_NODE}if(g.equals(b))c=e;else{const T=t.filter.updateChild(a.getNode(),f,b,v,d,o);c=Vr(e,T,a.isFullyInitialized(),t.filter.filtersNodes())}}}return c}function Kh(t,e){return t.eventCache.isCompleteForChild(e)}function A0(t,e,n,s,i,r,o){let a=e;return s.foreach((c,u)=>{const d=gt(n,c);Kh(e,Ae(d))&&(a=Ec(t,a,d,u,i,r,o))}),s.foreach((c,u)=>{const d=gt(n,c);Kh(e,Ae(d))||(a=Ec(t,a,d,u,i,r,o))}),a}function qh(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Ic(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let c=e,u;Ne(n)?u=s:u=new Xe(null).setTree(n,s);const d=e.serverCache.getNode();return u.children.inorderTraversal((f,v)=>{if(d.hasChild(f)){const g=e.serverCache.getNode().getImmediateChild(f),b=qh(t,g,v);c=Ma(t,c,new je(f),b,i,r,o,a)}}),u.children.inorderTraversal((f,v)=>{const g=!e.serverCache.isCompleteForChild(f)&&v.value===null;if(!d.hasChild(f)&&!g){const b=e.serverCache.getNode().getImmediateChild(f),T=qh(t,b,v);c=Ma(t,c,new je(f),T,i,r,o,a)}}),c}function N0(t,e,n,s,i,r,o){if(xa(i,n)!=null)return e;const a=e.serverCache.isFiltered(),c=e.serverCache;if(s.value!=null){if(Ne(n)&&c.isFullyInitialized()||c.isCompleteForPath(n))return Ma(t,e,n,c.getNode().getChild(n),i,r,a,o);if(Ne(n)){let u=new Xe(null);return c.getNode().forEachChild(bi,(d,f)=>{u=u.set(new je(d),f)}),Ic(t,e,n,u,i,r,a,o)}else return e}else{let u=new Xe(null);return s.foreach((d,f)=>{const v=gt(n,d);c.isCompleteForPath(v)&&(u=u.set(d,c.getNode().getChild(v)))}),Ic(t,e,n,u,i,r,a,o)}}function R0(t,e,n,s,i){const r=e.serverCache,o=Zv(e,r.getNode(),r.isFullyInitialized()||Ne(n),r.isFiltered());return o_(t,o,n,s,r_,i)}function x0(t,e,n,s,i,r){let o;if(xa(s,n)!=null)return e;{const a=new Au(s,e,i),c=e.eventCache.getNode();let u;if(Ne(n)||Ae(n)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=Ra(s,Pi(e));else{const f=e.serverCache.getNode();q(f instanceof ve,"serverChildren would be complete if leaf node"),d=Cu(s,f)}d=d,u=t.filter.updateFullNode(c,d,r)}else{const d=Ae(n);let f=Tu(s,d,e.serverCache);f==null&&e.serverCache.isCompleteForChild(d)&&(f=c.getImmediateChild(d)),f!=null?u=t.filter.updateChild(c,d,f,Ze(n),a,r):e.eventCache.getNode().hasChild(d)?u=t.filter.updateChild(c,d,ve.EMPTY_NODE,Ze(n),a,r):u=c,u.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Ra(s,Pi(e)),o.isLeafNode()&&(u=t.filter.updateFullNode(u,o,r)))}return o=e.serverCache.isFullyInitialized()||xa(s,We())!=null,Vr(e,u,o,t.filter.filtersNodes())}}/**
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
 */class M0{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new bu(s.getIndex()),r=G1(s);this.processor_=S0(r);const o=n.serverCache,a=n.eventCache,c=i.updateFullNode(ve.EMPTY_NODE,o.getNode(),null),u=r.updateFullNode(ve.EMPTY_NODE,a.getNode(),null),d=new oi(c,o.isFullyInitialized(),i.filtersNodes()),f=new oi(u,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Qa(f,d),this.eventGenerator_=new s0(this.query_)}get query(){return this.query_}}function P0(t){return t.viewCache_.serverCache.getNode()}function D0(t){return Na(t.viewCache_)}function O0(t,e){const n=Pi(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!Ne(e)&&!n.getImmediateChild(Ae(e)).isEmpty())?n.getChild(e):null}function Gh(t){return t.eventRegistrations_.length===0}function L0(t,e){t.eventRegistrations_.push(e)}function Yh(t,e,n){const s=[];if(n){q(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Qh(t,e,n,s){e.type===Wn.MERGE&&e.source.queryId!==null&&(q(Pi(t.viewCache_),"We should always have a full cache before handling merges"),q(Na(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=C0(t.processor_,i,e,n,s);return k0(t.processor_,r.viewCache),q(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,a_(t,r.changes,r.viewCache.eventCache.getNode(),null)}function F0(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(ct,(r,o)=>{s.push(lr(r,o))}),n.isFullyInitialized()&&s.push(Jv(n.getNode())),a_(t,s,n.getNode(),e)}function a_(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return i0(t.eventGenerator_,e,n,i)}/**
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
 */let Pa;class l_{constructor(){this.views=new Map}}function U0(t){q(!Pa,"__referenceConstructor has already been defined"),Pa=t}function B0(){return q(Pa,"Reference.ts has not been loaded"),Pa}function W0(t){return t.views.size===0}function Nu(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return q(r!=null,"SyncTree gave us an op for an invalid query."),Qh(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Qh(o,e,n,s));return r}}function c_(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=Ra(n,i?s:null),c=!1;a?c=!0:s instanceof ve?(a=Cu(n,s),c=!1):(a=ve.EMPTY_NODE,c=!1);const u=Qa(new oi(a,c,!1),new oi(s,i,!1));return new M0(e,u)}return o}function $0(t,e,n,s,i,r){const o=c_(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),L0(o,n),F0(o,n)}function H0(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=ai(t);if(i==="default")for(const[c,u]of t.views.entries())o=o.concat(Yh(u,n,s)),Gh(u)&&(t.views.delete(c),u.query._queryParams.loadsAllData()||r.push(u.query));else{const c=t.views.get(i);c&&(o=o.concat(Yh(c,n,s)),Gh(c)&&(t.views.delete(i),c.query._queryParams.loadsAllData()||r.push(c.query)))}return a&&!ai(t)&&r.push(new(B0())(e._repo,e._path)),{removed:r,events:o}}function u_(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Zs(t,e){let n=null;for(const s of t.views.values())n=n||O0(s,e);return n}function d_(t,e){if(e._queryParams.loadsAllData())return Xa(t);{const s=e._queryIdentifier;return t.views.get(s)}}function h_(t,e){return d_(t,e)!=null}function ai(t){return Xa(t)!=null}function Xa(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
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
 */let Da;function V0(t){q(!Da,"__referenceConstructor has already been defined"),Da=t}function j0(){return q(Da,"Reference.ts has not been loaded"),Da}let z0=1;class Jh{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Xe(null),this.pendingWriteTree_=w0(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function f_(t,e,n,s,i){return l0(t.pendingWriteTree_,e,n,s,i),i?wr(t,new Mi(Iu(),e,n)):[]}function K0(t,e,n,s){c0(t.pendingWriteTree_,e,n,s);const i=Xe.fromObject(n);return wr(t,new cr(Iu(),e,i))}function Ks(t,e,n=!1){const s=u0(t.pendingWriteTree_,e);if(d0(t.pendingWriteTree_,e)){let r=new Xe(null);return s.snap!=null?r=r.set(We(),!0):jt(s.children,o=>{r=r.set(new je(o),!0)}),wr(t,new Aa(s.path,r,n))}else return[]}function Ao(t,e,n){return wr(t,new Mi(Su(),e,n))}function q0(t,e,n){const s=Xe.fromObject(n);return wr(t,new cr(Su(),e,s))}function G0(t,e){return wr(t,new co(Su(),e))}function Y0(t,e,n){const s=xu(t,n);if(s){const i=Mu(s),r=i.path,o=i.queryId,a=tn(r,e),c=new co(ku(o),a);return Pu(t,r,c)}else return[]}function Oa(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||h_(o,e))){const c=H0(o,e,n,s);W0(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const u=c.removed;if(a=c.events,!i){const d=u.findIndex(v=>v._queryParams.loadsAllData())!==-1,f=t.syncPointTree_.findOnPath(r,(v,g)=>ai(g));if(d&&!f){const v=t.syncPointTree_.subtree(r);if(!v.isEmpty()){const g=X0(v);for(let b=0;b<g.length;++b){const T=g[b],E=T.query,N=m_(t,T);t.listenProvider_.startListening(zr(E),uo(t,E),N.hashFn,N.onComplete)}}}!f&&u.length>0&&!s&&(d?t.listenProvider_.stopListening(zr(e),null):u.forEach(v=>{const g=t.queryToTagMap.get(Za(v));t.listenProvider_.stopListening(zr(v),g)}))}Z0(t,u)}return a}function p_(t,e,n,s){const i=xu(t,s);if(i!=null){const r=Mu(i),o=r.path,a=r.queryId,c=tn(o,e),u=new Mi(ku(a),c,n);return Pu(t,o,u)}else return[]}function Q0(t,e,n,s){const i=xu(t,s);if(i){const r=Mu(i),o=r.path,a=r.queryId,c=tn(o,e),u=Xe.fromObject(n),d=new cr(ku(a),c,u);return Pu(t,o,d)}else return[]}function Sc(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(v,g)=>{const b=tn(v,i);r=r||Zs(g,b),o=o||ai(g)});let a=t.syncPointTree_.get(i);a?(o=o||ai(a),r=r||Zs(a,We())):(a=new l_,t.syncPointTree_=t.syncPointTree_.set(i,a));let c;r!=null?c=!0:(c=!1,r=ve.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((g,b)=>{const T=Zs(b,We());T&&(r=r.updateImmediateChild(g,T))}));const u=h_(a,e);if(!u&&!e._queryParams.loadsAllData()){const v=Za(e);q(!t.queryToTagMap.has(v),"View does not exist, but we have a tag");const g=eS();t.queryToTagMap.set(v,g),t.tagToQueryMap.set(g,v)}const d=Ja(t.pendingWriteTree_,i);let f=$0(a,e,n,d,r,c);if(!u&&!o&&!s){const v=d_(a,e);f=f.concat(tS(t,e,v))}return f}function Ru(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const c=tn(o,e),u=Zs(a,c);if(u)return u});return n_(i,e,r,n,!0)}function J0(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(u,d)=>{const f=tn(u,n);s=s||Zs(d,f)});let i=t.syncPointTree_.get(n);i?s=s||Zs(i,We()):(i=new l_,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new oi(s,!0,!1):null,a=Ja(t.pendingWriteTree_,e._path),c=c_(i,e,a,r?o.getNode():ve.EMPTY_NODE,r);return D0(c)}function wr(t,e){return v_(e,t.syncPointTree_,null,Ja(t.pendingWriteTree_,We()))}function v_(t,e,n,s){if(Ne(t.path))return __(t,e,n,s);{const i=e.get(We());n==null&&i!=null&&(n=Zs(i,We()));let r=[];const o=Ae(t.path),a=t.operationForChild(o),c=e.children.get(o);if(c&&a){const u=n?n.getImmediateChild(o):null,d=s_(s,o);r=r.concat(v_(a,c,u,d))}return i&&(r=r.concat(Nu(i,t,s,n))),r}}function __(t,e,n,s){const i=e.get(We());n==null&&i!=null&&(n=Zs(i,We()));let r=[];return e.children.inorderTraversal((o,a)=>{const c=n?n.getImmediateChild(o):null,u=s_(s,o),d=t.operationForChild(o);d&&(r=r.concat(__(d,a,c,u)))}),i&&(r=r.concat(Nu(i,t,s,n))),r}function m_(t,e){const n=e.query,s=uo(t,n);return{hashFn:()=>(P0(e)||ve.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?Y0(t,n._path,s):G0(t,n._path);{const r=GI(i,n);return Oa(t,n,null,r)}}}}function uo(t,e){const n=Za(e);return t.queryToTagMap.get(n)}function Za(t){return t._path.toString()+"$"+t._queryIdentifier}function xu(t,e){return t.tagToQueryMap.get(e)}function Mu(t){const e=t.indexOf("$");return q(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new je(t.substr(0,e))}}function Pu(t,e,n){const s=t.syncPointTree_.get(e);q(s,"Missing sync point for query tag that we're tracking");const i=Ja(t.pendingWriteTree_,e);return Nu(s,n,i,null)}function X0(t){return t.fold((e,n,s)=>{if(n&&ai(n))return[Xa(n)];{let i=[];return n&&(i=u_(n)),jt(s,(r,o)=>{i=i.concat(o)}),i}})}function zr(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(j0())(t._repo,t._path):t}function Z0(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=Za(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function eS(){return z0++}function tS(t,e,n){const s=e._path,i=uo(t,e),r=m_(t,n),o=t.listenProvider_.startListening(zr(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)q(!ai(a.value),"If we're adding a query, it shouldn't be shadowed");else{const c=a.fold((u,d,f)=>{if(!Ne(u)&&d&&ai(d))return[Xa(d).query];{let v=[];return d&&(v=v.concat(u_(d).map(g=>g.query))),jt(f,(g,b)=>{v=v.concat(b)}),v}});for(let u=0;u<c.length;++u){const d=c[u];t.listenProvider_.stopListening(zr(d),uo(t,d))}}return o}/**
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
 */class Du{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Du(n)}node(){return this.node_}}class Ou{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=gt(this.path_,e);return new Ou(this.syncTree_,n)}node(){return Ru(this.syncTree_,this.path_)}}const nS=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},Xh=function(t,e,n){if(!t||typeof t!="object")return t;if(q(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return sS(t[".sv"],e,n);if(typeof t[".sv"]=="object")return iS(t[".sv"],e);q(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},sS=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:q(!1,"Unexpected server value: "+t)}},iS=function(t,e,n){t.hasOwnProperty("increment")||q(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&q(!1,"Unexpected increment value: "+s);const i=e.node();if(q(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},g_=function(t,e,n,s){return Lu(e,new Ou(n,t),s)},y_=function(t,e,n){return Lu(t,new Du(e),n)};function Lu(t,e,n){const s=t.getPriority().val(),i=Xh(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=Xh(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new Ut(a,At(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Ut(i))),o.forEachChild(ct,(a,c)=>{const u=Lu(c,e.getImmediateChild(a),n);u!==c&&(r=r.updateImmediateChild(a,u))}),r}}/**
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
 */class Fu{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function Uu(t,e){let n=e instanceof je?e:new je(e),s=t,i=Ae(n);for(;i!==null;){const r=or(s.node.children,i)||{children:{},childCount:0};s=new Fu(i,s,r),n=Ze(n),i=Ae(n)}return s}function br(t){return t.node.value}function w_(t,e){t.node.value=e,kc(t)}function b_(t){return t.node.childCount>0}function rS(t){return br(t)===void 0&&!b_(t)}function el(t,e){jt(t.node.children,(n,s)=>{e(new Fu(n,t,s))})}function E_(t,e,n,s){n&&e(t),el(t,i=>{E_(i,e,!0)})}function oS(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function No(t){return new je(t.parent===null?t.name:No(t.parent)+"/"+t.name)}function kc(t){t.parent!==null&&aS(t.parent,t.name,t)}function aS(t,e,n){const s=rS(n),i=cs(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,kc(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,kc(t))}/**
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
 */const lS=/[\[\].#$\/\u0000-\u001F\u007F]/,cS=/[\[\].#$\u0000-\u001F\u007F]/,Fl=10*1024*1024,Bu=function(t){return typeof t=="string"&&t.length!==0&&!lS.test(t)},I_=function(t){return typeof t=="string"&&t.length!==0&&!cS.test(t)},uS=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),I_(t)},Cc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!du(t)||t&&typeof t=="object"&&cs(t,".sv")},dS=function(t,e,n,s){tl(ja(t,"value"),e,n)},tl=function(t,e,n){const s=n instanceof je?new A1(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+_i(s));if(typeof e=="function")throw new Error(t+"contains a function "+_i(s)+" with contents = "+e.toString());if(du(e))throw new Error(t+"contains "+e.toString()+" "+_i(s));if(typeof e=="string"&&e.length>Fl/3&&za(e)>Fl)throw new Error(t+"contains a string greater than "+Fl+" utf8 bytes "+_i(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(jt(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Bu(o)))throw new Error(t+" contains an invalid key ("+o+") "+_i(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);N1(s,o),tl(t,a,s),R1(s)}),i&&r)throw new Error(t+' contains ".value" child '+_i(s)+" in addition to actual children.")}},hS=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=ro(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Bu(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(T1);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&Nn(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},fS=function(t,e,n,s){const i=ja(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];jt(e,(o,a)=>{const c=new je(o);if(tl(i,a,gt(n,c)),_u(c)===".priority"&&!Cc(a))throw new Error(i+"contains an invalid value for '"+c.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(c)}),hS(i,r)},Wu=function(t,e,n,s){if(!I_(n))throw new Error(ja(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},pS=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Wu(t,e,n)},S_=function(t,e){if(Ae(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},vS=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Bu(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!uS(n))throw new Error(ja(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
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
 */class _S{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function nl(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!mu(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function k_(t,e,n){nl(t,n),C_(t,s=>mu(s,e))}function Mn(t,e,n){nl(t,n),C_(t,s=>Nn(s,e)||Nn(e,s))}function C_(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(mS(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function mS(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();$r&&Vt("event: "+n.toString()),yr(s)}}}/**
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
 */const gS="repo_interrupt",yS=25;class wS{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new _S,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Ta(),this.transactionQueueTree_=new Fu,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function bS(t,e,n){if(t.stats_=pu(t.repoInfo_),t.forceRestClient_||XI())t.server_=new Ca(t.repoInfo_,(s,i,r,o)=>{Zh(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>ef(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Rt(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new Is(t.repoInfo_,e,(s,i,r,o)=>{Zh(t,s,i,r,o)},s=>{ef(t,s)},s=>{IS(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=s1(t.repoInfo_,()=>new n0(t.stats_,t.server_)),t.infoData_=new J1,t.infoSyncTree_=new Jh({startListening:(s,i,r,o)=>{let a=[];const c=t.infoData_.getNode(s._path);return c.isEmpty()||(a=Ao(t.infoSyncTree_,s._path,c),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),$u(t,"connected",!1),t.serverSyncTree_=new Jh({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,c)=>{const u=o(a,c);Mn(t.eventQueue_,s._path,u)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function ES(t){const n=t.infoData_.getNode(new je(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function sl(t){return nS({timestamp:ES(t)})}function Zh(t,e,n,s,i){t.dataUpdateCount++;const r=new je(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const c=va(n,u=>At(u));o=Q0(t.serverSyncTree_,r,c,i)}else{const c=At(n);o=p_(t.serverSyncTree_,r,c,i)}else if(s){const c=va(n,u=>At(u));o=q0(t.serverSyncTree_,r,c)}else{const c=At(n);o=Ao(t.serverSyncTree_,r,c)}let a=r;o.length>0&&(a=dr(t,r)),Mn(t.eventQueue_,a,o)}function ef(t,e){$u(t,"connected",e),e===!1&&TS(t)}function IS(t,e){jt(e,(n,s)=>{$u(t,n,s)})}function $u(t,e,n){const s=new je("/.info/"+e),i=At(n);t.infoData_.updateSnapshot(s,i);const r=Ao(t.infoSyncTree_,s,i);Mn(t.eventQueue_,s,r)}function Hu(t){return t.nextWriteId_++}function SS(t,e,n){const s=J0(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=At(i).withIndex(e._queryParams.getIndex());Sc(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=Ao(t.serverSyncTree_,e._path,r);else{const a=uo(t.serverSyncTree_,e);o=p_(t.serverSyncTree_,e._path,r,a)}return Mn(t.eventQueue_,e._path,o),Oa(t.serverSyncTree_,e,n,null,!0),r},i=>(Ro(t,"get for query "+Rt(e)+" failed: "+i),Promise.reject(new Error(i))))}function kS(t,e,n,s,i){Ro(t,"set",{path:e.toString(),value:n,priority:s});const r=sl(t),o=At(n,s),a=Ru(t.serverSyncTree_,e),c=y_(o,a,r),u=Hu(t),d=f_(t.serverSyncTree_,e,c,u,!0);nl(t.eventQueue_,d),t.server_.put(e.toString(),o.val(!0),(v,g)=>{const b=v==="ok";b||nn("set at "+e+" failed: "+v);const T=Ks(t.serverSyncTree_,u,!b);Mn(t.eventQueue_,e,T),Tc(t,i,v,g)});const f=ju(t,e);dr(t,f),Mn(t.eventQueue_,f,[])}function CS(t,e,n,s){Ro(t,"update",{path:e.toString(),value:n});let i=!0;const r=sl(t),o={};if(jt(n,(a,c)=>{i=!1,o[a]=g_(gt(e,a),At(c),t.serverSyncTree_,r)}),i)Vt("update() called with empty data.  Don't do anything."),Tc(t,s,"ok",void 0);else{const a=Hu(t),c=K0(t.serverSyncTree_,e,o,a);nl(t.eventQueue_,c),t.server_.merge(e.toString(),n,(u,d)=>{const f=u==="ok";f||nn("update at "+e+" failed: "+u);const v=Ks(t.serverSyncTree_,a,!f),g=v.length>0?dr(t,e):e;Mn(t.eventQueue_,g,v),Tc(t,s,u,d)}),jt(n,u=>{const d=ju(t,gt(e,u));dr(t,d)}),Mn(t.eventQueue_,e,[])}}function TS(t){Ro(t,"onDisconnectEvents");const e=sl(t),n=Ta();gc(t.onDisconnect_,We(),(i,r)=>{const o=g_(i,r,t.serverSyncTree_,e);Xv(n,i,o)});let s=[];gc(n,We(),(i,r)=>{s=s.concat(Ao(t.serverSyncTree_,i,r));const o=ju(t,i);dr(t,o)}),t.onDisconnect_=Ta(),Mn(t.eventQueue_,We(),s)}function AS(t,e,n){let s;Ae(e._path)===".info"?s=Sc(t.infoSyncTree_,e,n):s=Sc(t.serverSyncTree_,e,n),k_(t.eventQueue_,e._path,s)}function tf(t,e,n){let s;Ae(e._path)===".info"?s=Oa(t.infoSyncTree_,e,n):s=Oa(t.serverSyncTree_,e,n),k_(t.eventQueue_,e._path,s)}function NS(t){t.persistentConnection_&&t.persistentConnection_.interrupt(gS)}function Ro(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),Vt(n,...e)}function Tc(t,e,n,s){e&&yr(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function T_(t,e,n){return Ru(t.serverSyncTree_,e,n)||ve.EMPTY_NODE}function Vu(t,e=t.transactionQueueTree_){if(e||il(t,e),br(e)){const n=N_(t,e);q(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&RS(t,No(e),n)}else b_(e)&&el(e,n=>{Vu(t,n)})}function RS(t,e,n){const s=n.map(u=>u.currentWriteId),i=T_(t,e,s);let r=i;const o=i.hash();for(let u=0;u<n.length;u++){const d=n[u];q(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const f=tn(e,d.path);r=r.updateChild(f,d.currentOutputSnapshotRaw)}const a=r.val(!0),c=e;t.server_.put(c.toString(),a,u=>{Ro(t,"transaction put response",{path:c.toString(),status:u});let d=[];if(u==="ok"){const f=[];for(let v=0;v<n.length;v++)n[v].status=2,d=d.concat(Ks(t.serverSyncTree_,n[v].currentWriteId)),n[v].onComplete&&f.push(()=>n[v].onComplete(null,!0,n[v].currentOutputSnapshotResolved)),n[v].unwatcher();il(t,Uu(t.transactionQueueTree_,e)),Vu(t,t.transactionQueueTree_),Mn(t.eventQueue_,e,d);for(let v=0;v<f.length;v++)yr(f[v])}else{if(u==="datastale")for(let f=0;f<n.length;f++)n[f].status===3?n[f].status=4:n[f].status=0;else{nn("transaction at "+c.toString()+" failed: "+u);for(let f=0;f<n.length;f++)n[f].status=4,n[f].abortReason=u}dr(t,e)}},o)}function dr(t,e){const n=A_(t,e),s=No(n),i=N_(t,n);return xS(t,i,s),s}function xS(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const c=e[a],u=tn(n,c.path);let d=!1,f;if(q(u!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),c.status===4)d=!0,f=c.abortReason,i=i.concat(Ks(t.serverSyncTree_,c.currentWriteId,!0));else if(c.status===0)if(c.retryCount>=yS)d=!0,f="maxretry",i=i.concat(Ks(t.serverSyncTree_,c.currentWriteId,!0));else{const v=T_(t,c.path,o);c.currentInputSnapshot=v;const g=e[a].update(v.val());if(g!==void 0){tl("transaction failed: Data returned ",g,c.path);let b=At(g);typeof g=="object"&&g!=null&&cs(g,".priority")||(b=b.updatePriority(v.getPriority()));const E=c.currentWriteId,N=sl(t),R=y_(b,v,N);c.currentOutputSnapshotRaw=b,c.currentOutputSnapshotResolved=R,c.currentWriteId=Hu(t),o.splice(o.indexOf(E),1),i=i.concat(f_(t.serverSyncTree_,c.path,R,c.currentWriteId,c.applyLocally)),i=i.concat(Ks(t.serverSyncTree_,E,!0))}else d=!0,f="nodata",i=i.concat(Ks(t.serverSyncTree_,c.currentWriteId,!0))}Mn(t.eventQueue_,n,i),i=[],d&&(e[a].status=2,(function(v){setTimeout(v,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(f==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(f),!1,null))))}il(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)yr(s[a]);Vu(t,t.transactionQueueTree_)}function A_(t,e){let n,s=t.transactionQueueTree_;for(n=Ae(e);n!==null&&br(s)===void 0;)s=Uu(s,n),e=Ze(e),n=Ae(e);return s}function N_(t,e){const n=[];return R_(t,e,n),n.sort((s,i)=>s.order-i.order),n}function R_(t,e,n){const s=br(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);el(e,i=>{R_(t,i,n)})}function il(t,e){const n=br(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,w_(e,n.length>0?n:void 0)}el(e,s=>{il(t,s)})}function ju(t,e){const n=No(A_(t,e)),s=Uu(t.transactionQueueTree_,e);return oS(s,i=>{Ul(t,i)}),Ul(t,s),E_(s,i=>{Ul(t,i)}),n}function Ul(t,e){const n=br(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(q(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(q(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Ks(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));r===-1?w_(e,void 0):n.length=r+1,Mn(t.eventQueue_,No(e),i);for(let o=0;o<s.length;o++)yr(s[o])}}/**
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
 */function MS(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function PS(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):nn(`Invalid query segment '${n}' in query '${t}'`)}return e}const nf=function(t,e){const n=DS(t),s=n.namespace;n.domain==="firebase.com"&&Ts(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&Ts("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||VI();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Dv(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new je(n.pathString)}},DS=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",c=443;if(typeof t=="string"){let u=t.indexOf("//");u>=0&&(a=t.substring(0,u-1),t=t.substring(u+2));let d=t.indexOf("/");d===-1&&(d=t.length);let f=t.indexOf("?");f===-1&&(f=t.length),e=t.substring(0,Math.min(d,f)),d<f&&(i=MS(t.substring(d,f)));const v=PS(t.substring(Math.min(t.length,f)));u=e.indexOf(":"),u>=0?(o=a==="https"||a==="wss",c=parseInt(e.substring(u+1),10)):u=e.length;const g=e.slice(0,u);if(g.toLowerCase()==="localhost")n="localhost";else if(g.split(".").length<=2)n=g;else{const b=e.indexOf(".");s=e.substring(0,b).toLowerCase(),n=e.substring(b+1),r=s}"ns"in v&&(r=v.ns)}return{host:e,port:c,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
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
 */class OS{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Rt(this.snapshot.exportVal())}}class LS{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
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
 */class x_{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return q(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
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
 */class xo{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return Ne(this._path)?null:_u(this._path)}get ref(){return new Ns(this._repo,this._path)}get _queryIdentifier(){const e=$h(this._queryParams),n=hu(e);return n==="{}"?"default":n}get _queryObject(){return $h(this._queryParams)}isEqual(e){if(e=Gt(e),!(e instanceof xo))return!1;const n=this._repo===e._repo,s=mu(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+C1(this._path)}}function FS(t,e){if(t._orderByCalled===!0)throw new Error(e+": You can't combine multiple orderBy calls.")}function US(t){let e=null,n=null;if(t.hasStart()&&(e=t.getIndexStartValue()),t.hasEnd()&&(n=t.getIndexEndValue()),t.getIndex()===bi){const s="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",i="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(t.hasStart()){if(t.getIndexStartName()!==xi)throw new Error(s);if(typeof e!="string")throw new Error(i)}if(t.hasEnd()){if(t.getIndexEndName()!==ii)throw new Error(s);if(typeof n!="string")throw new Error(i)}}else if(t.getIndex()===ct){if(e!=null&&!Cc(e)||n!=null&&!Cc(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(q(t.getIndex()instanceof wu||t.getIndex()===Qv,"unknown index type."),e!=null&&typeof e=="object"||n!=null&&typeof n=="object")throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}class Ns extends xo{constructor(e,n){super(e,n,new Eu,!1)}get parent(){const e=Vv(this._path);return e===null?null:new Ns(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class ho{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new je(e),s=Ac(this.ref,e);return new ho(this._node.getChild(n),s,ct)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new ho(i,Ac(this.ref,s),ct)))}hasChild(e){const n=new je(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function _t(t,e){return t=Gt(t),t._checkNotDeleted("ref"),e!==void 0?Ac(t._root,e):t._root}function Ac(t,e){return t=Gt(t),Ae(t._path)===null?pS("child","path",e):Wu("child","path",e),new Ns(t._repo,gt(t._path,e))}function zu(t){return S_("remove",t._path),Er(t,null)}function Er(t,e){t=Gt(t),S_("set",t._path),dS("set",e,t._path);const n=new yo;return kS(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Ku(t,e){fS("update",e,t._path);const n=new yo;return CS(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function La(t){t=Gt(t);const e=new x_(()=>{}),n=new rl(e);return SS(t._repo,t,n).then(s=>new ho(s,new Ns(t._repo,t._path),t._queryParams.getIndex()))}class rl{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new OS("value",this,new ho(e.snapshotNode,new Ns(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new LS(this,e,n):null}matches(e){return e instanceof rl?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function BS(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const c=n,u=(d,f)=>{tf(t._repo,t,a),c(d,f)};u.userCallback=n.userCallback,u.context=n.context,n=u}const o=new x_(n,r||void 0),a=new rl(o);return AS(t._repo,t,a),()=>tf(t._repo,t,a)}function Us(t,e,n,s){return BS(t,"value",e,n,s)}class M_{}class WS extends M_{constructor(e){super(),this._limit=e,this.type="limitToLast"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new xo(e._repo,e._path,Y1(e._queryParams,this._limit),e._orderByCalled)}}function Bl(t){if(typeof t!="number"||Math.floor(t)!==t||t<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new WS(t)}class $S extends M_{constructor(e){super(),this._path=e,this.type="orderByChild"}_apply(e){FS(e,"orderByChild");const n=new je(this._path);if(Ne(n))throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");const s=new wu(n),i=Q1(e._queryParams,s);return US(i),new xo(e._repo,e._path,i,!0)}}function Wl(t){if(t==="$key")throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if(t==="$priority")throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if(t==="$value")throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return Wu("orderByChild","path",t),new $S(t)}function $l(t,...e){let n=Gt(t);for(const s of e)n=s._apply(n);return n}U0(Ns);V0(Ns);/**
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
 */const HS="FIREBASE_DATABASE_EMULATOR_HOST",Nc={};let VS=!1;function jS(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=vr(r);t.repoInfo_=new Dv(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function zS(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||Ts("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),Vt("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=nf(r,i),a=o.repoInfo,c;typeof process<"u"&&Ih&&(c=Ih[HS]),c?(r=`http://${c}?ns=${a.namespace}`,o=nf(r,i),a=o.repoInfo):o.repoInfo.secure;const u=new e1(t.name,t.options,e);vS("Invalid Firebase Database URL",o),Ne(o.path)||Ts("Database URL must point to the root of a Firebase Database (not including a child path).");const d=qS(a,t,u,new ZI(t,n));return new GS(d,t)}function KS(t,e){const n=Nc[e];(!n||n[t.key]!==t)&&Ts(`Database ${e}(${t.repoInfo_}) has already been deleted.`),NS(t),delete n[t.key]}function qS(t,e,n,s){let i=Nc[e.name];i||(i={},Nc[e.name]=i);let r=i[t.toURLString()];return r&&Ts("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new wS(t,VS,n,s),i[t.toURLString()]=r,r}class GS{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(bS(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ns(this._repo,We())),this._rootInternal}_delete(){return this._rootInternal!==null&&(KS(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Ts("Cannot call "+e+" on a deleted database.")}}function YS(t=Fp(),e){const n=tu(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Gy("database");s&&QS(n,...s)}return n}function QS(t,e,n,s={}){t=Gt(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&Ti(s,r.repoInfo_.emulatorOptions))return;Ts("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&Ts('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new ta(ta.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:Yy(s.mockUserToken,t.app.options.projectId);o=new ta(a)}vr(e)&&(Rp(e),xp("Database",!0)),jS(r,i,s,o)}/**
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
 */function JS(t){FI(mr),ar(new Ai("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return zS(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),Js(Sh,kh,t),Js(Sh,kh,"esm2017")}/**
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
 */const XS={".sv":"timestamp"};function as(){return XS}Is.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};Is.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};JS();var ZS="firebase",ek="11.10.0";/**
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
 */Js(ZS,ek,"app");const tk={},Vi=tk??{},nk={apiKey:Vi.VITE_FIREBASE_API_KEY||"AIzaSyApiJhMKgnDLgJ3SP8GFIgoaq4AyG1SIk0",authDomain:Vi.VITE_FIREBASE_AUTH_DOMAIN||"guardpulse-laptop-sg.firebaseapp.com",databaseURL:Vi.VITE_FIREBASE_DATABASE_URL||"https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:Vi.VITE_FIREBASE_PROJECT_ID||"guardpulse-laptop-sg",appId:Vi.VITE_FIREBASE_APP_ID||void 0},sk=Vi.VITE_UPDATE_MANIFEST_URL||"https://github.com/rohan-js/guardpulse-laptop/releases/latest/download/manifest.json",P_=Lp(nk),$o=OI(P_),mt=YS(P_),Fe={SYNC_PROTOCOL_VERSION:2,MAX_DAILY_LIMIT_MINUTES:1440,MAX_CUSTOM_DOMAINS:100,WINDOWS_TASK_MANAGER:"guardpulse.windows.taskmgr",WINDOWS_COMMAND_LINE:"guardpulse.windows.commandline",WINDOWS_REGISTRY_EDITOR:"guardpulse.windows.registry",WINDOWS_SETTINGS:"guardpulse.windows.settings",WINDOWS_INSTALLERS:"guardpulse.windows.installers",COMMAND_RESCAN_APPS:"rescanApps",COMMAND_RESET_TODAY:"resetToday",COMMAND_UNPAIR:"unpair",COMMAND_OPEN_SETUP:"openSetup",COMMAND_FETCH_LOGS:"fetchLogs",COMMAND_CAPTURE_SNAPSHOT:"captureSnapshot",COMMAND_GRANT_BONUS:"grantBonus",COMMAND_CHECK_UPDATE:"checkUpdate",UNLOCK_PENDING:"pending",UNLOCK_APPROVED:"approved",UNLOCK_DENIED:"denied",UNLOCK_EXPIRED:"expired",UNLOCK_APPROVAL_ONE_VISIT:"oneVisit",UNLOCK_APPROVAL_TIMED:"timed",SYNC_STATUS_APPLIED:"applied",SYNC_STATUS_FAILED:"failed",UNLOCK_15:9e5,UNLOCK_30:18e5},Or=["mon","tue","wed","thu","fri","sat","sun"],D_=[{pkg:"com.guardpulse.policy.settings_apps",label:"Settings: Apps"},{pkg:"com.guardpulse.policy.settings_developer_options",label:"Settings: Developer options"},{pkg:"com.guardpulse.policy.settings_security_restrictions",label:"Settings: Security & restrictions"},{pkg:"com.guardpulse.policy.settings_accessibility",label:"Settings: Accessibility"},{pkg:"com.guardpulse.policy.settings_reset",label:"Settings: Reset"}],ik=[Fe.WINDOWS_TASK_MANAGER,Fe.WINDOWS_COMMAND_LINE,Fe.WINDOWS_REGISTRY_EDITOR,Fe.WINDOWS_SETTINGS,Fe.WINDOWS_INSTALLERS],rk=[...D_.map(t=>t.pkg),...ik],sf={[Fe.WINDOWS_TASK_MANAGER]:"Task Manager",[Fe.WINDOWS_COMMAND_LINE]:"Command Prompt & PowerShell",[Fe.WINDOWS_REGISTRY_EDITOR]:"Registry Editor",[Fe.WINDOWS_SETTINGS]:"Windows Settings",[Fe.WINDOWS_INSTALLERS]:"Installers"};function Mo(t){if(sf[t])return sf[t];const e=D_.find(s=>s.pkg===t);if(e)return e.label;const n=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return n>=0?t.slice(n+1):t}function ok(t){return t===Fe.COMMAND_OPEN_SETUP?6e4:t===Fe.COMMAND_UNPAIR?6e5:3e5}function fo(t){let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Kr(t){let e=t.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";const n=atob(e),s=new Uint8Array(n.length);for(let i=0;i<n.length;i++)s[i]=n.charCodeAt(i);return s}function ei(t){return fo(new TextEncoder().encode(t))}function ol(t){try{const e=Kr(t),n=new TextDecoder("utf-8",{fatal:!0}).decode(e);return/[\u0000-\u001f]/.test(n)?t:n}catch{return t}}function Po(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{const e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}function Ee(t){return typeof t=="string"?t.length?t:null:t!=null?String(t):null}function fe(t){if(t==null)return null;if(typeof t=="number")return Number.isFinite(t)?t:null;if(typeof t=="string"&&t.trim()!==""){const e=Number(t);return Number.isFinite(e)?e:null}return null}function ft(t){if(t===!0||t===1)return!0;if(t===!1||t===0)return!1;if(typeof t=="string"){if(t==="true"||t==="1")return!0;if(t==="false"||t==="0")return!1}return null}function Rc(t){let e=String(t??"").trim().toLowerCase();if(e.startsWith("http://")?e=e.slice(7):e.startsWith("https://")&&(e=e.slice(8)),e=e.replace(/\/+$/,""),!e||e.length>253||e.includes("..")||e.startsWith("-")||e.startsWith("."))return null;const n=e.indexOf("/"),s=n>=0?e.slice(0,n):e,i=n>=0?e.slice(n+1):"",r=s.split(".");if(r.length<2)return null;for(const a of r)if(!a||a.length>63||a.startsWith("-")||a.endsWith("-")||!/^[a-z0-9-]+$/.test(a))return null;const o=r[r.length-1];return o.length<2||!/^[a-z]+$/.test(o)||i&&!/^[a-z0-9/\-_.?=&]+$/.test(i)?null:e}function O_(t){if(!t)return[];let e;if(Array.isArray(t))e=t;else if(typeof t=="object"){const i=Object.entries(t);i.sort(([r],[o])=>(parseInt(r,10)||0)-(parseInt(o,10)||0)),e=i.map(([,r])=>r)}else return[];const n=new Set,s=[];for(const i of e){if(typeof i!="string")continue;const r=i.trim();if(!r)continue;const o=r.toLowerCase();if(!n.has(o)&&(n.add(o),s.push(r),s.length>=Fe.MAX_CUSTOM_DOMAINS))break}return s}function ak(t,e){if(!t||!e)return!1;const n=o=>o.trim().replace(/^v/i,"").split("-")[0].split(".").map(a=>parseInt(a,10)||0),s=n(t),i=n(e),r=Math.max(s.length,i.length);for(let o=0;o<r;o++){const a=s[o]??0,c=i[o]??0;if(a!==c)return a>c}return!1}function rf(t){const e={};if(!t||typeof t!="object"||Array.isArray(t))return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=Ee(i.packageName);if(!r)throw new Error("App package is missing");if(ei(r)!==n)throw new Error("App policy key does not match package");const o=Ee(i.packageKey);if(o&&o!==n)throw new Error("App package key does not match policy key");const a=ft(i.manualBlocked);if(a==null)throw new Error("App manualBlocked flag is missing");let c=null;if(i.dailyLimitMinutes!=null){const d=fe(i.dailyLimitMinutes);if(d==null)throw new Error("App daily limit is invalid");if(d<1||d>Fe.MAX_DAILY_LIMIT_MINUTES)throw new Error("App daily limit is out of range");c=d}let u=null;if(i.sessionLimitMinutes!=null){const d=fe(i.sessionLimitMinutes);if(d==null)throw new Error("App session limit is invalid");if(d<1||d>Fe.MAX_DAILY_LIMIT_MINUTES)throw new Error("App session limit is out of range");u=d}e[r]={packageKey:n,packageName:r,manualBlocked:a,dailyLimitMinutes:c,sessionLimitMinutes:u,updatedAt:fe(i.updatedAt)}}return e}function qu(t){if(t==null||t===""||t==="null")return{status:"missing",snapshot:null,error:null};let e=t;if(typeof t=="string"){if(t.trim()===""||t.trim()==="null")return{status:"missing",snapshot:null,error:null};try{e=JSON.parse(t)}catch(r){return{status:"invalid",snapshot:null,error:"Control payload is not valid JSON: "+r.message}}}if(!e||typeof e!="object"||Array.isArray(e))return{status:"invalid",snapshot:null,error:"Control snapshot is not an object"};const n=e,s=fe(n.schemaVersion);if(s!==Fe.SYNC_PROTOCOL_VERSION)return{status:"invalid",snapshot:null,error:`Unsupported control schema: ${s??"missing"}`};const i=Ee(n.revisionId);if(!i)return{status:"invalid",snapshot:null,error:"Control revision is missing"};try{const r=rf(n.apps),o={};if(n.modes&&typeof n.modes=="object"&&!Array.isArray(n.modes))for(const[A,Z]of Object.entries(n.modes)){if(!Z||typeof Z!="object")continue;const W=Z,te=Ee(W.modeId)??A;if(!te||te!==A)continue;const $=(Ee(W.name)||"").trim();$&&(o[te]={modeId:te,name:$,apps:rf(W.apps),createdAt:fe(W.createdAt),updatedAt:fe(W.updatedAt)})}let a=null;if(n.activeMode&&typeof n.activeMode=="object"){const A=n.activeMode,Z=Ee(A.modeId);Z&&o[Z]&&(a={modeId:Z,modeName:Ee(A.modeName),activatedAt:fe(A.activatedAt)})}let c={enabled:!1,until:0,startedAt:null,startedBy:null};if(n.safeMode&&typeof n.safeMode=="object"){const A=n.safeMode,Z=ft(A.enabled),W=fe(A.until);Z!=null&&W!=null&&!(Z&&W<=0)&&(c={enabled:Z,until:W,startedAt:fe(A.startedAt),startedBy:Ee(A.startedBy)})}let u=null;if(n.pin&&typeof n.pin=="object"){const A=n.pin,Z=Ee(A.salt),W=Ee(A.hash),te=fe(A.version)??1,$=Ee(A.algorithm),ee=fe(A.iterations);Z&&W&&(te===1||te===2)&&(te!==2||$==="PBKDF2WithHmacSHA256"&&ee!=null&&ee>=21e4&&ee<=1e6)&&(u={salt:Z,hash:W,version:te,algorithm:$,iterations:ee,updatedAt:fe(A.updatedAt)})}let d=null;if(n.schedule&&typeof n.schedule=="object"){const A=n.schedule,Z=ft(A.enabled),W=fe(A.startMinute),te=fe(A.endMinute);if(Z==null||W==null||te==null)throw new Error("Schedule window is missing");if(W<0||W>1439||te<0||te>1439)throw new Error("Schedule window is out of range");let $=null;if(A.weeklyWindows&&typeof A.weeklyWindows=="object"&&!Array.isArray(A.weeklyWindows)){const ee=new Set(Or),G={};for(const[L,le]of Object.entries(A.weeklyWindows)){const Q=L.trim().toLowerCase();if(!ee.has(Q))continue;const ce=Array.isArray(le)?le:le&&typeof le=="object"?Object.values(le):null;if(!ce)continue;const re=[];for(const _e of ce){if(!_e||typeof _e!="object")continue;const ue=_e,ye=fe(ue.startMinute),Ce=fe(ue.endMinute);if(ye==null||Ce==null)throw new Error("Schedule window is missing");if(ye<0||ye>1439||Ce<0||Ce>1439)throw new Error("Schedule window is out of range");re.push({startMinute:ye,endMinute:Ce})}re.length&&(G[Q]=re)}Object.keys(G).length&&($=G)}d={enabled:Z,startMinute:W,endMinute:te,weeklyWindows:$}}let f=null;if(n.budget&&typeof n.budget=="object"){const A=fe(n.budget.dailyLimitMinutes);if(A==null)throw new Error("Budget limit is missing");if(A<1||A>1440)throw new Error("Budget limit is out of range");f={dailyLimitMinutes:A}}let v=null;if(n.contentFilter&&typeof n.contentFilter=="object"){const A=n.contentFilter;v={social:ft(A.social)===!0,gambling:ft(A.gambling)===!0,adult:ft(A.adult)===!0,gaming:ft(A.gaming)===!0}}let g=null;if(n.allowlist&&typeof n.allowlist=="object"){const A=ft(n.allowlist.enabled);if(A==null)throw new Error("Allowlist enabled flag is missing");g={enabled:A}}let b=null;if(n.exemptAdmins&&typeof n.exemptAdmins=="object"){const A=ft(n.exemptAdmins.enabled);A!=null&&(b={enabled:A})}let T=null;if(n.disableTaskManager&&typeof n.disableTaskManager=="object"){const A=ft(n.disableTaskManager.enabled);A!=null&&(T={enabled:A})}const E=O_(n.customBlockedDomains),N=E.length?E:null;let R=null;const D=Array.isArray(n.autoModes)?n.autoModes:n.autoModes&&typeof n.autoModes=="object"?Object.values(n.autoModes):null;if(D){const A=[];for(const Z of D){if(!Z||typeof Z!="object")continue;const W=Z,te=(Ee(W.modeId)||"").trim();if(!te)continue;const $=Array.isArray(W.days)?W.days:W.days&&typeof W.days=="object"?Object.values(W.days):null;if(!$)continue;const ee=$.filter(le=>typeof le=="string").map(le=>le.trim().toLowerCase()).filter(Boolean);if(!ee.length)continue;const G=fe(W.startMinute),L=fe(W.endMinute);G==null||L==null||G<0||G>1439||L<0||L>1439||A.push({modeId:te,days:ee,startMinute:G,endMinute:L})}A.length&&(R=A)}let z=null;if(n.siteRules&&typeof n.siteRules=="object"&&!Array.isArray(n.siteRules)){const A={};for(const Z of Object.values(n.siteRules)){if(!Z||typeof Z!="object")continue;const W=Z,te=Rc(W.domain);if(!te)continue;const $=ft(W.blocked)===!0;let ee=null;if(W.dailyLimitMinutes!=null){const ce=fe(W.dailyLimitMinutes);ce!=null&&ce>=1&&ce<=Fe.MAX_DAILY_LIMIT_MINUTES&&(ee=ce)}let G=null,L=null;const le=fe(W.startMinute),Q=fe(W.endMinute);le!=null&&Q!=null&&le>=0&&le<=1439&&Q>=0&&Q<=1439&&(G=le,L=Q),A[te]={domain:te,blocked:$,dailyLimitMinutes:ee,startMinute:G,endMinute:L}}Object.keys(A).length&&(z=A)}let I=null;if(n.strictFocus&&typeof n.strictFocus=="object"&&!Array.isArray(n.strictFocus)){const A=n.strictFocus,Z=ft(A.challengeRequired);I={enabled:ft(A.enabled)===!0,until:fe(A.until)??0,challengeRequired:Z!==null?Z:!0}}let O=null;if(n.guardFlags&&typeof n.guardFlags=="object"&&!Array.isArray(n.guardFlags)){const A=n.guardFlags,Z=fe(A.pomodoroMinutes)??0;O={safeSearch:ft(A.safeSearch)===!0,blockPortableApps:ft(A.blockPortableApps)===!0,blockUsbExecution:ft(A.blockUsbExecution)===!0,strictBrowserGuard:ft(A.strictBrowserGuard)===!0,pomodoroMinutes:Z>=0&&Z<=240?Z:0}}let se=null;if(n.bonus&&typeof n.bonus=="object"&&!Array.isArray(n.bonus)){const A=n.bonus,Z=fe(A.deviceBonusMinutes)??0,W=Z>=0&&Z<=Fe.MAX_DAILY_LIMIT_MINUTES?Z:0;let te=null;if(A.appBonusMinutes&&typeof A.appBonusMinutes=="object"&&!Array.isArray(A.appBonusMinutes)){const $={};for(const[ee,G]of Object.entries(A.appBonusMinutes)){const L=fe(G);if(L==null||L<0||L>Fe.MAX_DAILY_LIMIT_MINUTES)continue;const le=ol(ee)||ee;$[le]=L}Object.keys($).length&&(te=$)}se={deviceBonusMinutes:W,appBonusMinutes:te,dayKey:Ee(A.dayKey)}}return{status:"valid",snapshot:{revisionId:i,updatedAt:fe(n.updatedAt),updatedBy:Ee(n.updatedBy),apps:r,modes:o,activeMode:a,safeMode:c,pin:u,schedule:d,budget:f,contentFilter:v,allowlist:g,exemptAdmins:b,disableTaskManager:T,customDomains:N,autoModes:R,siteRules:z,strictFocus:I,guardFlags:O,bonus:se},error:null}}catch(r){return{status:"invalid",snapshot:null,error:r.message}}}function lk(t){let e={};t.activeMode&&t.modes[t.activeMode.modeId]?e={...t.modes[t.activeMode.modeId].apps}:e={...t.apps};for(const n of rk)n in e||(e[n]={packageName:n,manualBlocked:!0,dailyLimitMinutes:null,sessionLimitMinutes:null,updatedAt:null});return e}const ck={SENDING:"Offline — changes queued",WAITING:"Waiting for laptop",APPLIED:"Applied",DELAYED:"Laptop connection delayed",OFFLINE_PENDING:"Laptop offline — change pending",FAILED:"Laptop rejected latest change",TV_UPDATE_REQUIRED:"Laptop update required",IDLE:"Synchronized"};function L_(t,e){if(!t)return"offline";const n=Math.max(0,e-t);return n>9e4?"offline":n>45e3?"delayed":"live"}function uk(t,e,n,s,i,r){if(e==="invalid")return"FAILED";if(!t)return"SENDING";if(e==="valid"&&n<Fe.SYNC_PROTOCOL_VERSION)return"TV_UPDATE_REQUIRED";const o=s&&Ee(s.revisionId),a=i&&Ee(i.revisionId);return o&&a===o&&i?.status===Fe.SYNC_STATUS_FAILED?"FAILED":o&&a!==o&&r==="offline"?"OFFLINE_PENDING":o&&a!==o&&r==="delayed"?"DELAYED":o&&a!==o?"WAITING":o&&a===o?"APPLIED":r==="delayed"?"DELAYED":"IDLE"}function dk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s,r=Ee(i.packageName)||ol(n)||n;e.push({key:n,packageName:r,label:Ee(i.label)||Mo(r),blockable:i.blockable===void 0?null:!!i.blockable,protectedReason:Ee(i.protectedReason)})}return e}function hk(t,e){const n=[];if(!t||typeof t!="object")return n;for(const[s,i]of Object.entries(t)){if(!i||typeof i!="object")continue;const r=i;let o=fe(r.usageMsToday);o==null&&(o=fe(r.usageMs)),o==null&&(o=(fe(r.usageMinutesToday)??fe(r.minutes)??0)*6e4);const a=Ee(r.packageName)||ol(s)||s;n.push({key:s,packageName:a,label:e&&e[a]||Mo(a),minutes:Math.floor(o/6e4),ms:o,lockBlocked:r.lockBlocked===!0,lockReason:Ee(r.lockReason),controlRevisionId:Ee(r.controlRevisionId)})}return n}function fk(t,e){const n={};for(const s of e)n[s.key]={key:s.key,packageName:s.packageName,label:s.label,blockable:s.blockable,protectedReason:s.protectedReason,blocked:!1,dailyLimitMinutes:null,sessionLimitMinutes:null};if(t)for(const[s,i]of Object.entries(lk(t))){const r=ei(s),o=n[r];n[r]={key:r,packageName:s,label:o?.label||Mo(s),blockable:o?o.blockable:null,protectedReason:o?o.protectedReason:null,blocked:!!i.manualBlocked,dailyLimitMinutes:i.dailyLimitMinutes,sessionLimitMinutes:i.sessionLimitMinutes}}return Object.values(n).sort((s,i)=>s.label.localeCompare(i.label,void 0,{sensitivity:"base"}))}function pk(t){const e=[],n=t?.activeMode?.modeId??null;for(const[i,r]of Object.entries(t?.modes??{})){const o=Object.entries(r.apps||{}).map(([a,c])=>({key:ei(a),packageName:a,label:Mo(a),blocked:!!c.manualBlocked,dailyLimitMinutes:c.dailyLimitMinutes,sessionLimitMinutes:c.sessionLimitMinutes}));e.push({modeId:i,name:r.name,createdAt:r.createdAt,updatedAt:r.updatedAt,appCount:o.length,apps:o})}const s=n&&t?.modes[n]?t.modes[n].name:null;return{modes:e,activeId:n,activeName:s}}function vk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:Ee(i.type)||"app",appKey:Ee(i.appKey),appLabel:Ee(i.appLabel),title:Ee(i.title),url:Ee(i.url),startedAt:fe(i.startedAt)||0,endedAt:fe(i.endedAt)||0})}return e.sort((n,s)=>s.startedAt-n.startedAt)}function _k(t,e,n){const s=[];if(!t||typeof t!="object")return s;for(const[i,r]of Object.entries(t)){if(!r||typeof r!="object")continue;const o=r;if(o.status!==Fe.UNLOCK_PENDING)continue;const a=fe(o.expiresAt);if(a!=null&&a<=n)continue;const c=Ee(o.packageName)||"";s.push({requestId:i,packageName:c,label:e&&e[c]||Mo(c),reason:Ee(o.reason),note:Ee(o.note),createdAt:fe(o.createdAt),expiresAt:a})}return s.sort((i,r)=>(r.createdAt||0)-(i.createdAt||0)).slice(0,50)}function mk(t){const e=[];if(!t||typeof t!="object")return e;for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,type:Ee(i.type)||"event",message:Ee(i.message),createdAt:fe(i.createdAt)})}return e.sort((n,s)=>(s.createdAt||0)-(n.createdAt||0)).slice(0,50)}function gk(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Object.entries(t).filter(([e,n])=>n===!0&&!!e).map(([e])=>e).sort()}function yk(t){return!t||typeof t!="object"||typeof t.logs!="string"?null:{logs:t.logs,updatedAt:fe(t.updatedAt)}}function wk(t){if(!t||typeof t!="object")return null;let e=[];return Array.isArray(t.vpnAdapters)?e=t.vpnAdapters.map(String):t.vpnAdapters&&typeof t.vpnAdapters=="object"?e=Object.values(t.vpnAdapters).map(String):typeof t.vpnAdapters=="string"&&t.vpnAdapters.trim()?e=[t.vpnAdapters.trim()]:typeof t.vpnAdapters=="number"&&t.vpnAdapters>0&&(e=[`${t.vpnAdapters} detected`]),{bitlocker:ft(t.bitlocker),secureBoot:ft(t.secureBoot),uacEnabled:ft(t.uacEnabled),standardAccount:ft(t.standardAccount),vpnAdapters:e,score:fe(t.score),updatedAt:fe(t.updatedAt)}}function bk(t){if(!t||typeof t!="object")return null;const e=typeof t.imageBase64=="string"&&t.imageBase64.length>0,n=typeof t.enc=="string"&&t.enc.length>0;return!e&&!n?null:{imageBase64:e?t.imageBase64:void 0,enc:n?t.enc:void 0,iv:typeof t.iv=="string"?t.iv:void 0,epk:typeof t.epk=="string"?t.epk:void 0,kid:typeof t.kid=="string"?t.kid:void 0,alg:typeof t.alg=="string"?t.alg:void 0,v:fe(t.v)??void 0,capturedAt:fe(t.capturedAt),expiresAt:fe(t.expiresAt)}}function Ek(t){if(!t||typeof t!="object")return[];const e=[];for(const[n,s]of Object.entries(t)){if(!s||typeof s!="object")continue;const i=s;e.push({id:n,domain:Ee(i.domain)||"",blocked:ft(i.blocked)===!0,timestamp:fe(i.timestamp)||0,reason:Ee(i.reason)||""})}return e.sort((n,s)=>s.timestamp-n.timestamp)}function of(t){const e=t.trim();if(!e)return null;const n=e.indexOf("?");if(n<0)return null;const s=new URLSearchParams(e.slice(n+1)),i=s.get("deviceId"),r=s.get("secret");return!i||!r?null:{deviceId:i,secret:r}}function Ls(t){const e=Math.max(0,Math.min(1439,Number(t)||0));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Fs(t){const e=/^(\d{1,2}):(\d{2})$/.exec(t.trim());if(!e)return null;const n=parseInt(e[1],10),s=parseInt(e[2],10);return n<0||n>23||s<0||s>59?null:n*60+s}function Ik(t){const e=new Date(t),n=(e.getDay()+6)%7,s=new Date(e.getFullYear(),e.getMonth(),e.getDate()-n).getTime();return s>t?s-7*864e5:s}function xc(t){const e=new Date(t);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function gs(t){if(!t||t<1e3)return"0s";const e=Math.floor(t/1e3),n=Math.floor(e/3600),s=Math.floor(e%3600/60),i=e%60,r=[];return n&&r.push(`${n}h`),s&&r.push(`${s}m`),i&&r.push(`${i}s`),r.join(" ")||"0s"}function Fa(t,e){if(!t)return"";const n=Math.max(0,e-t);if(n<6e4)return"just now";const s=Math.floor(n/6e4);return s<60?`${s} min ago`:`${Math.floor(s/60)}h ${s%60}m ago`}function af(t,e){const n=t-e;return n<=0?"expiring…":`${gs(n)} left`}const Sk=new TextEncoder().encode("GuardPulse-E2EE-v1");async function kk(){const t=await crypto.subtle.generateKey({name:"X25519"},!0,["deriveBits"]),e=new Uint8Array(await crypto.subtle.exportKey("raw",t.publicKey));return{publicKeyBase64:fo(e),keyPair:t}}async function Ck(t,e){const n=await crypto.subtle.deriveBits({name:"X25519",public:e},t,256),s=await crypto.subtle.importKey("raw",n,"HKDF",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(32),info:Sk},s,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Tk(t,e){const n=Kr(t.epk),s=Kr(t.iv),i=Kr(t.enc),r=await crypto.subtle.importKey("raw",new Uint8Array(n),{name:"X25519"},!1,[]),o=await Ck(e,r),a=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(s)},o,new Uint8Array(i));return new Uint8Array(a)}async function Ak(t,e){if(!t)return{imageBase64:null,encrypted:!1,error:null};if(t.imageBase64)return{imageBase64:t.imageBase64,encrypted:!1,error:null};if(t.enc&&t.iv&&t.epk){if(!e)return{imageBase64:null,encrypted:!0,error:"Encrypted snapshot received, but no local decryption key is loaded."};try{const n=await Tk({enc:t.enc,iv:t.iv,epk:t.epk,kid:t.kid,alg:t.alg,v:t.v},e);let s="";for(let i=0;i<n.length;i++)s+=String.fromCharCode(n[i]);return{imageBase64:btoa(s),encrypted:!0,error:null}}catch(n){return{imageBase64:null,encrypted:!0,error:"Failed to decrypt snapshot: "+n.message}}}return{imageBase64:null,encrypted:!1,error:null}}const Nk=6e5,Rk="PBKDF2WithHmacSHA256",Hl=16,xk=32,Mk=/^[-_A-Za-z0-9]{22}$/,Pk=/^[-_A-Za-z0-9]{43}$/;function Dk(t){return Mk.test(t)}function Ok(t){return Pk.test(t)}function F_(t){return/^\d{6}$/.test(t)}async function Lk(t,e){if(!F_(t))throw new Error("PIN must be exactly 6 digits.");const n=e?.iterations??Nk;if(n<21e4||n>1e6)throw new Error("PIN iterations must be between 210,000 and 1,000,000.");const s=crypto.getRandomValues(new Uint8Array(Hl));if(s.length!==Hl)throw new Error(`Salt must be exactly ${Hl} bytes.`);const i=new Uint8Array(s),r=await crypto.subtle.importKey("raw",new TextEncoder().encode(t),"PBKDF2",!1,["deriveBits"]),o=await crypto.subtle.deriveBits({name:"PBKDF2",salt:i,iterations:n,hash:"SHA-256"},r,xk*8),a=fo(i),c=fo(new Uint8Array(o));if(!Dk(a)||!Ok(c))throw new Error("Derived PIN material failed format validation.");return{salt:a,hash:c,version:2,algorithm:Rk,iterations:n}}function U_(t){return t===void 0?t:JSON.parse(JSON.stringify(t))}function B_(t,e){for(const[n,s]of Object.entries(e||{})){if(s===null){delete t[n];continue}s&&typeof s=="object"&&!Array.isArray(s)&&t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])?B_(t[n],s):t[n]=U_(s)}}function Fk(t,e){if(t.modes&&typeof t.modes=="object"){for(const[n,s]of Object.entries(t.modes))if(s&&typeof s=="object"&&!e.modes[n])return`Mode '${n}' was rejected: it needs a non-empty name and its id must match its key.`}if(t.activeMode&&typeof t.activeMode=="object"){const n=Ee(t.activeMode.modeId);if(n&&(!e.activeMode||e.activeMode.modeId!==n))return`Cannot activate mode '${n}': no mode with that id exists.`}return null}function Uk(t,e,n){const s={};if(t==="appPolicy"){const i=e?.apps??{},r=n.apps??{};for(const o of Object.keys(i)){const a=r[o];s[`policy/apps/${o}`]=a===void 0?null:a}}else if(t==="modeCreate"||t==="modeUpdate"||t==="modeDelete"||t==="modePolicy"){const i=e?.modes??{},r=n.modes??{};for(const o of Object.keys(i)){const a=r[o];s[`policy/modes/${o}`]=a===void 0?null:a}}else t==="activeMode"?s["policy/activeMode"]=!e||e.activeMode===null||!n.activeMode?null:n.activeMode:t==="safeMode"?s["security/safeMode"]=n.safeMode??null:t==="pin"&&(s["security/pin"]=n.pin??null);return s}async function Ei(t,e,n,s="appPolicy",i="",r){for(let o=0;o<3;o++){const a=_t(mt,`devices/${t}/control/v2`),c=await La(a);let u={};if(c.exists()){const T=c.val();T&&typeof T=="object"&&!Array.isArray(T)&&(u=U_(T))}B_(u,n);const d=Po();u.schemaVersion=Fe.SYNC_PROTOCOL_VERSION,u.revisionId=d,u.updatedAt=as(),u.updatedBy=e;const f=u.safeMode;(!f||typeof f!="object"||!("enabled"in f)||!("until"in f))&&(u.safeMode={enabled:!1,until:0});const v=qu(u);if(v.status!=="valid"||!v.snapshot)return{ok:!1,error:v.error||"Invalid merged control snapshot (rejected by parser)"};const g=Fk(u,v.snapshot);if(g)return{ok:!1,error:g};const b={"control/v2":u,"sync/desired":{revisionId:d,kind:s,target:i||"",requestedAt:as(),requestedBy:e},...Uk(s,n,u)};if(r)for(const[T,E]of Object.entries(r))b[T]=E;try{await Ku(_t(mt,`devices/${t}`),b);const T=await La(_t(mt,`devices/${t}/control/v2/revisionId`));if(T.exists()&&T.val()===d)return{ok:!0,error:null,revisionId:d}}catch(T){return{ok:!1,error:T.message||"Firebase write failed"}}}return{ok:!1,error:"Control write conflicted with another writer. Refresh and try again."}}async function Di(t,e,n,s){const i=Po(),r={type:n,requestedBy:e,createdAt:as(),ttlMs:ok(n),status:"pending"};return s&&(r.packageName=s),await Er(_t(mt,`devices/${t}/commands/${i}`),r),i}async function Bk(t,e,n,s){const i=_t(mt,`devices/${t}/unlockRequests/${n}`),r=await La(i);if(!r.exists())throw new Error("Unlock request not found (it may have expired).");const o=r.val();if(o.status!==Fe.UNLOCK_PENDING)throw new Error(`This request is no longer pending (status: ${String(o.status??"unknown")}).`);const a={status:Fe.UNLOCK_APPROVED,updatedAt:as(),updatedBy:e};if(s==="approveOneVisit")a.approvalType=Fe.UNLOCK_APPROVAL_ONE_VISIT;else if(s==="approve15")a.approvalType=Fe.UNLOCK_APPROVAL_TIMED,a.approvalDurationMs=Fe.UNLOCK_15;else if(s==="approve30")a.approvalType=Fe.UNLOCK_APPROVAL_TIMED,a.approvalDurationMs=Fe.UNLOCK_30;else if(s==="deny")a.status=Fe.UNLOCK_DENIED;else throw new Error("Unknown unlock action.");await Ku(i,a)}async function Wk(t,e,n){const i={...await Lk(n),updatedAt:as(),updatedBy:e};return await Ei(t,e,{pin:i},"pin","pin")}async function $k(t,e,n,s){await Er(_t(mt,`devices/${t}/e2eeKeys/${n}`),{pubKey:s,algorithm:"X25519-HKDF-SHA256-AES-256-GCM",version:1,updatedAt:as(),updatedBy:e})}async function Hk(t,e,n){const s=n.trim();if(!s||s.length>500)throw new Error("Message must be 1–500 characters.");const i=Po();return await Er(_t(mt,`devices/${t}/messages/${i}`),{messageId:i,text:s,createdAt:as(),sentBy:e}),i}async function Vk(t,e,n,s,i){const r=e.trim(),o=n.trim(),a=s.trim();if(!r||!o)throw new Error("Device ID and secret are required.");if(!/^\d{6}$/.test(a))throw new Error("Enter the 6-digit pairing code.");const c=Po();return await Er(_t(mt,`pairRequests/${r}/${c}`),{parentUid:t,secret:o,code:a,createdAt:as(),expiresAt:i+6e5,status:"pending"}),c}async function jk(t,e){const n=e.trim();if(!n||/[/.$#[\]]/.test(n))throw new Error("Invalid co-parent UID.");return await Er(_t(mt,`devices/${t}/coOwners/${n}`),!0),n}async function zk(t,e){const n=e.trim();if(!n)throw new Error("Invalid co-parent UID.");await zu(_t(mt,`devices/${t}/coOwners/${n}`))}async function Kk(t,e){try{await Di(t,e,"unpair")}catch{}await zu(_t(mt,`users/${e}/devices/${t}`))}async function qk(t){await zu(_t(mt,`devices/${t}/diagnostics/snapshot`))}async function Gk(t,e){const n=async f=>{const v=await La(_t(mt,f));return v.exists()?v.val():null},[s,i,r,o,a]=await Promise.all([n(`devices/${t}/policy/apps`),n(`devices/${t}/policy/modes`),n(`devices/${t}/policy/activeMode`),n(`devices/${t}/security/safeMode`),n(`devices/${t}/security/pin`)]),c=Po(),u={schemaVersion:Fe.SYNC_PROTOCOL_VERSION,revisionId:c,updatedAt:as(),updatedBy:e,apps:s&&typeof s=="object"?s:{},modes:i&&typeof i=="object"?i:{}};r&&typeof r=="object"&&u.modes[r.modeId]&&(u.activeMode=r),u.safeMode=o&&typeof o=="object"&&"enabled"in o?{enabled:!!o.enabled,until:fe(o.until)||0,startedAt:fe(o.startedAt),startedBy:Ee(o.startedBy)}:{enabled:!1,until:0},a&&typeof a=="object"&&a.salt&&a.hash&&(u.pin=a);const d=qu(u);return d.status!=="valid"?{ok:!1,error:d.error||"Rebuilt snapshot is invalid"}:(await Ku(_t(mt,`devices/${t}`),{"control/v2":u,"sync/desired":{revisionId:c,kind:"migration",target:"migration",requestedAt:as(),requestedBy:e}}),{ok:!0,error:null,revisionId:c})}class Yk{#n=j(!1);get authReady(){return l(this.#n)}set authReady(e){w(this.#n,e,!0)}#l=j(null);get user(){return l(this.#l)}set user(e){w(this.#l,e,!0)}#e=j(!0);get connected(){return l(this.#e)}set connected(e){w(this.#e,e,!0)}#s=j(0);get serverOffsetMs(){return l(this.#s)}set serverOffsetMs(e){w(this.#s,e,!0)}#i=j(Nt(Date.now()));get nowMs(){return l(this.#i)}set nowMs(e){w(this.#i,e,!0)}#r=j(null);get activeDeviceId(){return l(this.#r)}set activeDeviceId(e){w(this.#r,e,!0)}#t=j(Nt([]));get devices(){return l(this.#t)}set devices(e){w(this.#t,e,!0)}#o=j(!1);get devicesLoading(){return l(this.#o)}set devicesLoading(e){w(this.#o,e,!0)}#a=j(null);get meta(){return l(this.#a)}set meta(e){w(this.#a,e,!0)}#k=j(null);get rawControl(){return l(this.#k)}set rawControl(e){w(this.#k,e,!0)}#u=j(null);get syncDesired(){return l(this.#u)}set syncDesired(e){w(this.#u,e,!0)}#y=j(null);get syncApplied(){return l(this.#y)}set syncApplied(e){w(this.#y,e,!0)}#d=j(null);get syncRuntime(){return l(this.#d)}set syncRuntime(e){w(this.#d,e,!0)}#p=j(null);get security(){return l(this.#p)}set security(e){w(this.#p,e,!0)}#h=j(null);get rawInventory(){return l(this.#h)}set rawInventory(e){w(this.#h,e,!0)}#w=j(null);get rawStateApps(){return l(this.#w)}set rawStateApps(e){w(this.#w,e,!0)}#v=j(null);get browser(){return l(this.#v)}set browser(e){w(this.#v,e,!0)}#_=j(null);get rawUnlocks(){return l(this.#_)}set rawUnlocks(e){w(this.#_,e,!0)}#b=j(null);get rawTamper(){return l(this.#b)}set rawTamper(e){w(this.#b,e,!0)}#C=j(null);get rawCustomSites(){return l(this.#C)}set rawCustomSites(e){w(this.#C,e,!0)}#E=j(null);get rawCoOwners(){return l(this.#E)}set rawCoOwners(e){w(this.#E,e,!0)}#m=j(null);get rawDiagLogs(){return l(this.#m)}set rawDiagLogs(e){w(this.#m,e,!0)}#c=j(null);get rawDiagHardening(){return l(this.#c)}set rawDiagHardening(e){w(this.#c,e,!0)}#T=j(null);get rawDiagSnapshot(){return l(this.#T)}set rawDiagSnapshot(e){w(this.#T,e,!0)}#I=j(null);get rawDiagDns(){return l(this.#I)}set rawDiagDns(e){w(this.#I,e,!0)}#g=j(null);get activity(){return l(this.#g)}set activity(e){w(this.#g,e,!0)}#S=j(null);get rawHistory(){return l(this.#S)}set rawHistory(e){w(this.#S,e,!0)}#A=j(null);get rawMessages(){return l(this.#A)}set rawMessages(e){w(this.#A,e,!0)}#f=j(null);get e2eePrivateKey(){return l(this.#f)}set e2eePrivateKey(e){w(this.#f,e,!0)}#N=j(null);get e2eeKeyId(){return l(this.#N)}set e2eeKeyId(e){w(this.#N,e,!0)}#R=j(null);get latestLaptopVersion(){return l(this.#R)}set latestLaptopVersion(e){w(this.#R,e,!0)}#x=j(null);get pendingRevision(){return l(this.#x)}set pendingRevision(e){w(this.#x,e,!0)}#M=j(null);get lastError(){return l(this.#M)}set lastError(e){w(this.#M,e,!0)}#P=j(null);get busyAction(){return l(this.#P)}set busyAction(e){w(this.#P,e,!0)}#D=j(Nt([]));get toasts(){return l(this.#D)}set toasts(e){w(this.#D,e,!0)}#O=j(null);get modal(){return l(this.#O)}set modal(e){w(this.#O,e,!0)}#L=j(Nt([]));get recentMessages(){return l(this.#L)}set recentMessages(e){w(this.#L,e,!0)}unsubs=[];deviceUnsubs=[];toastSeq=0;pendingTimer=null;clockTimer=null;started=!1;#F=X(()=>this.nowMs+this.serverOffsetMs);get serverNow(){return l(this.#F)}set serverNow(e){w(this.#F,e)}#U=X(()=>this.activeDeviceId?this.devices.find(e=>e.deviceId===this.activeDeviceId)??null:null);get activeSummary(){return l(this.#U)}set activeSummary(e){w(this.#U,e)}#B=X(()=>qu(this.rawControl));get parsedControl(){return l(this.#B)}set parsedControl(e){w(this.#B,e)}#W=X(()=>this.parsedControl.status);get availability(){return l(this.#W)}set availability(e){w(this.#W,e)}#$=X(()=>this.parsedControl.snapshot);get snapshot(){return l(this.#$)}set snapshot(e){w(this.#$,e)}#H=X(()=>dk(this.rawInventory));get inventory(){return l(this.#H)}set inventory(e){w(this.#H,e)}#V=X(()=>{const e={};for(const n of this.inventory)e[n.packageName]=n.label;return e});get labelByPkg(){return l(this.#V)}set labelByPkg(e){w(this.#V,e)}#j=X(()=>hk(this.rawStateApps,this.labelByPkg));get usage(){return l(this.#j)}set usage(e){w(this.#j,e)}#z=X(()=>fk(this.snapshot,this.inventory));get apps(){return l(this.#z)}set apps(e){w(this.#z,e)}#K=X(()=>pk(this.snapshot));get modesInfo(){return l(this.#K)}set modesInfo(e){w(this.#K,e)}#q=X(()=>O_(this.rawCustomSites));get customSites(){return l(this.#q)}set customSites(e){w(this.#q,e)}#G=X(()=>this.snapshot?.customDomains??[]);get customDomains(){return l(this.#G)}set customDomains(e){w(this.#G,e)}#Y=X(()=>_k(this.rawUnlocks,this.labelByPkg,this.serverNow));get pendingUnlocks(){return l(this.#Y)}set pendingUnlocks(e){w(this.#Y,e)}#Q=X(()=>mk(this.rawTamper));get tamperEvents(){return l(this.#Q)}set tamperEvents(e){w(this.#Q,e)}#J=X(()=>gk(this.rawCoOwners));get coOwners(){return l(this.#J)}set coOwners(e){w(this.#J,e)}#X=X(()=>yk(this.rawDiagLogs));get diagnosticsLogs(){return l(this.#X)}set diagnosticsLogs(e){w(this.#X,e)}#Z=X(()=>wk(this.rawDiagHardening));get diagnosticsHardening(){return l(this.#Z)}set diagnosticsHardening(e){w(this.#Z,e)}#ee=X(()=>bk(this.rawDiagSnapshot));get diagnosticsSnapshot(){return l(this.#ee)}set diagnosticsSnapshot(e){w(this.#ee,e)}#te=X(()=>Ek(this.rawDiagDns));get diagnosticsDnsQueries(){return l(this.#te)}set diagnosticsDnsQueries(e){w(this.#te,e)}#ne=X(()=>vk(this.rawHistory));get history(){return l(this.#ne)}set history(e){w(this.#ne,e)}#se=X(()=>!this.rawMessages||typeof this.rawMessages!="object"?[]:Object.entries(this.rawMessages).map(([e,n])=>{const s=n||{};return{messageId:Ee(s.messageId)||e,text:Ee(s.text)||"",createdAt:fe(s.createdAt)||0,sentBy:Ee(s.sentBy)||""}}).filter(e=>e.text.length>0).sort((e,n)=>n.createdAt-e.createdAt));get liveMessages(){return l(this.#se)}set liveMessages(e){w(this.#se,e)}#ie=X(()=>fe(this.syncRuntime?.protocolVersion)||0);get protocolVersion(){return l(this.#ie)}set protocolVersion(e){w(this.#ie,e)}#re=X(()=>L_(this.activeSummary?.lastSeen,this.serverNow));get syncFreshness(){return l(this.#re)}set syncFreshness(e){w(this.#re,e)}#oe=X(()=>uk(this.connected,this.availability,this.protocolVersion,this.syncDesired,this.syncApplied,this.syncFreshness));get syncState(){return l(this.#oe)}set syncState(e){w(this.#oe,e)}#ae=X(()=>Ee(this.meta?.appVersion));get appVersion(){return l(this.#ae)}set appVersion(e){w(this.#ae,e)}#le=X(()=>ak(this.latestLaptopVersion,this.appVersion));get updateAvailable(){return l(this.#le)}set updateAvailable(e){w(this.#le,e)}#ce=X(()=>!this.pendingRevision||!this.activeDeviceId?"idle":this.pendingRevision==="__timeout__"?"delayed":this.syncApplied?.status==="applied"&&this.syncApplied?.revisionId===this.pendingRevision?"idle":"waiting");get pendingStatus(){return l(this.#ce)}set pendingStatus(e){w(this.#ce,e)}start(){this.started||(this.started=!0,this.clockTimer=setInterval(()=>{this.nowMs=Date.now()},5e3),this.unsubs.push(Us(_t(mt,".info/connected"),e=>{this.connected=e.val()===!0})),this.unsubs.push(Us(_t(mt,".info/serverTimeOffset"),e=>{const n=fe(e.val());this.serverOffsetMs=n??0})),this.unsubs.push(IE($o,e=>{this.user=e,this.authReady=!0,e?(this.subscribeDevices(e.uid),this.fetchLatestLaptopVersion()):(this.unsubscribeDevices(),this.selectDevice(null),this.devices=[])})))}destroy(){this.unsubs.forEach(e=>e()),this.unsubs=[],this.unsubscribeDevices(),this.unsubscribeActiveDevice(),this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=null),this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null),this.started=!1}devicesUnsub=null;subscribeDevices(e){this.unsubscribeDevices(),this.devicesLoading=!0,this.devicesUnsub=Us(_t(mt,`users/${e}/devices`),n=>{const s=n.val()??{},i=this.loadUnpairMarks(),r=Object.entries(s).map(([o,a])=>({deviceId:o,label:a&&Ee(a.label)||o,online:!!(a&&a.online===!0),lastSeen:a&&fe(a.lastSeen)||0,platform:a?Ee(a.platform):null,enforcementMode:a?Ee(a.enforcementMode):null,protectionHealthy:a&&a.protectionHealthy!==void 0?!!a.protectionHealthy:void 0,stoppedBy:a?Ee(a.stoppedBy):null,waitingForLaptop:i.has(o)})).sort((o,a)=>o.label.localeCompare(a.label,void 0,{sensitivity:"base"}));this.devices=r,this.devicesLoading=!1},n=>{this.devicesLoading=!1,this.toast(`Device list error: ${n.message}`,"err")})}unsubscribeDevices(){this.devicesUnsub&&(this.devicesUnsub(),this.devicesUnsub=null)}unsubscribeActiveDevice(){this.deviceUnsubs.forEach(e=>e()),this.deviceUnsubs=[]}resetActiveDeviceSlices(){this.meta=null,this.rawControl=null,this.syncDesired=null,this.syncApplied=null,this.syncRuntime=null,this.security=null,this.rawInventory=null,this.rawStateApps=null,this.browser=null,this.rawUnlocks=null,this.rawTamper=null,this.rawCustomSites=null,this.rawCoOwners=null,this.rawDiagLogs=null,this.rawDiagHardening=null,this.rawDiagSnapshot=null,this.rawDiagDns=null,this.activity=null,this.rawHistory=null,this.rawMessages=null,this.e2eePrivateKey=null,this.e2eeKeyId=null,this.pendingRevision=null}selectDevice(e){if(this.unsubscribeActiveDevice(),this.resetActiveDeviceSlices(),this.activeDeviceId=e,!e){this.recentMessages=[];return}this.recentMessages=this.loadRecentMessages(e);const n=(s,i)=>{this.deviceUnsubs.push(Us(_t(mt,s),r=>i(r.exists()?r.val():null),r=>{console.warn("[RTDB]",s,r.message)}))};n(`devices/${e}/meta`,s=>this.meta=s??null),n(`devices/${e}/control/v2`,s=>this.rawControl=s),n(`devices/${e}/sync/desired`,s=>this.syncDesired=s??null),n(`devices/${e}/sync/applied`,s=>{this.syncApplied=s??null,this.pendingRevision&&this.pendingRevision!=="__timeout__"&&this.syncApplied?.revisionId===this.pendingRevision&&this.syncApplied?.status==="applied"&&(this.pendingRevision=null,this.pendingTimer&&(clearTimeout(this.pendingTimer),this.pendingTimer=null))}),n(`devices/${e}/sync/runtime`,s=>this.syncRuntime=s??null),n(`devices/${e}/security/runtime`,s=>this.security=s??null),n(`devices/${e}/apps`,s=>this.rawInventory=s??null),n(`devices/${e}/state/apps`,s=>this.rawStateApps=s??null),n(`devices/${e}/state/browser`,s=>this.browser=s??null),n(`devices/${e}/unlockRequests`,s=>this.rawUnlocks=s??null),n(`devices/${e}/tamperEvents`,s=>this.rawTamper=s??null),n(`devices/${e}/customSites`,s=>this.rawCustomSites=s),n(`devices/${e}/coOwners`,s=>this.rawCoOwners=s??null),n(`devices/${e}/diagnostics/logs`,s=>this.rawDiagLogs=s??null),n(`devices/${e}/diagnostics/hardening`,s=>this.rawDiagHardening=s??null),n(`devices/${e}/diagnostics/snapshot`,s=>this.rawDiagSnapshot=s??null),n(`devices/${e}/activity/current`,s=>this.activity=s??null),this.deviceUnsubs.push(Us($l(_t(mt,`devices/${e}/activity/history`),Wl("startedAt"),Bl(500)),s=>this.rawHistory=s.exists()?s.val():null,s=>console.warn("[RTDB] history",s.message))),this.deviceUnsubs.push(Us($l(_t(mt,`devices/${e}/diagnostics/dnsQueries`),Wl("timestamp"),Bl(50)),s=>this.rawDiagDns=s.exists()?s.val():null,s=>console.warn("[RTDB] dnsQueries",s.message))),this.deviceUnsubs.push(Us($l(_t(mt,`devices/${e}/messages`),Wl("createdAt"),Bl(50)),s=>this.rawMessages=s.exists()?s.val():null,s=>console.warn("[RTDB] messages",s.message))),this.ensureE2eeKey(e)}async ensureE2eeKey(e){const n=this.user?.uid;if(!n||typeof crypto>"u"||!crypto.subtle||this.e2eePrivateKey&&this.e2eeKeyId)return;const s=`gp.e2ee.${n}`;try{let i=null,r="",o="";const a=localStorage.getItem(s);if(a){const c=JSON.parse(a);c.keyId&&c.pub&&c.pkcs8&&(i=await crypto.subtle.importKey("pkcs8",new Uint8Array(Kr(c.pkcs8)),{name:"X25519"},!1,["deriveBits"]),r=c.pub,o=c.keyId)}if(!i){const c=await kk(),u=new Uint8Array(await crypto.subtle.exportKey("pkcs8",c.keyPair.privateKey));o=`web-${n.slice(0,8)}`,r=c.publicKeyBase64,i=c.keyPair.privateKey,localStorage.setItem(s,JSON.stringify({keyId:o,pub:r,pkcs8:fo(u)}))}this.e2eePrivateKey=i,this.e2eeKeyId=o,await $k(e,n,o,r)}catch(i){console.warn("[E2EE] X25519 key setup skipped:",i?.message||i)}}async fetchLatestLaptopVersion(){try{const e=await fetch(sk,{cache:"no-store"});if(!e.ok)return;const n=await e.json();typeof n.version=="string"&&n.version.trim()&&(this.latestLaptopVersion=n.version.trim())}catch{}}async signIn(e,n){await wE($o,e.trim(),n)}async signUp(e,n){await yE($o,e.trim(),n)}async signOut(){await SE($o)}noteWritten(e){!e||!this.activeDeviceId||(this.pendingRevision=e,this.pendingTimer&&clearTimeout(this.pendingTimer),this.pendingTimer=setTimeout(()=>{this.pendingRevision&&(this.pendingRevision="__timeout__")},3e4))}async runBusy(e,n){if(this.busyAction){this.toast(`Please wait — "${this.busyAction}" is still running.`,"err");return}this.busyAction=e,this.lastError=null;try{return await n()}catch(s){const i=s?.message||String(s);this.lastError=`[${e}] ${i}`,this.toast(i.slice(0,160),"err");return}finally{this.busyAction=null}}toast(e,n="info"){const s=++this.toastSeq;this.toasts=[...this.toasts,{id:s,message:e,tone:n}],setTimeout(()=>{this.toasts=this.toasts.filter(i=>i.id!==s)},3400)}askConfirm(e,n,s="Confirm",i=!1){return new Promise(r=>{this.modal={title:e,body:n,okLabel:s,danger:i,resolve:o=>{this.modal=null,r(o===!0)}}})}askText(e,n,s="",i,r="Save"){return new Promise(o=>{this.modal={title:e,input:!0,inputLabel:n,initialValue:s,okLabel:r,validate:i,resolve:a=>{this.modal=null,o(typeof a=="string"?a:null)}}})}showHtmlInfo(e,n){this.modal={title:e,body:n,okLabel:"Close",hideCancel:!0,resolve:()=>{this.modal=null}}}loadUnpairMarks(){try{const n=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]").filter(s=>Date.now()-s.at<=7*864e5);return new Set(n.map(s=>s.deviceId))}catch{return new Set}}markUnpairPending(e,n){try{const s=JSON.parse(localStorage.getItem("gp.unpair_pending")||"[]");s.push({deviceId:e,label:n,at:Date.now()}),localStorage.setItem("gp.unpair_pending",JSON.stringify(s.slice(-20)))}catch{}}loadRecentMessages(e){try{const n=JSON.parse(localStorage.getItem(`gp.msg.${e}`)||"[]");return Array.isArray(n)?n:[]}catch{return[]}}rememberMessage(e,n){const s=[n,...this.loadRecentMessages(e).filter(i=>i!==n)].slice(0,5);this.recentMessages=s;try{localStorage.setItem(`gp.msg.${e}`,JSON.stringify(s))}catch{}}}const h=new Yk;var Qk=C('<p class="err-text small" role="alert" style="margin: -4px 0 12px;"> </p>'),Jk=C('<div class="auth-wrap svelte-1tkldc8"><img src="/icon.svg" alt="GuardPulse logo" class="logo svelte-1tkldc8"/> <h1 class="svelte-1tkldc8">GuardPulse</h1> <p class="subtitle svelte-1tkldc8">Real-time parental control console for Windows laptops. Sign in to manage rules, monitor activity, and respond to requests from anywhere.</p> <form class="card auth-card svelte-1tkldc8"><div class="field"><label for="gp-email">Email</label> <input id="gp-email" type="email" autocomplete="username" placeholder="parent@example.com" class="svelte-1tkldc8"/></div> <div class="field"><label for="gp-password">Password</label> <input id="gp-password" type="password" autocomplete="current-password" placeholder="••••••••" class="svelte-1tkldc8"/></div> <!> <div class="row"><button type="submit" class="primary"> </button> <button type="button" class="ghost">Create account</button></div> <p class="faint small" style="margin: 16px 0 0;">Connected directly to Firebase Realtime Database (<span class="mono">guardpulse-laptop-sg</span>) over WebSockets.</p></form></div>');function Xk(t,e){En(e,!0);let n=j(""),s=j(""),i=j(""),r=j(!1);async function o(){if(w(i,""),!l(n).trim()||!l(s)){w(i,"Email and password are required.");return}w(r,!0);try{await h.signIn(l(n),l(s))}catch(z){w(i,z.message||"Sign-in failed.",!0)}finally{w(r,!1)}}async function a(){if(w(i,""),!l(n).trim()||l(s).length<6){w(i,"Enter an email and a password of at least 6 characters.");return}w(r,!0);try{await h.signUp(l(n),l(s))}catch(z){w(i,z.message||"Account creation failed.",!0)}finally{w(r,!1)}}var c=Jk(),u=p(_(c),6),d=_(u),f=p(_(d),2),v=p(d,2),g=p(_(v),2),b=p(v,2);{var T=z=>{var I=Qk(),O=M(I,!0);K(()=>k(O,l(i))),y(z,I)};Y(b,z=>{l(i)&&z(T)})}var E=p(b,2),N=_(E),R=M(N,!0),D=p(N,2);K(()=>{f.disabled=l(r),g.disabled=l(r),N.disabled=l(r),k(R,l(r)?"Signing in…":"Sign in"),D.disabled=l(r)}),gp("submit",u,z=>{z.preventDefault(),o()}),Je(f,()=>l(n),z=>w(n,z)),Je(g,()=>l(s),z=>w(s,z)),H("click",D,a),y(t,c),In()}zn(["click"]);var Zk=Wt('<path d="M12 2l7 3v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V5l7-3z"></path><path d="M9 12l2 2 4-4"></path>',1),eC=Wt('<rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',1),tC=Wt('<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"></path><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',1),nC=Wt('<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>',1),sC=Wt('<line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>',1),iC=Wt('<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>'),rC=Wt('<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',1),oC=Wt('<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',1),aC=Wt('<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',1),lC=Wt('<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',1),cC=Wt('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',1),uC=Wt('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',1),dC=Wt('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',1),hC=Wt('<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>',1),fC=Wt('<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>',1),pC=Wt('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',1),vC=Wt('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><!></svg>');function Te(t,e){let n=Ly(e,"size",3,16);var s=vC(),i=_(s);{var r=I=>{var O=Zk();y(I,O)},o=I=>{var O=eC();y(I,O)},a=I=>{var O=tC();y(I,O)},c=I=>{var O=nC();y(I,O)},u=I=>{var O=sC();y(I,O)},d=I=>{var O=iC();y(I,O)},f=I=>{var O=rC();y(I,O)},v=I=>{var O=oC();y(I,O)},g=I=>{var O=aC();y(I,O)},b=I=>{var O=lC();y(I,O)},T=I=>{var O=cC();y(I,O)},E=I=>{var O=uC();y(I,O)},N=I=>{var O=dC();y(I,O)},R=I=>{var O=hC();y(I,O)},D=I=>{var O=fC();y(I,O)},z=I=>{var O=pC();y(I,O)};Y(i,I=>{e.name==="shield"?I(r):e.name==="devices"?I(o,1):e.name==="sync"?I(a,2):e.name==="apps"?I(c,3):e.name==="modes"||e.name==="rules"?I(u,4):e.name==="activity"?I(d,5):e.name==="globe"?I(f,6):e.name==="clock"?I(v,7):e.name==="plus"?I(g,8):e.name==="search"?I(b,9):e.name==="check"?I(T,10):e.name==="warning"?I(E,11):e.name==="logout"?I(N,12):e.name==="back"?I(R,13):e.name==="pause"?I(D,14):e.name==="download"&&I(z,15)})}K(()=>{Tn(s,"width",n()),Tn(s,"height",n())}),y(t,s)}var _C=C('<span class="muted small"> </span>'),mC=C('<p class="small muted" style="margin: 10px 0 0;"> </p>'),gC=C('<div class="card" style="padding: 40px; text-align: center;"><p class="muted">Loading devices…</p></div>'),yC=C('<div class="empty-dash svelte-pyw3k7"><b>No devices paired yet.</b> <p class="muted small" style="margin: 6px 0 0;">Pair a Windows laptop above or from the Android parent app to see it here in real time.</p></div>'),wC=C('<div class="mini-banner warn svelte-pyw3k7">Waiting for laptop — removal completes when it confirms.</div>'),bC=C('<div class="mini-banner info svelte-pyw3k7">Removed with parent PIN — protection ended cleanly.</div>'),EC=C('<div class="mini-banner warn svelte-pyw3k7">Not reporting for over 24 hours.</div>'),IC=C('<div class="mini-banner bad svelte-pyw3k7">POSSIBLE REMOVAL — protection appears stopped on this device.</div>'),SC=C('<div class="dev-card svelte-pyw3k7" role="button" tabindex="0"><div></div> <div class="row" style="justify-content: flex-end;"><span><span class="dot"></span> </span></div> <!> <div class="dev-name svelte-pyw3k7"> </div> <div class="dev-id mono svelte-pyw3k7"> </div> <div class="tiles svelte-pyw3k7"><div class="tile svelte-pyw3k7"><span class="svelte-pyw3k7">Mode</span> <b class="svelte-pyw3k7"> </b></div> <div class="tile svelte-pyw3k7"><span class="svelte-pyw3k7">Health</span> <b class="svelte-pyw3k7"> </b></div> <div class="tile svelte-pyw3k7"><span class="svelte-pyw3k7">Platform</span> <b class="svelte-pyw3k7"> </b></div></div> <div class="row"><span class="faint small"> </span> <span class="spacer"></span> <button class="ghost danger mini">Remove</button></div></div>'),kC=C('<div class="dev-grid svelte-pyw3k7"></div>'),CC=C('<div class="devices-page"><div class="page-head svelte-pyw3k7"><h1 class="svelte-pyw3k7">Your devices</h1> <!></div> <div class="card" style="margin-bottom: 20px;"><div class="card-head"><h2><!> Pair a new laptop</h2></div> <div class="card-body"><p class="muted small" style="margin: 0 0 12px;">Open setup on the laptop and paste its pairing payload (<span class="mono">guardpulse://pair?deviceId=…&amp;secret=…</span>), or enter the fields manually with the 6-digit code.</p> <div class="row" style="margin-bottom: 8px;"><input placeholder="guardpulse://pair?deviceId=…&amp;secret=…" style="flex: 1; min-width: 260px;" aria-label="Pairing payload"/></div> <div class="row"><input placeholder="Device ID" style="flex: 1; min-width: 200px;" aria-label="Device ID"/> <input placeholder="Secret" style="flex: 1; min-width: 160px;" aria-label="Pairing secret"/> <input placeholder="123456" maxlength="6" inputmode="numeric" style="width: 112px; letter-spacing: 0.14em;" class="mono" aria-label="6-digit pairing code"/> <button class="primary">Connect</button></div> <!></div></div> <!></div>');function TC(t,e){En(e,!0);let n=j(""),s=j(""),i=j(""),r=j(""),o=j(""),a=null;Ep(()=>{a&&a()});function c(){const Q=of(l(n));Q&&(w(s,Q.deviceId,!0),w(i,Q.secret,!0))}async function u(){const Q=h.user?.uid;if(!Q)return;const ce=of(l(n)),re=(ce?.deviceId||l(s)).trim(),_e=(ce?.secret||l(i)).trim(),ue=l(r).trim();if(!re||!_e){h.toast("Device ID and secret are required.","err");return}if(!/^\d{6}$/.test(ue)){h.toast("Enter the 6-digit pairing code shown on the laptop.","err");return}await h.runBusy("pairLaptop",async()=>{a&&(a(),a=null),w(o,"Sending pairing request…");const ye=await Vk(Q,re,_e,ue,h.serverNow);w(o,"Status: pending — waiting for laptop…"),h.toast("Pairing request sent."),a=Us(_t(mt,`pairRequests/${re}/${ye}`),Ce=>{if(!Ce.exists())return;const Me=Ce.val(),de=String(Me.status||"pending").toLowerCase();de==="accepted"?(w(o,"Status: accepted — laptop paired!"),h.toast("Laptop paired!","ok"),w(n,""),w(s,""),w(i,""),w(r,""),a?.(),a=null):de==="rejected"||de==="expired"||de==="failed"?(w(o,`Status: ${de}${Me.error?` (${Me.error})`:""}`),h.toast(`Pairing ${de}`,"err"),a?.(),a=null):w(o,"Status: pending — waiting for laptop…")})})}async function d(Q){const ce=h.user?.uid;!ce||!await h.askConfirm(`Remove ${Q.label||Q.deviceId}?`,"The laptop will be instructed to unpair the next time it checks in.","Remove",!0)||await h.runBusy("removeDevice",async()=>{await Kk(Q.deviceId,ce),h.markUnpairPending(Q.deviceId,Q.label||Q.deviceId),h.toast("Removal requested — completes when the laptop confirms.")})}var f=CC(),v=_(f),g=p(_(v),2);{var b=Q=>{var ce=_C(),re=M(ce);K(()=>k(re,`· ${h.devices.length??""} paired`)),y(Q,ce)};Y(g,Q=>{h.devices.length>0&&Q(b)})}var T=p(v,2),E=_(T),N=_(E),R=_(N);Te(R,{name:"plus",size:16});var D=p(E,2),z=p(_(D),2),I=_(z),O=p(z,2),se=_(O),A=p(se,2),Z=p(A,2),W=p(Z,2),te=p(O,2);{var $=Q=>{var ce=mC(),re=M(ce,!0);K(()=>k(re,l(o))),y(Q,ce)};Y(te,Q=>{l(o)&&Q($)})}var ee=p(T,2);{var G=Q=>{var ce=gC();y(Q,ce)},L=Q=>{var ce=yC();y(Q,ce)},le=Q=>{var ce=kC();He(ce,21,()=>h.devices,re=>re.deviceId,(re,_e)=>{const ue=X(()=>l(_e).protectionHealthy===void 0?"—":l(_e).protectionHealthy?"Healthy":"Needs setup");var ye=SC(),Ce=_(ye);let Me;var de=p(Ce,2),U=_(de);let B;var he=p(_(U),1,!0),ke=p(de,2);{var be=Ie=>{var Le=wC();y(Ie,Le)},Oe=Ie=>{var Le=bC();y(Ie,Le)},ze=Ie=>{var Le=EC();y(Ie,Le)},st=Ie=>{var Le=IC();y(Ie,Le)};Y(ke,Ie=>{l(_e).waitingForLaptop?Ie(be):l(_e).stoppedBy==="parentPin"?Ie(Oe,1):l(_e).lastSeen&&h.serverNow-l(_e).lastSeen>864e5?Ie(ze,2):!l(_e).online&&l(_e).lastSeen&&Ie(st,3)})}var at=p(ke,2),It=M(at,!0),it=p(at,2),Pt=M(it,!0),rn=p(it,2),Yt=_(rn),xe=p(_(Yt),2),qe=M(xe,!0),yt=p(Yt,2),Dt=p(_(yt),2),Qt=M(Dt,!0),zt=p(yt,2),wt=p(_(zt),2),bt=M(wt,!0),$t=p(rn,2),un=_($t),dt=M(un,!0),ae=p(un,4);K(Ie=>{Me=Ue(Ce,1,"strip svelte-pyw3k7",null,Me,{on:l(_e).online}),B=Ue(U,1,"pill",null,B,{on:l(_e).online}),k(he,l(_e).online?"online":"offline"),k(It,l(_e).label||l(_e).deviceId),k(Pt,l(_e).deviceId),k(qe,l(_e).enforcementMode||"—"),k(Qt,l(ue)),k(bt,l(_e).platform||"—"),k(dt,Ie)},[()=>l(_e).lastSeen?`Last seen ${new Date(l(_e).lastSeen).toLocaleString()}`:"Never seen"]),H("click",ye,()=>h.selectDevice(l(_e).deviceId)),H("keydown",ye,Ie=>Ie.key==="Enter"&&h.selectDevice(l(_e).deviceId)),H("click",ae,Ie=>{Ie.stopPropagation(),d(l(_e))}),y(re,ye)}),y(Q,ce)};Y(ee,Q=>{h.devicesLoading?Q(G):h.devices.length===0?Q(L,1):Q(le,-1)})}K(()=>W.disabled=!!h.busyAction),H("input",I,c),Je(I,()=>l(n),Q=>w(n,Q)),Je(se,()=>l(s),Q=>w(s,Q)),Je(A,()=>l(i),Q=>w(i,Q)),Je(Z,()=>l(r),Q=>w(r,Q)),H("click",W,u),y(t,f),In()}zn(["input","click","keydown"]);var Xt=Oy(()=>h),AC=C('<div class="banner delayed" role="alert"><!> <span><b>Last Error:</b> </span> <span class="spacer"></span> <button class="mini ghost">Dismiss</button></div>'),NC=C('<div class="banner delayed"><!> <span>Device connection delayed — your change was written to Firebase but the laptop has not confirmed it yet. It will apply when the laptop reconnects.</span></div>'),RC=C('<div class="banner"><span class="spin"><!></span> <span>Waiting for the laptop to apply and confirm your change…</span></div>'),xC=C('<div class="banner update"><!> <span><b>Update Available:</b> Laptop is on <span class="mono"> </span>, latest release is <span class="mono"> </span>.</span> <span class="spacer"></span> <button class="mini" style="background: #fff; color: #0058be; border-color: #fff; font-weight: 700;">Update Now</button></div>'),MC=C("<!> <!> <!>",1);function PC(t,e){En(e,!1);async function n(){const f=Xt().activeDeviceId,v=Xt().user?.uid;!f||!v||await Xt().runBusy("checkUpdate",async()=>{await Di(f,v,"checkUpdate"),Xt().toast("Update check sent to laptop.","ok")})}Yc();var s=MC(),i=pt(s);{var r=f=>{var v=AC(),g=_(v);Te(g,{name:"warning",size:18});var b=p(g,2),T=p(_(b)),E=p(b,4);K(()=>k(T,` ${Xt().lastError??""}`)),H("click",E,()=>Xt(Xt().lastError=null)),y(f,v)};Y(i,f=>{Xt().lastError&&f(r)})}var o=p(i,2);{var a=f=>{var v=NC(),g=_(v);Te(g,{name:"warning",size:18}),y(f,v)},c=f=>{var v=RC(),g=_(v),b=_(g);Te(b,{name:"sync",size:17}),y(f,v)};Y(o,f=>{Xt().pendingStatus==="delayed"?f(a):Xt().pendingStatus==="waiting"&&f(c,1)})}var u=p(o,2);{var d=f=>{var v=xC(),g=_(v);Te(g,{name:"download",size:18});var b=p(g,2),T=p(_(b),2),E=M(T),N=p(T,2),R=M(N),D=p(b,4);K(()=>{k(E,`v${Xt().appVersion??""}`),k(R,`v${Xt().latestLaptopVersion??""}`),D.disabled=!!Xt().busyAction}),H("click",D,n),y(f,v)};Y(u,f=>{Xt().updateAvailable&&Xt().latestLaptopVersion&&f(d)})}y(t,s),In()}zn(["click"]);var DC=C('<tr><td colspan="6" class="muted">No matching apps found.</td></tr>'),OC=C("<span> </span>"),LC=C('<span class="faint">—</span>'),FC=C('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span class="app-label svelte-1kni99z"> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="inline-edit svelte-1kni99z"><input type="number" min="1" max="1440" placeholder="—" aria-label="Daily limit minutes" class="svelte-1kni99z"/> <button class="mini">Set</button></div></td><td><div class="inline-edit svelte-1kni99z"><input type="number" min="1" max="1440" placeholder="—" aria-label="Session limit minutes" class="svelte-1kni99z"/> <button class="mini">Set</button></div></td><td><!></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost" title="+15m bonus">+15m</button> <button class="mini ghost" title="+30m bonus">+30m</button> <button class="mini ghost">Reset</button></div></td></tr>'),UC=C('<div class="card"><div class="card-head"><h2><!> Apps</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini"><!> Rescan apps</button></div> <div class="card-body" style="padding-bottom: 10px;"><div class="search-wrap svelte-1kni99z"><!> <input placeholder="Search apps by name or path…" aria-label="Search apps" class="svelte-1kni99z"/></div></div> <div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit (min)</th><th>Session limit (min)</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <div class="card-body" style="border-top: 1px solid var(--highest);"><div class="row"><input placeholder="Add executable path or package key…" style="flex: 1; max-width: 340px;" aria-label="Add app"/> <button>Add app</button></div></div></div>');function lf(t,e){En(e,!0);let n=j(""),s=j(""),i=Nt({}),r=Nt({}),o=j(Nt({}));ni(()=>{h.snapshot?.revisionId,w(o,{},!0)});let a=X(()=>{const U={};for(const B of h.usage)U[B.key]=B;return U}),c=X(()=>{const U=l(n).trim().toLowerCase();return U?h.apps.filter(B=>B.label.toLowerCase().includes(U)||B.packageName.toLowerCase().includes(U)):h.apps});function u(U,B,he,ke){const be={packageKey:U.key,packageName:U.packageName,manualBlocked:B};return he===null?be.dailyLimitMinutes=null:he!==void 0&&(be.dailyLimitMinutes=he),ke===null?be.sessionLimitMinutes=null:ke!==void 0&&(be.sessionLimitMinutes=ke),{apps:{[U.key]:be}}}async function d(U,B){const he=h.activeDeviceId,ke=h.user?.uid;!he||!ke||await h.runBusy("appPolicy",async()=>{const be=await Ei(he,ke,U,"appPolicy",B);be.ok?(h.noteWritten(be.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(be.error||"Failed to update app policy.","err")})}async function f(U){const he=!(l(o)[U.key]??U.blocked);w(o,{...l(o),[U.key]:he},!0);const ke=h.activeDeviceId,be=h.user?.uid;!ke||!be||await h.runBusy("appPolicy",async()=>{const Oe=await Ei(ke,be,u(U,he),"appPolicy",U.packageName);if(Oe.ok)h.noteWritten(Oe.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok");else{const ze={...l(o)};delete ze[U.key],w(o,ze,!0),h.toast(Oe.error||"Failed to update app policy.","err")}})}async function v(U){const B=(i[U.key]??(U.dailyLimitMinutes!=null?String(U.dailyLimitMinutes):"")).trim();if(B!==""&&Number.isNaN(parseInt(B,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const he=B===""?null:Math.max(1,Math.min(1440,parseInt(B,10)));await d(u(U,U.blocked,he),U.packageName)}async function g(U){const B=(r[U.key]??(U.sessionLimitMinutes!=null?String(U.sessionLimitMinutes):"")).trim();if(B!==""&&Number.isNaN(parseInt(B,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const he=B===""?null:Math.max(1,Math.min(1440,parseInt(B,10)));await d(u(U,U.blocked,void 0,he),U.packageName)}async function b(U,B){const he=h.activeDeviceId,ke=h.user?.uid;!he||!ke||await h.runBusy("grantBonus",async()=>{const be=xc(h.serverNow),Oe=h.snapshot?.bonus?.dayKey===be?h.snapshot.bonus:null,ze={};if(Oe?.appBonusMinutes)for(const[at,It]of Object.entries(Oe.appBonusMinutes))ze[ei(at)]=It;ze[U.key]=Math.min(1440,(ze[U.key]||0)+B);const st=await Ei(he,ke,{bonus:{deviceBonusMinutes:Oe?.deviceBonusMinutes??0,appBonusMinutes:ze,dayKey:be}},"bonus",U.packageName);st.ok?(h.noteWritten(st.revisionId),h.toast(`Granted +${B}m bonus to ${U.label}`,"ok")):h.toast(st.error||"Bonus write failed.","err")})}async function T(U){const B=h.activeDeviceId,he=h.user?.uid;!B||!he||!await h.askConfirm("Reset today?",`Clears today's usage for ${U.label} so its daily limit restarts.`,"Reset")||await h.runBusy("resetToday",async()=>{await Di(B,he,"resetToday",U.packageName),h.toast(`Reset requested for ${U.label}.`,"ok")})}async function E(){const U=h.activeDeviceId,B=h.user?.uid;!U||!B||await h.runBusy("rescanApps",async()=>{await Di(U,B,"rescanApps"),h.toast("Rescan command sent.","ok")})}async function N(){const U=l(s).trim();if(!U)return;const B=ei(U);await d({apps:{[B]:{packageKey:B,packageName:U,manualBlocked:!1}}},U),w(s,"")}function R(U,B){const he=h.syncDesired?.revisionId,ke=!!(B&&B.controlRevisionId&&he&&B.controlRevisionId!==he),be=B!==void 0?!!B.lockBlocked:!!U.blocked,Oe=!!U.protectedReason&&!be;return ke?{label:"Waiting for laptop",tone:"warn"}:Oe?{label:"Protected",tone:"off"}:B?.lockBlocked&&B.lockReason==="dailyLimit"?{label:"Daily limit lock",tone:"bad"}:be?{label:U.blocked?"Locked by parent":"Locked",tone:"bad"}:{label:"Allowed",tone:"on"}}let D=X(()=>!!h.busyAction);var z=UC(),I=_(z),O=_(I),se=_(O);Te(se,{name:"apps",size:16});var A=p(O,2),Z=M(A,!0),W=p(A,4),te=_(W);Te(te,{name:"sync",size:13});var $=p(I,2),ee=_($),G=_(ee);Te(G,{name:"search",size:15});var L=p(G,2),le=p($,2),Q=_(le),ce=p(_(Q)),re=_(ce);{var _e=U=>{var B=DC();y(U,B)};Y(re,U=>{l(c).length===0&&U(_e)})}var ue=p(re);He(ue,17,()=>l(c),U=>U.key,(U,B)=>{const he=X(()=>l(a)[l(B).key]),ke=X(()=>l(o)[l(B).key]??l(B).blocked),be=X(()=>R({...l(B),blocked:l(ke)},l(he))),Oe=X(()=>!!l(B).protectedReason&&!(l(he)?l(he).lockBlocked:l(ke))),ze=X(()=>l(he)?l(he).ms:0);var st=FC();let at;var It=_(st),it=_(It),Pt=_(it),rn=M(Pt,!0),Yt=p(Pt,2),xe=M(Yt,!0),qe=p(It),yt=_(qe);let Dt;var Qt=p(_(yt),1,!0),zt=p(qe),wt=_(zt),bt=_(wt),$t=p(bt,2),un=p(zt),dt=_(un),ae=_(dt),Ie=p(ae,2),Le=p(un),dn=_(Le);{var Ot=ht=>{var Jt=OC();let Kn;var Sn=M(Jt,!0);K(vn=>{Kn=Ue(Jt,1,"chip",null,Kn,{bad:l(he)?.lockBlocked}),k(Sn,vn)},[()=>gs(l(ze))]),y(ht,Jt)},on=ht=>{var Jt=LC();y(ht,Jt)};Y(dn,ht=>{l(ze)>=1e3?ht(Ot):ht(on,-1)})}var Ht=p(Le),an=_(Ht),Lt=_(an),hn=_(Lt),fn=p(Lt,2),pn=p(fn,2),ln=p(pn,2);K(ht=>{at=Ue(st,1,"",null,at,{rowbad:l(be).tone==="bad"}),Tn(it,"title",l(B).packageName),k(rn,ht),k(xe,l(B).label),Dt=Ue(yt,1,"pill",null,Dt,{on:l(be).tone==="on",bad:l(be).tone==="bad",warn:l(be).tone==="warn"}),k(Qt,l(be).label),ha(bt,i[l(B).key]??l(B).dailyLimitMinutes??""),$t.disabled=l(D),ha(ae,r[l(B).key]??l(B).sessionLimitMinutes??""),Ie.disabled=l(D),Tn(Lt,"title",l(Oe)?l(B).protectedReason||"Protected":l(B).blocked?"Allow app":"Lock app"),Ws(hn,!l(ke)),hn.disabled=l(Oe),Tn(hn,"aria-label",`Allow ${l(B).label??""}`),fn.disabled=l(D),pn.disabled=l(D),ln.disabled=l(D)},[()=>(l(B).label||"?").charAt(0).toUpperCase()]),H("input",bt,ht=>i[l(B).key]=ht.currentTarget.value),H("click",$t,()=>v(l(B))),H("input",ae,ht=>r[l(B).key]=ht.currentTarget.value),H("click",Ie,()=>g(l(B))),H("change",hn,()=>f(l(B))),H("click",fn,()=>b(l(B),15)),H("click",pn,()=>b(l(B),30)),H("click",ln,()=>T(l(B))),y(U,st)});var ye=p(le,2),Ce=_(ye),Me=_(Ce),de=p(Me,2);K(U=>{k(Z,h.apps.length),W.disabled=l(D),de.disabled=U},[()=>l(D)||!l(s).trim()]),H("click",W,E),Je(L,()=>l(n),U=>w(n,U)),Je(Me,()=>l(s),U=>w(s,U)),H("click",de,N),y(t,z),In()}zn(["click","input","change"]);var BC=C('<p class="muted small">No modes created yet. Create a mode like “Homework” or “Weekend”.</p>'),WC=C('<span class="pill on"><span class="dot"></span>Active</span>'),$C=C('<button class="mini">Deactivate</button>'),HC=C('<button class="mini primary">Activate</button>'),VC=C('<tr><td colspan="6" class="muted">No app rules in this mode yet.</td></tr>'),cf=C('<button class="mini ghost">Clear</button>'),jC=C('<tr><td><div class="app-cell"><span class="app-tile"> </span> <span> </span></div></td><td><span><span class="dot"></span> </span></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><div class="row" style="flex-wrap: nowrap;"><input type="number" min="1" max="1440" style="width: 72px; padding: 5px 7px;"/> <button class="mini">Set</button> <!></div></td><td><span> </span></td><td style="text-align: right;"><div class="row" style="justify-content: flex-end; flex-wrap: nowrap;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label> <button class="mini ghost danger">Remove</button></div></td></tr>'),zC=C("<option> </option>"),KC=C('<div class="row" style="margin-top: 12px;"><select></select> <button class="mini">Add app to mode</button></div>'),qC=C('<div class="modebody svelte-h456pf"><div class="table-wrap"><table><thead><tr><th>App</th><th>Status</th><th>Daily limit</th><th>Session limit</th><th>Used today</th><th style="text-align: right;">Actions</th></tr></thead><tbody><!><!></tbody></table></div> <!></div>'),GC=C('<div><div class="row"><b style="font-size: 15px; color: var(--primary);"> </b> <!> <span class="muted small"> </span> <span class="spacer"></span> <!> <button class="mini ghost"> </button> <button class="mini ghost">Rename</button> <button class="mini ghost danger">Delete</button></div> <!></div>'),YC=C('<div class="card"><div class="card-head"><h2><!> Modes</h2> <span class="count"> </span> <span class="spacer"></span> <button class="mini primary"><!> New mode</button></div> <div class="card-body"><p class="muted small" style="margin: 0 0 14px;">When a mode is active, listed apps follow the mode rules and unlisted apps are allowed.</p> <!> <div class="modes-list svelte-h456pf"></div></div></div>');function QC(t,e){En(e,!0);let n=j(null),s=Nt({}),i=Nt({}),r=Nt({}),o=j(Nt({}));ni(()=>{h.snapshot?.revisionId,w(o,{},!0)});let a=X(()=>{const G={};for(const L of h.usage)G[L.key]=L;return G}),c=X(()=>!!h.busyAction);async function u(G,L,le){const Q=h.activeDeviceId,ce=h.user?.uid;!Q||!ce||await h.runBusy(L,async()=>{const re=await Ei(Q,ce,G,L,le);re.ok?(h.noteWritten(re.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(re.error||"Mode update failed.","err")})}async function d(){const G=await h.askText("New mode","Mode name","",le=>le.trim()?null:"Mode name is required.");if(!G)return;const L="m_"+Date.now().toString(36);await u({modes:{[L]:{modeId:L,name:G.trim(),apps:{}}}},"modeCreate",L)}async function f(G){const L=await h.askText("Rename mode","Mode name",G.name,le=>le.trim()?null:"Mode name is required.");L&&await u({modes:{[G.modeId]:{modeId:G.modeId,name:L.trim()}}},"modeUpdate",G.modeId)}async function v(G){const L=h.modesInfo.activeId===G.modeId;if(!await h.askConfirm(`Delete mode "${G.name}"?`,"This removes the mode and all of its app rules."+(L?" It is currently active — the device will return to top-level rules.":""),"Delete",!0))return;const Q={modes:{[G.modeId]:null}};L&&(Q.activeMode=null),await u(Q,"modeDelete",G.modeId)}async function g(G){await h.askConfirm(`Activate "${G.name}"?`,"Listed apps follow this mode’s rules; unlisted apps are allowed.","Activate")&&await u({activeMode:{modeId:G.modeId,modeName:G.name}},"activeMode","activeMode")}async function b(){await h.askConfirm("Deactivate mode?","The laptop will return to its normal (top-level) app rules.","Deactivate")&&await u({activeMode:null},"activeMode","activeMode")}async function T(G,L,le,Q,ce,re){const _e={packageKey:L,packageName:le,manualBlocked:Q};ce===null?_e.dailyLimitMinutes=null:ce!==void 0&&(_e.dailyLimitMinutes=ce),re===null?_e.sessionLimitMinutes=null:re!==void 0&&(_e.sessionLimitMinutes=re),await u({modes:{[G]:{modeId:G,apps:{[L]:_e}}}},"modePolicy",`${G}:${le}`)}async function E(G,L){const le=s[G.modeId]||L[0]?.key,Q=L.find(ce=>ce.key===le);Q&&await T(G.modeId,Q.key,Q.packageName,!1)}async function N(G,L,le){await u({modes:{[G]:{modeId:G,apps:{[L]:null}}}},"modePolicy",`${G}:${le}`)}var R=YC(),D=_(R),z=_(D),I=_(z);Te(I,{name:"modes",size:16});var O=p(z,2),se=M(O,!0),A=p(O,4),Z=_(A);Te(Z,{name:"plus",size:14});var W=p(D,2),te=p(_(W),2);{var $=G=>{var L=BC();y(G,L)};Y(te,G=>{h.modesInfo.modes.length===0&&G($)})}var ee=p(te,2);He(ee,21,()=>h.modesInfo.modes,G=>G.modeId,(G,L)=>{const le=X(()=>h.modesInfo.activeId===l(L).modeId),Q=X(()=>l(n)===l(L).modeId),ce=X(()=>new Set(l(L).apps.map(xe=>xe.key))),re=X(()=>h.apps.filter(xe=>!l(ce).has(xe.key))),_e=X(()=>l(L).apps.filter(xe=>xe.blocked).length),ue=X(()=>l(L).apps.filter(xe=>xe.dailyLimitMinutes!=null).length);var ye=GC();let Ce;var Me=_(ye),de=_(Me),U=M(de,!0),B=p(de,2);{var he=xe=>{var qe=WC();y(xe,qe)};Y(B,xe=>{l(le)&&xe(he)})}var ke=p(B,2),be=M(ke),Oe=p(ke,4);{var ze=xe=>{var qe=$C();K(()=>qe.disabled=l(c)),H("click",qe,b),y(xe,qe)},st=xe=>{var qe=HC();K(()=>qe.disabled=l(c)),H("click",qe,()=>g(l(L))),y(xe,qe)};Y(Oe,xe=>{l(le)?xe(ze):xe(st,-1)})}var at=p(Oe,2),It=M(at,!0),it=p(at,2),Pt=p(it,2),rn=p(Me,2);{var Yt=xe=>{var qe=qC(),yt=_(qe),Dt=_(yt),Qt=p(_(Dt)),zt=_(Qt);{var wt=dt=>{var ae=VC();y(dt,ae)};Y(zt,dt=>{l(L).apps.length===0&&dt(wt)})}var bt=p(zt);He(bt,17,()=>l(L).apps,dt=>dt.key,(dt,ae)=>{const Ie=X(()=>l(a)[l(ae).key]),Le=X(()=>`${l(L).modeId}:${l(ae).key}`);var dn=jC(),Ot=_(dn),on=_(Ot),Ht=_(on),an=M(Ht,!0),Lt=p(Ht,2),hn=M(Lt,!0),fn=p(Ot),pn=_(fn);let ln;var ht=p(_(pn),1,!0),Jt=p(fn),Kn=_(Jt),Sn=_(Kn),vn=p(Sn,2),Rs=p(vn,2);{var us=J=>{var ne=cf();K(()=>ne.disabled=l(c)),H("click",ne,()=>T(l(L).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,null,void 0)),y(J,ne)};Y(Rs,J=>{l(ae).dailyLimitMinutes&&J(us)})}var qn=p(Jt),ds=_(qn),_n=_(ds),hs=p(_n,2),xs=p(hs,2);{var Gn=J=>{var ne=cf();K(()=>ne.disabled=l(c)),H("click",ne,()=>T(l(L).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,void 0,null)),y(J,ne)};Y(xs,J=>{l(ae).sessionLimitMinutes&&J(Gn)})}var Pn=p(qn),fs=_(Pn);let Yn;var di=M(fs,!0),hi=p(Pn),fi=_(hi),P=_(fi),F=_(P),oe=p(P,2);K((J,ne)=>{k(an,J),k(hn,l(ae).label),ln=Ue(pn,1,"pill",null,ln,{bad:l(ae).blocked,on:!l(ae).blocked}),k(ht,l(ae).blocked?"Locked":"Allowed"),ha(Sn,i[l(Le)]??l(ae).dailyLimitMinutes??""),vn.disabled=l(c),ha(_n,r[l(Le)]??l(ae).sessionLimitMinutes??""),hs.disabled=l(c),Yn=Ue(fs,1,"chip",null,Yn,{bad:l(Ie)?.lockBlocked}),k(di,ne),Ws(F,!(l(o)[l(Le)]??l(ae).blocked)),Tn(F,"aria-label",`Allow ${l(ae).label??""} in ${l(L).name??""}`),oe.disabled=l(c)},[()=>(l(ae).label||"?").charAt(0).toUpperCase(),()=>l(Ie)?gs(l(Ie).ms):"0s"]),H("input",Sn,J=>i[l(Le)]=J.currentTarget.value),H("click",vn,()=>{const J=(i[l(Le)]??(l(ae).dailyLimitMinutes!=null?String(l(ae).dailyLimitMinutes):"")).trim();if(J===""){T(l(L).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,null,void 0);return}const ne=parseInt(J,10);Number.isNaN(ne)||T(l(L).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,Math.max(1,Math.min(1440,ne)),void 0)}),H("input",_n,J=>r[l(Le)]=J.currentTarget.value),H("click",hs,()=>{const J=(r[l(Le)]??(l(ae).sessionLimitMinutes!=null?String(l(ae).sessionLimitMinutes):"")).trim();if(J===""){T(l(L).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,void 0,null);return}const ne=parseInt(J,10);Number.isNaN(ne)||T(l(L).modeId,l(ae).key,l(ae).packageName,l(ae).blocked,void 0,Math.max(1,Math.min(1440,ne)))}),H("change",F,()=>{const J=!(l(o)[l(Le)]??l(ae).blocked);w(o,{...l(o),[l(Le)]:J},!0),T(l(L).modeId,l(ae).key,l(ae).packageName,J)}),H("click",oe,()=>N(l(L).modeId,l(ae).key,l(ae).packageName)),y(dt,dn)});var $t=p(yt,2);{var un=dt=>{var ae=KC(),Ie=_(ae);He(Ie,21,()=>l(re),Ot=>Ot.key,(Ot,on)=>{var Ht=zC(),an=M(Ht,!0),Lt={};K(()=>{k(an,l(on).label),Lt!==(Lt=l(on).key)&&(Ht.value=(Ht.__value=Lt)??"")}),y(Ot,Ht)});var Le;Qo(Ie);var dn=p(Ie,2);K(()=>{Le!==(Le=s[l(L).modeId]??l(re)[0].key)&&(Ie.value=(Ie.__value=Le)??"",qc(Ie,Le)),dn.disabled=l(c)}),H("change",Ie,Ot=>s[l(L).modeId]=Ot.currentTarget.value),H("click",dn,()=>E(l(L),l(re))),y(dt,ae)};Y($t,dt=>{l(re).length>0&&dt(un)})}y(xe,qe)};Y(rn,xe=>{l(Q)&&xe(Yt)})}K(()=>{Ce=Ue(ye,1,"modebox svelte-h456pf",null,Ce,{active:l(le)}),k(U,l(L).name),k(be,`${l(_e)??""} locked · ${l(ue)??""} limits`),k(It,l(Q)?"Close":"Edit rules"),it.disabled=l(c),Pt.disabled=l(c)}),H("click",at,()=>w(n,l(Q)?null:l(L).modeId,!0)),H("click",it,()=>f(l(L))),H("click",Pt,()=>v(l(L))),y(G,ye)}),K(()=>{k(se,h.modesInfo.modes.length),A.disabled=l(c)}),H("click",A,d),y(t,R),In()}zn(["click","input","change"]);var JC=C('<p class="ok-text small" style="margin: 0 0 10px;">All locks paused until <b> </b> </p> <button class="danger">Resume now</button>',1),XC=C('<div class="row"><select><option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select> <input type="number" min="1" max="1440" placeholder="Custom min" style="width: 112px;"/> <button class="primary">Pause</button></div>'),Ho=C('<span class="muted small"> </span>'),Vl=C('<span class="chip"> </span>'),ZC=C('<div class="row" style="margin-top: 8px;"><!> <!></div>'),uf=C('<div class="status-row"><span class="label"> </span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div>'),eT=C('<p class="ok-text small" style="margin: 0 0 8px;">Strict Focus active — <b> </b> remaining.</p> <button class="danger mini">End Strict Focus</button>',1),tT=C('<div class="row"><span class="small muted">Strict Focus:</span> <button class="mini primary">Start 45m</button> <button class="mini primary">Start 120m</button></div>'),nT=C('<span class="chip"> <button type="button" class="ghost mini" style="padding: 0 3px;">✕</button></span>'),sT=C('<div class="status-row" style="padding: 5px 0;"><span class="label"> </span> <span class="value" style="flex-wrap: wrap;"></span></div>'),df=C("<option> </option>"),iT=C('<div class="status-row"><span><b> </b> </span> <button class="mini ghost danger">Remove</button></div>'),rT=C('<p class="muted small" style="margin: 0 0 10px;">No auto-scheduled modes configured.</p>'),oT=C("<option>(Create a mode first)</option>"),aT=C('<label class="small" style="display: inline-flex; align-items: center; gap: 3px;"><input type="checkbox"/> </label>'),lT=C('<span class="pill bad" style="margin-left: 6px;">Blocked</span>'),cT=C('<div class="status-row"><span><span class="mono small"> </span> <!> <!> <!></span> <button class="mini ghost danger">Remove</button></div>'),uT=C('<div style="margin-bottom: 12px;"></div>'),dT=C('<div class="status-row" style="padding: 6px 0;"><span><span class="mono small"> </span> <span style="margin-left: 6px;"> </span></span> <span class="value"><button class="mini ghost">✕</button> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></span></div>'),hT=C('<div style="margin: 8px 0;"></div>'),fT=C('<p class="muted small" style="margin: 6px 0 10px;">No custom sites yet.</p>'),pT=C('<button class="ghost danger">Clear all</button>'),vT=C('<div class="status-row" style="padding: 5px 0;"><span class="mono small"> </span> <button class="mini ghost danger">Remove</button></div>'),_T=C('<p class="muted small" style="margin: 0 0 10px;">No co-parents added.</p>'),mT=C('<pre class="logbox mono small svelte-vmut9o"> </pre>'),gT=C('<p class="muted small" style="margin: 0;">No remote logs fetched yet.</p>'),yT=C('<div class="rules-grid svelte-vmut9o"><div class="card"><div class="card-head"><h2><!> Safe Mode (Pause)</h2></div> <div class="card-body"><!></div></div> <div class="card"><div class="card-head"><h2><!> Daily Screen Budget</h2></div> <div class="card-body"><div class="row"><input type="number" min="1" max="1440" placeholder="min/day" style="width: 100px;"/> <button class="primary">Save</button> <button class="ghost">Clear</button> <button class="mini ghost">+15m</button> <button class="mini ghost">+30m</button></div> <!></div></div> <div class="card"><div class="card-head"><h2><!> System Controls</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Allowlist Mode</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Exempt Admin Accounts</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div> <div class="status-row"><span class="label">Disable Task Manager</span> <label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span></label></div></div></div> <div class="card"><div class="card-head"><h2><!> Device Unlock PIN</h2></div> <div class="card-body"><div class="row"><input type="password" maxlength="6" inputmode="numeric" placeholder="New 6-digit PIN" class="mono" style="width: 160px; letter-spacing: 0.18em;"/> <button class="primary"> </button></div> <p class="faint small" style="margin: 8px 0 0;">Hashed locally in the browser using PBKDF2-HMAC-SHA256 (600,000 iterations).</p></div></div> <div class="card"><div class="card-head"><h2><!> Guard Flags &amp; Pomodoro</h2></div> <div class="card-body compact"><!> <div class="row" style="padding: 10px 0 4px;"><span class="small muted">Pomodoro break (min)</span> <input type="number" min="0" max="240" style="width: 72px;"/> <button class="mini">Save</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Content Filter &amp; Strict Focus</h2></div> <div class="card-body compact"><!> <div style="padding: 12px 0 4px; border-top: 1px dashed var(--highest); margin-top: 6px;"><!></div></div></div> <div class="card span2 svelte-vmut9o"><div class="card-head"><h2><!> Allowed Hours &amp; Weekly Windows</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 12px;"><label class="switch"><input type="checkbox"/> <span class="track"><span class="knob"></span></span> <span class="small">Enable schedule</span></label> <input type="time" aria-label="Schedule start"/> <span class="muted small">to</span> <input type="time" aria-label="Schedule end"/> <button class="primary mini">Save</button> <button class="ghost mini">Clear</button></div> <!> <div class="row" style="margin-top: 10px;"><select></select> <input type="time"/> <input type="time"/> <button class="mini">Add window</button></div></div></div> <div class="card span2 svelte-vmut9o"><div class="card-head"><h2><!> Auto-Scheduled Modes</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 10px;"><select><!><!></select> <!> <input type="time"/> <input type="time"/> <button class="mini">Add</button></div></div></div> <div class="card span2 svelte-vmut9o"><div class="card-head"><h2><!> Per-Website Rules &amp; Custom Blocked Sites</h2></div> <div class="card-body"><!> <div class="row" style="margin-bottom: 16px;"><input placeholder="youtube.com" style="width: 180px;"/> <input type="number" min="1" max="1440" placeholder="min/day" style="width: 90px;"/> <input type="time"/> <input type="time"/> <label class="small" style="display: inline-flex; align-items: center; gap: 4px;"><input type="checkbox"/> Blocked</label> <button class="mini">Save rule</button></div> <div style="border-top: 1px dashed var(--line); padding-top: 14px;"><b class="small" style="color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em;">Custom Sites Registry</b> <!> <div class="row"><input placeholder="example.com or youtube.com/shorts" style="flex: 1; max-width: 320px;"/> <button>Add</button> <!></div></div></div></div> <div class="card"><div class="card-head"><h2><!> Co-Parent Access</h2></div> <div class="card-body"><!> <div class="row" style="margin-top: 8px;"><input placeholder="Co-parent Firebase UID" style="flex: 1;"/> <button>Add</button></div></div></div> <div class="card"><div class="card-head"><h2><!> Remote Diagnostics</h2></div> <div class="card-body"><div class="row" style="margin-bottom: 10px;"><button class="mini">Fetch Logs</button> <button class="mini">Check Update</button> <button class="mini ghost">Open Setup</button></div> <div class="row" style="margin-bottom: 8px;"><!> <!> <!></div> <!></div></div></div>');function wT(t,e){En(e,!0);let n=j(36e5),s=j(""),i=j(""),r=j(""),o=j(!1),a=j("07:00"),c=j("21:00"),u=j("mon"),d=j("08:00"),f=j("20:00"),v=j(""),g=Nt({mon:!1,tue:!1,wed:!1,thu:!1,fri:!1,sat:!1,sun:!1}),b=j("15:00"),T=j("18:00"),E=j(""),N=j(""),R=j(""),D=j(""),z=j(!1),I=j("0"),O=j(""),se=j(""),A=j(null),Z=j(!1),W=j(!1),te=j(!1);ni(()=>{const m=h.activeDeviceId,S=h.snapshot;m!==l(A)&&(w(A,m,!0),w(Z,!1),w(W,!1),w(te,!1)),S&&(l(Z)||w(i,S.budget?String(S.budget.dailyLimitMinutes):"",!0),!l(W)&&S.schedule&&(w(o,S.schedule.enabled,!0),w(a,Ls(S.schedule.startMinute),!0),w(c,Ls(S.schedule.endMinute),!0)),l(te)||w(I,String(S.guardFlags?.pomodoroMinutes??0),!0))});let $=X(()=>!!h.busyAction||h.pendingStatus==="waiting"),ee=X(()=>h.snapshot),G=X(()=>l(ee)?.bonus?.dayKey===xc(h.serverNow)&&l(ee).bonus.deviceBonusMinutes||0),L=X(()=>!!(l(ee)?.safeMode?.enabled&&l(ee).safeMode.until>h.serverNow)),le=X(()=>!!(l(ee)?.strictFocus?.enabled&&l(ee).strictFocus.until>h.serverNow)),Q=X(()=>[...new Set([...h.customSites||[],...h.customDomains||[]])].sort((m,S)=>m.localeCompare(S))),ce=X(()=>Object.values(l(ee)?.siteRules||{}).sort((m,S)=>m.domain.localeCompare(S.domain)));async function re(m,S,x="",V){const ie=h.activeDeviceId,we=h.user?.uid;!ie||!we||await h.runBusy(S,async()=>{const Se=await Ei(ie,we,m,S,x||S,V);Se.ok?(h.noteWritten(Se.revisionId),h.toast("Sent to laptop — waiting for confirmation…","ok")):h.toast(Se.error||"Write failed.","err")})}async function _e(){const m=parseInt(l(s),10),S=!Number.isNaN(m)&&m>0?Math.min(1440,m)*6e4:l(n);if(!await h.askConfirm("Pause device?",`All app locks will be paused for ${Math.round(S/6e4)} minutes.`,"Pause"))return;const V=h.user?.uid;V&&await re({safeMode:{enabled:!0,until:h.serverNow+S,startedAt:{".sv":"timestamp"},startedBy:V}},"safeMode")}async function ue(){await re({safeMode:{enabled:!1,until:0,startedAt:null,startedBy:null}},"safeMode")}async function ye(){const m=l(i).trim();if(m!==""&&Number.isNaN(parseInt(m,10))){h.toast("Enter minutes between 1 and 1440.","err");return}const S=m===""?null:Math.max(1,Math.min(1440,parseInt(m,10)));w(Z,!1),await re({budget:S==null?null:{dailyLimitMinutes:S}},"budget")}async function Ce(m){const S=xc(h.serverNow),x=l(ee)?.bonus?.dayKey===S?l(ee).bonus:null,V={deviceBonusMinutes:Math.min(1440,(x?.deviceBonusMinutes??0)+m),dayKey:S};if(x?.appBonusMinutes){const ie={};for(const[we,Se]of Object.entries(x.appBonusMinutes))ie[ei(we)]=Se;V.appBonusMinutes=ie}await re({bonus:V},"bonus","budget")}async function Me(){const m=!(l(ee)?.allowlist?.enabled??!1);await h.askConfirm(`${m?"Enable":"Disable"} allowlist mode?`,m?"Every app without an explicit allow rule will be BLOCKED.":"Apps without rules return to normal allowed state.",m?"Enable":"Disable",m)&&await re({allowlist:{enabled:m}},"allowlist")}async function de(){const m=l(r).trim();if(!F_(m)){h.toast("PIN must be exactly 6 digits.","err");return}if(!await h.askConfirm(l(ee)?.pin?"Change PIN?":"Set PIN?","Uses PBKDF2-HMAC-SHA256 (600,000 iterations) to protect the device unlock PIN.",l(ee)?.pin?"Change":"Set"))return;const x=h.activeDeviceId,V=h.user?.uid;!x||!V||await h.runBusy("setPin",async()=>{const ie=await Wk(x,V,m);ie.ok?(w(r,""),h.noteWritten(ie.revisionId),h.toast("PIN updated (600k PBKDF2).","ok")):h.toast(ie.error||"PIN update failed.","err")})}async function U(){const m=Fs(l(a)),S=Fs(l(c));if(m==null||S==null){h.toast("Enter valid HH:MM times.","err");return}const x={enabled:l(o),startMinute:m,endMinute:S};l(ee)?.schedule?.weeklyWindows&&(x.weeklyWindows=l(ee).schedule.weeklyWindows),w(W,!1),await re({schedule:x},"schedule")}async function B(){const m=Fs(l(d)),S=Fs(l(f));if(m==null||S==null){h.toast("Enter valid HH:MM times.","err");return}const x=l(ee)?.schedule??{enabled:!0,startMinute:420,endMinute:1260,weeklyWindows:null},V=JSON.parse(JSON.stringify(x.weeklyWindows||{}));V[l(u)]=[...V[l(u)]||[],{startMinute:m,endMinute:S}],await re({schedule:{enabled:x.enabled,startMinute:x.startMinute,endMinute:x.endMinute,weeklyWindows:V}},"schedule")}async function he(m,S){const x=l(ee)?.schedule;if(!x?.weeklyWindows?.[m])return;const V=JSON.parse(JSON.stringify(x.weeklyWindows));V[m]=V[m].filter((ie,we)=>we!==S),V[m].length||delete V[m],await re({schedule:{enabled:x.enabled,startMinute:x.startMinute,endMinute:x.endMinute,weeklyWindows:Object.keys(V).length?V:null}},"schedule")}async function ke(){const m=l(v)||h.modesInfo.modes[0]?.modeId||"",S=Or.filter(we=>g[we]),x=Fs(l(b)),V=Fs(l(T));if(!m||S.length===0||x==null||V==null){h.toast("Select a mode, at least one day, and valid times.","err");return}const ie=[...l(ee)?.autoModes||[],{modeId:m,days:S,startMinute:x,endMinute:V}];await re({autoModes:ie},"autoModes")}async function be(m){const S=(l(ee)?.autoModes||[]).filter((x,V)=>V!==m);await re({autoModes:S.length?S:null},"autoModes")}async function Oe(){const m=Rc(l(E));if(!m){h.toast("Enter a valid domain (e.g. youtube.com).","err");return}const S={domain:m,blocked:l(z)},x=parseInt(l(N),10);!Number.isNaN(x)&&x>=1&&x<=1440&&(S.dailyLimitMinutes=x);const V=Fs(l(R)),ie=Fs(l(D));V!=null&&ie!=null&&(S.startMinute=V,S.endMinute=ie),await re({siteRules:{[ei(m)]:S}},"siteRules",m),w(E,""),w(N,"")}async function ze(m){await re({siteRules:{[ei(m)]:null}},"siteRules",m)}async function st(m,S){const x=l(ee)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,strictBrowserGuard:!1,pomodoroMinutes:0};await re({guardFlags:{...x,[m]:S}},"guardFlags")}async function at(){const m=Math.max(0,Math.min(240,parseInt(l(I),10)||0)),S=l(ee)?.guardFlags??{safeSearch:!1,blockPortableApps:!1,blockUsbExecution:!1,strictBrowserGuard:!1,pomodoroMinutes:0};w(te,!1),await re({guardFlags:{...S,pomodoroMinutes:m}},"guardFlags")}async function It(m,S){const x=l(ee)?.contentFilter??{social:!1,gambling:!1,adult:!1,gaming:!1};await re({contentFilter:{...x,[m]:S}},"contentFilter")}async function it(m,S){const x=[...new Set(S.map(ie=>ie.trim().toLowerCase()).filter(Boolean))],V=[...new Set(m.map(ie=>ie.trim().toLowerCase()).filter(Boolean))];if(x.length>100){h.toast("Maximum 100 custom sites.","err");return}await re({customBlockedDomains:V.length?V:null},"customBlockedDomains","customBlockedDomains",{customSites:x.length?x:null})}async function Pt(){const m=Rc(l(O));if(!m){h.toast("Enter a valid domain or path (e.g. youtube.com/shorts).","err");return}if(l(Q).includes(m)){h.toast("Already on the list.","err");return}w(O,""),await it([...h.customDomains||[],m],[...h.customSites||[],m])}async function rn(){const m=h.activeDeviceId;!m||!l(se).trim()||await h.runBusy("addCoOwner",async()=>{await jk(m,l(se)),w(se,""),h.toast("Co-parent added.","ok")})}async function Yt(m){const S=h.activeDeviceId;!S||!await h.askConfirm("Remove co-parent?",`UID ${m} will lose access to this device.`,"Remove",!0)||await h.runBusy("removeCoOwner",async()=>{await zk(S,m),h.toast("Co-parent removed.","ok")})}async function xe(m,S){const x=h.activeDeviceId,V=h.user?.uid;!x||!V||await h.runBusy(m,async()=>{await Di(x,V,m),h.toast(`${S} sent.`,"ok")})}var qe=yT(),yt=_(qe),Dt=_(yt),Qt=_(Dt),zt=_(Qt);Te(zt,{name:"pause",size:16});var wt=p(Dt,2),bt=_(wt);{var $t=m=>{var S=JC(),x=pt(S),V=p(_(x)),ie=M(V,!0),we=p(V),Se=p(x,2);K((Qe,tt)=>{k(ie,Qe),k(we,` (${tt??""}).`),Se.disabled=l($)},[()=>new Date(l(ee).safeMode.until).toLocaleTimeString(),()=>af(l(ee).safeMode.until,h.serverNow)]),H("click",Se,ue),y(m,S)},un=m=>{var S=XC(),x=_(S),V=_(x);V.value=V.__value=9e5;var ie=p(V);ie.value=ie.__value=18e5;var we=p(ie);we.value=we.__value=36e5;var Se=p(we);Se.value=Se.__value=72e5,Qo(x);var Qe=p(x,2),tt=p(Qe,2);K(()=>tt.disabled=l($)),bl(x,()=>l(n),ot=>w(n,x.multiple?gl(l(n),ot):ot)),Je(Qe,()=>l(s),ot=>w(s,ot)),H("click",tt,_e),y(m,S)};Y(bt,m=>{l(L)&&l(ee)?m($t):m(un,-1)})}var dt=p(yt,2),ae=_(dt),Ie=_(ae),Le=_(Ie);Te(Le,{name:"clock",size:16});var dn=p(ae,2),Ot=_(dn),on=_(Ot),Ht=p(on,2),an=p(Ht,2),Lt=p(an,2),hn=p(Lt,2),fn=p(Ot,2);{var pn=m=>{var S=ZC(),x=_(S);{var V=Se=>{var Qe=Ho(),tt=M(Qe);K(()=>k(tt,`Current: ${l(ee).budget.dailyLimitMinutes??""} min/day`)),y(Se,Qe)};Y(x,Se=>{l(ee)?.budget&&Se(V)})}var ie=p(x,2);{var we=Se=>{var Qe=Vl(),tt=M(Qe);K(()=>k(tt,`+${l(G)??""}m bonus today`)),y(Se,Qe)};Y(ie,Se=>{l(G)>0&&Se(we)})}y(m,S)};Y(fn,m=>{(l(ee)?.budget||l(G)>0)&&m(pn)})}var ln=p(dt,2),ht=_(ln),Jt=_(ht),Kn=_(Jt);Te(Kn,{name:"shield",size:16});var Sn=p(ht,2),vn=_(Sn),Rs=p(_(vn),2),us=_(Rs),qn=p(vn,2),ds=p(_(qn),2),_n=_(ds),hs=p(qn,2),xs=p(_(hs),2),Gn=_(xs),Pn=p(ln,2),fs=_(Pn),Yn=_(fs),di=_(Yn);Te(di,{name:"check",size:16});var hi=p(fs,2),fi=_(hi),P=_(fi),F=p(P,2),oe=M(F,!0),J=p(Pn,2),ne=_(J),me=_(ne),ge=_(me);Te(ge,{name:"shield",size:16});var Pe=p(ne,2),De=_(Pe);He(De,16,()=>[["safeSearch","SafeSearch & YouTube Restricted"],["blockPortableApps","Block Portable Apps"],["blockUsbExecution","Block USB Execution"],["strictBrowserGuard","Strict Browser Guard (Extension)"]],gn,(m,S)=>{let x=Si(()=>qr(S,2)),V=()=>l(x)[0],ie=()=>l(x)[1];var we=uf(),Se=_(we),Qe=M(Se,!0),tt=p(Se,2),ot=_(tt);K(Ft=>{k(Qe,ie()),Ws(ot,Ft),ot.disabled=l($)},[()=>!!l(ee)?.guardFlags?.[V()]]),H("change",ot,Ft=>st(V(),Ft.currentTarget.checked)),y(m,we)});var $e=p(De,2),et=p(_($e),2),Tt=p(et,2),Ye=p(J,2),rt=_(Ye),St=_(rt),mn=_(St);Te(mn,{name:"globe",size:16});var Dn=p(rt,2),ps=_(Dn);He(ps,16,()=>[["social","Block Social"],["gambling","Block Gambling"],["adult","Block Adult"],["gaming","Block Gaming"]],gn,(m,S)=>{let x=Si(()=>qr(S,2)),V=()=>l(x)[0],ie=()=>l(x)[1];var we=uf(),Se=_(we),Qe=M(Se,!0),tt=p(Se,2),ot=_(tt);K(Ft=>{k(Qe,ie()),Ws(ot,Ft),ot.disabled=l($)},[()=>!!l(ee)?.contentFilter?.[V()]]),H("change",ot,Ft=>It(V(),Ft.currentTarget.checked)),y(m,we)});var pi=p(ps,2),al=_(pi);{var ll=m=>{var S=eT(),x=pt(S),V=p(_(x)),ie=M(V,!0),we=p(x,2);K(Se=>{k(ie,Se),we.disabled=l($)},[()=>af(l(ee).strictFocus.until,h.serverNow)]),H("click",we,()=>re({strictFocus:{enabled:!1,until:0,challengeRequired:!0}},"strictFocus")),y(m,S)},vs=m=>{var S=tT(),x=p(_(S),2),V=p(x,2);K(()=>{x.disabled=l($),V.disabled=l($)}),H("click",x,()=>re({strictFocus:{enabled:!0,until:h.serverNow+27e5,challengeRequired:!0}},"strictFocus")),H("click",V,()=>re({strictFocus:{enabled:!0,until:h.serverNow+72e5,challengeRequired:!0}},"strictFocus")),y(m,S)};Y(al,m=>{l(le)&&l(ee)?.strictFocus?m(ll):m(vs,-1)})}var Ms=p(Ye,2),Do=_(Ms),cl=_(Do),$_=_(cl);Te($_,{name:"clock",size:16});var H_=p(Do,2),Gu=_(H_),Yu=_(Gu),ul=_(Yu),dl=p(Yu,2),hl=p(dl,4),fl=p(hl,2),Qu=p(fl,2),Ju=p(Gu,2);{var V_=m=>{var S=es(),x=pt(S);He(x,17,()=>Or,gn,(V,ie)=>{const we=X(()=>l(ee).schedule.weeklyWindows[l(ie)]||[]);var Se=es(),Qe=pt(Se);{var tt=ot=>{var Ft=sT(),Ps=_(Ft),Ds=M(Ps,!0),On=p(Ps,2);He(On,21,()=>l(we),gn,(Qn,kt,kn)=>{var Ln=nT(),Bi=_(Ln),Wi=p(Bi);K((Tm,Am)=>{k(Bi,`${Tm??""}–${Am??""} `),Wi.disabled=l($)},[()=>Ls(l(kt).startMinute),()=>Ls(l(kt).endMinute)]),H("click",Wi,()=>he(l(ie),kn)),y(Qn,Ln)}),K(Qn=>k(Ds,Qn),[()=>l(ie).toUpperCase()]),y(ot,Ft)};Y(Qe,ot=>{l(we).length>0&&ot(tt)})}y(V,Se)}),y(m,S)};Y(Ju,m=>{l(ee)?.schedule?.weeklyWindows&&m(V_)})}var j_=p(Ju,2),Ir=_(j_);He(Ir,21,()=>Or,gn,(m,S)=>{var x=df(),V=M(x,!0),ie={};K(we=>{k(V,we),ie!==(ie=l(S))&&(x.value=(x.__value=ie)??"")},[()=>l(S).toUpperCase()]),y(m,x)}),Qo(Ir);var Xu=p(Ir,2),Zu=p(Xu,2),ed=p(Zu,2),td=p(Ms,2),nd=_(td),z_=_(nd),K_=_(z_);Te(K_,{name:"modes",size:16});var q_=p(nd,2),sd=_(q_);{var G_=m=>{var S=es(),x=pt(S);He(x,17,()=>l(ee)?.autoModes||[],gn,(V,ie,we)=>{const Se=X(()=>h.modesInfo.modes.find(On=>On.modeId===l(ie).modeId)?.name||l(ie).modeId);var Qe=iT(),tt=_(Qe),ot=_(tt),Ft=M(ot,!0),Ps=p(ot),Ds=p(tt,2);K((On,Qn,kt)=>{k(Ft,l(Se)),k(Ps,` · ${On??""} · ${Qn??""}–${kt??""}`),Ds.disabled=l($)},[()=>l(ie).days.join(", ").toUpperCase(),()=>Ls(l(ie).startMinute),()=>Ls(l(ie).endMinute)]),H("click",Ds,()=>be(we)),y(V,Qe)}),y(m,S)},Y_=m=>{var S=rT();y(m,S)};Y(sd,m=>{(l(ee)?.autoModes||[]).length>0?m(G_):m(Y_,-1)})}var Q_=p(sd,2),Sr=_(Q_),id=_(Sr);{var J_=m=>{var S=oT();S.value=S.__value="",y(m,S)};Y(id,m=>{h.modesInfo.modes.length===0&&m(J_)})}var X_=p(id);He(X_,17,()=>h.modesInfo.modes,m=>m.modeId,(m,S)=>{var x=df(),V=M(x,!0),ie={};K(()=>{k(V,l(S).name),ie!==(ie=l(S).modeId)&&(x.value=(x.__value=ie)??"")}),y(m,x)}),Qo(Sr);var rd=p(Sr,2);He(rd,17,()=>Or,gn,(m,S)=>{var x=aT(),V=_(x),ie=p(V,1,!0);K(we=>k(ie,we),[()=>l(S).toUpperCase()]),El(V,()=>g[l(S)],we=>g[l(S)]=we),y(m,x)});var od=p(rd,2),ad=p(od,2),ld=p(ad,2),cd=p(td,2),ud=_(cd),Z_=_(ud),em=_(Z_);Te(em,{name:"globe",size:16});var tm=p(ud,2),dd=_(tm);{var nm=m=>{var S=uT();He(S,21,()=>l(ce),x=>x.domain,(x,V)=>{var ie=cT(),we=_(ie),Se=_(we),Qe=M(Se,!0),tt=p(Se,2);{var ot=kt=>{var kn=lT();y(kt,kn)};Y(tt,kt=>{l(V).blocked&&kt(ot)})}var Ft=p(tt,2);{var Ps=kt=>{var kn=Ho(),Ln=M(kn);K(()=>k(Ln,`· ${l(V).dailyLimitMinutes??""} min/day`)),y(kt,kn)};Y(Ft,kt=>{l(V).dailyLimitMinutes!=null&&kt(Ps)})}var Ds=p(Ft,2);{var On=kt=>{var kn=Ho(),Ln=M(kn);K((Bi,Wi)=>k(Ln,`· ${Bi??""}–${Wi??""}`),[()=>Ls(l(V).startMinute),()=>Ls(l(V).endMinute)]),y(kt,kn)};Y(Ds,kt=>{l(V).startMinute!=null&&l(V).endMinute!=null&&kt(On)})}var Qn=p(we,2);K(()=>{k(Qe,l(V).domain),Qn.disabled=l($)}),H("click",Qn,()=>ze(l(V).domain)),y(x,ie)}),y(m,S)};Y(dd,m=>{l(ce).length>0&&m(nm)})}var hd=p(dd,2),fd=_(hd),pd=p(fd,2),vd=p(pd,2),_d=p(vd,2),md=p(_d,2),sm=_(md),gd=p(md,2),im=p(hd,2),yd=p(_(im),2);{var rm=m=>{var S=hT();He(S,20,()=>l(Q),x=>x,(x,V)=>{const ie=X(()=>h.customDomains.includes(V));var we=dT(),Se=_(we),Qe=_(Se),tt=M(Qe,!0),ot=p(Qe,2);let Ft;var Ps=M(ot,!0),Ds=p(Se,2),On=_(Ds),Qn=p(On,2),kt=_(Qn);K(()=>{k(tt,V),Ft=Ue(ot,1,"small",null,Ft,{"err-text":l(ie),muted:!l(ie)}),k(Ps,l(ie)?"Blocked":"Allowed"),On.disabled=l($),Ws(kt,!l(ie)),kt.disabled=l($)}),H("click",On,async()=>{await h.askConfirm(`Remove ${V}?`,"It will be forgotten and unblocked.","Remove",!0)&&await it(h.customDomains.filter(Ln=>Ln!==V),h.customSites.filter(Ln=>Ln!==V))}),H("change",kt,kn=>{const Bi=kn.currentTarget.checked?h.customDomains.filter(Wi=>Wi!==V):[...new Set([...h.customDomains,V])];it(Bi,l(Q))}),y(x,we)}),y(m,S)},om=m=>{var S=fT();y(m,S)};Y(yd,m=>{l(Q).length>0?m(rm):m(om,-1)})}var am=p(yd,2),wd=_(am),pl=p(wd,2),lm=p(pl,2);{var cm=m=>{var S=pT();K(()=>S.disabled=l($)),H("click",S,async()=>{await h.askConfirm("Remove all custom sites?","Every saved site will be forgotten and unblocked.","Clear all",!0)&&await it([],[])}),y(m,S)};Y(lm,m=>{l(Q).length>0&&m(cm)})}var bd=p(cd,2),Ed=_(bd),um=_(Ed),dm=_(um);Te(dm,{name:"devices",size:16});var hm=p(Ed,2),Id=_(hm);{var fm=m=>{var S=es(),x=pt(S);He(x,16,()=>h.coOwners,V=>V,(V,ie)=>{var we=vT(),Se=_(we),Qe=M(Se,!0),tt=p(Se,2);K(()=>{k(Qe,ie),tt.disabled=l($)}),H("click",tt,()=>Yt(ie)),y(V,we)}),y(m,S)},pm=m=>{var S=_T();y(m,S)};Y(Id,m=>{h.coOwners.length>0?m(fm):m(pm,-1)})}var vm=p(Id,2),Sd=_(vm),kd=p(Sd,2),_m=p(bd,2),Cd=_(_m),mm=_(Cd),gm=_(mm);Te(gm,{name:"sync",size:16});var ym=p(Cd,2),Td=_(ym),vl=_(Td),_l=p(vl,2),Ad=p(_l,2),Nd=p(Td,2),Rd=_(Nd);{var wm=m=>{var S=Vl(),x=M(S);K(()=>k(x,`Laptop v${h.appVersion??""}`)),y(m,S)};Y(Rd,m=>{h.appVersion&&m(wm)})}var xd=p(Rd,2);{var bm=m=>{var S=Vl(),x=M(S);K(()=>k(x,`Latest v${h.latestLaptopVersion??""}`)),y(m,S)};Y(xd,m=>{h.latestLaptopVersion&&m(bm)})}var Em=p(xd,2);{var Im=m=>{var S=Ho(),x=M(S);K(V=>k(x,`Updated ${V??""}`),[()=>Fa(h.diagnosticsLogs.updatedAt,h.serverNow)]),y(m,S)};Y(Em,m=>{h.diagnosticsLogs?.updatedAt&&m(Im)})}var Sm=p(Nd,2);{var km=m=>{var S=mT(),x=M(S,!0);K(()=>k(x,h.diagnosticsLogs.logs)),y(m,S)},Cm=m=>{var S=gT();y(m,S)};Y(Sm,m=>{h.diagnosticsLogs?.logs?m(km):m(Cm,-1)})}K(m=>{Ht.disabled=l($),an.disabled=l($),Lt.disabled=l($),hn.disabled=l($),Ws(us,!!l(ee)?.allowlist?.enabled),us.disabled=l($),Ws(_n,!!l(ee)?.exemptAdmins?.enabled),_n.disabled=l($),Ws(Gn,!!l(ee)?.disableTaskManager?.enabled),Gn.disabled=l($),F.disabled=l($),k(oe,l(ee)?.pin?"Change PIN":"Set PIN"),Tt.disabled=l($),ul.disabled=l($),fl.disabled=l($),Qu.disabled=l($),ed.disabled=l($),ld.disabled=l($),gd.disabled=l($),pl.disabled=l($),kd.disabled=m,vl.disabled=l($),_l.disabled=l($),Ad.disabled=l($)},[()=>l($)||!l(se).trim()]),H("input",on,()=>w(Z,!0)),Je(on,()=>l(i),m=>w(i,m)),H("click",Ht,ye),H("click",an,()=>re({budget:null},"budget")),H("click",Lt,()=>Ce(15)),H("click",hn,()=>Ce(30)),H("change",us,Me),H("change",_n,m=>re({exemptAdmins:{enabled:m.currentTarget.checked}},"exemptAdmins")),H("change",Gn,m=>re({disableTaskManager:{enabled:m.currentTarget.checked}},"disableTaskManager")),Je(P,()=>l(r),m=>w(r,m)),H("click",F,de),H("input",et,()=>w(te,!0)),Je(et,()=>l(I),m=>w(I,m)),H("click",Tt,at),H("change",ul,()=>w(W,!0)),El(ul,()=>l(o),m=>w(o,m)),H("input",dl,()=>w(W,!0)),Je(dl,()=>l(a),m=>w(a,m)),H("input",hl,()=>w(W,!0)),Je(hl,()=>l(c),m=>w(c,m)),H("click",fl,U),H("click",Qu,()=>re({schedule:null},"schedule")),bl(Ir,()=>l(u),m=>w(u,Ir.multiple?gl(l(u),m):m)),Je(Xu,()=>l(d),m=>w(d,m)),Je(Zu,()=>l(f),m=>w(f,m)),H("click",ed,B),bl(Sr,()=>l(v),m=>w(v,Sr.multiple?gl(l(v),m):m)),Je(od,()=>l(b),m=>w(b,m)),Je(ad,()=>l(T),m=>w(T,m)),H("click",ld,ke),Je(fd,()=>l(E),m=>w(E,m)),Je(pd,()=>l(N),m=>w(N,m)),Je(vd,()=>l(R),m=>w(R,m)),Je(_d,()=>l(D),m=>w(D,m)),El(sm,()=>l(z),m=>w(z,m)),H("click",gd,Oe),Je(wd,()=>l(O),m=>w(O,m)),H("click",pl,Pt),Je(Sd,()=>l(se),m=>w(se,m)),H("click",kd,rn),H("click",vl,()=>xe("fetchLogs","Fetch logs")),H("click",_l,()=>xe("checkUpdate","Check update")),H("click",Ad,()=>xe("openSetup","Open setup")),y(t,qe),In()}zn(["click","input","change"]);var bT=C('<p class="muted small">Waiting for laptop activity report.</p>'),ET=C('<div class="status-row"><span class="label">Overlay</span> <span class="pill bad"><span class="dot"></span>PIN Lock Wall</span></div>'),IT=C('<div class="status-row"><span class="label">Current App</span> <span class="value"> </span></div> <!> <div class="status-row"><span class="label">Session</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Updated</span> <span class="value"> </span></div>',1),ST=C('<div class="status-row"><span class="small"> </span> <span class="chip"> </span></div>'),kT=C('<span class="spacer"></span> <span> </span>',1),CT=C('<p class="muted small">Waiting for hardening report.</p>'),TT=C('<div class="status-row"><span class="label"> </span> <span><span class="dot"></span> </span></div>'),AT=C('<span class="pill warn"> </span>'),NT=C('<span class="pill on">None</span>'),RT=C('<!> <div class="status-row"><span class="label">VPN Adapters</span> <!></div>',1),xT=C('<button class="mini">View tabs</button>'),MT=C('<div class="status-row"><span class="label">URL</span> <span class="value mono small"> </span></div>'),PT=C('<div class="card col-6"><div class="card-head"><h2><!> Browser now</h2> <span class="count"> </span> <span><span class="dot"></span> </span> <span class="spacer"></span> <!></div> <div class="card-body compact"><div class="status-row"><span class="label">Browser</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Active Tab</span> <span class="value"> </span></div> <!></div></div>'),DT=C('<p class="muted small">No site activity recorded today.</p>'),OT=C('<div class="status-row"><span class="mono small"> </span> <span class="chip"> </span></div>'),LT=C('<span class="pill info"> </span>'),FT=C('<img alt="Laptop screen snapshot" style="width: 100%; border-radius: 8px; border: 1px solid var(--line);"/> <div class="row" style="margin-top: 8px;"><span class="muted small"> </span> <!> <span class="spacer"></span> <button class="mini ghost danger">Clear</button></div>',1),UT=C('<p class="err-text small" style="margin: 0;"> </p>'),BT=C('<p class="muted small" style="margin: 0;">Opt-in snapshot on demand. Click Capture Screen to request one.</p>'),WT=C('<p class="muted small">No DNS queries logged yet.</p>'),$T=C('<br/><span class="faint small"> </span>',1),HT=C('<div class="status-row"><span><span class="mono small"> </span> <!></span> <span><span class="dot"></span> </span></div>'),VT=C("<button> </button>"),jT=Wt('<rect rx="2" fill="var(--accent)"><title> </title></rect>'),zT=C('<p class="muted small" style="margin: 0;">No activity recorded in this window.</p>'),KT=C('<span class="mono faint small"> </span>'),qT=C('<div class="status-row"><span style="text-align: left;"><b> </b> <!> <br/> <span class="faint small"> </span></span> <span class="chip"> </span></div>'),GT=C('<div style="max-height: 360px; overflow: auto;"></div>'),YT=C('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Now on laptop</h2> <span class="spacer"></span> <span><span class="dot"></span> </span></div> <div class="card-body compact"><!></div></div> <div class="card col-4"><div class="card-head"><h2><!> This week</h2> <span class="spacer"></span> <span class="faint small"> </span></div> <div class="card-body compact"><div class="status-row"><span class="label">Total Time</span> <span class="value"> </span></div> <div class="status-row"><span class="label">Tamper Events</span> <span class="value"> </span></div> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Hardening</h2> <!></div> <div class="card-body compact"><!></div></div> <!> <div><div class="card-head"><h2><!> Today by site</h2></div> <div class="card-body compact"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Screen snapshot</h2> <span class="spacer"></span> <button class="mini primary">Capture Screen</button></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> DNS Query Log</h2> <span class="count"> </span></div> <div class="card-body compact" style="max-height: 290px; overflow: auto;"><!></div></div> <div class="card col-12"><div class="card-head"><h2><!> History</h2> <span class="spacer"></span> <!></div> <div class="card-body"><div class="muted small" style="margin-bottom: 6px;"> </div> <svg viewBox="0 0 320 76" style="width: 100%; max-height: 92px; display: block; margin-bottom: 14px;"></svg> <!></div></div></div>');function QT(t,e){En(e,!0);let n=j("today"),s=j(null),i=j(null);ni(()=>{const P=h.diagnosticsSnapshot,F=h.e2eePrivateKey;if(!P){w(s,null),w(i,null);return}let oe=!1;return Ak(P,F).then(J=>{oe||(w(s,J.imageBase64,!0),w(i,J.error||(J.encrypted?"Decrypted with X25519 E2EE":null),!0))}),()=>{oe=!0}});let r=X(()=>L_(h.activity?.updatedAt,h.serverNow)),o=X(()=>!h.browser?.updatedAt||h.serverNow-h.browser.updatedAt>3e5),a=X(()=>{const P=h.browser?.domainsToday;return!P||typeof P!="object"?[]:Object.entries(P).map(([F,oe])=>({domain:ol(F)||F,ms:Number(oe)||0})).sort((F,oe)=>oe.ms-F.ms).slice(0,15)}),c=X(()=>Ik(h.serverNow)),u=X(()=>h.history.filter(P=>P.startedAt>=l(c))),d=X(()=>l(u).reduce((P,F)=>P+Math.max(0,(F.endedAt||0)-F.startedAt),0)),f=X(()=>{const P={};for(const F of l(u)){const oe=F.appLabel||F.appKey||"?";P[oe]=(P[oe]||0)+Math.max(0,(F.endedAt||0)-F.startedAt)}return Object.entries(P).sort((F,oe)=>oe[1]-F[1]).slice(0,4)}),v=X(()=>h.tamperEvents.filter(P=>(P.createdAt||0)>=l(c)).length),g=X(()=>{const P=new Date(h.serverNow).setHours(0,0,0,0),F=l(n)==="today"?P:l(n)==="7d"?h.serverNow-7*864e5:h.serverNow-30*864e5;return h.history.filter(oe=>oe.startedAt>=F)}),b=X(()=>l(n)==="30d"?30:7),T=X(()=>{const P=new Date(h.serverNow);P.setHours(0,0,0,0);const F=[];for(let oe=l(b)-1;oe>=0;oe--){const J=P.getTime()-oe*864e5,ne=J+864e5,me=Math.round(h.history.filter(ge=>ge.startedAt>=J&&ge.startedAt<ne).reduce((ge,Pe)=>ge+Math.max(0,(Pe.endedAt||0)-Pe.startedAt),0)/6e4);F.push({label:new Date(J).toLocaleDateString(void 0,{month:"numeric",day:"numeric"}),mins:me})}return F}),E=X(()=>Math.max(1,...l(T).map(P=>P.mins)));async function N(){const P=h.activeDeviceId,F=h.user?.uid;!P||!F||await h.runBusy("captureSnapshot",async()=>{await h.ensureE2eeKey(P),await Di(P,F,"captureSnapshot"),h.toast("Screen capture requested.","ok")})}async function R(){const P=h.activeDeviceId;P&&await h.runBusy("clearSnapshot",async()=>{await qk(P),h.toast("Snapshot cleared.","ok")})}function D(){const P=h.browser?.tabs||[];if(!P.length){h.toast("No open tabs reported.");return}const F=P.map((oe,J)=>`${J+1}. ${oe.title||"(untitled)"}${oe.url?`
   ${oe.url}`:""}`).join(`

`);h.showHtmlInfo(`Open browser tabs (${P.length})`,F)}var z=YT(),I=_(z),O=_(I),se=_(O),A=_(se);Te(A,{name:"clock",size:16});var Z=p(se,4);let W;var te=p(_(Z),1,!0),$=p(O,2),ee=_($);{var G=P=>{var F=bT();y(P,F)},L=P=>{var F=IT(),oe=pt(F),J=p(_(oe),2),ne=M(J,!0),me=p(oe,2);{var ge=rt=>{var St=ET();y(rt,St)};Y(me,rt=>{h.activity.overlayState==="locked"&&rt(ge)})}var Pe=p(me,2),De=p(_(Pe),2),$e=M(De,!0),et=p(Pe,2),Tt=p(_(et),2),Ye=M(Tt,!0);K((rt,St)=>{k(ne,h.activity.appLabel),k($e,rt),k(Ye,St)},[()=>h.activity.appStartedAt?gs(Math.max(0,h.serverNow-h.activity.appStartedAt)):"—",()=>Fa(h.activity.updatedAt,h.serverNow)||"—"]),y(P,F)};Y(ee,P=>{h.activity?.appLabel?P(L,-1):P(G)})}var le=p(I,2),Q=_(le),ce=_(Q),re=_(ce);Te(re,{name:"activity",size:16});var _e=p(ce,4),ue=M(_e),ye=p(Q,2),Ce=_(ye),Me=p(_(Ce),2),de=M(Me,!0),U=p(Ce,2),B=p(_(U),2),he=M(B,!0),ke=p(U,2);He(ke,17,()=>l(f),gn,(P,F)=>{let oe=Si(()=>qr(l(F),2)),J=()=>l(oe)[0],ne=()=>l(oe)[1];var me=ST(),ge=_(me),Pe=M(ge,!0),De=p(ge,2),$e=M(De,!0);K(et=>{k(Pe,J()),k($e,et)},[()=>gs(ne())]),y(P,me)});var be=p(le,2),Oe=_(be),ze=_(Oe),st=_(ze);Te(st,{name:"shield",size:16});var at=p(ze,2);{var It=P=>{var F=kT(),oe=p(pt(F),2);let J;var ne=M(oe);K(()=>{J=Ue(oe,1,"pill",null,J,{on:h.diagnosticsHardening.score>=80,warn:h.diagnosticsHardening.score>=50&&h.diagnosticsHardening.score<80,bad:h.diagnosticsHardening.score<50}),k(ne,`${h.diagnosticsHardening.score??""} / 100`)}),y(P,F)};Y(at,P=>{h.diagnosticsHardening?.score!=null&&P(It)})}var it=p(Oe,2),Pt=_(it);{var rn=P=>{var F=CT();y(P,F)},Yt=P=>{const F=X(()=>h.diagnosticsHardening);var oe=RT(),J=pt(oe);He(J,17,()=>[["BitLocker",l(F).bitlocker],["Secure Boot",l(F).secureBoot],["UAC",l(F).uacEnabled],["Standard Account",l(F).standardAccount]],gn,(De,$e)=>{let et=Si(()=>qr(l($e),2)),Tt=()=>l(et)[0],Ye=()=>l(et)[1];var rt=TT(),St=_(rt),mn=M(St,!0),Dn=p(St,2);let ps;var pi=p(_(Dn),1,!0);K(()=>{k(mn,Tt()),ps=Ue(Dn,1,"pill",null,ps,{on:Ye()===!0,warn:Ye()===!1}),k(pi,Ye()===!0?"Enabled":Ye()===!1?"Off":"—")}),y(De,rt)});var ne=p(J,2),me=p(_(ne),2);{var ge=De=>{var $e=AT(),et=M($e,!0);K(Tt=>k(et,Tt),[()=>l(F).vpnAdapters.join(", ")]),y(De,$e)},Pe=De=>{var $e=NT();y(De,$e)};Y(me,De=>{l(F).vpnAdapters.length>0?De(ge):De(Pe,-1)})}y(P,oe)};Y(Pt,P=>{h.diagnosticsHardening?P(Yt,-1):P(rn)})}var xe=p(be,2);{var qe=P=>{var F=PT(),oe=_(F),J=_(oe),ne=_(J);Te(ne,{name:"globe",size:16});var me=p(J,2),ge=M(me,!0),Pe=p(me,2);let De;var $e=p(_(Pe),1,!0),et=p(Pe,4);{var Tt=vs=>{var Ms=xT();H("click",Ms,D),y(vs,Ms)};Y(et,vs=>{(h.browser.tabs?.length??0)>0&&vs(Tt)})}var Ye=p(oe,2),rt=_(Ye),St=p(_(rt),2),mn=M(St,!0),Dn=p(rt,2),ps=p(_(Dn),2),pi=M(ps,!0),al=p(Dn,2);{var ll=vs=>{var Ms=MT(),Do=p(_(Ms),2),cl=M(Do,!0);K(()=>k(cl,h.browser.activeUrl)),y(vs,Ms)};Y(al,vs=>{h.browser.activeUrl&&vs(ll)})}K(()=>{k(ge,h.browser.tabCount??h.browser.tabs?.length??0),De=Ue(Pe,1,"pill",null,De,{on:!l(o),warn:l(o)}),k($e,l(o)?"stale":"live"),k(mn,h.browser.label||h.browser.browser||"—"),k(pi,h.browser.activeTab||"—")}),y(P,F)};Y(xe,P=>{h.browser&&P(qe)})}var yt=p(xe,2);let Dt;var Qt=_(yt),zt=_(Qt),wt=_(zt);Te(wt,{name:"globe",size:16});var bt=p(Qt,2),$t=_(bt);{var un=P=>{var F=DT();y(P,F)},dt=P=>{var F=es(),oe=pt(F);He(oe,17,()=>l(a),J=>J.domain,(J,ne)=>{var me=OT(),ge=_(me),Pe=M(ge,!0),De=p(ge,2),$e=M(De,!0);K(et=>{k(Pe,l(ne).domain),k($e,et)},[()=>gs(l(ne).ms)]),y(J,me)}),y(P,F)};Y($t,P=>{l(a).length===0?P(un):P(dt,-1)})}var ae=p(yt,2),Ie=_(ae),Le=_(Ie),dn=_(Le);Te(dn,{name:"devices",size:16});var Ot=p(Le,4),on=p(Ie,2),Ht=_(on);{var an=P=>{var F=FT(),oe=pt(F),J=p(oe,2),ne=_(J),me=M(ne,!0),ge=p(ne,2);{var Pe=$e=>{var et=LT(),Tt=M(et,!0);K(()=>k(Tt,l(i))),y($e,et)};Y(ge,$e=>{l(i)&&$e(Pe)})}var De=p(ge,4);K($e=>{Tn(oe,"src",`data:image/jpeg;base64,${l(s)??""}`),k(me,$e)},[()=>h.diagnosticsSnapshot?.capturedAt?`Captured ${Fa(h.diagnosticsSnapshot.capturedAt,h.serverNow)}`:""]),H("click",De,R),y(P,F)},Lt=P=>{var F=UT(),oe=M(F,!0);K(()=>k(oe,l(i))),y(P,F)},hn=P=>{var F=BT();y(P,F)};Y(Ht,P=>{l(s)?P(an):l(i)?P(Lt,1):P(hn,-1)})}var fn=p(ae,2),pn=_(fn),ln=_(pn),ht=_(ln);Te(ht,{name:"globe",size:16});var Jt=p(ln,2),Kn=M(Jt,!0),Sn=p(pn,2),vn=_(Sn);{var Rs=P=>{var F=WT();y(P,F)},us=P=>{var F=es(),oe=pt(F);He(oe,17,()=>h.diagnosticsDnsQueries,J=>J.id,(J,ne)=>{var me=HT(),ge=_(me),Pe=_(ge),De=M(Pe,!0),$e=p(Pe,2);{var et=St=>{var mn=$T(),Dn=p(pt(mn)),ps=M(Dn,!0);K(pi=>k(ps,pi),[()=>new Date(l(ne).timestamp).toLocaleTimeString()]),y(St,mn)};Y($e,St=>{l(ne).timestamp&&St(et)})}var Tt=p(ge,2);let Ye;var rt=p(_(Tt),1,!0);K(()=>{k(De,l(ne).domain),Ye=Ue(Tt,1,"pill",null,Ye,{bad:l(ne).blocked,on:!l(ne).blocked}),k(rt,l(ne).blocked?"Blocked":"Allowed")}),y(J,me)}),y(P,F)};Y(vn,P=>{h.diagnosticsDnsQueries.length===0?P(Rs):P(us,-1)})}var qn=p(fn,2),ds=_(qn),_n=_(ds),hs=_(_n);Te(hs,{name:"activity",size:16});var xs=p(_n,4);He(xs,16,()=>["today","7d","30d"],gn,(P,F)=>{var oe=VT();let J;var ne=M(oe,!0);K(me=>{J=Ue(oe,1,"mini",null,J,{primary:l(n)===F,ghost:l(n)!==F}),k(ne,me)},[()=>F==="today"?"Today":F.toUpperCase()]),H("click",oe,()=>w(n,F,!0)),y(P,oe)});var Gn=p(ds,2),Pn=_(Gn),fs=M(Pn),Yn=p(Pn,2);He(Yn,21,()=>l(T),gn,(P,F,oe)=>{const J=X(()=>Math.floor(310/l(b))),ne=X(()=>Math.max(1,Math.floor(l(J)*.2))),me=X(()=>Math.max(2,Math.round(l(F).mins/l(E)*54)));var ge=jT(),Pe=_(ge),De=M(Pe);K($e=>{Tn(ge,"x",5+oe*l(J)),Tn(ge,"y",58-l(me)),Tn(ge,"width",$e),Tn(ge,"height",l(me)),k(De,`${l(F).label??""}: ${l(F).mins??""} min`)},[()=>Math.max(2,l(J)-l(ne))]),y(P,ge)});var di=p(Yn,2);{var hi=P=>{var F=zT();y(P,F)},fi=P=>{var F=GT();He(F,21,()=>l(g).slice(0,100),oe=>oe.id,(oe,J)=>{var ne=qT(),me=_(ne),ge=_(me),Pe=M(ge,!0),De=p(ge,2);{var $e=St=>{var mn=KT(),Dn=M(mn,!0);K(()=>k(Dn,l(J).url)),y(St,mn)};Y(De,St=>{l(J).url&&St($e)})}var et=p(De,4),Tt=M(et,!0),Ye=p(me,2),rt=M(Ye,!0);K((St,mn)=>{k(Pe,l(J).title||l(J).appLabel||l(J).appKey||"(activity)"),k(Tt,St),k(rt,mn)},[()=>l(J).startedAt?new Date(l(J).startedAt).toLocaleString():"",()=>gs(Math.max(0,(l(J).endedAt||0)-l(J).startedAt))]),y(oe,ne)}),y(P,F)};Y(di,P=>{l(g).length===0?P(hi):P(fi,-1)})}K((P,F)=>{W=Ue(Z,1,"pill",null,W,{on:l(r)==="live",warn:l(r)==="delayed"}),k(te,l(r)),k(ue,`since ${P??""}`),k(de,F),k(he,l(v)),Dt=Ue(yt,1,"card",null,Dt,{"col-6":!!h.browser,"col-12":!h.browser}),Ot.disabled=!!h.busyAction,k(Kn,h.diagnosticsDnsQueries.length),k(fs,`Daily screen time (${l(b)??""}d)`)},[()=>new Date(l(c)).toLocaleDateString(),()=>gs(l(d))]),H("click",Ot,N),y(t,z),In()}zn(["click"]);var JT=C('<p class="muted small" style="margin: 0;">No pending unlock requests.</p>'),XT=C('<div class="small" style="font-style: italic; margin-top: 4px;"> </div>'),ZT=C('<div><div class="row" style="align-items: flex-start;"><span class="app-tile"> </span> <div><b> </b> <div class="muted small"> <!></div> <!></div></div> <div class="row" style="margin-top: 10px;"><button class="mini">One visit</button> <button class="mini">15 min</button> <button class="mini">30 min</button> <button class="mini ghost danger">Deny</button></div></div>'),eA=C('<span class="faint small"> </span>'),tA=C('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span> <!></div>'),hf=C('<div class="faint small" style="margin: 12px 0 4px;">Recent messages</div> <!>',1),nA=C('<div class="status-row" style="padding: 5px 0;"><span class="small"> </span></div>'),sA=C('<p class="muted small" style="margin: 0;">No tamper or protection events reported.</p>'),iA=C('<div><div class="row" style="margin-bottom: 4px;"><span> </span> <span class="faint small"> </span></div> <div class="small"> </div></div>'),rA=C('<div class="overview-grid"><div class="card col-6"><div class="card-head"><h2><!> Pending unlock requests</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div> <div class="card col-6"><div class="card-head"><h2><!> Message to laptop</h2></div> <div class="card-body"><div class="row"><input maxlength="500" placeholder="Shown as a toast on the laptop screen…" style="flex: 1;"/> <button class="primary">Send</button></div> <!></div></div> <div class="card col-12"><div class="card-head"><h2><!> Protection &amp; tamper events</h2> <span class="count"> </span></div> <div class="card-body"><!></div></div></div>');function oA(t,e){En(e,!0);let n=j("");async function s(ue,ye){const Ce=h.activeDeviceId,Me=h.user?.uid;!Ce||!Me||await h.runBusy("unlock",async()=>{await Bk(Ce,Me,ue,ye),h.toast("Unlock response sent.","ok")})}async function i(){const ue=h.activeDeviceId,ye=h.user?.uid;if(!ue||!ye)return;const Ce=l(n).trim();Ce&&await h.runBusy("sendMessage",async()=>{await Hk(ue,ye,Ce),h.rememberMessage(ue,Ce),w(n,""),h.toast("Message sent to laptop.","ok")})}var r=rA(),o=_(r),a=_(o),c=_(a),u=_(c);Te(u,{name:"apps",size:16});var d=p(c,2),f=M(d,!0),v=p(a,2),g=_(v);{var b=ue=>{var ye=JT();y(ue,ye)},T=ue=>{var ye=es(),Ce=pt(ye);He(Ce,17,()=>h.pendingUnlocks,Me=>Me.requestId,(Me,de)=>{const U=X(()=>!!(l(de).expiresAt&&l(de).expiresAt-h.serverNow<12e4));var B=ZT();let he;var ke=_(B),be=_(ke),Oe=M(be,!0),ze=p(be,2),st=_(ze),at=M(st,!0),It=p(st,2),it=_(It),Pt=p(it);{var rn=wt=>{var bt=Yo();K($t=>k(bt,`· expires in ${$t??""}`),[()=>gs(Math.max(0,l(de).expiresAt-h.serverNow))]),y(wt,bt)};Y(Pt,wt=>{l(de).expiresAt&&wt(rn)})}var Yt=p(It,2);{var xe=wt=>{var bt=XT(),$t=M(bt);K(()=>k($t,`Note: ${l(de).note??""}`)),y(wt,bt)};Y(Yt,wt=>{l(de).note&&wt(xe)})}var qe=p(ke,2),yt=_(qe),Dt=p(yt,2),Qt=p(Dt,2),zt=p(Qt,2);K((wt,bt)=>{he=Ue(B,1,"reqrow",null,he,{critical:l(U)}),k(Oe,wt),k(at,l(de).label||l(de).packageName),k(it,`${(l(de).reason||"")??""} · requested ${bt??""} `)},[()=>(l(de).label||"?").charAt(0).toUpperCase(),()=>Fa(l(de).createdAt,h.serverNow)]),H("click",yt,()=>s(l(de).requestId,"approveOneVisit")),H("click",Dt,()=>s(l(de).requestId,"approve15")),H("click",Qt,()=>s(l(de).requestId,"approve30")),H("click",zt,()=>s(l(de).requestId,"deny")),y(Me,B)}),y(ue,ye)};Y(g,ue=>{h.pendingUnlocks.length===0?ue(b):ue(T,-1)})}var E=p(o,2),N=_(E),R=_(N),D=_(R);Te(D,{name:"devices",size:16});var z=p(N,2),I=_(z),O=_(I),se=p(O,2),A=p(I,2);{var Z=ue=>{var ye=hf(),Ce=p(pt(ye),2);He(Ce,17,()=>h.liveMessages.slice(0,10),Me=>Me.messageId,(Me,de)=>{var U=tA(),B=_(U),he=M(B,!0),ke=p(B,2);{var be=Oe=>{var ze=eA(),st=M(ze,!0);K(at=>k(st,at),[()=>new Date(l(de).createdAt).toLocaleTimeString()]),y(Oe,ze)};Y(ke,Oe=>{l(de).createdAt&&Oe(be)})}K(()=>k(he,l(de).text)),y(Me,U)}),y(ue,ye)},W=ue=>{var ye=hf(),Ce=p(pt(ye),2);He(Ce,17,()=>h.recentMessages,gn,(Me,de)=>{var U=nA(),B=_(U),he=M(B,!0);K(()=>k(he,l(de))),y(Me,U)}),y(ue,ye)};Y(A,ue=>{h.liveMessages.length>0?ue(Z):h.recentMessages.length>0&&ue(W,1)})}var te=p(E,2),$=_(te),ee=_($),G=_(ee);Te(G,{name:"warning",size:16});var L=p(ee,2),le=M(L,!0),Q=p($,2),ce=_(Q);{var re=ue=>{var ye=sA();y(ue,ye)},_e=ue=>{var ye=es(),Ce=pt(ye);He(Ce,17,()=>h.tamperEvents,Me=>Me.id,(Me,de)=>{const U=X(()=>/disabled|risky|killed|tamper/i.test(l(de).type));var B=iA();let he;var ke=_(B),be=_(ke);let Oe;var ze=M(be,!0),st=p(be,2),at=M(st,!0),It=p(ke,2),it=M(It,!0);K(Pt=>{he=Ue(B,1,"reqrow",null,he,{critical:l(U)}),Oe=Ue(be,1,"pill",null,Oe,{bad:l(U),warn:!l(U)}),k(ze,l(de).type),k(at,Pt),k(it,l(de).message||"")},[()=>l(de).createdAt?new Date(l(de).createdAt).toLocaleString():""]),y(Me,B)}),y(ue,ye)};Y(ce,ue=>{h.tamperEvents.length===0?ue(re):ue(_e,-1)})}K(ue=>{k(f,h.pendingUnlocks.length),se.disabled=ue,k(le,h.tamperEvents.length)},[()=>!!h.busyAction||!l(n).trim()]),H("keydown",O,ue=>ue.key==="Enter"&&i()),Je(O,()=>l(n),ue=>w(n,ue)),H("click",se,i),y(t,r),In()}zn(["click","keydown"]);var aA=C('<span class="badge svelte-wvhi9k"> </span>'),lA=C('<button role="tab"><!> <!></button>'),cA=C('<div class="status-row"><span class="label">Pipeline Latency</span> <span class="chip"> <!></span></div>'),uA=C('<div class="status-row"><span class="label">Last Policy Apply</span> <span class="small"> </span></div>'),dA=C('<div class="status-row"><span class="label">Sync Error</span> <span class="err-text small"> </span></div>'),hA=C('<div class="status-row"><span class="label">Last Applied</span> <span class="small"> </span></div>'),fA=C('<div style="margin-top: 10px;"><button class="danger mini">Repair synchronized control</button></div>'),pA=C('<div class="overview-grid"><div class="card col-4"><div class="card-head"><h2><!> Synchronization</h2> <span class="spacer"></span> <button class="mini">Write test</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Status</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Connection</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">WebSocket</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Protocol</span> <span class="value mono small"> </span></div> <!> <!> <!> <!> <!></div></div> <div class="card col-4"><div class="card-head"><h2><!> Device status</h2> <span class="spacer"></span> <button class="mini">Open setup</button></div> <div class="card-body compact"><div class="status-row"><span class="label">Online</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Agent Version</span> <span class="chip"> </span></div> <div class="status-row"><span class="label">Enforcement</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Health</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Active Mode</span> <span class="value"> </span></div></div></div> <div class="card col-4"><div class="card-head"><h2><!> Protection health</h2></div> <div class="card-body compact"><div class="status-row"><span class="label">Parent PIN</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Safe Mode</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Allowlist</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Browser Extension</span> <span><span class="dot"></span> </span></div> <div class="status-row"><span class="label">Foreground</span> <span class="mono small"> </span></div> <div class="status-row"><span class="label">Pending Unlocks</span> <span class="count"> </span></div></div></div> <div class="col-12"><!></div></div>'),vA=C('<!> <div class="tab-bar" role="tablist" aria-label="Device console sections"></div> <!>',1);function _A(t,e){En(e,!0);let n=j("overview"),s=X(()=>ck[h.syncState]||"Synchronized"),i=X(()=>h.syncState==="APPLIED"||h.syncState==="IDLE"&&h.syncFreshness==="live"?"on":h.syncState==="FAILED"||h.syncState==="TV_UPDATE_REQUIRED"?"bad":"warn");async function r(){const R=h.activeDeviceId,D=h.user?.uid;!R||!D||!await h.askConfirm("Repair synchronized control?","Rebuilds control/v2 from the legacy policy nodes.","Repair",!0)||await h.runBusy("repairControl",async()=>{const I=await Gk(R,D);I.ok?(h.noteWritten(I.revisionId),h.toast("Control repaired from legacy nodes.","ok")):h.toast(I.error||"Repair failed.","err")})}async function o(){const R=h.activeDeviceId,D=h.user?.uid;!R||!D||await h.runBusy("writeTest",async()=>{const z=await Ei(R,D,{},"migration","writeTest");z.ok?(h.noteWritten(z.revisionId),h.toast(`Write test sent (${z.revisionId?.slice(0,8)}…) — waiting for laptop…`,"ok")):h.toast(z.error||"Write test failed.","err")})}async function a(){const R=h.activeDeviceId,D=h.user?.uid;!R||!D||await h.runBusy("openSetup",async()=>{await Di(R,D,"openSetup"),h.toast("Setup request sent to laptop.","ok")})}var c=vA(),u=pt(c);PC(u,{});var d=p(u,2);He(d,20,()=>[["overview","Overview","devices"],["apps","Apps","apps"],["modes","Modes","modes"],["rules","Rules","rules"],["activity","Activity","activity"],["events","Events","warning"]],gn,(R,D)=>{let z=Si(()=>qr(D,3)),I=()=>l(z)[0],O=()=>l(z)[1],se=()=>l(z)[2];var A=lA();let Z;var W=_(A);Te(W,{get name(){return se()},size:15});var te=p(W),$=p(te);{var ee=G=>{var L=aA(),le=M(L,!0);K(()=>k(le,h.pendingUnlocks.length)),y(G,L)};Y($,G=>{I()==="events"&&h.pendingUnlocks.length>0&&G(ee)})}K(()=>{Tn(A,"aria-selected",l(n)===I()),Z=Ue(A,1,"tab-btn",null,Z,{active:l(n)===I()}),k(te,` ${O()??""} `)}),H("click",A,()=>w(n,I(),!0)),y(R,A)});var f=p(d,2);{var v=R=>{var D=pA(),z=_(D),I=_(z),O=_(I),se=_(O);Te(se,{name:"sync",size:16});var A=p(O,4),Z=p(I,2),W=_(Z),te=p(_(W),2);let $;var ee=p(_(te),1,!0),G=p(W,2),L=p(_(G),2);let le;var Q=p(_(L),1,!0),ce=p(G,2),re=p(_(ce),2);let _e;var ue=p(_(re),1,!0),ye=p(ce,2),Ce=p(_(ye),2),Me=M(Ce,!0),de=p(ye,2);{var U=ne=>{var me=cA(),ge=p(_(me),2),Pe=_(ge),De=p(Pe);{var $e=Ye=>{var rt=Yo("(fast)");y(Ye,rt)},et=Ye=>{var rt=Yo("(normal)");y(Ye,rt)},Tt=Ye=>{var rt=Yo("(slow)");y(Ye,rt)};Y(De,Ye=>{h.syncRuntime.pipelineLatencyMs<2e3?Ye($e):h.syncRuntime.pipelineLatencyMs<6e3?Ye(et,1):Ye(Tt,-1)})}K(()=>k(Pe,`${h.syncRuntime.pipelineLatencyMs??""} ms `)),y(ne,me)};Y(de,ne=>{h.syncRuntime?.pipelineLatencyMs!=null&&ne(U)})}var B=p(de,2);{var he=ne=>{var me=uA(),ge=p(_(me),2),Pe=M(ge,!0);K(De=>k(Pe,De),[()=>new Date(h.syncRuntime.lastPolicyAppliedAt).toLocaleTimeString()]),y(ne,me)};Y(B,ne=>{h.syncRuntime?.lastPolicyAppliedAt&&ne(he)})}var ke=p(B,2);{var be=ne=>{var me=dA(),ge=p(_(me),2),Pe=M(ge,!0);K(()=>k(Pe,h.syncRuntime.lastError)),y(ne,me)};Y(ke,ne=>{h.syncRuntime?.lastError&&ne(be)})}var Oe=p(ke,2);{var ze=ne=>{var me=hA(),ge=p(_(me),2),Pe=M(ge,!0);K(De=>k(Pe,De),[()=>new Date(h.syncApplied.appliedAt).toLocaleTimeString()]),y(ne,me)};Y(Oe,ne=>{h.syncApplied?.appliedAt&&ne(ze)})}var st=p(Oe,2);{var at=ne=>{var me=fA(),ge=M(me);H("click",ge,r),y(ne,me)};Y(st,ne=>{h.availability==="invalid"&&ne(at)})}var It=p(z,2),it=_(It),Pt=_(it),rn=_(Pt);Te(rn,{name:"devices",size:16});var Yt=p(Pt,4),xe=p(it,2),qe=_(xe),yt=p(_(qe),2);let Dt;var Qt=p(_(yt),1,!0),zt=p(qe,2),wt=p(_(zt),2),bt=M(wt,!0),$t=p(zt,2),un=p(_($t),2),dt=M(un,!0),ae=p($t,2),Ie=p(_(ae),2);let Le;var dn=p(_(Ie)),Ot=p(ae,2),on=p(_(Ot),2),Ht=M(on,!0),an=p(It,2),Lt=_(an),hn=_(Lt),fn=_(hn);Te(fn,{name:"shield",size:16});var pn=p(Lt,2),ln=_(pn),ht=p(_(ln),2);let Jt;var Kn=p(_(ht),1,!0),Sn=p(ln,2),vn=p(_(Sn),2);let Rs;var us=p(_(vn)),qn=p(Sn,2),ds=p(_(qn),2);let _n;var hs=p(_(ds),1,!0),xs=p(qn,2),Gn=p(_(xs),2);let Pn;var fs=p(_(Gn)),Yn=p(xs,2),di=p(_(Yn),2),hi=M(di,!0),fi=p(Yn,2),P=p(_(fi),2),F=M(P,!0),oe=p(an,2),J=_(oe);lf(J,{}),K((ne,me,ge)=>{A.disabled=!!h.busyAction,$=Ue(te,1,"pill",null,$,{on:l(i)==="on",warn:l(i)==="warn",bad:l(i)==="bad"}),k(ee,l(s)),le=Ue(L,1,"pill",null,le,{on:h.syncFreshness==="live",warn:h.syncFreshness==="delayed"}),k(Q,h.syncFreshness),_e=Ue(re,1,"pill",null,_e,{on:h.connected,bad:!h.connected}),k(ue,h.connected?"Live":"Disconnected"),k(Me,h.protocolVersion>=Fe.SYNC_PROTOCOL_VERSION?"V2":`v${h.protocolVersion||0}`),Yt.disabled=!!h.busyAction,Dt=Ue(yt,1,"pill",null,Dt,{on:!!h.activeSummary?.online}),k(Qt,h.activeSummary?.online?"Online":"Offline"),k(bt,h.appVersion?`v${h.appVersion}`:"—"),k(dt,h.activeSummary?.enforcementMode||"—"),Le=Ue(Ie,1,"pill",null,Le,{on:h.activeSummary?.protectionHealthy===!0,warn:h.activeSummary?.protectionHealthy===!1}),k(dn,` ${h.activeSummary?.protectionHealthy===!0?"Healthy":h.activeSummary?.protectionHealthy===!1?"Needs setup":"—"}`),k(Ht,h.modesInfo.activeName||"Normal policy"),Jt=Ue(ht,1,"pill",null,Jt,{on:ne,warn:!h.snapshot?.pin}),k(Kn,h.snapshot?.pin?"Configured":"Missing"),Rs=Ue(vn,1,"pill",null,Rs,{warn:me,on:!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow)}),k(us,` ${h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow?"Paused":"Off"}`),_n=Ue(ds,1,"pill",null,_n,{info:ge}),k(hs,h.snapshot?.allowlist?.enabled?"On":"Off"),Pn=Ue(Gn,1,"pill",null,Pn,{on:h.security?.browserExtensionConnected===!0,warn:h.security?.browserExtensionConnected!==!0}),k(fs,` ${h.security?.browserExtensionConnected===!0?"Connected":"Not Installed"}`),k(hi,h.security?.lastForegroundPackage||"—"),k(F,h.pendingUnlocks.length)},[()=>!!h.snapshot?.pin,()=>!!(h.snapshot?.safeMode?.enabled&&h.snapshot.safeMode.until>h.serverNow),()=>!!h.snapshot?.allowlist?.enabled]),H("click",A,o),H("click",Yt,a),y(R,D)},g=R=>{lf(R,{})},b=R=>{QC(R,{})},T=R=>{wT(R,{})},E=R=>{QT(R,{})},N=R=>{oA(R,{})};Y(f,R=>{l(n)==="overview"?R(v):l(n)==="apps"?R(g,1):l(n)==="modes"?R(b,2):l(n)==="rules"?R(T,3):l(n)==="activity"?R(E,4):l(n)==="events"&&R(N,5)})}y(t,c),In()}zn(["click"]);var mA=C('<p class="muted small" style="margin: 0 0 14px; white-space: pre-wrap;"> </p>'),gA=C('<label for="gp-modal-input"> </label>'),yA=C('<div class="field"><!> <input id="gp-modal-input"/></div>'),wA=C('<p class="err-text small" style="margin: -6px 0 12px;" role="alert"> </p>'),bA=C('<button class="ghost"> </button>'),EA=C('<div class="backdrop svelte-1anb054" role="dialog" aria-modal="true" aria-labelledby="gp-modal-title"><div class="box svelte-1anb054"><h3 id="gp-modal-title" class="svelte-1anb054"> </h3> <!> <!> <!> <div class="row" style="justify-content: flex-end;"><!> <button> </button></div></div></div>');function IA(t,e){En(e,!0);let n=j(""),s=j("");ni(()=>{h.modal&&(w(n,h.modal.initialValue??"",!0),w(s,""))});function i(){const d=h.modal;if(d)if(d.input){if(d.validate){const f=d.validate(l(n));if(f){w(s,f,!0);return}}d.resolve(l(n))}else d.resolve(!0)}function r(){h.modal?.resolve(null)}function o(d){d.key==="Escape"&&h.modal&&r()}var a=es();gp("keydown",Zl,o);var c=pt(a);{var u=d=>{var f=EA(),v=_(f),g=_(v),b=M(g,!0),T=p(g,2);{var E=W=>{var te=mA(),$=M(te,!0);K(()=>k($,h.modal.body)),y(W,te)};Y(T,W=>{h.modal.body&&W(E)})}var N=p(T,2);{var R=W=>{var te=yA(),$=_(te);{var ee=L=>{var le=gA(),Q=M(le,!0);K(()=>k(Q,h.modal.inputLabel)),y(L,le)};Y($,L=>{h.modal.inputLabel&&L(ee)})}var G=p($,2);H("keydown",G,L=>L.key==="Enter"&&i()),Je(G,()=>l(n),L=>w(n,L)),y(W,te)};Y(N,W=>{h.modal.input&&W(R)})}var D=p(N,2);{var z=W=>{var te=wA(),$=M(te,!0);K(()=>k($,l(s))),y(W,te)};Y(D,W=>{l(s)&&W(z)})}var I=p(D,2),O=_(I);{var se=W=>{var te=bA(),$=M(te,!0);K(()=>k($,h.modal.cancelLabel||"Cancel")),H("click",te,r),y(W,te)};Y(O,W=>{h.modal.hideCancel||W(se)})}var A=p(O,2),Z=M(A,!0);K(()=>{k(b,h.modal.title),Ue(A,1,by(h.modal.danger?"danger":"primary")),k(Z,h.modal.okLabel||"OK")}),H("click",A,i),y(d,f)};Y(c,d=>{h.modal&&d(u)})}y(t,a),In()}zn(["keydown","click"]);var SA=C("<div> </div>"),kA=C('<div class="toast-stack svelte-131jnei" aria-live="polite"></div>');function CA(t,e){En(e,!1),Yc();var n=es(),s=pt(n);{var i=r=>{var o=kA();He(o,5,()=>h.toasts,a=>a.id,(a,c)=>{var u=SA();let d;var f=M(u,!0);K(()=>{d=Ue(u,1,"toast svelte-131jnei",null,d,{ok:l(c).tone==="ok",err:l(c).tone==="err"}),k(f,l(c).message)}),y(a,u)}),y(r,o)};Y(s,r=>{h.toasts.length>0&&r(i)})}y(t,n),In()}var TA=C('<span class="mono"> </span>'),AA=C('<span class="muted small" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"> <!></span>'),NA=C('<span title="Firebase Realtime Database WebSocket status"><span class="dot"></span> </span>'),RA=C('<button class="ghost mini"><!> Devices</button>'),xA=C('<button class="ghost mini"><!> Sign out</button>'),MA=C('<div style="text-align: center; padding: 80px 20px;"><p class="muted">Connecting to GuardPulse…</p></div>'),PA=C('<header class="topbar"><span class="brand"><img src="/icon.svg" alt="" width="28" height="28" style="border-radius: 6px;"/> GuardPulse</span> <!> <span class="spacer"></span> <!> <!> <!></header> <main class="main-container"><!></main> <!> <!>',1);function DA(t,e){En(e,!1),bp(()=>{h.start()}),Ep(()=>{h.destroy()});async function n(){await h.askConfirm("Sign out?","You will need to sign in again to control your devices.","Sign out")&&await h.signOut()}Yc();var s=PA(),i=pt(s),r=p(_(i),2);{var o=I=>{var O=AA(),se=_(O),A=p(se);{var Z=W=>{var te=TA(),$=M(te);K(()=>k($,`(v${h.appVersion??""})`)),y(W,te)};Y(A,W=>{h.appVersion&&W(Z)})}K(()=>k(se,`· ${(h.activeSummary?.label||h.activeDeviceId)??""} `)),y(I,O)};Y(r,I=>{h.activeDeviceId&&I(o)})}var a=p(r,4);{var c=I=>{var O=NA();let se;var A=p(_(O),1,!0);K(()=>{se=Ue(O,1,"pill",null,se,{on:h.connected,bad:!h.connected}),k(A,h.connected?"live":"offline")}),y(I,O)};Y(a,I=>{h.user&&I(c)})}var u=p(a,2);{var d=I=>{var O=RA(),se=_(O);Te(se,{name:"back",size:14}),H("click",O,()=>h.selectDevice(null)),y(I,O)};Y(u,I=>{h.activeDeviceId&&I(d)})}var f=p(u,2);{var v=I=>{var O=xA(),se=_(O);Te(se,{name:"logout",size:14}),H("click",O,n),y(I,O)};Y(f,I=>{h.user&&I(v)})}var g=p(i,2),b=_(g);{var T=I=>{var O=MA();y(I,O)},E=I=>{Xk(I,{})},N=I=>{TC(I,{})},R=I=>{_A(I,{})};Y(b,I=>{h.authReady?h.user?h.activeDeviceId?I(R,-1):I(N,2):I(E,1):I(T)})}var D=p(g,2);IA(D,{});var z=p(D,2);CA(z,{}),y(t,s),In()}zn(["click"]);const W_=document.getElementById("app");if(!W_)throw new Error("Root #app element not found");_y(DA,{target:W_});
