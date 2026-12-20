import {generatedCourses} from './generated-courses.js?v=34';
import {courseHref,matchCourseRoute,explorerConfig} from './course-schema.js?v=34';
import {mountExplorer} from './scenic-explorer.js?v=34';
import {lessonPageProps,mountKnowledge} from './course-knowledge.js?v=34';
export const matchGeneratedRoute=hash=>matchCourseRoute(hash,generatedCourses);
export const generatedCourseForCatalog=id=>generatedCourses.find(c=>c.catalogSceneId===id||(!c.catalogSceneId&&c.id===id));
export {courseHref};
let explorer,knowledge,activeCourse;
export function leaveGenerated(){
 explorer?.leave();knowledge?.dispose();knowledge=null;
 document.body.classList.remove('scenic-explorer-page','scenic-knowledge-page');
}
export function showGenerated(match){
 const explorerRoot=document.querySelector('#generated-explorer-view'),knowledgeRoot=document.querySelector('#generated-knowledge-view');
 explorerRoot.hidden=!!match.spot;knowledgeRoot.hidden=!match.spot;
 if(!match.spot){
  document.body.classList.add('scenic-explorer-page');if(activeCourse!==match.course){activeCourse=match.course;explorer=mountExplorer(explorerRoot,explorerConfig(match.course));}else explorer?.apply();
 }else{
  document.body.classList.add('scenic-knowledge-page');
  const href=courseHref(match.course);knowledge=mountKnowledge(knowledgeRoot,lessonPageProps({name:match.course.name,spot:match.spot,baseHref:href+'/'+match.spot.id,returnHref:href,lessonId:match.lesson.id}));
 }
}
