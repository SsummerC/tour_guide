import {lessonPageProps,mountKnowledge} from './course-knowledge.js?v=34';
import {miletLessons,miletHotspots} from './milet-data.js?v=34';
export const miletSpot={name:'弥勒殿',lessons:miletLessons,hotspots:miletHotspots.map(h=>({label:h.label,target:h.href.split('/').at(-1),box:h.box}))};
let state;
export function showMilet(){
 document.body.classList.remove('lh-page');document.body.classList.add('mk-page');
 state=mountKnowledge(document.querySelector('#milet-view'),lessonPageProps({name:'龙华寺',spot:miletSpot,baseHref:'#longhua/milet',returnHref:'#longhua',lessonId:location.hash.split('/')[2]}));
}
export function leaveMilet(){state?.dispose();state=null;document.body.classList.remove('mk-page');}
