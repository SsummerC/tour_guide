// Keep the same image point under the zoom anchor for both artwork and hotspots.
export function zoomAt(x,y,from,to,anchorX=0,anchorY=0){
 const ratio=to/from;
 return [anchorX-(anchorX-x)*ratio,anchorY-(anchorY-y)*ratio];
}
export function clampPan(x,y,width,height,viewportWidth,viewportHeight,zoom){
 const limitX=Math.max(0,(width*zoom-viewportWidth)/2);
 const limitY=Math.max(0,(height*zoom-viewportHeight)/2);
 return [Math.max(-limitX,Math.min(limitX,x))||0,Math.max(-limitY,Math.min(limitY,y))||0];
}
