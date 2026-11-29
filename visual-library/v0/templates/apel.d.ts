export type TemplateId = 'T001'|'T002'|'T003'|'T004'|'T005';
declare global {interface Window { APEL:{mount(host:HTMLElement,type:TemplateId,assetId?:string):{destroy():void}} }}
