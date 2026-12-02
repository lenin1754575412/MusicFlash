const base='https://api.audius.co/v1';
export async function search(q){const r=await fetch(`${base}/tracks/search?query=${encodeURIComponent(q)}&app_name=MusicFlash`);if(!r.ok)throw Error('Servicio no disponible');return (await r.json()).data||[];}
export const stream=t=>`${base}/tracks/${encodeURIComponent(t.id)}/stream?app_name=MusicFlash`;
export async function lyrics(t){const r=await fetch(`https://lrclib.net/api/get?artist_name=${encodeURIComponent(t.user?.name||'')}&track_name=${encodeURIComponent(t.title)}`);if(!r.ok)throw Error('Letra no disponible');return r.json();}

export async function trending(){
 const r=await fetch(`${base}/tracks/trending?app_name=MusicFlash&limit=30`);
 if(!r.ok) throw Error('No se pudieron cargar las tendencias');
 return (await r.json()).data||[];
}
