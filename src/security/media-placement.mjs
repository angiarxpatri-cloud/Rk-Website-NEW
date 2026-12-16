import {createHash} from "node:crypto";
import {RESERVED_AI_HASHES,RETIRED_STILL_HASHES} from "../media-fingerprints.mjs";
const retired=new Set(RETIRED_STILL_HASHES);
export function classifyMediaBytes(bytes){
 const sha256=createHash("sha256").update(bytes).digest("hex");
 const reason=retired.has(sha256)?"retired-video-still":Object.hasOwn(RESERVED_AI_HASHES,sha256)?"reserved-generated-campaign":null;
 return {sha256,reason};
}
