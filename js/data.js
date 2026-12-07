/* =========================================================
   ONIMASK · Catálogo
   Precios individuales REFERENCIALES: confirmar con la tienda.
   Los precios de los combos salen de sus publicaciones.
   ========================================================= */
const WHATSAPP = '593996635477';
const P = 'img/productos/';
const TALLAS_CAM = ['XXS','XS','S','M','L','XL','XXL'];
const TALLAS_JEAN = ['28','30','32','34','36','38'];

const CATEGORIAS = {
  camisetas:  {nombre:'Camisetas',  img:P+'cam-negro.jpg'},
  jeans:      {nombre:'Jeans',      img:P+'jean-baggy.jpg'},
  pantalones: {nombre:'Pantalones', img:P+'ft-negro.jpg'},
  chompas:    {nombre:'Chompas',    img:P+'chompa-negra.jpg'},
  accesorios: {nombre:'Accesorios', img:P+'gorra-azul.jpg'},
};

const CAM_DESC = 'Camiseta de 100% algodón importado de fibra larga, tela de 195 g: suave, fresca y resistente. Acabados premium para que dure lavada tras lavada.';
const CAM_DET = ['100% algodón importado','Tela de 195 g','Cuello reforzado','Acabados premium','Tallas de XXS a XXL'];
const CORTES_CAM = ['Regular','Oversize','Boxyfit'];

const PRODUCTOS = [
  /* ---------- Camisetas estampadas ---------- */
  {id:'neko-samurai', nombre:'Camiseta Neko Samurai', cat:'camisetas', precio:18, tag:'Nuevo',
   imgs:[P+'cam-neko-samurai.jpg',P+'det-neko-samurai.jpg'], color:'Negro', hex:'#111',
   cortes:['Oversize','Boxyfit'], tallas:TALLAS_CAM,
   desc:'Gato samurái con katana, estampado grande en la espalda. Una de las piezas más pedidas de la colección japonesa. '+CAM_DESC,
   det:['Estampado en la espalda',...CAM_DET]},
  {id:'neko-wave', nombre:'Camiseta Neko Wave', cat:'camisetas', precio:18, tag:'Nuevo',
   imgs:[P+'cam-neko-wave.jpg',P+'det-neko-wave.jpg'], color:'Negro', hex:'#111',
   cortes:['Oversize','Boxyfit'], tallas:TALLAS_CAM,
   desc:'Inspirada en la gran ola japonesa: gato con ramen frente al sol rojo. Estampado full color en la espalda. '+CAM_DESC,
   det:['Estampado en la espalda',...CAM_DET]},
  {id:'tora', nombre:'Camiseta Tora', cat:'camisetas', precio:18, tag:'Nuevo',
   imgs:[P+'cam-tora.jpg',P+'det-tora.jpg'], color:'Negro', hex:'#111',
   cortes:['Oversize','Boxyfit'], tallas:TALLAS_CAM,
   desc:'Tigres y flores en estilo tatuaje japonés tradicional. Estampado grande en la espalda que no pasa desapercibido. '+CAM_DESC,
   det:['Estampado en la espalda',...CAM_DET]},

  /* ---------- Camisetas básicas ---------- */
  {id:'basica-negra', nombre:'Camiseta Básica Negra', cat:'camisetas', precio:10, tag:'Más vendido',
   imgs:[P+'cam-negro.jpg'], color:'Negro', hex:'#111', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'La básica que combina con todo. Corte oversize de estilo relajado y moderno. '+CAM_DESC, det:CAM_DET},
  {id:'basica-azul', nombre:'Camiseta Básica Azul Marino', cat:'camisetas', precio:10,
   imgs:[P+'cam-azul.jpg'], color:'Azul marino', hex:'#1c2a4a', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Azul marino profundo en corte regular: clásico y versátil. '+CAM_DESC, det:CAM_DET},
  {id:'basica-blanco', nombre:'Camiseta Básica Blanco Roto', cat:'camisetas', precio:10,
   imgs:[P+'cam-blanco.jpg'], color:'Blanco roto', hex:'#ece6da', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Tono blanco roto en corte boxyfit: cuadrado y contemporáneo. '+CAM_DESC, det:CAM_DET},
  {id:'basica-arena', nombre:'Camiseta Básica Arena', cat:'camisetas', precio:10,
   imgs:[P+'cam-arena.jpg'], color:'Arena', hex:'#c9bba6', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Color arena en corte recto: clásico y atemporal. '+CAM_DESC, det:CAM_DET},
  {id:'basica-gris', nombre:'Camiseta Básica Gris', cat:'camisetas', precio:10,
   imgs:[P+'cam-gris.jpg'], color:'Gris', hex:'#4a4846', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Gris oscuro de corte amplio para máxima comodidad. '+CAM_DESC, det:CAM_DET},
  {id:'basica-negro-lavado', nombre:'Camiseta Negro Lavado', cat:'camisetas', precio:10,
   imgs:[P+'cam-negro-lavado.jpg'], color:'Negro lavado', hex:'#262626', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Negro con efecto lavado, ajuste ligero y estilo atemporal. '+CAM_DESC, det:CAM_DET},
  {id:'basica-cafe', nombre:'Camiseta Café Lavado', cat:'camisetas', precio:10,
   imgs:[P+'cam-cafe.jpg'], color:'Café', hex:'#4a3d33', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Café con acabado lavado. Elige tu corte (normal, boxyfit u oversize) y tu talla de XXS a XXL. '+CAM_DESC, det:CAM_DET},
  {id:'basica-vino', nombre:'Camiseta Básica Vino', cat:'camisetas', precio:10,
   imgs:[P+'cam-vino.jpg',P+'cam-pack.jpg'], color:'Vino', hex:'#5c1620', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Color vino intenso con cuello en contraste. '+CAM_DESC, det:CAM_DET},
  {id:'basica-crema', nombre:'Camiseta Básica Crema', cat:'camisetas', precio:10,
   imgs:[P+'cam-crema-doblada.jpg'], color:'Crema', hex:'#ebe3d3', cortes:CORTES_CAM, tallas:TALLAS_CAM,
   desc:'Crema suave, ideal para combinar con jeans claros u oscuros. '+CAM_DESC, det:CAM_DET},

  /* ---------- Jeans ---------- */
  {id:'jean-baggy', nombre:'Jean Baggy Azul', cat:'jeans', precio:25, tag:'Más vendido',
   imgs:[P+'jean-baggy.jpg'], color:'Azul oscuro', hex:'#22385e', cortes:['Baggy'], tallas:TALLAS_JEAN,
   desc:'Corte amplio de máxima comodidad y caída perfecta. Denim grueso, resistente y duradero, con el sello rojo ONIMASK.',
   det:['Corte baggy','Denim grueso','Caída amplia','Costuras reforzadas','Etiqueta roja ONIMASK']},
  {id:'jean-recto', nombre:'Jean Recto Celeste', cat:'jeans', precio:25,
   imgs:[P+'jean-recto.jpg'], color:'Celeste', hex:'#9fb4cf', cortes:['Recto'], tallas:TALLAS_JEAN,
   desc:'Corte clásico, recto y versátil. Costuras reforzadas para mayor durabilidad y fácil de combinar para cualquier ocasión.',
   det:['Corte recto','Lavado claro','Costuras reforzadas','Etiqueta roja ONIMASK']},
  {id:'jean-mom', nombre:'Mom Jean Celeste', cat:'jeans', precio:25,
   imgs:[P+'jean-mom.jpg'], color:'Celeste', hex:'#9fb4cf', cortes:['Mom jean'], tallas:TALLAS_JEAN,
   desc:'Tiro alto y ajuste ligero, con estilo atemporal. Lavado claro con el sello rojo de la marca.',
   det:['Corte mom jean','Tiro alto','Lavado claro','Etiqueta roja ONIMASK']},
  {id:'jean-cargo', nombre:'Jean Cargo Café', cat:'jeans', precio:28, tag:'Nuevo',
   imgs:[P+'jean-cargo.jpg'], color:'Café', hex:'#3d2b22', cortes:['Cargo'], tallas:TALLAS_JEAN,
   desc:'Jean cargo con bolsillos laterales en tono café oscuro. Utilidad y estilo urbano en una sola prenda.',
   det:['Corte cargo','Bolsillos laterales','Denim resistente','Etiqueta roja ONIMASK']},
  {id:'jean-gris', nombre:'Jean Gris Lavado', cat:'jeans', precio:25,
   imgs:[P+'jean-gris.jpg'], color:'Gris', hex:'#6b6b6b', cortes:['Baggy','Recto'], tallas:TALLAS_JEAN,
   desc:'Denim gris con efecto lavado. Disponible en corte baggy o recto.',
   det:['Lavado gris','Denim resistente','Costuras reforzadas']},
  {id:'jean-clasico', nombre:'Jean Clásico Azul', cat:'jeans', precio:25,
   imgs:[P+'jean-celeste.jpg'], color:'Azul medio', hex:'#5a7397', cortes:['Recto','Baggy'], tallas:TALLAS_JEAN,
   desc:'Jean de lavado medio con detalles desgastados. Un básico que combina con cualquier camiseta.',
   det:['Lavado medio','Detalles desgastados','Costuras reforzadas']},

  /* ---------- Pantalones ---------- */
  {id:'ft-negro', nombre:'Baggy French Terry Negro', cat:'pantalones', precio:22, tag:'Nuevo',
   imgs:[P+'ft-negro-full.jpg',P+'ft-negro.jpg'], color:'Negro', hex:'#111', cortes:['Baggy'], tallas:['S','M','L','XL','XXL'],
   desc:'Pantalón baggy de french terry de 370 g, pesado y cómodo. Bota ancha, pretina con cordón y máscara oni bordada en rojo.',
   det:['French terry 370 g','Corte baggy','Pretina con cordón','Bordado oni']},
  {id:'ft-beige', nombre:'Baggy French Terry Beige', cat:'pantalones', precio:22,
   imgs:[P+'ft-beige.jpg'], color:'Beige', hex:'#b59a7c', cortes:['Baggy'], tallas:['S','M','L','XL','XXL'],
   desc:'La misma comodidad del french terry de 370 g en tono beige lavado, con máscara oni bordada en blanco.',
   det:['French terry 370 g','Corte baggy','Pretina con cordón','Bordado oni']},

  /* ---------- Chompas ---------- */
  {id:'chompa-negra', nombre:'Chompa Bomber Negra', cat:'chompas', precio:35,
   imgs:[P+'chompa-negra.jpg'], color:'Negro', hex:'#111', cortes:['Regular'], tallas:['S','M','L','XL','XXL'],
   desc:'Chompa tipo bomber con cuello alto, cierre frontal y bolsillos con cierre. Ligera y perfecta para el clima de Quito.',
   det:['Cuello alto','Cierre frontal','Bolsillos con cierre','Puños con botón']},
  {id:'chompa-beige', nombre:'Chompa Beige ONIMASK', cat:'chompas', precio:35,
   imgs:[P+'chompa-beige.jpg'], color:'Beige', hex:'#cfc4b1', cortes:['Regular'], tallas:['S','M','L','XL','XXL'],
   desc:'Chompa en tono beige con costuras en contraste y logo ONIMASK. Ideal para completar tu combo.',
   det:['Costuras en contraste','Cierre frontal','Logo ONIMASK']},

  /* ---------- Accesorios ---------- */
  {id:'gorra-azul', nombre:'Gorra Lavada Azul', cat:'accesorios', precio:8,
   imgs:[P+'gorra-azul.jpg'], color:'Azul lavado', hex:'#55689a', cortes:[], tallas:['Única'],
   desc:'Gorra de seis paneles en denim lavado, con ajuste posterior. Incluida en varios de nuestros combos.',
   det:['Talla única ajustable','Efecto lavado','Visera curva']},
  {id:'medias', nombre:'Medias Blancas', cat:'accesorios', precio:3,
   imgs:[P+'medias.jpg'], color:'Blanco', hex:'#f2f2f2', cortes:[], tallas:['Única'],
   desc:'Medias deportivas altas de algodón, con puño acanalado.',
   det:['Algodón','Caña alta','Puño acanalado']},
];

/* ---------- Promociones (de sus publicaciones) ---------- */
const R = 'img/promos/';
const PROMOS = [
  {id:'combo-105-full', titulo:'Combo Full', precio:105, imgs:[R+'promo-01.jpg',R+'promo-06.jpg'],
   incluye:['6 camisetas','2 jeans','1 par de medias','1 gorra'],
   nota:'Combo de camisetas importadas, disponible en el local Norte.'},
  {id:'arma-tu-combo', titulo:'Arma tu combo', precio:105, imgs:[R+'promo-07.jpg',R+'promo-14.jpg'],
   incluye:['1 chompa a elección','2 jeans','1 camiseta','1 gorra','1 par de medias'],
   nota:'Corte y color a elegir.'},
  {id:'8-prendas', titulo:'8 prendas', precio:105, imgs:[R+'promo-13.jpg',R+'promo-08.jpg'],
   incluye:['3 jeans','4 camisetas','1 gorra'], nota:'Corte y color a elegir.'},
  {id:'combo-completo', titulo:'El combo completo', precio:105, imgs:[R+'promo-09.jpg'],
   incluye:['2 baggy french terry de 370 g','2 camisetas','1 gorra'], nota:'Elige tu estilo.'},
  {id:'combo-100', titulo:'Combo de $100', precio:100, imgs:[R+'promo-15.jpg',R+'promo-17.jpg',R+'promo-16.jpg'],
   incluye:['6 camisetas','2 jeans','1 gorra de obsequio'],
   nota:'Camisetas en negro, azul marino, blanco roto, arena, gris y negro lavado. Jeans baggy o recto.'},
  {id:'combo-50', titulo:'Combo de $50', precio:50, imgs:[R+'promo-18.jpg',R+'promo-19.jpg',R+'promo-20.jpg'],
   incluye:['1 camiseta a elección','2 jeans a elección','1 par de medias blancas'],
   nota:'Jeans en cargo, baggy, recto o mom jean. Cualquier talla y cualquier corte.'},
];

function precio(n){ return '$' + (Number.isInteger(n) ? n : n.toFixed(2)); }
