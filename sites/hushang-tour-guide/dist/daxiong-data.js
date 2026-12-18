// 用户提供的五张学习示意图，仅提取左侧插画；无生成图片。
const image=id=>`./assets/daxiong/${id}.png`;
export const daxiongReference=`大家好，我是导游小张，现在我们来到了上海第一古刹龙华寺。龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传是三国时，吴国孙权为孝敬母亲而建造。

龙华寺是标准的宋代伽蓝七堂式的寺院。龙华寺的名称来源于佛经中弥勒菩萨在龙华树下成佛的典故。

主轴线上的第三座殿宇是大雄宝殿。通向大殿的路上布满莲花地砖，脚踩莲花往前走，日子越过越富有。大雄宝殿为重檐歇山顶，一重檐下悬挂“大雄宝殿”的匾额，门楣高挂“龙华十方”的金匾。

大殿正中是头戴毗卢帽、手作毗卢印的毗卢遮那佛，毗卢遮那佛是佛祖的法身像，佛祖有三身佛之说：法身、报身和化身，法身佛即毗卢遮那佛，报身佛即卢舍那佛，化身佛就是释迦牟尼佛。

佛祖右侧是坐在青狮上的文殊菩萨。文殊菩萨是智慧的化身，众多学子都喜欢拜文殊。佛祖左侧是坐在白象上的普贤菩萨，普贤菩萨是行愿王，大大小小的烦恼和愿望都可以和普贤菩萨说。大殿两侧分别是二十天神和十八罗汉，阵容强大，难得一见罗汉和诸护法天神同殿。十八罗汉都是坐姿，有的闭目冥想，有的笑看人间，二十诸天都是站姿，各个都神姿飘逸，威力无边。佛祖背后是五十三参童子拜观音。正中是水月观音菩萨。`;
const threeBodies='法身：毗卢遮那佛；报身：卢舍那佛；化身：释迦牟尼佛。';
const orientation='本页依参考图采用观者正面视角：普贤在左，文殊在右。旧讲解稿的左右表述与本次材料不同，方位口径待核实。';
export const daxiongLessons=[
 {id:'overview',title:'大雄宝殿全景',category:'第三进殿堂',summary:'大雄宝殿位于龙华寺中轴线第三进，正中供奉毗卢遮那佛，两侧为文殊、普贤菩萨，主佛背面供奉自在观音。',cards:[
  {title:'殿堂地位与建筑',icon:'location',text:'中轴线上的第三座殿宇，为寺内主殿。重檐歇山顶，一重檐下悬“大雄宝殿”匾额，门楣高挂“龙华十方”金匾。'},
  {title:'正中主佛',icon:'form',text:'毗卢遮那佛头戴毗卢帽，手作毗卢印，是佛祖的法身像。'},
  {title:'两侧菩萨',icon:'symbol',text:'普贤骑白象，称行愿王，代表行愿；文殊骑青狮，是智慧的化身。与毗卢遮那佛合称“华严三圣”。'},
  {title:'殿内群像',icon:'form',text:'大殿两侧分别为二十天神与十八罗汉，护法天神与罗汉同殿。二十诸天均为站姿；十八罗汉均为坐姿，有的闭目冥想，有的笑看人间。'},
  {title:'背面观音',icon:'name',text:'佛祖背后为五十三参童子拜观音，正中供奉水月观音，又称自在观音。'},
  {title:'三身佛',icon:'book',text:threeBodies},
  {title:'莲花地砖（民间说法）',icon:'symbol',text:'通向大殿的路上布满莲花地砖。“脚踩莲花往前走，日子越过越富有”是一句民间吉祥祝愿。'},
  {title:'寺院背景与寺名',icon:'book',text:'龙华寺位于上海徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传三国时孙权为孝敬母亲而建，寺院采用宋代伽蓝七堂式布局。寺名源于弥勒菩萨在龙华树下成佛的典故。'},
  {title:'供桌陈设',icon:'name',text:'佛前供桌放置陆龟牌，每天晨钟暮鼓，为国家和人民祈祷。'},
  {title:'方位提示 · 待核实',icon:'location',text:orientation,fullWidth:true}
 ],example:daxiongReference},
 {id:'vairocana',title:'毗卢遮那佛',category:'正中主佛',summary:'大雄宝殿正中供奉毗卢遮那佛，头戴毗卢帽、手作毗卢印，是佛祖的法身像。',cards:[
  {title:'供奉位置',icon:'location',text:'大雄宝殿正中央。'},
  {title:'造像特征',icon:'form',text:'头戴毗卢帽，手作毗卢印，金身端坐莲台。'},
  {title:'法身佛',icon:'name',text:'毗卢遮那佛是佛祖的法身像。'},
  {title:'三身佛',icon:'book',text:threeBodies}
 ],example:'大家看，大殿正中这尊头戴毗卢帽、手作毗卢印的，就是毗卢遮那佛，是佛祖的法身像。佛祖有法身、报身和化身之说：法身佛即毗卢遮那佛，报身佛即卢舍那佛，化身佛就是释迦牟尼佛。'},
 {id:'samantabhadra',title:'普贤菩萨',category:'正面左侧',summary:'普贤菩萨位于大雄宝殿正面左侧，坐在白象上，又称行愿王，代表践行愿力。',cards:[
  {title:'供奉位置',icon:'location',text:'正面左侧（观者视角）。'},
  {title:'坐骑',icon:'form',text:'白象。现有知识库称“六牙白象”。'},
  {title:'核心寓意',icon:'symbol',text:'行愿王，代表行愿。讲解中可用向菩萨诉说烦恼与愿望，介绍相关祈愿文化。'},
  {title:'识别要点',icon:'name',text:'金身坐像与白象相结合。'},
  {title:'方位与法器 · 待核实',icon:'book',text:orientation+' 旧稿另称手持如意，本次参考图未清晰呈现，待核实。',fullWidth:true}
 ],example:'大家看，按我们正面观看的视角，左侧坐在白象上的就是普贤菩萨。普贤菩萨又称行愿王，代表行愿。按照讲解中的祈愿说法，大大小小的烦恼和愿望，都可以和普贤菩萨说。'},
 {id:'manjushri',title:'文殊菩萨',category:'正面右侧',summary:'文殊菩萨位于大雄宝殿正面右侧，坐在青狮上，是智慧的化身。',cards:[
  {title:'供奉位置',icon:'location',text:'正面右侧（观者视角）。'},
  {title:'坐骑',icon:'form',text:'青狮。'},
  {title:'核心寓意',icon:'symbol',text:'智慧的化身。众多学子喜欢拜文殊，寄托求学与智慧的愿望。'},
  {title:'识别要点',icon:'name',text:'金身坐像与青狮相结合。'},
  {title:'方位与法器 · 待核实',icon:'book',text:orientation+' 旧稿另称手持宝剑，本次参考图未清晰呈现，待核实。',fullWidth:true}
 ],example:'大家看，按我们正面观看的视角，右侧坐在青狮上的就是文殊菩萨。文殊菩萨是智慧的化身，所以众多学子都喜欢拜文殊，寄托求学的美好愿望。记住青狮与智慧这两个要点，就容易认出文殊菩萨了。'},
 {id:'guanyin',title:'自在观音（背面）',category:'背面造像',summary:'佛祖背后是五十三参童子拜观音造像，正中供奉水月观音，又称自在观音。',cards:[
  {title:'供奉位置',icon:'location',text:'大雄宝殿主佛背面。'},
  {title:'造像名称',icon:'name',text:'水月观音，又称自在观音。'},
  {title:'造像特征',icon:'form',text:'姿态自在，安坐于云水石座。'},
  {title:'群像主题',icon:'book',text:'五十三参童子拜观音。'}
 ],example:'来到佛祖背面，大家看到的是五十三参童子拜观音造像。正中这尊就是水月观音，又称自在观音。菩萨姿态自在，安坐于云水石座，与周围的群像共同构成了这一组造像。'}
].map(lesson=>({...lesson,image:image(lesson.id),imageSize:[836,675]}));
export const daxiongLessonById=id=>daxiongLessons.find(x=>x.id===id)||daxiongLessons[0];
export const daxiongViews=daxiongLessons.map(x=>({id:x.id,label:x.title,href:x.id==='overview'?'#longhua/daxiong':`#longhua/daxiong/${x.id}`}));
export const daxiongHotspots=[
 {label:'毗卢遮那佛',href:'#longhua/daxiong/vairocana',box:[58.5,36,24,9]},
 {label:'普贤菩萨',href:'#longhua/daxiong/samantabhadra',box:[1,65,21,9]},
 {label:'文殊菩萨',href:'#longhua/daxiong/manjushri',box:[79,65,21,9]},
 {label:'自在观音（背面）',href:'#longhua/daxiong/guanyin',box:[26.5,6,23,11]}
];
