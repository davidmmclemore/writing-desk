export class ParagraphsUnavailable extends Error{}
export function fileParagraphs(source:string,options:{base?:string;token?:string;request?:typeof fetch}):Promise<Record<string,unknown>[]|null>;
