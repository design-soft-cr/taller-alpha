import type {Dictionary,Locale} from "../index"; import es,{type TalleresMotoCopy} from "./es"; import en from "./en";
const dictionaries:Dictionary<TalleresMotoCopy>={es,en}; export const getTalleresMotoCopy=(locale:Locale)=>dictionaries[locale];
