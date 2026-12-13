export const layoutOrderSource='https://www.fjdh.cn/ffzt/fjhy/ahsy2012/10/093741187207.html';
// DOM overlay positions on the existing illustration, not survey coordinates.
// Maitreya is the first axial hall before the Heavenly Kings hall; this marker preserves that verified order.
export const mapPositions={main:[60.5,42],tianwang:[60.5,56],gate:[60.5,79],milet:[60.5,67],three:[60.5,27],bell:[86,67],drum:[36,67],tower:[23,93],library:[60.5,13]};
export const routeStops=[['tower'],['gate','milet'],['tianwang','main'],['three','bell'],['library']];
export const routeKeywords=[['千年古刹','七级八面','塔刹相轮'],['龙华金印','弥勒道场','布袋和尚'],['天冠弥勒','华严三圣','韦陀'],['西方三圣','幽冥三圣','108响'],['藏经楼','牡丹园','宋代界碑']];
export function stopForParagraph(section,paragraph=0){return routeStops[section]?.[Math.min(paragraph,routeStops[section].length-1)]||null;}
export const overviewLead='龙华寺相传始建于三国，距今已有1700余年。寺院以弥勒道场、伽蓝七堂式布局与龙华晚钟闻名，沿中轴线串联主要殿宇，与龙华塔共同承载上海的历史文化记忆。';

// Transparent hit regions traced from the currently available original panorama.
// No Maitreya polygon: that hall is absent from this supplied raster. Do not invent its location.
export const mapPolygons={
 library:'49,2 70,2 71,19 49,19',
 three:'47,20 75,20 76,34 46,34',
 main:'43,34 77,34 79,51 41,51',
 tianwang:'47,52 74,52 75,64 45,64',
 gate:'37,69 83,69 86,93 37,93',
 bell:'78,52 94,52 94,72 78,72',
 drum:'28,52 44,52 44,72 28,72',
 tower:'18,71 28,71 30,96 17,96'
};
