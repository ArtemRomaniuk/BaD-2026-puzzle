export default class Graph {
  constructor(inputList = {}) {
    this.adjacencyList = {};
    for (let vertex in inputList) {
      this.adjacencyList[vertex] = [...inputList[vertex]];
    }

    this.maxLength = 0;
    this.maxPath = [];
  }

  print() {
    for (let vertex in this.adjacencyList) {
      console.log(vertex + " --> " + this.adjacencyList[vertex].join(", "));
    }
  }

  getLinks(v) {
    return this.adjacencyList[v] || [];
  }

  addVertex(v) {
    if (!this.adjacencyList[v]) {
      this.adjacencyList[v] = [];
    }
  }

  addEdge(v1, v2) {
    if (!this.adjacencyList[v1]) this.adjacencyList[v1] = [];
    if (!this.adjacencyList[v2]) this.adjacencyList[v2] = [];

    if (v1 === v2 && !this.adjacencyList[v1].includes(v2)) {
      this.adjacencyList[v1].push(v1);
    } else if (!this.adjacencyList[v1].includes(v2)) {
      this.adjacencyList[v1].push(v2);
      this.adjacencyList[v2].push(v1);
    }
  }

  removeVertex(v) {
    if (this.adjacencyList[v]) {
      delete this.adjacencyList[v];
      for (let vertex in this.adjacencyList) {
        if (this.adjacencyList[vertex].includes(v)) {
          this.adjacencyList[vertex].splice(
            this.adjacencyList[vertex].indexOf(v),
            1,
          );
        }
      }
    }
  }

  removeEdge(v1, v2) {
    if (
      this.adjacencyList[v1] &&
      this.adjacencyList[v2] &&
      this.adjacencyList[v1].includes(v2)
    ) {
      this.adjacencyList[v1].splice(this.adjacencyList[v1].indexOf(v2), 1);
      this.adjacencyList[v2].splice(this.adjacencyList[v2].indexOf(v1), 1);
    }
  }

  containsVertex(v) {
    if (this.adjacencyList[v]) return true;
    return false;
  }

  containsEdge(v1, v2) {
    if (
      this.adjacencyList[v1] &&
      this.adjacencyList[v2] &&
      this.adjacencyList[v1].includes(v2)
    )
      return true;
    return false;
  }

  #dfsPath(v, visited, path) {
    visited.add(v);
    path.push(v);

    if (path.length > this.maxLength) {
      this.maxLength = path.length;
      this.maxPath = [...path];
    }

    for (const v2 of this.adjacencyList[v]) {
      if (!visited.has(v2)) {
        this.#dfsPath(v2, visited, path);
      }
    }

    visited.delete(v);
    path.pop();
  }

  dfs() {
    for (const v in this.adjacencyList) {
      const visited = new Set();
      this.#dfsPath(v, visited, []);
    }
  }
}
