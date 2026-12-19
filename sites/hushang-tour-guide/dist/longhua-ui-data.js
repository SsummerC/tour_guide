export const layoutOrderSource='https://www.fjdh.cn/ffzt/fjhy/ahsy2012/10/093741187207.html';
// DOM overlay positions on the existing illustration, not survey coordinates.
// Maitreya is the first axial hall before the Heavenly Kings hall; this marker preserves that verified order.
export const mapPositions={main:[60.5,42],tianwang:[60.5,56],gate:[60.5,79],milet:[60.5,67],three:[60.5,27],bell:[86,67],drum:[36,67],tower:[23,93],library:[60.5,13]};
export const routeStops=[['tower'],['gate','milet'],['tianwang','main'],['three','bell'],['library']];
export const routeKeywords=[['千年古刹','七级八面','塔刹相轮'],['龙华金印','弥勒道场','布袋和尚'],['天冠弥勒','华严三圣','韦陀'],['西方三圣','幽冥三圣','108响'],['藏经楼','牡丹园','宋代界碑']];
export function stopForParagraph(section,paragraph=0){return routeStops[section]?.[Math.min(paragraph,routeStops[section].length-1)]||null;}
export const overviewLead='龙华寺相传始建于三国，距今已有1700余年。寺院以弥勒道场、伽蓝七堂式布局与龙华晚钟闻名，沿中轴线串联主要殿宇，与龙华塔共同承载上海的历史文化记忆。';

// Percentage polygons traced on the user-confirmed 1478 x 1064 expanded map.
export const mapPolygons={
 luohantang:'23.3,35 26,32 27.5,31 36.5,31 38,34 40,34.5 39,37 38.5,44.5 24.5,44.5 24.5,37',
 guanyintang:'25.5,20 28,17 29.5,16 38,16 39.5,19 41,19.5 40,22 40,29.5 28,29.5 27,22',
 library:'46,2 67,2 69,17 47,17',
 three:'46,18 68,18 70,30 46,30',
 main:'44,30 72,30 74,47 43,47',
 tianwang:'46,47 68,47 69,56 46,56',
 milet:'47,57 68,57 69,67 48,67',
 gate:'42,68 74,68 78,86 41,86',
 bell:'71,47 83,47 84,65 71,65',
 drum:'31,47 42,47 43,65 31,65',
 tower:'25,61 31,61 32,86 24,86'
};
// Additional clickable building on the confirmed map, linked to its existing lesson.
export const extraMapStops=[{id:'guanyintang',name:'观音殿',href:'#longhua/guanyintang'},{id:'luohantang',name:'罗汉堂',href:'#longhua/luohantang'}];
