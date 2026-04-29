class Graph {
    constructor(vertices) {
        this.V = vertices;
        this.adj = Array.from({ length: vertices }, () => []);
    }

    addEdge(u, v) {
        this.adj[u].push(v);
    }

    // Step 1: Fill stack with finishing order
    fillOrder(v, visited, stack) {
        visited[v] = true;

        for (let i of this.adj[v]) {
            if (!visited[i]) {
                this.fillOrder(i, visited, stack);
            }
        }

        stack.push(v);
    }

    // Reverse graph
    getTranspose() {
        let g = new Graph(this.V);

        for (let v = 0; v < this.V; v++) {
            for (let i of this.adj[v]) {
                g.addEdge(i, v);
            }
        }

        return g;
    }

    // DFS for SCC
    DFSUtil(v, visited, component) {
        visited[v] = true;
        component.push(v);

        for (let i of this.adj[v]) {
            if (!visited[i]) {
                this.DFSUtil(i, visited, component);
            }
        }
    }

    // Kosaraju Algorithm
    printSCCs() {
        let stack = [];
        let visited = new Array(this.V).fill(false);

        // Step 1
        for (let i = 0; i < this.V; i++) {
            if (!visited[i]) {
                this.fillOrder(i, visited, stack);
            }
        }

        // Step 2
        let gr = this.getTranspose();

        visited.fill(false);

        let result = [];

        // Step 3
        while (stack.length > 0) {
            let v = stack.pop();

            if (!visited[v]) {
                let component = [];
                gr.DFSUtil(v, visited, component);
                result.push(component);
            }
        }

        return result;
    }
}

// Function for webpage
function findSCC() {
    let g = new Graph(5);

    // Example Graph
    g.addEdge(0, 1); // A → B
    g.addEdge(1, 2); // B → C
    g.addEdge(2, 0); // C → A
    g.addEdge(1, 3); // B → D
    g.addEdge(3, 4); // D → E
    g.addEdge(4, 3); // E → D

    let sccs = g.printSCCs();

    let output = document.getElementById("output");
    output.innerHTML = "";

    let names = ["A", "B", "C", "D", "E"];

    sccs.forEach((comp, index) => {
        let compNames = comp.map(v => names[v]).join(", ");
        output.innerHTML += `<p><b>SCC ${index + 1}:</b> { ${compNames} }</p>`;
    });
}