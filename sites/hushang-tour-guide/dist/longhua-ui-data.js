export const layoutOrderSource='https://www.fjdh.cn/ffzt/fjhy/ahsy2012/10/093741187207.html';
// DOM overlay positions on the existing illustration, not survey coordinates.
// Maitreya is the first axial hall before the Heavenly Kings hall; this marker preserves that verified order.
export const mapPositions={main:[60.5,42],tianwang:[60.5,56],gate:[60.5,79],milet:[60.5,67],three:[60.5,27],bell:[86,67],drum:[36,67],tower:[23,93],library:[60.5,13]};
export const routeStops=[['tower'],['gate','milet'],['tianwang','main'],['three','bell'],['library']];
export const routeKeywords=[['千年古刹','七级八面','塔刹相轮'],['龙华金印','弥勒道场','布袋和尚'],['天冠弥勒','华严三圣','韦陀'],['西方三圣','幽冥三圣','108响'],['藏经楼','牡丹园','宋代界碑']];
export function stopForParagraph(section,paragraph=0){return routeStops[section]?.[Math.min(paragraph,routeStops[section].length-1)]||null;}
export const overviewLead='龙华寺相传始建于三国，距今已有1700余年。寺院以弥勒道场、伽蓝七堂式布局与龙华晚钟闻名，沿中轴线串联主要殿宇，与龙华塔共同承载上海的历史文化记忆。';
