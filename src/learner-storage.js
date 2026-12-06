export function learnerKey(identity,store){return 'weedu:learner:'+encodeURIComponent(identity.trim().toLowerCase())+':'+store}
export function readLearnerStore(storage,key,fallback){try{return JSON.parse(storage.getItem(key))??fallback}catch{return fallback}}
export function updateLearnerStore(storage,key,fallback,update){
 const previous=readLearnerStore(storage,key,fallback)
 const next=typeof update==='function'?update(previous):update
 if(next!==previous)storage.setItem(key,JSON.stringify(next))
 return next
}
