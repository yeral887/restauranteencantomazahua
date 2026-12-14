const CFG={pk:{basico:{n:'Básico',pp:390},elegante:{n:'Elegante',pp:520},premium:{n:'Premium',pp:690}},salon:12000,
ex:{dj:['DJ y sonido',4500],pista:['Pista LED',3000],flor:['Decoración floral',5500],foto:['Foto y video',7000],barra:['Barra libre (por persona)',180,1],pastel:['Mesa de postres',3200]},
tipos:['Boda','XV años','Bautizo','Graduación','Empresarial','Cumpleaños'],hor:['Mañana 10:00–16:00','Tarde 17:00–23:00','Noche 20:00–03:00'],
tel:'527223806038',bank:{b:'BBVA',clabe:'012 180 0123 4567 8901',t:'Jardín Encanto Mazahua'}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>'$'+Math.round(n).toLocaleString('es-MX');
const ad=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fd=s=>new Date(s+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
const quote=(pk,n,ex)=>ex.reduce((t,k)=>t+(CFG.ex[k][2]?CFG.ex[k][1]*n:CFG.ex[k][1]),CFG.salon+CFG.pk[pk].pp*n);
const save=d=>{try{localStorage.jem_res=JSON.stringify(d)}catch(e){}};
const load=()=>{try{const d=JSON.parse(localStorage.jem_res);if(d)return d}catch(e){}return seed()};
function seed(){const r=(i,nombre,tipo,fecha,hor,inv,pk,ex,est,creada)=>{const total=quote(pk,inv,ex);return{id:i,folio:'JEM-'+(1000+i),nombre,tel:'7221234567',mail:'demo@correo.com',tipo,fecha,hor,inv,pk,ex,mont:'Mesas redondas',pago:'Transferencia',notas:'',total,pagado:Math.round(total*(est=='Liquidada'?1:est=='Apartada'?.3:0)),est,creada}};
const a=[r(1,'Jessica y Ángel','Boda','2027-01-16',2,220,'premium',['dj','pista','flor','foto'],'Apartada','2026-11-20'),r(2,'Amelia Rodríguez','XV años','2027-01-30',1,150,'elegante',['dj','pista','pastel'],'Liquidada','2026-10-15'),r(3,'Constructora Atlas','Empresarial','2027-02-12',1,90,'basico',['dj'],'Pendiente','2026-12-10'),r(4,'Familia Núñez','Bautizo','2027-02-27',0,70,'basico',['pastel'],'Apartada','2026-12-01'),r(5,'Daniela Torres','Graduación','2027-03-20',2,120,'elegante',['dj','barra'],'Pendiente','2026-12-12')];save(a);return a}
const TH=['dark','light','crystal'];
function theme(s){let t=localStorage.jem_t||'dark';if(s)t=TH[(TH.indexOf(t)+1)%3];try{localStorage.jem_t=t}catch(e){}document.documentElement.dataset.theme=t}
theme();addEventListener('DOMContentLoaded',()=>{const b=$('#tb');if(b)b.onclick=()=>theme(1);const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.1});$$('.rv').forEach(x=>io.observe(x))});
function cal(el,occ,pick,adm){const n=new Date();let y=n.getFullYear(),m=n.getMonth();const t=n.toISOString().slice(0,10);
const dr=()=>{const f=new Date(y,m,1),dn=new Date(y,m+1,0).getDate();let h=`<div class=ch0><button type=button data-d=-1 aria-label=Anterior>‹</button><b>${f.toLocaleDateString('es-MX',{month:'long',year:'numeric'})}</b><button type=button data-d=1 aria-label=Siguiente>›</button></div><div class=cg>`+[...'LMMJVSD'].map(x=>`<i>${x}</i>`).join('')+'<span></span>'.repeat((f.getDay()+6)%7);
for(let d=1;d<=dn;d++){const s=`${y}-${String(m+1).padStart(2,0)}-${String(d).padStart(2,0)}`,o=occ[s];h+=`<button type=button data-s=${s} class="${o||''}${s==el._s?' sel':''}" ${!adm&&(o||s<t)?'disabled':''}>${d}</button>`}el.innerHTML=h+'</div>'};
el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){m+=+b.dataset.d;if(m>11){m=0;y++}if(m<0){m=11;y--}}else if(b.dataset.s){el._s=b.dataset.s;pick&&pick(b.dataset.s)}dr()};dr()}

{const n=(k,l,d,min,max,w)=>({k,l,t:'n',d,min,max,w}),r=(k,l,o)=>({k,l,t:'r',o}),k=(k_,l,o)=>({k:k_,l,t:'c',o});
CFG.q={'Boda':[n('ad','Adultos',120,20,300,1),n('ni','Niños',15,0,80,.5),n('pa','Parejas de padrinos',4,0,12,0),r('ce','Ceremonia',['Solo recepción','Ceremonia civil en el jardín','Ceremonia simbólica']),r('es','Estilo',['Clásico dorado','Rosa pastel','Rústico jardín','Azul cristal']),k('mo','Momentos especiales',['Primer baile','Brindis con champaña','Hora loca','Recalentado'])],
'XV años':[n('ad','Adultos',90,20,300,1),n('jo','Jóvenes y niños',50,0,150,.5),n('ch','Chambelanes',8,0,14,0),r('va','Baile',['Vals tradicional','Vals y baile sorpresa','Solo baile libre']),r('te','Tema',['Princesa dorado','Rosa y oro','Azul cielo','Personalizado']),k('mo','Momentos especiales',['Cambio de zapatilla','Entrada con humo','Ceremonia de 15 velas','Misa de acción de gracias'])],
'Bautizo':[n('ad','Adultos',50,10,200,1),n('ni','Niños',25,0,80,.5),r('co','Comida',['Buffet','Servicio a la mesa','Barbacoa y guisados']),r('re','Después de la misa',['Recepción en el jardín','Solo comida']),k('de','Detalles',['Recuerditos','Pastel','Mesa de dulces','Piñata'])],
'Graduación':[n('gr','Graduados',30,5,150,1),n('ac','Acompañantes',70,0,250,1),r('ni','Nivel',['Preparatoria','Universidad','Posgrado','Primaria o secundaria']),r('fo','Formato',['Cena con baile','Comida','Brindis y cóctel']),k('de','Detalles',['Pantalla para fotos','Entrega de reconocimientos','Cabina de fotos'])],
'Empresarial':[n('as','Asistentes',80,10,300,1),r('se','Servicio',['Banquete ejecutivo','Coffee break','Box lunch','Cena de fin de año']),r('fa','Facturación',['Requiere factura','Sin factura']),k('eq','Equipo',['Proyector y pantalla','Micrófonos','Internet dedicado','Estacionamiento reservado'])],
'Cumpleaños':[n('ed','Edad que cumple',30,1,100,0),n('ad','Adultos',40,5,250,1),n('ni','Niños',20,0,80,.5),r('te','Temática',['Elegante','Infantil','Fiesta nocturna','Reunión familiar']),k('de','Detalles',['Piñata','Pastel personalizado','Mariachi o banda','Show infantil'])]}}
