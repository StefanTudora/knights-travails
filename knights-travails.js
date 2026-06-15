

function createMatrix(rows, cols) {
    return Array.from({ length: rows }, () => Array(cols).fill(false));
}

function getShortestPath(grid, start, end) {
    const disp = [[2, 1], [2, 1], [2, -1], [-2, 1], [-2, -1],
                  [1, 2], [1, -2], [-1, 2], [-1, -2]];
    
    const queue = [[start, [start]]];
    grid[start[0]][start[1]] = true;

    while (queue.length > 0) {
        const [curr, path] = queue.shift();

        if (curr[0] === end[0] && curr[1] === end[1]) {
            return path;
        }
        
        for (const [dx, dy] of disp) {
            const next = [curr[0] + dx, curr[1] + dy];
            
            if (next[0] < 0 || next[0] >= 8 || next[1] < 0 || next[1] >= 8) {
                continue;
            }

            if (!grid[next[0]][next[1]]) {
                grid[next[0]][next[1]] = true;
                queue.push([next, [...path, next]]);
            }
        }
    }
    return [];
}

console.log(getShortestPath(createMatrix(8, 8), [0, 0], [5, 4]));