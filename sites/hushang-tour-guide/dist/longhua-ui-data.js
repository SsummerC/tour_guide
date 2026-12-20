export const layoutOrderSource='https://www.fjdh.cn/ffzt/fjhy/ahsy2012/10/093741187207.html';
// DOM overlay positions on the existing illustration, not survey coordinates.
// Maitreya is the first axial hall before the Heavenly Kings hall; this marker preserves that verified order.
export const mapPositions={main:[60.5,42],tianwang:[60.5,56],gate:[60.5,79],milet:[60.5,67],three:[60.5,27],bell:[86,67],drum:[36,67],tower:[23,93],library:[60.5,13]};
export const routeStops=[['tower'],['gate','milet'],['tianwang','main'],['three','bell'],['library']];
export const routeKeywords=[['千年古刹','七级八面','塔刹相轮'],['龙华金印','弥勒道场','布袋和尚'],['天冠弥勒','华严三圣','韦陀'],['西方三圣','幽冥三圣','108响'],['藏经楼','牡丹园','宋代界碑']];
export function stopForParagraph(section,paragraph=0){return routeStops[section]?.[Math.min(paragraph,routeStops[section].length-1)]||null;}
export const overviewLead='龙华寺相传始建于三国，距今已有1700余年。寺院以弥勒道场、伽蓝七堂式布局与龙华晚钟闻名，沿中轴线串联主要殿宇，与龙华塔共同承载上海的历史文化记忆。';

// Percentage polygons traced on the supplied 1672 x 941 3D map.
export const mapPolygons={
 luohantang:'26.6,31 29.5,30.5 30.3,32 37.6,32 38.8,31 40.8,33.8 40.5,37 40,44.8 27.1,44.8 27,37',
 guanyintang:'28.4,17.4 31,16 38.5,16 40.5,18 42,19 40.8,22 40,28.8 30,28.8 30,22',
 library:'47.5,1.5 59,1.5 61,4 63,4 62,8 61,8 61,16.5 48,16.5 48,8 47,7',
 three:'45.8,18 50,17.5 60.2,17.5 62.5,20 65.5,22.5 64,25 64,30.5 47.3,30.5 47.3,25 45.7,24',
 main:'44,30 49.4,29.2 62.5,29.2 64,32 66,32 65,35 68.5,38 66.5,41 67.2,47.5 44,47.5 44,41 43.5,38 45.8,36 45.3,33',
 tianwang:'46.3,47 51,46.3 60,46.3 62,48 64.3,49 63.2,52 63.4,56.5 47.7,56.5 47.7,52',
 milet:'47,58 50,57 60,57 62,59 63.5,59 62,62.5 62.5,66.8 48.2,66.8 48.2,62.5',
 gate:'39.3,69.6 45.5,69 46,67.4 61.8,67.4 63,69.5 68,70 70,73 69,77 69.7,85.7 41.2,85.7 41.2,77 39.3,75',
 bell:'67.5,50 70,47.4 75.5,47.4 77.8,50.5 77,53 77,58 78,64.3 68.1,64.3 68.8,58 68.8,53',
 drum:'32.4,50 34.8,47.4 40.1,47.4 42.4,50.5 41.5,53 41.5,58 42.4,64.3 32.8,64.3 33.5,58 33.5,53',
 tower:'26.5,57.7 27.7,61.7 28.8,63 28.5,65 29.5,68 29.8,72 30.3,77 30.7,83 33.8,90.7 30.5,96.5 22.5,96.5 19.9,91 22,87 23.4,83 23.4,77 24,72 24.3,67 24.6,63 25.8,61.7'
};
// Additional clickable building on the confirmed map, linked to its existing lesson.
export const extraMapStops=[{id:'guanyintang',name:'观音殿',href:'#longhua/guanyintang'},{id:'luohantang',name:'罗汉堂',href:'#longhua/luohantang'}];
