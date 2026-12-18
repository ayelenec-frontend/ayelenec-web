// Formulario emergente para las paginas sin el de la portada (proyectos, cookies, blog y 404).
// Los textos van en español: en /en/ los traduce i18n.js, igual que en el resto de la pagina.
export const popup = `<style>
#escribir{width:min(92vw,480px);max-height:92vh;overflow:auto;padding:32px;border:0;border-radius:20px;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Adwaita Sans",Arial,sans-serif;box-shadow:0 24px 60px rgba(30,22,32,.32)}
#escribir *{box-sizing:border-box}
#escribir::backdrop{background:rgba(30,22,32,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
#escribir label{display:block;margin-bottom:6px;font-weight:700;font-size:14px}
#escribir .campo{margin-bottom:14px}
#escribir .x{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;border-radius:10px;background:transparent;color:var(--mute);font-size:26px;line-height:1;cursor:pointer}
</style>
<dialog id="escribir" aria-labelledby="es-title">
<button type="button" class="x" aria-label="Cerrar">×</button>
<form novalidate>
<div class="lab" style="color:var(--accent)">Escribime</div>
<div id="es-title" class="hd" style="margin:8px 0;font-size:36px;line-height:1.05">Conversemos.</div>
<p style="margin:0 0 20px;color:var(--mute);font-size:15px">Contame sobre tu proyecto y te respondo en menos de 48 horas.</p>
<div class="campo"><label for="es-nombre">Nombre</label><input class="fi" id="es-nombre" name="name" type="text" required autocomplete="name"></div>
<div class="campo"><label for="es-email">Email</label><input class="fi" id="es-email" name="email" type="email" required autocomplete="email"></div>
<div class="campo"><label for="es-servicio">Servicio de interés</label><select class="fi" id="es-servicio" name="service"><option value="">Elegí una opción (opcional)</option><option value="Diseño UX/UI">Diseño UX/UI</option><option value="Diseño y desarrollo web">Diseño y desarrollo web</option><option value="Diseño gráfico">Diseño gráfico</option><option value="Producto no-code">Producto no-code</option><option value="Trabajo en conjunto">Trabajo en conjunto</option><option value="Otro">Otro</option></select></div>
<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
<div class="campo"><label for="es-mensaje">Mensaje</label><textarea class="fi" id="es-mensaje" name="message" rows="4" required style="resize:vertical"></textarea></div>
<button type="submit" class="btn" style="width:100%;justify-content:center;border:0;cursor:pointer;background:var(--maroon);color:#fcfbf9;font-family:inherit">Enviar mensaje</button>
<p role="status" aria-live="polite" id="es-estado" style="margin:10px 0 0;min-height:20px;font-size:14px;font-weight:600"></p>
<p style="margin:6px 0 0;font-size:13px;color:var(--mute)">Uso tus datos solo para responder tu consulta. No los comparto con nadie.</p>
<p style="margin:10px 0 0;font-size:14px;color:var(--mute)">O escribime directo a <a href="mailto:hola@ayelenec.com" style="font-weight:700;text-decoration:underline;color:var(--ink)">hola@ayelenec.com</a></p>
</form>
</dialog>
<script>(function(){var d=document.getElementById('escribir'),f=d.querySelector('form'),s=document.getElementById('es-estado'),b=f.querySelector('[type=submit]');
function say(t,c){s.textContent=t;s.style.color=c||''}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$="#escribime"]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();say('');d.showModal();document.getElementById('es-nombre').focus()});
d.querySelector('.x').addEventListener('click',function(){d.close()});
var fuera=false;d.addEventListener('pointerdown',function(e){fuera=e.target===d&&out(e)});d.addEventListener('click',function(e){if(fuera&&e.target===d&&out(e))d.close();fuera=false});
function out(e){var r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom}
f.addEventListener('submit',function(e){e.preventDefault();if(!f.checkValidity()){var m=f.querySelector(':invalid');say(m.type==='email'?'Revisá que el email esté bien escrito.':'Completá nombre, email y mensaje.','#8e2f44');m.focus();return}
var data=new FormData(f);data.set('access_key',window.WEB3FORMS_KEY);data.set('subject','Contacto desde ayelenec.com');b.disabled=true;say('Enviando…');
fetch('https://api.web3forms.com/submit',{method:'POST',body:data}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.reset();say('¡Gracias! Te voy a responder a la brevedad.','#2f7a55')}).catch(function(){say('No se pudo enviar. Probá de nuevo o escribime a hola@ayelenec.com.','#8e2f44')}).then(function(){b.disabled=false})})})();</script>`;
