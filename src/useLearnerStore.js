import {useCallback,useEffect,useState} from 'react'
import {learnerKey,readLearnerStore,updateLearnerStore} from './learner-storage'

// Each mutation starts with the latest persisted value, including other tabs' edits.
export function useLearnerStore(identity,store,fallback){
 const key=learnerKey(identity,store)
 const [snapshot,setSnapshot]=useState(()=>({key,value:readLearnerStore(localStorage,key,fallback)}))
 useEffect(()=>{
  const refresh=()=>setSnapshot({key,value:readLearnerStore(localStorage,key,fallback)})
  refresh()
  const sync=event=>{if(event.key===key||event.key===null)refresh()}
  addEventListener('storage',sync)
  return()=>removeEventListener('storage',sync)
 },[key,fallback])
 const update=useCallback(change=>{
  const value=updateLearnerStore(localStorage,key,fallback,change)
  setSnapshot({key,value})
 },[key,fallback])
 return [snapshot.key===key?snapshot.value:readLearnerStore(localStorage,key,fallback),update]
}
