import knowledge from "../content/knowledge.json";
import references from "../content/references.json";
import lessons from "../content/lessons.json";
import manifest from "../illustrations/manifest.json";
export const {architectures,steps,materials,failures,decisions,glossary}=knowledge;
export {references,lessons,manifest};
export const menus=[
 ["architecture","Package Architecture","패키지 구조","layers"],
 ["process","Process Explorer","공정 탐색","flow"],
 ["failure","Failure Analysis","불량 분석","pulse"],
 ["lab","Virtual Process Lab","가상 실험","lab"],
 ["decision","Engineering Decision Center","기술 의사결정","branch"],
 ["intel","Technology Intelligence","기술 자료","book"]
] as const;
