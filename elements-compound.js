/*
Do u mind trying this out
You are a chemist and have to figure out if you can make a compound from some given elements!

Write a function, validCompound, that takes in a target compound and an array of elements. The function should return a boolean indicating whether or not the compound can be created from the given elements.

A compound is made by concatenating one or more elements together.

You may reuse elements of the array as many times as needed to make a compound.


 ANALYSIS

This is a segmentation problem to check if elements can be put combined in a specific order to produce the compound.

since the problem doesnt require the possible combination, a 1D array of booleans can be used to check from the starting to the 
ending if this is possible by using a Dynamic Programming , and a pointer to move from the start of the string(compound)
and then building a path to the end.

SOLUTION BREAKDOWN

Premise: we keep a dp table to traverse through the compound (source string) and then at each step, we get valid paths (string chunks) that can 
construct the source sting


*/




function buildPrefixMap(els) {
  const map = new Map()
  for(el of els){ 
    const prefix = el[0]
    if(!map.has(prefix)) map.set(prefix, [])
    map.get(prefix).push(el)
  }
  return map
}

function validCompound(s, els) {
  if(!s) return false
  if(!els.length) return false
  const dp = Array(s.length + 1).fill(false)

const prefixMap = buildPrefixMap(els)

  dp[0] = true;
  let i = 0
  while(i < s.length) {
    if(!dp[i]) {
      i++
      continue
    }
    const root = s[i]
    const candidates = prefixMap.get(root) || []
    if(!candidates.length) {
      i++ 
      continue
    }
    for(let cand of candidates){ 
      const isValidCandidate = s.startsWith(cand, i)
      if(isValidCandidate) {
        dp[cand.length + i] = true
      }
    }
    i++
  }

  return dp[s.length]
}


console.log(validCompound("salt", ["sa", 'lt']))