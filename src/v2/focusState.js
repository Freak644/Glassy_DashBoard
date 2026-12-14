export const durations={Focus:1500,Break:300,Long:900};
export function initialTimer(){return {active:null,end:0,left:{...durations},sessions:0};}
export function settle(s,now){if(!s.active||!s.end||now<s.end)return s;return {...s,active:null,end:0,left:{...s.left,[s.active]:0},sessions:s.sessions+(s.active==='Focus'?1:0)};}
export function remaining(s,mode,now){return s.active===mode&&s.end?Math.max(0,Math.ceil((s.end-now)/1000)):s.left[mode];}
export function start(s,mode,now){s=settle(s,now);return {...s,active:mode,end:now+(s.left[mode]||durations[mode])*1000,left:{...s.left,...(s.active&&s.active!==mode?{[s.active]:durations[s.active]}:{})}};}
export function pause(s,mode,now){s=settle(s,now);return s.active!==mode?s:{...s,active:null,end:0,left:{...s.left,[mode]:remaining(s,mode,now)}};}
export function reset(s,mode,now){s=settle(s,now);return {...s,...(s.active===mode?{active:null,end:0}:{}),left:{...s.left,[mode]:durations[mode]}};}
