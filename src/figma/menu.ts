// Menu hamburguesa para celular y tablet: en la barra quedan el nombre, "Escribime" y el boton;
// los links, ES/EN y el cambio de tema se despliegan debajo.
// El estado va en <html data-menu> porque la portada vuelve a dibujar el encabezado sola.
export const menuButton = `<button type="button" class="burger" aria-label="Menú" aria-expanded="false"><i></i><i></i><i></i></button>`;

export const menu = `<style>
header .burger{display:none}
@media(max-width:1023px){
header{flex-wrap:wrap!important;gap:8px!important;padding:4px 0!important}
header > a:first-of-type{margin-right:auto;white-space:nowrap;font-size:19px!important}
header > div:has(.lang-switch){display:contents!important}
header a.btn{order:1}
header .burger{display:grid;place-content:center;gap:5px;order:2;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:var(--soft);color:var(--ink);cursor:pointer}
header .burger i{display:block;width:20px;height:2px;border-radius:2px;background:currentColor;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}
header nav{display:none!important;order:3;width:100%;flex-direction:column;align-items:stretch!important}
header .lang-switch,header .theme-switch{display:none!important;order:4;margin:8px 6px!important}
header .nl{align-self:center;padding:0 4px;font-size:17px}
header .nl.on::after{left:4px;right:4px}
:root[data-menu] header{justify-content:center!important;padding:8px 12px!important;margin:-4px -12px 0!important;background:var(--card)!important;border-radius:20px!important;box-shadow:0 24px 48px -24px rgba(30,22,32,.35)!important}
:root[data-menu] header nav{display:flex!important;padding:4px 0}
:root[data-menu] header .lang-switch,:root[data-menu] header .theme-switch{display:inline-block!important}
:root[data-menu] header .burger i:nth-child(1){transform:translateY(7px) rotate(45deg)}
:root[data-menu] header .burger i:nth-child(2){opacity:0}
:root[data-menu] header .burger i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
}
@media(max-width:479px){
section:has(> header){padding-left:20px!important;padding-right:20px!important}
header > a:first-of-type{font-size:18px!important}
header a.btn{padding:0 14px!important}
}
@media(max-width:374px){
header{column-gap:4px!important}
header > a:first-of-type{font-size:15px!important}
header a.btn{padding:0 8px!important;font-size:13px!important}
header .burger{width:40px}
}
</style>
<script>(function(){var r=document.documentElement;
function sync(){var b=document.querySelector('header .burger'),v=String(r.hasAttribute('data-menu'));if(b&&b.getAttribute('aria-expanded')!==v)b.setAttribute('aria-expanded',v)}
function set(open){r.toggleAttribute('data-menu',open);sync()}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
if(t.closest('header .burger'))set(!r.hasAttribute('data-menu'));
else if(t.closest('header a')||!t.closest('header'))set(false)},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&r.hasAttribute('data-menu')){set(false);var b=document.querySelector('header .burger');if(b)b.focus()}});
window.matchMedia('(min-width:1024px)').addEventListener('change',function(e){if(e.matches)set(false)});
new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded']});})();</script>`;
