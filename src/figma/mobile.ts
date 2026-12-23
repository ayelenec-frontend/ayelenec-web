// Vista de celular: una sola columna, todo centrado y letra mas grande.
// Los disenos traen los estilos en cada etiqueta, por eso se eligen por su valor y van con !important.
export const mobile = `<style>
@media(max-width:767px){
/* Encabezado: nombre y menu arriba; abajo los controles centrados */
header{justify-content:center!important}
header > a:first-of-type{font-size:20px!important}
header .theme-switch{margin-right:0!important}

/* Margenes mas chicos para que la letra grande tenga lugar */
#top,#proceso,#contacto{padding-left:20px!important;padding-right:20px!important}
#servicios,#proyectos{padding:72px 20px!important}
#sobre-mi{padding:0 16px 72px!important}
#top{padding-top:20px!important;padding-bottom:128px!important}
#proceso,#contacto{padding-top:72px!important;padding-bottom:72px!important}
#contacto{min-height:0!important}

.root{font-size:17px!important;text-align:center}
.lab{font-size:14px!important;line-height:20px!important}
.root p{font-size:18px!important;line-height:1.6!important;margin-left:auto!important;margin-right:auto!important}

/* Portada */
#top > div[style*="padding-top:72px"]{padding-top:40px!important;gap:24px!important}
#top div[style*="flex:1 1 520px"]{flex-basis:100%!important}
#top div.in{justify-content:center!important}
#top h1{font-size:min(10.6vw,56px)!important;line-height:1.08!important}
#top div.in[style*="margin-top:32px"]{flex-direction:column;align-items:center}
#top div.in > a.btn{width:100%;max-width:320px;justify-content:center;font-size:18px!important;min-height:54px!important}
/* La ventana animada queda sola, sin los globos que se le encimaban a los costados */
#top div[style*="flex:1 1 420px"]{min-width:0!important;flex-basis:100%!important;text-align:left;padding:12px 0!important}
#top div[style*="flex:1 1 420px"] > [style*="position:absolute"]{display:none!important}

/* Titulos con bajada al costado */
#servicios > div:first-child{flex-direction:column;align-items:center!important;justify-content:center!important}
.root h2{font-size:42px!important;line-height:1.1!important}

/* Servicios */
#servicios > div[style*="display:grid"]{grid-template-columns:minmax(0,1fr)!important;gap:28px!important}
#servicios article{padding:32px 24px!important;align-items:center}
#servicios article [style*="flex-wrap:wrap"]{justify-content:center}
#servicios article [style*="font-size:13px"]{font-size:15px!important}
#servicios .slab{font-size:13px!important}

/* Proceso: la maqueta en una columna */
#proceso div[style*="flex:1 1 220px"],#proceso div[style*="flex:1 1 260px"]{flex-basis:100%!important;max-width:none!important}
#proceso div[style*="flex:3 1 440px"]{flex-basis:100%!important;padding:28px 18px!important}
#proceso div[style*="grid-template-columns:repeat(2"]{grid-template-columns:minmax(0,1fr)!important}
#proceso div[style*="padding:10px 16px"]{justify-content:center}
#proceso div[style*="padding:10px 16px"] > span[style="flex:1"]{display:none}
#proceso div[style*="padding:10px 16px"] > span:not([style*="gap:6px"]),#proceso div[style*="padding:10px 16px"] > b{font-size:15px!important}
#proceso div[style*="font-size:12px"],#proceso span[style*="font-size:12px"],#proceso span[style*="font-size:13px"]{font-size:14px!important}
#proceso button[style*="min-height:44px"]{font-size:16px!important}
#proceso div[style*="display:flex;gap:6px;font-size:13px"],#proceso div[style*="margin-top:8px;font-size:14px"]{justify-content:center}
#proceso div[style*="flex:1 1 360px"]{flex-direction:column;align-items:center!important;flex-basis:100%!important}

/* Proyectos */
#proyectos > div[style*="display:grid"]{grid-template-columns:minmax(0,1fr)!important}
#proyectos .door{padding:32px 20px!important;align-items:center}
#proyectos .door > .lab{flex-direction:column;align-items:center}
#proyectos .door h3{font-size:32px!important}
#proyectos .door .fan{flex:none!important;align-self:stretch;min-height:300px!important}
#proyectos .door > .btn{align-self:center!important}

/* Sobre mi */
#sobre-mi > div{padding:40px 22px!important;justify-content:center}
#sobre-mi div[style*="flex:999"]{flex-basis:100%!important}

/* Paginas de proyectos */
section[style*="padding:64px 32px 96px"]{padding:48px 16px 72px!important}
.fr [style*="align-items:flex-start"]{align-items:center!important}
.fr div[style*="flex-wrap:wrap"]{justify-content:center}
.fr i[style*="display:block"],.fr span[style*="display:block;width"]{margin-left:auto!important;margin-right:auto!important}
.fr a.btn{align-self:center!important;font-size:17px!important}
.fr span[style*="font-size:13px"]{font-size:15px!important}
.frn,.sectab{font-size:14px!important}
.fr h2{font-size:28px!important}
.rail{flex-basis:100%!important;max-width:none!important}
.rail .ly{font-size:17px!important;min-height:44px}

/* Blog */
.blog-main .bl-filter{font-size:15px!important;min-height:44px}
.blog-main .bl-sort-label,.blog-main .bl-sort-btn,.blog-main .bl-sort-opt{font-size:15px!important}
.blog-main .bl-meta{font-size:14px!important}
.blog-main .bl-desc{font-size:17px!important}
.blog-main .bl-btn{font-size:15px!important}
.blog-main .bl-card{align-items:center}

/* Contacto */
#contacto > div > div{flex-basis:100%!important}
#contacto div[aria-hidden="true"]{justify-content:center!important}
#contacto a[href^="mailto:"]{font-size:19px}
#contacto div:has(> a[href^="mailto:"]){justify-content:center}
form{text-align:left}
form .lab,form .hd,form h2,#escribir .lab,#escribir .hd,#escribir h2,#escribir-t{text-align:center}
form .fl2{font-size:16px!important}
form .fi{font-size:17px!important}
form p{text-align:center;font-size:15px!important}

/* Pie */
footer{text-align:center;padding:56px 20px 96px!important}
footer div,footer nav,footer ul,footer span{justify-content:center!important;align-items:center!important}
footer > div > div:first-child{flex-direction:column}
footer img{margin-left:auto;margin-right:auto}
footer p,footer .fl3{font-size:17px!important}
footer .lab{font-size:14px!important}
}
</style>`;
