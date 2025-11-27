# A* Search Algorithm Visualization

An interactive web-based visualization of the A* pathfinding algorithm with a beautiful, modern interface.

## Features

- **Interactive Grid**: Click and drag to draw walls/obstacles
- **Real-time Visualization**: Watch the algorithm explore nodes in real-time
- **Customizable Settings**:
  - Adjustable animation speed (1-100ms)
  - Variable grid size (10x10 to 50x50)
- **Maze Generation**: Randomly generate mazes for testing
- **Statistics Dashboard**: Track nodes visited, path length, and execution time
- **Smooth Animations**: Beautiful CSS animations for all state changes

## How to Use

1. **Open the Application**: Simply open `index.html` in any modern web browser

2. **Set Start and End Points**: 
   - The green square is the start point
   - The red square is the end point
   - **Click and drag** either point to move it to a new location

3. **Draw Walls**:
   - Click and drag on the grid to draw walls (obstacles)
   - The algorithm will navigate around these walls

4. **Adjust Settings**:
   - Use the speed slider to control animation speed
   - Use the grid size slider to change the grid dimensions

5. **Start the Search**:
   - Click "Start Search" to run the A* algorithm
   - Watch as it explores nodes (blue) and finds the shortest path (orange)

6. **Controls**:
   - **Start Search**: Begin the pathfinding visualization
   - **Clear Path**: Remove the visualization but keep walls
   - **Clear All**: Reset everything to a blank grid
   - **Generate Maze**: Create a random maze pattern

## Algorithm Details

The A* algorithm uses:
- **G Cost**: Distance from start node
- **H Cost**: Heuristic (Manhattan distance) to end node
- **F Cost**: G + H (total estimated cost)

The algorithm always explores the node with the lowest F cost, ensuring the shortest path is found efficiently.

## Technologies Used

- Pure HTML, CSS, and JavaScript (no dependencies)
- CSS Grid for layout
- CSS animations for smooth transitions
- Modern ES6+ JavaScript features

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Color Legend

- 🟢 **Green**: Start node
- 🔴 **Red**: End node
- ⬛ **Black**: Wall/Obstacle
- 🔵 **Blue**: Visited nodes (explored)
- 🟠 **Orange**: Final shortest path

Enjoy exploring the A* pathfinding algorithm!

