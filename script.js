// Node class to represent each cell in the grid
class Node {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.isStart = false;
        this.isEnd = false;
        this.isWall = false;
        this.isVisited = false;
        this.isPath = false;
        this.g = Infinity; // Cost from start
        this.h = 0; // Heuristic cost to end
        this.f = Infinity; // Total cost (g + h)
        this.parent = null;
        this.element = null;
    }

    reset() {
        if (!this.isStart && !this.isEnd && !this.isWall) {
            this.isVisited = false;
            this.isPath = false;
            this.g = Infinity;
            this.h = 0;
            this.f = Infinity;
            this.parent = null;
            this.updateElement();
        }
    }

    resetComplete() {
        this.isStart = false;
        this.isEnd = false;
        this.isWall = false;
        this.isVisited = false;
        this.isPath = false;
        this.g = Infinity;
        this.h = 0;
        this.f = Infinity;
        this.parent = null;
        this.updateElement();
    }

    updateElement() {
        if (!this.element) return;
        
        this.element.className = 'node';
        if (this.isStart) this.element.classList.add('start');
        else if (this.isEnd) this.element.classList.add('end');
        else if (this.isWall) this.element.classList.add('wall');
        else if (this.isPath) this.element.classList.add('path');
        else if (this.isVisited) this.element.classList.add('visited');
    }
}

// Main Application
class AStarVisualizer {
    constructor() {
        this.gridSize = 25;
        this.grid = [];
        this.startNode = null;
        this.endNode = null;
        this.isDrawing = false;
        this.isRunning = false;
        this.isDraggingStart = false;
        this.isDraggingEnd = false;
        this.speed = 50;
        this.stats = {
            nodesVisited: 0,
            pathLength: 0,
            timeElapsed: 0
        };

        this.initializeElements();
        this.initializeGrid();
        this.attachEventListeners();
    }

    initializeElements() {
        this.gridElement = document.getElementById('grid');
        this.startBtn = document.getElementById('startBtn');
        this.clearPathBtn = document.getElementById('clearPathBtn');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        this.generateMazeBtn = document.getElementById('generateMazeBtn');
        this.speedSlider = document.getElementById('speedSlider');
        this.speedValue = document.getElementById('speedValue');
        this.gridSizeSlider = document.getElementById('gridSizeSlider');
        this.gridSizeValue = document.getElementById('gridSizeValue');
        this.nodesVisitedEl = document.getElementById('nodesVisited');
        this.pathLengthEl = document.getElementById('pathLength');
        this.timeElapsedEl = document.getElementById('timeElapsed');
    }

    initializeGrid() {
        this.grid = [];
        this.gridElement.innerHTML = '';
        this.gridElement.style.gridTemplateColumns = `repeat(${this.gridSize}, 1fr)`;
        this.gridElement.style.gridTemplateRows = `repeat(${this.gridSize}, 1fr)`;

        for (let row = 0; row < this.gridSize; row++) {
            const currentRow = [];
            for (let col = 0; col < this.gridSize; col++) {
                const node = new Node(row, col);
                const nodeElement = document.createElement('div');
                nodeElement.className = 'node';
                nodeElement.dataset.row = row;
                nodeElement.dataset.col = col;
                
                node.element = nodeElement;
                currentRow.push(node);
                this.gridElement.appendChild(nodeElement);
            }
            this.grid.push(currentRow);
        }

        // Set default start and end positions
        const startRow = Math.floor(this.gridSize / 2);
        const startCol = Math.floor(this.gridSize / 4);
        const endRow = Math.floor(this.gridSize / 2);
        const endCol = Math.floor(3 * this.gridSize / 4);

        this.startNode = this.grid[startRow][startCol];
        this.startNode.isStart = true;
        this.startNode.updateElement();

        this.endNode = this.grid[endRow][endCol];
        this.endNode.isEnd = true;
        this.endNode.updateElement();

        this.resetStats();
    }

    attachEventListeners() {
        // Button listeners
        this.startBtn.addEventListener('click', () => this.startVisualization());
        this.clearPathBtn.addEventListener('click', () => this.clearPath());
        this.clearAllBtn.addEventListener('click', () => this.clearAll());
        this.generateMazeBtn.addEventListener('click', () => this.generateMaze());

        // Speed slider
        this.speedSlider.addEventListener('input', (e) => {
            this.speed = 101 - parseInt(e.target.value);
            this.speedValue.textContent = `${this.speed}ms`;
        });

        // Grid size slider
        this.gridSizeSlider.addEventListener('input', (e) => {
            this.gridSize = parseInt(e.target.value);
            this.gridSizeValue.textContent = `${this.gridSize}x${this.gridSize}`;
            this.initializeGrid();
        });

        // Grid interaction
        this.gridElement.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.gridElement.addEventListener('mouseover', (e) => this.handleMouseOver(e));
        this.gridElement.addEventListener('mouseup', () => this.handleMouseUp());
        document.addEventListener('mouseup', () => this.handleMouseUp());
    }

    handleMouseDown(e) {
        if (this.isRunning) return;
        
        const target = e.target;
        if (!target.classList.contains('node')) return;

        const row = parseInt(target.dataset.row);
        const col = parseInt(target.dataset.col);
        const node = this.grid[row][col];

        // Check if clicking on start or end node to drag them
        if (node.isStart) {
            this.isDraggingStart = true;
            return;
        }

        if (node.isEnd) {
            this.isDraggingEnd = true;
            return;
        }

        // Otherwise, draw walls
        this.isDrawing = true;
        node.isWall = !node.isWall;
        node.updateElement();
    }

    handleMouseOver(e) {
        if (this.isRunning) return;

        const target = e.target;
        if (!target.classList.contains('node')) return;

        const row = parseInt(target.dataset.row);
        const col = parseInt(target.dataset.col);
        const node = this.grid[row][col];

        // Handle dragging start node
        if (this.isDraggingStart && !node.isEnd && !node.isWall) {
            if (this.startNode) {
                this.startNode.isStart = false;
                this.startNode.updateElement();
            }
            node.isStart = true;
            this.startNode = node;
            node.updateElement();
            return;
        }

        // Handle dragging end node
        if (this.isDraggingEnd && !node.isStart && !node.isWall) {
            if (this.endNode) {
                this.endNode.isEnd = false;
                this.endNode.updateElement();
            }
            node.isEnd = true;
            this.endNode = node;
            node.updateElement();
            return;
        }

        // Handle drawing walls
        if (this.isDrawing && !node.isStart && !node.isEnd) {
            node.isWall = true;
            node.updateElement();
        }
    }

    handleMouseUp() {
        this.isDrawing = false;
        this.isDraggingStart = false;
        this.isDraggingEnd = false;
    }

    clearPath() {
        if (this.isRunning) return;

        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                this.grid[row][col].reset();
            }
        }
        this.resetStats();
    }

    clearAll() {
        if (this.isRunning) return;

        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                this.grid[row][col].resetComplete();
            }
        }
        this.startNode = null;
        this.endNode = null;
        this.resetStats();
    }

    resetStats() {
        this.stats.nodesVisited = 0;
        this.stats.pathLength = 0;
        this.stats.timeElapsed = 0;
        this.updateStatsDisplay();
    }

    updateStatsDisplay() {
        this.nodesVisitedEl.textContent = this.stats.nodesVisited;
        this.pathLengthEl.textContent = this.stats.pathLength;
        this.timeElapsedEl.textContent = `${this.stats.timeElapsed}ms`;
    }

    generateMaze() {
        if (this.isRunning) return;

        this.clearAll();

        // Randomized maze generation
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                if (Math.random() < 0.3) {
                    const node = this.grid[row][col];
                    node.isWall = true;
                    node.updateElement();
                }
            }
        }

        // Set new start and end positions
        const startRow = Math.floor(this.gridSize / 2);
        const startCol = Math.floor(this.gridSize / 4);
        const endRow = Math.floor(this.gridSize / 2);
        const endCol = Math.floor(3 * this.gridSize / 4);

        this.startNode = this.grid[startRow][startCol];
        this.startNode.isWall = false;
        this.startNode.isStart = true;
        this.startNode.updateElement();

        this.endNode = this.grid[endRow][endCol];
        this.endNode.isWall = false;
        this.endNode.isEnd = true;
        this.endNode.updateElement();
    }

    async startVisualization() {
        if (this.isRunning) return;
        if (!this.startNode || !this.endNode) {
            alert('Please set both start and end points!');
            return;
        }

        this.clearPath();
        this.isRunning = true;
        this.startBtn.disabled = true;

        const startTime = performance.now();
        const result = await this.aStarAlgorithm();
        const endTime = performance.now();

        this.stats.timeElapsed = Math.round(endTime - startTime);
        this.updateStatsDisplay();

        if (!result) {
            alert('No path found!');
        }

        this.isRunning = false;
        this.startBtn.disabled = false;
    }

    async aStarAlgorithm() {
        const openSet = [this.startNode];
        const closedSet = [];

        this.startNode.g = 0;
        this.startNode.h = this.heuristic(this.startNode, this.endNode);
        this.startNode.f = this.startNode.h;

        while (openSet.length > 0) {
            // Find node with lowest f score
            let currentNode = openSet[0];
            let currentIndex = 0;

            for (let i = 1; i < openSet.length; i++) {
                if (openSet[i].f < currentNode.f) {
                    currentNode = openSet[i];
                    currentIndex = i;
                }
            }

            // Remove current from open set
            openSet.splice(currentIndex, 1);
            closedSet.push(currentNode);

            // Mark as visited (if not start or end)
            if (!currentNode.isStart && !currentNode.isEnd) {
                currentNode.isVisited = true;
                currentNode.updateElement();
                this.stats.nodesVisited++;
                this.updateStatsDisplay();
                await this.sleep(this.speed);
            }

            // Check if we reached the end
            if (currentNode === this.endNode) {
                await this.reconstructPath(currentNode);
                return true;
            }

            // Check all neighbors
            const neighbors = this.getNeighbors(currentNode);

            for (const neighbor of neighbors) {
                if (closedSet.includes(neighbor) || neighbor.isWall) {
                    continue;
                }

                const tentativeG = currentNode.g + 1;

                if (!openSet.includes(neighbor)) {
                    openSet.push(neighbor);
                } else if (tentativeG >= neighbor.g) {
                    continue;
                }

                neighbor.parent = currentNode;
                neighbor.g = tentativeG;
                neighbor.h = this.heuristic(neighbor, this.endNode);
                neighbor.f = neighbor.g + neighbor.h;
            }
        }

        return false; // No path found
    }

    async reconstructPath(endNode) {
        const path = [];
        let current = endNode;

        while (current.parent) {
            path.unshift(current);
            current = current.parent;
        }

        this.stats.pathLength = path.length;

        for (const node of path) {
            if (!node.isEnd) {
                node.isPath = true;
                node.updateElement();
                await this.sleep(this.speed / 2);
            }
        }
    }

    getNeighbors(node) {
        const neighbors = [];
        const { row, col } = node;

        // Four directions: up, right, down, left
        const directions = [
            [-1, 0], // up
            [0, 1],  // right
            [1, 0],  // down
            [0, -1]  // left
        ];

        for (const [dRow, dCol] of directions) {
            const newRow = row + dRow;
            const newCol = col + dCol;

            if (newRow >= 0 && newRow < this.gridSize &&
                newCol >= 0 && newCol < this.gridSize) {
                neighbors.push(this.grid[newRow][newCol]);
            }
        }

        return neighbors;
    }

    heuristic(nodeA, nodeB) {
        // Manhattan distance
        return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AStarVisualizer();
});

