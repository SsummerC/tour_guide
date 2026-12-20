export const miletReference=`大家好，我是导游小张，现在我们来到了上海第一古刹——龙华寺。龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传是三国时吴国孙权为孝敬母亲而建造。

龙华寺是标准的宋代伽蓝七堂式的寺院。龙华寺的名称来源于佛经中弥勒菩萨在龙华树下成佛的典故。

龙华寺塔院齐全，建筑宏敞，布局规整。中轴线上依次排列龙华塔、山门、弥勒殿、天王殿、大雄宝殿、三圣宝殿、华林丈室和藏经阁。

现在我们来到的是第一个殿——弥勒殿。因为龙华是弥勒的道场，所以不同于其他寺院的第一个殿为天王殿，龙华寺的第一进是弥勒殿。弥勒殿为单檐歇山式，一对石狮蹲在殿门两侧，雄狮脚踏绣球，雌狮脚踩小狮子。

龙华寺既然是弥勒的人间道场，弥勒殿内供奉的弥勒佛，自然是弥勒在人间的造像——布袋和尚。可以说，布袋和尚与观音菩萨是佛像中最受广大中国百姓欢迎的。

布袋和尚形象之所以成功，是因为他眉开眼笑、袒胸露腹的模样，让人皆大欢喜，就是我们人群中你我他的形象，表现了中国人欢欣、善良、坦荡的品格。弥勒殿的塑像雕琢精美，表情生动，双耳垂肩，开口大笑，一手持乾坤袋，一手握念珠，慈颜欢笑迎众生，施福赐财许愿人。`;
// New reference knowledge supplements, rather than replaces, the existing lesson.
import {stops} from './longhua-data.js?v=8';
const image=id=>`./assets/milet/${id}.webp`;
export const miletLessons=[
 {id:'overview',title:'弥勒殿全景',category:'第一进殿堂',image:image('overview'),imageSize:[840,686],
 summary:'弥勒殿位于山门之后、天王殿之前，正面供奉金身弥勒，背面为笑口弥勒，两尊弥勒背对背设置，共同构成这一进殿堂最鲜明的识别特征。',
 cards:[{title:'位置与序列',icon:'location',text:'山门之后、天王殿之前，是进入龙华寺后最先接触的独立殿堂。'},{title:'正面形象',icon:'form',text:'正面供奉金身弥勒，端坐龛内，金身庄严，法相圆满。'},{title:'背面形象',icon:'form',text:'背面供奉笑口弥勒，笑容开朗、体态圆润，象征欢喜慈和。'},{title:'空间关系',icon:'symbol',text:'两尊弥勒背对背设置，形成前后相应、相互呼应的空间布局。\n'+stops.find(s=>s.id==='milet').summary}],
 example:miletReference},
 {id:'golden',title:'金身弥勒',category:'弥勒殿 · 正面',image:image('golden'),imageSize:[643,684],
 summary:'弥勒殿正面供奉的是金身弥勒，金身庄严，端坐龛内，是弥勒殿的主尊。',
 cards:[{title:'位置与序列',icon:'location',text:'位于山门之后、天王殿之前，是龙华寺第一进殿堂的主尊。'},{title:'形象特征',icon:'form',text:'金身造像，体态圆满，端坐龛内，法相庄严，体现弥勒的宽厚与慈和。'},{title:'象征寓意',icon:'symbol',text:'象征欢喜、包容与慈悲，寓意广结善缘、笑迎众生。'},{title:'对位关系',icon:'book',text:'与殿后笑口弥勒背对背设置，共同构成弥勒殿的核心格局。'}],
 example:'大家眼前这尊金身造像，就是弥勒殿正面供奉的金身弥勒，也是第一进殿堂的主尊。大家可以观察他的体态与神情：体态圆满，端坐龛内，法相庄严，体现出宽厚慈和的特点。他象征欢喜、包容与慈悲，寓意广结善缘、笑迎众生。在他的背面还供奉着笑口弥勒，两尊造像背对背设置，共同构成弥勒殿的核心格局。'},
 {id:'laughing',title:'笑口弥勒',category:'背面造像',image:image('laughing'),imageSize:[835,688],
 summary:'弥勒殿背面供奉的是笑口弥勒，笑容开朗、体态圆润，与正面的金身弥勒背对背设置，形成一体两面的造像格局。',
 cards:[{title:'供奉位置',icon:'location',text:'弥勒殿背面，与正面金身弥勒背对背。'},{title:'造像特征',icon:'form',text:'笑容开朗、神态乐天、体态圆润，体现宽容慈和的形象。'},{title:'空间关系',icon:'book',text:'与金身弥勒共处一殿，背对背设置，构成一体两面。'},{title:'文化寓意',icon:'symbol',text:'象征欢喜、包容与自在，传递乐观豁达的人生态度。'}],
 example:'来到弥勒殿背面，大家看到的是笑口弥勒。他与正面的金身弥勒共处一殿、背对背设置，形成一体两面的造像格局。请大家留意他开朗的笑容、乐天的神态和圆润的体态，这些特点体现了宽容慈和的形象，也传递出欢喜、包容与自在的寓意，以及乐观豁达的人生态度。'}
];
export const miletLessonById=id=>miletLessons.find(x=>x.id===id)||miletLessons[0];
export const miletViews=miletLessons.map(x=>({id:x.id,label:x.title,href:x.id==='overview'?'#longhua/milet':`#longhua/milet/${x.id}`}));
export const miletHotspots=[
 {label:'金身弥勒',href:'#longhua/milet/golden',box:[11.5,44,24,9]},
 {label:'笑口弥勒（背面）',href:'#longhua/milet/laughing',box:[66.5,27,31,10]}
];
