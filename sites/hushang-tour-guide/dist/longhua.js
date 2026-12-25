// V33 reference implementation: same source images, map hotspot polygons, copy and routes.
import {libraryRoute} from './cangjinglou-data.js?v=29';
import {bellDrumRoutes} from './zhonggulou-data.js?v=28';
import {stops} from './longhua-data.js?v=8';
import {videoNarration as narration} from './longhua-video-narration.js?v=37';
import {mapPolygons,overviewLead,extraMapStops} from './longhua-ui-data.js?v=33';
import {mountExplorer} from './scenic-explorer.js?v=37';
const asset=n=>`./assets/longhua-course/${n}.webp`;
const destinations={library:libraryRoute,...bellDrumRoutes,three:'#longhua/sansheng',main:'#longhua/daxiong',tower:'#longhua/tower',milet:'#longhua/milet',gate:'#longhua/gate',tianwang:'#longhua/tianwang',...Object.fromEntries(extraMapStops.map(s=>[s.id,s.href]))};
export const longhuaExplorer={
 narrationSource:'视频讲解词',
 name:'龙华寺',region:'上海 · 徐汇区',tagline:'千年古刹 · 弥勒道场',
 map:'./assets/longhua-course/panorama-3d-v33.png',mapSize:[1672,941],artworkToolbar:true,
 hotspots:[...stops,...extraMapStops].filter(s=>mapPolygons[s.id]&&destinations[s.id]).map(s=>({id:s.id,label:s.name,polygon:mapPolygons[s.id],href:destinations[s.id]})),
 cover:{src:asset('main'),alt:'龙华寺实景',caption:'龙华寺实景 · 用户提供素材'},
 facts:[{label:'历史积淀',value:'1700余年'},{label:'相传始建',value:'三国时期'},{label:'文化特色',value:'弥勒道场'}],
 introduction:overviewLead,tags:['千年古刹','伽蓝七堂','龙华晚钟'],links:[{href:'#longhua/guanyintang',label:'观音堂 · 千手千眼观音'}],
 video:{title:'龙华寺沉浸式导览',src:'./media/longhua-immersive-20261221.mp4',poster:'./assets/longhua-course/longhua-immersive-20261221.jpg'},narration
};
let state;
export function showLonghua(){
 document.body.classList.add('lh-page');state=mountExplorer(document.querySelector('#longhua-view'),longhuaExplorer);
}
export function leaveLonghua(){state?.leave();document.body.classList.remove('lh-page');}
