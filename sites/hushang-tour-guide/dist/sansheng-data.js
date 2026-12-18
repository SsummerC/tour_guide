// 四张用户学习示意图仅提取左侧素材，沿用统一知识学习模板。
export const sanshengReference=`大家好，我是导游小张，现在我们来到了上海第一古刹——龙华寺。龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传是三国时吴国孙权为孝敬母亲而建造。

龙华寺是标准的宋代伽蓝七堂式的寺院。龙华寺的名称来源于佛经中弥勒菩萨在龙华树下成佛的典故。

大雄宝殿的后面是三圣殿。三圣殿供奉的是“西方三圣”，居中是阿弥陀佛，旁边站立两大胁侍菩萨：观世音菩萨和大势至菩萨。

阿弥陀佛是梵文的音译，意译为“无量光佛”。他是西方极乐世界的教主，负责接引信佛的人往“西方净土”，故又称接引佛。阿弥陀佛右手下垂，左手当胸，掌中有金莲台，金莲台座是往生极乐世界的座位。

观世音菩萨原是印度国王的长子，据佛经记载，他能现32化身，救12大难，拯救一切人的苦难。观音初来中国时，本为男性，南朝以后的观音像已成为一位慈爱而美丽的女性，以体现大慈大悲的形象。

观音菩萨的道场在浙江普陀山。大势至菩萨的道场在江苏南通狼山。传说南通狼山原来满山遍野均是豺狼，大势至以法力驱除了豺狼，因此山名为狼山，狼山成为大势至菩萨的道场。`;
const guanyinAccount='讲解材料称观世音菩萨原为印度国王的长子，能现32化身、救12大难，拯救人们的苦难；初来中国时为男性，南朝以后逐渐以慈爱美丽的女性形象体现大慈大悲。上述身世、数字及形象演变的具体经文与史料出处待核实。';
const langshanLegend='传说南通狼山原来满山遍野均是豺狼，大势至菩萨以法力驱除了豺狼，因此山名为狼山，狼山成为大势至菩萨的道场。';
export const sanshengLessons=[
 {id:'overview',title:'三圣殿全景',category:'第四进殿堂',summary:'三圣殿位于大雄宝殿之后，供奉西方三圣：阿弥陀佛居中，大势至菩萨在正面左侧，观世音菩萨在正面右侧（观者视角）。',cards:[
  {title:'位置与布局',icon:'location',text:'龙华寺中轴线第四进殿堂，位于大雄宝殿后面。中央为阿弥陀佛，两侧站立观世音菩萨与大势至菩萨。'},
  {title:'阿弥陀佛',icon:'name',text:'西方极乐世界的教主，意译“无量光佛”，又称接引佛。右手下垂，左手当胸托金莲台，金莲台座寓意往生极乐世界的座位。'},
  {title:'观世音菩萨',icon:'symbol',text:'阿弥陀佛的胁侍菩萨，象征大慈大悲、救苦救难；位于正面右侧（观者视角），道场在浙江普陀山。'},
  {title:'大势至菩萨',icon:'form',text:'阿弥陀佛的胁侍菩萨，西方三圣之一；位于正面左侧（观者视角），道场在江苏南通狼山。'},
  {title:'站立姿态与净土信仰',icon:'book',text:'龙华寺为净土宗道场。三圣均为站立姿态，寓意随时准备接引众生前往极乐世界。'},
  {title:'殿内三块匾额',icon:'name',text:'“莲风远被”“清凉地”“大慈悲父”，分别由圆瑛法师、明旸法师和照诚法师题写。'},
  {title:'寺院背景与寺名',icon:'location',text:'龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传三国时孙权为孝敬母亲而建，采用宋代伽蓝七堂式寺院布局。寺名源于弥勒菩萨在龙华树下成佛的典故。',fullWidth:true},
  {title:'观音形象与典故 · 待核实',icon:'book',text:guanyinAccount,fullWidth:true},
  {title:'狼山传说',icon:'symbol',text:langshanLegend,fullWidth:true}
 ],example:sanshengReference},
 {id:'amitabha',title:'阿弥陀佛',category:'正中主佛',summary:'阿弥陀佛是西方极乐世界的教主，意为“无量光佛”，因接引信众往生西方净土，又称接引佛。',cards:[
  {title:'供奉位置',icon:'location',text:'三圣殿正中央，两侧为观世音菩萨与大势至菩萨。'},
  {title:'佛号含义',icon:'name',text:'“阿弥陀佛”为梵文音译，意译为“无量光佛”，又称接引佛。'},
  {title:'教主与接引',icon:'book',text:'西方极乐世界的教主，负责接引信佛的人往“西方净土”。'},
  {title:'造像特征',icon:'form',text:'金身站像，右手下垂作接引印，左手当胸，掌中托金莲台。'},
  {title:'金莲台寓意',icon:'symbol',text:'金莲台座是往生极乐世界的座位。'},
  {title:'站立姿态',icon:'form',text:'与两侧胁侍菩萨均为站姿，寓意随时准备接引众生前往极乐世界。'}
 ],example:'大家看，三圣殿正中央供奉的就是阿弥陀佛。“阿弥陀佛”是梵文的音译，意译为“无量光佛”。他是西方极乐世界的教主，负责接引信佛的人往“西方净土”，所以又称接引佛。大家可以留意他的手势：右手下垂，左手当胸，掌中有金莲台，金莲台座寓意往生极乐世界的座位。'},
 {id:'guanyin',title:'观世音菩萨',category:'正面右侧',summary:'观世音菩萨为西方三圣之一，是阿弥陀佛的胁侍菩萨，象征大慈大悲，救助众生。',cards:[
  {title:'供奉位置',icon:'location',text:'三圣殿正面右侧（观者视角），即阿弥陀佛自身的左侧。'},
  {title:'身份',icon:'name',text:'西方三圣之一，阿弥陀佛的胁侍菩萨。'},
  {title:'文化寓意',icon:'symbol',text:'大慈大悲，救苦救难，拯救众生的苦难。'},
  {title:'佛教道场',icon:'location',text:'浙江普陀山。'},
  {title:'形象识别线索',icon:'form',text:'原有讲解稿以手持净瓶杨柳、天冠上有一尊阿弥陀佛像为识别线索；具体造像细节以现场为准。',fullWidth:true},
  {title:'身世与形象演变 · 待核实',icon:'book',text:guanyinAccount,fullWidth:true}
 ],example:'大家看，按正面观看的视角，右侧这位就是观世音菩萨，是阿弥陀佛的胁侍菩萨，也是西方三圣之一。观世音菩萨原是印度国王的长子，据佛经记载，他能现32化身，救12大难，拯救一切人的苦难。观音初来中国时，本为男性，南朝以后的观音像已成为一位慈爱而美丽的女性，以体现大慈大悲的形象。观音菩萨的道场在浙江普陀山。'},
 {id:'dashizhi',title:'大势至菩萨',category:'正面左侧',summary:'大势至菩萨为西方三圣之一，是阿弥陀佛的胁侍菩萨，在中国的道场位于江苏南通狼山。',cards:[
  {title:'供奉位置',icon:'location',text:'三圣殿正面左侧（观者视角），即阿弥陀佛自身的右侧。'},
  {title:'身份',icon:'name',text:'西方三圣之一，阿弥陀佛的胁侍菩萨。'},
  {title:'佛教道场',icon:'location',text:'江苏南通狼山。'},
  {title:'形象识别线索',icon:'form',text:'原有讲解稿以手持长柄莲花、天冠上有净瓶为识别线索；具体造像细节以现场为准。'},
  {title:'狼山传说',icon:'book',text:langshanLegend,fullWidth:true}
 ],example:'大家看，按正面观看的视角，左侧这位就是大势至菩萨，是阿弥陀佛的胁侍菩萨，与阿弥陀佛、观世音菩萨合称西方三圣。大势至菩萨在中国的道场位于江苏南通狼山。相传狼山从前满山遍野都是豺狼，大势至菩萨以法力驱除了豺狼，狼山因此成为他的道场。这是一则与狼山相关的传说。'}
].map(lesson=>({...lesson,image:`./assets/sansheng/${lesson.id}.png`,imageSize:[836,674]}));
export const sanshengLessonById=id=>sanshengLessons.find(x=>x.id===id)||sanshengLessons[0];
export const sanshengViews=sanshengLessons.map(x=>({id:x.id,label:x.title,href:x.id==='overview'?'#longhua/sansheng':`#longhua/sansheng/${x.id}`}));
export const sanshengHotspots=[
 {label:'阿弥陀佛',href:'#longhua/sansheng/amitabha',box:[55,19.5,22.5,8]},
 {label:'观世音菩萨',href:'#longhua/sansheng/guanyin',box:[76.5,63.5,23.5,8]},
 {label:'大势至菩萨',href:'#longhua/sansheng/dashizhi',box:[0.5,61.5,23,8]}
];
