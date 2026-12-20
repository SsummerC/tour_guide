export const gateReference=`大家好，我是导游小张，现在我们来到了上海第一古刹——龙华寺。龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传是三国时吴国孙权为孝敬母亲而建造。

龙华寺是标准的宋代伽蓝七堂式的寺院。龙华寺的名称来源于佛经中弥勒菩萨在龙华树下成佛的典故。

让我们一起走入龙华寺的山门。龙华寺山门为清式六柱五楼五门歇山顶花岗岩牌楼形式。山门正中间是隶书繁体的“龙华”匾额，“龙华”上面有颗放大的金印，是明朝皇帝所赐，其实是一个玉制的印，因为是皇帝赐的，所以叫金印。这是龙华三宝之一。金印下有圆形浮雕“三狮戏球”，大匾外框雕有九龙，庄严威重。

边上有“江南古刹”“人间兜率”的匾额。龙华寺是江南最古老的寺院之一，所以叫“江南古刹”。当年佛祖释迦牟尼指定弥勒为“接班人”，弥勒菩萨将在56.7亿年后接替现在的释迦牟尼佛，成为佛教的接班人，在时辰未到的时候将在兜率天中修炼。龙华寺是弥勒的道场，是其在人间修行的地方，故称“人间兜率”。

在山门东面第二根石柱上，镌刻着前中国佛教协会会长赵朴初写的对联。落款是“三宝弟子赵朴初”，“三宝”指佛、法、僧。`;
// Knowledge transcribed from the four user-provided Shanmen references.
const image=id=>`./assets/gate/${id}.webp`;
export const gateLessons=[
 {id:'overview',title:'山门全景',category:'龙华寺 · 第一进入口',image:image('overview'),imageSize:[775,695],
 summary:'山门是龙华寺的入口。清代五门石牌楼上悬有隶书“龙华”匾额，中间镶嵌着明代万历皇帝御赐金印。',
 cards:[{title:'建筑形制',icon:'form',text:'清代五门石牌楼。'},{title:'匾额题字',icon:'book',text:'隶书“龙华”二字。'},{title:'镇寺三宝',icon:'name',text:'明代万历皇帝御赐金印，是龙华“镇寺三宝”之一。'},{title:'游览动线',icon:'location',text:'穿过山门 → 第一进殿。'}],
 example:gateReference},
 {id:'plaque',title:'匾额“龙华”',category:'龙华寺 · 山门',image:image('plaque'),imageSize:[656,720],
 summary:'山门上用隶书写着“龙华”二字，是龙华寺的主匾额。',
 cards:[{title:'题写内容',icon:'name',text:'“龙华”二字。'},{title:'书体与风格',icon:'tool',text:'隶书，笔画浑厚，端庄大气。'},{title:'位置与意义',icon:'location',text:'位于山门正上方，是寺院的主要标识。'},{title:'关联考点',icon:'symbol',text:'与中间的明代万历皇帝御赐金印共同体现山门的历史地位与规格。'}],
 example:'大家抬头看，山门正上方这块红底金字的主匾额，上面题写着“龙华”二字。它采用隶书，笔画浑厚，端庄大气，是寺院的主要标识。匾额中间还镶嵌着明代万历皇帝御赐金印，我们可以把这两个考点结合起来，了解山门的历史地位与规格。'},
 {id:'seal',title:'万历御赐金印',category:'龙华寺 · 山门',image:image('seal'),imageSize:[626,732],
 summary:'山门中间镶嵌的明代万历皇帝御赐金印，是龙华“镇寺三宝”之一，也是寺院历史地位和皇家敕赐的重要见证。',
 cards:[{title:'历史年代',icon:'book',text:'明代万历年间。'},{title:'性质地位',icon:'name',text:'皇帝御赐，龙华寺“镇寺三宝”之一。'},{title:'文化价值',icon:'symbol',text:'体现了龙华寺在明代的高规格地位与皇家认可。'},{title:'识别要点',icon:'location',text:'位于山门“龙华”匾额正中，为金色方印，印文为“万历御赐龙华寺印”。'}],
 example:'请大家留意“龙华”匾额正中的这枚金色方印，它就是明代万历皇帝御赐金印，印文为“万历御赐龙华寺印”。它是龙华寺“镇寺三宝”之一，见证了寺院在明代的地位，也体现了皇家对龙华寺的认可。'},
 {id:'arch',title:'五门石牌楼',category:'清代建筑',image:image('arch'),imageSize:[842,675],
 summary:'山门为清代修建的高规格五门石牌楼，气势恢宏，是龙华寺的正式入口。',
 cards:[{title:'建筑形制',icon:'form',text:'清代五门石牌楼，五个门洞，中门最高、最宽。'},{title:'时代特征',icon:'book',text:'清代建筑风格，体量宏大，雕刻精美。'},{title:'艺术特色',icon:'symbol',text:'石柱、额枋上多见龙纹、云纹等传统雕刻，寓意吉祥。'},{title:'位置与功能',icon:'location',text:'龙华寺山门（寺院第一道大门），进入后即为第一进殿。'}],
 example:'眼前这座山门是一座清代五门石牌楼，也是龙华寺的正式入口。大家可以观察它的五个门洞，中门最高、最宽。整座建筑体量宏大，石柱和额枋上有龙纹、云纹等传统雕刻，雕刻精美，寓意吉祥。穿过山门，我们便进入了第一进殿。'}
];
export const gateLessonById=id=>gateLessons.find(x=>x.id===id)||gateLessons[0];
export const gateViews=gateLessons.map(x=>({id:x.id,label:x.title,href:x.id==='overview'?'#longhua/gate':`#longhua/gate/${x.id}`}));
export const gateHotspots=[
 {label:'匾额“龙华”',href:'#longhua/gate/plaque',box:[34,32.5,23,8]},
 {label:'万历御赐金印',href:'#longhua/gate/seal',box:[52,53,30,8]},
 {label:'五门石牌楼',href:'#longhua/gate/arch',box:[5.5,69.5,25,8]}
];
