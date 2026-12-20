export const zhonggulouReference=`大家好，我是导游小张，现在我们来到了上海第一古刹——龙华寺。龙华寺位于徐汇区龙华镇，是上海地区历史最久、规模最大的古刹。相传是三国时吴国孙权为孝敬母亲而建造。

龙华寺是标准的宋代伽蓝七堂式的寺院。龙华寺的名称来源于佛经中弥勒菩萨在龙华树下成佛的典故。

过了弥勒殿便是钟楼、鼓楼了。有晨钟暮鼓之说，即早晨先击钟，以鼓应之；晚上先击鼓，以钟应之。钟楼为三层歇山顶建筑，楼外檐下悬挂“大愿地藏王”匾额。钟楼内悬挂着一口青龙铜钟，它是在清朝铸造的，钟高2米，直径达1.3米，重3吨多。每年十二月三十一日，龙华寺举行迎新年撞龙华晚钟活动，成为上海迎接新年的经典活动。

钟楼内供奉地藏王菩萨，故钟楼又称地藏殿。地藏王菩萨为什么供奉在大钟下呢？释迦圆寂后到未来的弥勒佛成佛还有56.7亿年，娑婆世界众生有谁来负责呢？释迦佛把这一重担交给地藏王菩萨，故佛教称地藏王菩萨为大愿菩萨。

钟楼对面是鼓楼，内有直径为1.7米的大鼓。一层供奉伽蓝神关羽。

相传智者大师有一次正在打坐，遇见关羽的魂魄。智者大师劝导关羽放下执念，并向他讲解佛法，劝其皈依佛门，做佛门的护法。关羽听后，欣然接受，誓愿作为佛教的护法，称为“伽蓝菩萨”，并与韦驮菩萨一起并称佛教寺院的两大护法神。`;
const rhythm={title:'晨钟暮鼓',icon:'book',text:'早晨先击钟，以鼓应之；晚上先击鼓，以钟应之。'};
export const zhonggulouLessons=[
 {id:'drum',title:'鼓楼',category:'伽蓝殿',summary:'鼓楼位于钟楼对面，内有直径1.7米的大鼓，一层供奉伽蓝神关羽。',cards:[
  {title:'位置与大鼓',icon:'location',text:'位于弥勒殿之后，与钟楼相对；内有直径1.7米的大鼓。'},
  rhythm,
  {title:'伽蓝神关羽',icon:'name',text:'鼓楼一层供奉关羽，佛教称其为伽蓝菩萨，与韦驮菩萨并称佛教寺院的两大护法神。'},
  {title:'护法典故（传说）',icon:'book',text:'相传智者大师打坐时遇见关羽的魂魄，劝导他放下执念，讲解佛法并劝其皈依佛门。关羽欣然接受，誓愿成为佛教护法。'},
  {title:'供奉沿革',icon:'book',text:'原有讲解稿记载：鼓楼最初供奉光泽龙王，明代供奉天妃妈祖，如今供奉伽蓝神关羽。'},
  {title:'关羽与胁侍',icon:'form',text:'关羽的左胁侍为关平，右胁侍为周仓（原有讲解稿的造像方位表述）。'}
 ]},
 {id:'bell',title:'钟楼',category:'地藏殿',summary:'钟楼位于弥勒殿之后，与鼓楼相对，内悬青龙铜钟并供奉地藏王菩萨。',cards:[
  {title:'建筑与匾额',icon:'location',text:'三层歇山顶建筑，楼外檐下悬挂“大愿地藏王”匾额。'},
  {title:'青龙铜钟',icon:'form',text:'清朝铸造，钟高2米，直径1.3米，重3吨多。'},
  rhythm,
  {title:'龙华晚钟',icon:'book',text:'每年12月31日，龙华寺举行迎新年撞龙华晚钟活动，是上海迎接新年的经典活动。'},
  {title:'地藏殿',icon:'name',text:'钟楼内供奉地藏王菩萨，故又称地藏殿。'},
  {title:'大愿菩萨（佛教说法）',icon:'symbol',text:'讲解中的佛教说法：释迦圆寂至未来弥勒成佛相隔56.7亿年，其间由地藏王菩萨承担救度娑婆世界众生的重任，故称大愿菩萨。'},
  {title:'幽冥三圣',icon:'form',text:'地藏王菩萨与其胁侍闵氏父子合称“幽冥三圣”。'},
  {title:'迎新撞钟的寓意',icon:'symbol',text:'原有讲解稿记载迎新撞钟108下，寓意消除烦恼、风调雨顺。'}
 ]}
].map(lesson=>({...lesson,image:`./assets/zhonggulou/${lesson.id}.png`,imageSize:[554,664],example:zhonggulouReference,showExample:true}));
export const zhonggulouLessonById=id=>zhonggulouLessons.find(l=>l.id===id)||zhonggulouLessons[0];
export const zhonggulouViews=zhonggulouLessons.map(l=>({id:l.id,label:l.title,href:`#longhua/zhonggulou/${l.id}`}));
export const bellDrumRoutes={bell:'#longhua/zhonggulou/bell',drum:'#longhua/zhonggulou/drum'};
