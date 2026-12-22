// Formulario emergente para las paginas sin el de la portada (proyectos, servicios, cookies, blog y 404).
// Se ve y se usa igual que el de la portada. Los textos van en español: en /en/ se traducen al compilar.
export const popup = `<style>
#escribir{width:min(96vw,500px);max-height:100vh;overflow:auto;margin:auto;padding:24px 10px 40px;border:0;background:transparent;color:var(--ink);font:400 16px/1.6 "Adwaita Sans",Arial,sans-serif}
#escribir[open]{animation:es-mdl .25s cubic-bezier(.2,.8,.2,1)}
#escribir *{box-sizing:border-box}
#escribir::backdrop{background:rgba(30,22,32,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
#escribir .marco{position:relative}
#escribir .caja{background:var(--bg);border-radius:20px;padding:32px;box-shadow:0 24px 60px rgba(30,22,32,.32)}
#escribir .fl2{display:block;margin:0 0 6px;font-weight:700;font-size:14px}
#escribir .campo{margin-bottom:14px}
#escribir .fi{width:100%;min-height:46px;padding:10px 14px;border:0;border-radius:10px;background:var(--card);box-shadow:0 1px 3px rgba(30,22,32,.16),0 4px 14px -6px rgba(30,22,32,.2);font:400 16px/1.4 "Adwaita Sans",Arial,sans-serif;color:var(--ink);transition:box-shadow .15s}
#escribir .fi:focus{outline:none;box-shadow:0 0 0 2px var(--ink)}
#escribir .ddb{display:flex;align-items:center;gap:10px;text-align:left;cursor:pointer}
#escribir .ddb span{flex:1;color:var(--mute2)}
#escribir .ddb.ok span{color:var(--ink)}
#escribir .ddb svg{flex:none;transition:transform .25s cubic-bezier(.2,.8,.2,1)}
#escribir .ddb[aria-expanded=true] svg{transform:rotate(180deg)}
#escribir .ddl{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:40;margin:0;padding:6px;list-style:none;max-height:300px;overflow:auto;background:var(--bg);border-radius:12px;box-shadow:0 18px 36px -12px rgba(30,22,32,.35);animation:es-dd .2s cubic-bezier(.2,.8,.2,1)}
#escribir .ddl[hidden]{display:none}
#escribir .ddo{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 12px;border-radius:8px;cursor:pointer;font-size:15px}
#escribir .ddo:hover,#escribir .ddo.hi{background:var(--soft)}
#escribir .ddo .ck{flex:none;opacity:0;color:var(--accent)}
#escribir .ddo[aria-selected=true]{font-weight:700;background:var(--soft2)}
#escribir .ddo[aria-selected=true] .ck{opacity:1}
#escribir .enviar{width:100%;justify-content:center;border:0;border-radius:12px;cursor:pointer;background:var(--maroon);color:#fcfbf9;font-family:inherit}
#escribir .x{position:absolute;right:12px;top:12px;z-index:2;width:44px;height:44px;border:0;border-radius:10px;background:transparent;color:var(--mute);cursor:pointer;display:grid;place-items:center}
#escribir .fin{text-align:center;padding:24px 0 8px}
#escribir [hidden]{display:none}
@keyframes es-mdl{from{opacity:0;transform:translateY(10px) scale(.98)}}
@keyframes es-dd{from{opacity:0;transform:translateY(-6px) scale(.98)}}
</style>
<dialog id="escribir" aria-labelledby="es-title">
<div class="marco hv">
<div class="caja">
<button type="button" class="x" aria-label="Cerrar formulario"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<form novalidate>
<div class="lab" style="color:var(--accent)">Escribime</div>
<div id="es-title" class="hd" style="margin:8px 0;font-size:36px;line-height:1.05">Conversemos.</div>
<p style="margin:0 0 20px;color:var(--mute);font-size:15px">Contame sobre tu proyecto y te respondo en menos de 48 horas.</p>
<div class="campo"><label class="fl2" for="es-nombre">Nombre</label><input class="fi" id="es-nombre" name="name" type="text" required autocomplete="name"></div>
<div class="campo"><label class="fl2" for="es-email">Email</label><input class="fi" id="es-email" name="email" type="email" required autocomplete="email"></div>
<div class="campo"><label class="fl2" for="es-servicio">Servicio de interés</label><div style="position:relative">
<input type="hidden" name="service" value="">
<button type="button" class="fi ddb" id="es-servicio" aria-haspopup="listbox" aria-expanded="false"><span>Elegí una opción (opcional)</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
<ul class="ddl" role="listbox" aria-label="Servicio de interés" hidden>
<li role="option" id="es-op0" class="ddo" aria-selected="false" data-v="Diseño UX/UI"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;color:var(--accent)"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg><span style="flex:1">Diseño UX/UI</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></li>
<li role="option" id="es-op1" class="ddo" aria-selected="false" data-v="Diseño y desarrollo web"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;color:var(--accent)"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg><span style="flex:1">Diseño y desarrollo web</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></li>
<li role="option" id="es-op2" class="ddo" aria-selected="false" data-v="Diseño gráfico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;color:var(--accent)"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg><span style="flex:1">Diseño gráfico</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></li>
<li role="option" id="es-op3" class="ddo" aria-selected="false" data-v="Producto no-code"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;color:var(--accent)"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg><span style="flex:1">Producto no-code</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></li>
<li role="option" id="es-op4" class="ddo" aria-selected="false" data-v="Trabajo en conjunto"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;color:var(--accent)"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg><span style="flex:1">Trabajo en conjunto</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></li>
<li role="option" id="es-op5" class="ddo" aria-selected="false" data-v="Otro"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none;color:var(--accent)"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg><span style="flex:1">Otro</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></li>
</ul></div></div>
<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
<div class="campo"><label class="fl2" for="es-mensaje">Mensaje</label><textarea class="fi" id="es-mensaje" name="message" rows="4" required style="resize:vertical"></textarea></div>
<button type="submit" class="btn enviar">Enviar mensaje</button>
<p role="alert" id="es-estado" style="margin:10px 0 0;min-height:20px;font-size:14px;font-weight:600;color:#8e2f44"></p>
<p style="margin:6px 0 0;font-size:13px;color:var(--mute)">Uso tus datos solo para responder tu consulta. No los comparto con nadie.</p>
<p style="margin:10px 0 0;font-size:14px;color:var(--mute)">O escribime directo a <a href="mailto:hola@ayelenec.com" style="font-weight:700;text-decoration:underline;text-underline-offset:3px;color:var(--ink)">hola@ayelenec.com</a></p>
</form>
<div class="fin" role="status" hidden>
<div style="width:64px;height:64px;margin:0 auto 20px;border-radius:50%;background:var(--bluesoft);display:grid;place-items:center"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></div>
<div class="hd" style="margin:0 0 8px;font-size:30px;line-height:1.1">¡Gracias!</div>
<p style="margin:0 0 24px;color:var(--mute)">Te voy a responder a la brevedad.</p>
<button type="button" class="btn cerrar" style="border:0;cursor:pointer;background:var(--maroon);color:#fcfbf9;font-family:inherit">Cerrar</button>
</div>
</div>
<span class="sel" data-n="Modal / Contacto" aria-hidden="true" style="inset:-1px"><i></i><i></i><i></i><i></i><b>480 × Hug</b></span>
</div>
</dialog>
<script>(function(){var d=document.getElementById('escribir'),f=d.querySelector('form'),fin=d.querySelector('.fin'),s=document.getElementById('es-estado'),b=f.querySelector('[type=submit]');
var dd=document.getElementById('es-servicio'),ul=d.querySelector('.ddl'),ops=[].slice.call(ul.children),val=f.elements.service,label=dd.querySelector('span'),vacio=label.textContent,hi=-1;
function mark(i){hi=i;ops.forEach(function(o,n){o.classList.toggle('hi',n===i)});if(i>-1){dd.setAttribute('aria-activedescendant',ops[i].id);ops[i].scrollIntoView({block:'nearest'})}else dd.removeAttribute('aria-activedescendant')}
function open(on){ul.hidden=!on;dd.setAttribute('aria-expanded',on);mark(on?ops.findIndex(function(o){return o.getAttribute('aria-selected')==='true'}):-1)}
function pick(i){ops.forEach(function(o,n){o.setAttribute('aria-selected',n===i)});val.value=i>-1?ops[i].getAttribute('data-v'):'';label.textContent=i>-1?ops[i].textContent:vacio;dd.classList.toggle('ok',i>-1)}
dd.addEventListener('click',function(){open(ul.hidden)});
dd.addEventListener('keydown',function(e){var k=e.key,n=ops.length;
if(k==='Escape'&&!ul.hidden){e.preventDefault();open(false)}
else if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(ul.hidden)open(true);mark(((hi<0?(k==='ArrowDown'?-1:0):hi)+(k==='ArrowDown'?1:-1)+n)%n)}
else if((k==='Enter'||k===' ')&&!ul.hidden){e.preventDefault();if(hi>-1)pick(hi);open(false)}
else if(k==='Tab')open(false)});
ops.forEach(function(o,i){o.addEventListener('mousedown',function(e){e.preventDefault()});o.addEventListener('click',function(){pick(i);open(false)})});
document.addEventListener('click',function(e){if(!ul.hidden&&!dd.parentNode.contains(e.target))open(false)});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$="#escribime"]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();s.textContent='';f.hidden=false;fin.hidden=true;open(false);d.showModal();document.getElementById('es-nombre').focus()});
d.querySelector('.x').addEventListener('click',function(){d.close()});
d.querySelector('.cerrar').addEventListener('click',function(){d.close()});
var fuera=false;function out(e){return !d.querySelector('.caja').contains(e.target)}
d.addEventListener('pointerdown',function(e){fuera=out(e)});d.addEventListener('click',function(e){if(fuera&&out(e))d.close();fuera=false});
f.addEventListener('submit',function(e){e.preventDefault();if(!f.checkValidity()){var m=f.querySelector(':invalid');s.textContent=m.type==='email'?'Revisá que el email esté bien escrito.':'Completá nombre, email y mensaje.';m.focus();return}
var data=new FormData(f);data.set('access_key',window.WEB3FORMS_KEY);data.set('subject','Contacto desde ayelenec.com');b.disabled=true;s.textContent='';b.textContent='Enviando…';
fetch('https://api.web3forms.com/submit',{method:'POST',body:data}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.reset();pick(-1);f.hidden=true;fin.hidden=false}).catch(function(){s.textContent='No se pudo enviar. Probá de nuevo o escribime a hola@ayelenec.com.'}).then(function(){b.disabled=false;b.textContent='Enviar mensaje'})})})();</script>`;
