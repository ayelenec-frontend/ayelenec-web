// Menu hamburguesa para celular y tablet: en la barra quedan el nombre, ES/EN y el boton;
// los links, el cambio de tema y "Escribime" se despliegan debajo.
// El estado va en <html data-menu> porque la portada vuelve a dibujar el encabezado sola.
export const menuButton = `<button type="button" class="burger" aria-label="Menú" aria-expanded="false"><i></i><i></i><i></i></button>`;

export const menu = `<style>
header .burger{display:none}
@media(max-width:1023px){
header{flex-wrap:wrap!important;gap:8px!important;padding:4px 0!important;border:1px solid transparent!important}
header > a:first-of-type{margin-right:auto}
header > div:has(.lang-switch){display:contents!important}
header .burger{display:grid;place-content:center;gap:5px;order:2;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:var(--soft);color:var(--ink);cursor:pointer}
header .burger i{display:block;width:20px;height:2px;border-radius:2px;background:currentColor;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}
header .lang-switch{order:1}
header nav{display:none!important;order:3;width:100%;flex-direction:column;align-items:stretch!important}
header .nl{align-self:flex-start;padding:0 4px;font-size:17px}
header .nl.on::after{left:4px;right:4px}
header .theme-switch{display:none;order:4;margin-right:auto}
header a.btn{display:none!important;order:5}
:root[data-menu] header{padding:8px 16px 16px!important;margin:-5px -1px 0!important;background:var(--card)!important;border-color:var(--line)!important;border-radius:20px!important;box-shadow:0 24px 48px -24px rgba(30,22,32,.35)!important}
:root[data-menu] header nav{display:flex!important;margin-top:4px;padding:8px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
:root[data-menu] header .theme-switch{display:inline-block;margin-top:8px}
:root[data-menu] header a.btn{display:inline-flex!important;margin-top:8px}
:root[data-menu] header .burger i:nth-child(1){transform:translateY(7px) rotate(45deg)}
:root[data-menu] header .burger i:nth-child(2){opacity:0}
:root[data-menu] header .burger i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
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
