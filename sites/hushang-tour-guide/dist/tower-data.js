export const towerReference=`大家好，我是导游小张，现在我们来到了上海第一古刹——龙华寺。龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传是三国时吴国孙权为孝敬母亲而建造。

龙华寺是标准的宋代伽蓝七堂式的寺院。龙华寺的名称来源于佛经中弥勒菩萨在龙华树下成佛的典故。

龙华寺的标志性建筑龙华塔，位于龙华寺外，又名报恩塔。塔高40多米，七级宝塔，八面玲珑，檐角高翘，清秀挺拔；檐角挂有风铃，微风掠过，铃声悦耳，提神醒脑，晃动的铃铛又把宝塔衬托得动感十足；每一层都有雕饰精美的栏杆，可凭栏远眺，欣赏美景。塔刹是贴金的宝葫芦，寓意驱凶避恶、招财进宝、人丁兴旺，在阳光的照耀下，熠熠生辉。

挂铃的作用是，因为塔上有众多的屋檐翘角，很容易让鸟飞上去筑窝，装上铃铛之后，风吹来的时候，铃铛会发出声音，动物们会害怕，不敢在此筑窝。所以，凡是古代有塔楼的地方，大多都是装铃的。
古时建塔是有含义的，存放得道高僧的舍利子的叫舍利塔，存放经书的叫经塔，还有为了给自己积德的叫功德塔。那龙华寺的这座塔就是属于藏经塔。`;
import {stops} from './longhua-data.js?v=8';
// Facts transcribed from the five supplied references; the earlier narration is retained.
const image=id=>`./assets/tower/${id}.webp`;
const imageSize=[852,695];
export const towerLessons=[
 {id:'overview',title:'龙华塔全景',category:'沪上宝塔之冠',image:image('overview'),imageSize,
 summary:'俗话说“先有龙华塔，后有龙华寺”。龙华塔由北宋初年吴越王钱俶重建，高40.64米，七级八面，是砖身木檐的楼阁式塔，被誉为“沪上宝塔之冠”。',
 cards:[{title:'历史沿革',icon:'book',text:'北宋初年吴越王钱俶重建，为安放释迦牟尼佛真身舍利而建。'},{title:'建筑形制',icon:'name',text:'高40.64米，七级八面，砖身木檐，飞檐翘角。'},{title:'塔刹构造',icon:'tool',text:'刹座、刹身、刹顶；七环相轮，金色葫芦，铁杆与铁索固定。'},{title:'文化寓意',icon:'symbol',text:'七相轮代表七级浮屠，象征七宝庄严；地宫位于塔基下。'}],
 example:towerReference},
 {id:'finial',title:'塔刹',category:'塔顶构件',image:image('finial'),imageSize,
 summary:'塔刹位于龙华塔的顶端，由刹座、刹身和刹顶组成，顶部为金色葫芦，并以铁杆和铁索固定。',
 cards:[{title:'组成结构',icon:'name',text:'刹座、刹身、刹顶。'},{title:'刹身特征',icon:'book',text:'设有七环铁圈，称为相轮。'},{title:'刹顶特征',icon:'symbol',text:'金色葫芦。'},{title:'固定方式',icon:'tool',text:'铁杆与铁索固定。'}],
 example:'大家顺着塔身向上看，塔顶这一组构件叫作塔刹。它由刹座、刹身和刹顶三部分组成。刹身上设有七环铁圈，称为相轮；最上方的刹顶是一个金色葫芦。大家还可以留意周围的铁杆和铁索，它们起着固定塔刹的作用。'},
 {id:'levels',title:'七级八面',category:'建筑形制',image:image('levels'),imageSize,
 summary:'龙华塔高40.64米，七级八面，是一座砖身木檐的楼阁式塔，层层飞檐翘角。',
 cards:[{title:'建筑高度',icon:'location',text:'40.64米。'},{title:'层级结构',icon:'name',text:'七级八面。'},{title:'建筑类型',icon:'book',text:'砖身木檐楼阁式塔。'},{title:'视觉特征',icon:'symbol',text:'飞檐翘角，塔身挺拔。'}],
 example:'眼前的龙华塔高40.64米，采用七级八面的形制。所谓“七级”，就是塔有七层；“八面”，是指塔身呈八面形。它是一座砖身木檐的楼阁式塔。大家从下往上观察，可以看到层层飞檐翘角，整座塔显得十分挺拔。'},
 {id:'base',title:'塔基·地宫',category:'塔基与地宫',image:image('base'),imageSize,
 summary:'史料记载，龙华塔为安放释迦牟尼佛的真身舍利而建，地宫位于塔基下方。',
 cards:[{title:'地宫位置',icon:'location',text:'塔基下方。'},{title:'建塔目的',icon:'book',text:'安放释迦牟尼佛真身舍利。'},{title:'历史沿革',icon:'name',text:'北宋初年吴越王钱俶重建。'},{title:'识别要点',icon:'symbol',text:'塔基可见，地宫位于地下；图中虚线为地宫位置示意。'}],
 example:'现在请大家把目光移到塔的底部，眼前可以看到的是塔基。根据史料记载，龙华塔是为安放释迦牟尼佛的真身舍利而建，地宫就位于塔基下方。这里要区分可见的塔基和位于地下的地宫，图中的虚线仅用于说明地宫的位置。'},
 {id:'rings',title:'七相轮',category:'塔刹 · 刹身',image:image('rings'),imageSize,
 summary:'塔刹的刹身上有七环铁圈，称为“相轮”，也就是讲解中所说的气象轮。这七相轮代表七级浮屠，也象征七宝庄严。',
 cards:[{title:'所在部位',icon:'location',text:'塔刹的刹身。'},{title:'外观特征',icon:'name',text:'七环铁圈。'},{title:'常用名称',icon:'book',text:'相轮（气象轮）。'},{title:'文化寓意',icon:'symbol',text:'七级浮屠、七宝庄严。'}],
 example:'大家留意塔刹刹身上的七环铁圈，它们叫作“相轮”，讲解中也称气象轮。这七相轮既代表“七级浮屠”，又象征“七宝庄严”。讲解时，可以先指出相轮的位置与七环铁圈的外观，再介绍它所蕴含的文化寓意。'}
];
export const towerLessonById=id=>towerLessons.find(x=>x.id===id)||towerLessons[0];
export const towerViews=towerLessons.map(x=>({id:x.id,label:x.title,href:x.id==='overview'?'#longhua/tower':`#longhua/tower/${x.id}`}));
export const towerHotspots=[
 {label:'塔刹',href:'#longhua/tower/finial',box:[66,7.5,21,9]},
 {label:'七级八面',href:'#longhua/tower/levels',box:[70,46,25,9]},
 {label:'塔基与地宫',href:'#longhua/tower/base',box:[71.5,88,25,9]},
 {label:'七相轮',href:'#longhua/tower/rings',box:[15.5,10,22,9]}
];
