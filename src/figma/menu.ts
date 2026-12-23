// Menu hamburguesa para celular y tablet: en la barra quedan el nombre, "Escribime" y el boton;
// los links, ES/EN y el cambio de tema van en una cajita debajo del boton.
// El estado va en <html data-menu> porque la portada vuelve a dibujar el encabezado sola.
export const menuButton = `<button type="button" class="burger" aria-label="Menú" aria-expanded="false"><i></i><i></i><i></i></button>`;

export const menu = `<style>
header .burger{display:none}
@media(max-width:1023px){
header{flex-wrap:nowrap!important;gap:8px!important;padding:4px 0!important}
header > a:first-of-type{margin-right:auto;white-space:nowrap;font-size:19px!important}
header > div:has(.lang-switch){display:contents!important}
header a.btn{order:1}
header .burger{display:grid;place-content:center;gap:5px;order:2;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:var(--soft);color:var(--ink);cursor:pointer}
header .burger i{display:block;width:20px;height:2px;border-radius:2px;background:currentColor;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}
/* Menu abierto: una cajita debajo del boton. Cinco links de 44px y abajo ES/EN y el tema */
header nav{display:none!important;position:absolute;top:calc(100% + 8px);right:0;z-index:20;width:220px;padding:8px 0 60px;flex-direction:column;align-items:stretch!important;gap:0!important;background:var(--card);border-radius:16px;box-shadow:0 18px 40px -12px rgba(30,22,32,.4)}
header .lang-switch,header .theme-switch{display:none!important;position:absolute!important;top:calc(100% + 250px);z-index:21;margin:0!important}
header .lang-switch{right:114px}
header .theme-switch{right:42px}
header .nl{align-self:stretch;min-height:44px;padding:0 20px;font-size:17px}
header .nl.on::after{left:20px;right:auto;width:28px}
:root[data-menu] header nav{display:flex!important}
:root[data-menu] header .lang-switch,:root[data-menu] header .theme-switch{display:inline-block!important}
:root[data-menu] section:has(> header){z-index:30;overflow-x:clip!important;overflow-y:visible!important}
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
