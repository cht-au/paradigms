function solve(amount, bottles) {
    const capacity = bottles;
    const num_bottles = capacity.length;
    
    // edge case: amount == 0
    if (amount === 0) {
        return [new Array(num_bottles).fill(0)];
    }
  
    // if all capacity < the amount we need
    if (!capacity.some(cap => cap >= amount)) return null;
    
    // start bottles with all 0's
    const initialState = new Array(num_bottles).fill(0);
    
    // use string instead of object for key
    const startKey = initialState.join(','); 

    const visited = new Set() // string key
    const parents = new Map() // string key -> array key
    parents.set(startKey, null) // keep track where state come from


    let res = null; // find the state that satisfy condition
    visited.add(startKey) 
    const queue = [initialState];

    // BFS
    outer: 
    while (queue.length > 0) {
        const current_state = queue.shift()
        const current_key = current_state.join(',')        
        const neighbors_states = get_next_states(current_state, capacity)

        for(const neighbor_state of neighbors_states) {
            const neighbor_state_key = neighbor_state.join(',')

            // check if neighbor is goal
            if( isGoal(neighbor_state, amount) ) {
                parents.set(neighbor_state_key, current_state)
                res = neighbor_state
                break outer
            }


            if(!visited.has(neighbor_state_key)) {
                parents.set(neighbor_state_key, current_state)
                visited.add(neighbor_state_key)
                queue.push(neighbor_state)
            }
        }
    }

    if (res === null) return null;
    return reconstruct_path(res, parents);
}

function get_next_states(state, capacity) {
    let new_states = []

    for(let i = 0; i < state.length; i++) {
        // 1. Fill bottle if less than capacity
        if(state[i] < capacity[i]) {
            const next = [...state];
            next[i] = capacity[i];
            new_states.push(next);
        }

        // 2. Empty a bottle completely
        if(state[i] > 0) {
            const next = [...state];
            next[i] = 0
            new_states.push(next);
        }

        // 3. Pour water
        for(let j = 0; j < state.length; j++ ) {
            // skip if same or empty bottle
            // skip if target bottle is already full
            if(i === j) continue;
            if(state[i] === 0) continue;
            if(state[j] === capacity[j]) continue;

            const next = [...state];
            const pour = Math.min(state[i], capacity[j] - state[j]);
            
            next[i] = next[i] - pour
            next[j] = next[j] + pour
            new_states.push(next)
        }
    }

    return new_states
}

const isGoal = (state, amount) => {
    // Exactly one bottle contains exactly the amount we need
    let count = 0;
    for (let i = 0; i < state.length; i++) {
        if (state[i] === amount) {
            count++;
        }
    }
    return count === 1;
}

const reconstruct_path = (final, parents_map) => {
    // reconstruct path from final state to initial state using parents_map

    let current_key = final.join(',')
    let path = [final]

    while(current_key !== null) {
        let prev = parents_map.get(current_key)
        if(prev === null) break;
        path.unshift(prev)
        current_key = prev.join(',')
    }

    return path
} 

console.log(solve(2, [5,3]))
console.log(solve(1, [2,4]))
console.log(solve(8, [10,2,1]))
console.log(solve(8, [3,4,2,1]))