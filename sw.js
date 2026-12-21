/* Bar Tuba : garde le jeu sur l'appareil pour qu'il s'ouvre sans réseau.
   Fichier écrit par scripts/maj_appli.py : ne pas le modifier à la main. */
const V='bartuba-febbf727f3';
const FICHIERS=["./", "bar.jpg?v=2", "cafe-fond.jpg", "demo.jpg", "icon-192.png", "icon-512.png", "icone.jpg", "logo.jpg", "manifest.webmanifest", "polices/CourierPrime-latin-1.woff2", "polices/CourierPrime-latin-3.woff2", "polices/CourierPrime-latin-ext-0.woff2", "polices/CourierPrime-latin-ext-2.woff2", "polices/Rubik-latin-5.woff2", "polices/Rubik-latin-ext-4.woff2", "polices/Yellowtail-latin-7.woff2", "polices/Yellowtail-latin-ext-6.woff2", "poste.jpg", "sons/alerte_attente.mp3", "sons/amb_bar_jour.mp3", "sons/amb_coup_de_feu.mp3", "sons/client_parti.mp3", "sons/compteur.mp3", "sons/double_filtrer.mp3", "sons/dry_shake.mp3", "sons/eau_carafe.mp3", "sons/erreur.mp3", "sons/extraction.mp3", "sons/filtrer.mp3", "sons/fin_service.mp3", "sons/garniture.mp3", "sons/glacons_shaker.mp3", "sons/glacons_verre.mp3", "sons/hard_shake.mp3", "sons/jeter.mp3", "sons/lait_verse.mp3", "sons/moudre.mp3", "sons/piece_ajout.mp3", "sons/pilon.mp3", "sons/remuer_shaker.mp3", "sons/remuer_verre.mp3", "sons/score_bien.mp3", "sons/score_moyen.mp3", "sons/score_parfait.mp3", "sons/score_rate.mp3", "sons/sel_bord.mp3", "sons/servir.mp3", "sons/shake.mp3", "sons/soda_verse.mp3", "sons/tasse_pose.mp3", "sons/tasser.mp3", "sons/ticket_imprimante.mp3", "sons/ui_onglet.mp3", "sons/ui_tap.mp3", "sons/v_bar.mp3", "sons/v_bienvenue.mp3", "sons/v_cafe.mp3", "sons/v_cmd_acrimene.mp3", "sons/v_cmd_allonge.mp3", "sons/v_cmd_amaretto.mp3", "sons/v_cmd_an_bardouin.mp3", "sons/v_cmd_an_casanis.mp3", "sons/v_cmd_an_p51.mp3", "sons/v_cmd_an_pacific.mp3", "sons/v_cmd_an_pernod.mp3", "sons/v_cmd_an_r_amande.mp3", "sons/v_cmd_an_r_citron.mp3", "sons/v_cmd_an_r_plantes.mp3", "sons/v_cmd_an_ricard.mp3", "sons/v_cmd_cappu.mp3", "sons/v_cmd_creme.mp3", "sons/v_cmd_daiquiri.mp3", "sons/v_cmd_espmart.mp3", "sons/v_cmd_espresso.mp3", "sons/v_cmd_giono.mp3", "sons/v_cmd_gyptis.mp3", "sons/v_cmd_ilot.mp3", "sons/v_cmd_jeff.mp3", "sons/v_cmd_madrague.mp3", "sons/v_cmd_margarita.mp3", "sons/v_cmd_negroni.mp3", "sons/v_cmd_olivia.mp3", "sons/v_cmd_provence.mp3", "sons/v_cmd_spicy.mp3", "sons/v_cmd_spritz_aperol.mp3", "sons/v_cmd_spritz_campari.mp3", "sons/v_cmd_spritz_fiorente.mp3", "sons/v_cmd_spritz_italicus.mp3", "sons/v_cmd_sunset.mp3", "sons/v_err_compter.mp3", "sons/v_err_dry_glace.mp3", "sons/v_err_filtre.mp3", "sons/v_err_gazeux.mp3", "sons/v_err_glace_shaker.mp3", "sons/v_err_lait.mp3", "sons/v_err_pilon.mp3", "sons/v_err_porte_filtre.mp3", "sons/v_err_shaker_vide.mp3", "sons/v_err_verre.mp3", "sons/v_fin_service_bon.mp3", "sons/v_fin_service_dur.mp3", "sons/v_indice.mp3", "sons/v_mode_apprenti.mp3", "sons/v_mode_barman.mp3", "sons/v_mode_coup_de_feu.mp3", "sons/v_res_bien_1.mp3", "sons/v_res_bien_2.mp3", "sons/v_res_moyen_1.mp3", "sons/v_res_moyen_2.mp3", "sons/v_res_parfait_1.mp3", "sons/v_res_parfait_2.mp3", "sons/v_res_rate_1.mp3", "sons/v_res_rate_2.mp3", "sons/v_rush_30s.mp3", "sons/v_rush_attente.mp3", "sons/v_rush_parti.mp3", "sons/v_rush_ticket_1.mp3", "sons/v_rush_ticket_2.mp3", "sons/v_tip_eau.mp3", "sons/v_tip_negroni.mp3", "sons/v_tip_pilon.mp3", "sons/v_tip_sans_glace.mp3", "sons/v_tip_tonic.mp3", "sons/vapeur_chaud.mp3", "sons/vapeur_mousse.mp3", "sons/verre_pose.mp3", "sons/verser_doseur.mp3", "sons/verser_jet.mp3", "sons/vider_shaker.mp3"];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c=>Promise.all(FICHIERS.map(u=>c.add(u).catch(()=>{})))));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bartuba-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
/* Les sons sont demandés par morceaux (Range) : on découpe la copie gardée */
async function morceau(req,res){
  const r=req.headers.get('range');if(!r||!res)return res;
  const buf=await res.arrayBuffer(),m=/bytes=(\d*)-(\d*)/.exec(r),n=buf.byteLength;
  const a=m&&m[1]?+m[1]:0,b=m&&m[2]?Math.min(+m[2],n-1):n-1;
  return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${b}/${n}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=='GET'||u.origin!==location.origin)return;          /* Supabase et le reste : réseau */
  if(u.pathname.endsWith('.mp4'))return;                               /* la vidéo de démo : lue en direct, jamais gardée */
  if(req.mode==='navigate'){                                            /* la page : réseau d'abord, copie si hors ligne */
    e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./')));
    return;
  }
  e.respondWith(caches.open(V).then(async c=>{
    const k=u.href.replace(/#.*/,'');
    const vu=await c.match(k);
    if(vu)return morceau(req,vu);                                       /* copie gardée : la version change à chaque mise en ligne */
    try{const r=await fetch(k);if(r.status===200){c.put(k,r.clone());return morceau(req,r)}return r}
    catch(x){return new Response('',{status:504})}
  }));
});
