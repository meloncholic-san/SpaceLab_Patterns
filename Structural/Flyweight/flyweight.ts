//Treetype for shared data beetwen ALL trees
class TreeType {
  constructor(
    public name: string,
    public color: string,
    public texture: string
  ) {}

  draw(x: number, y: number): void {
    console.log(
      `${this.name} tree at (${x}, ${y}), color: ${this.color}`
    );
  }
}
//Tree for unique or dynamic data beetwen trees
class Tree {
  constructor(
    public x: number,
    public y: number,
    public type: TreeType
  ) {}

  draw(): void {
    this.type.draw(this.x, this.y);
  }
}
//Factory to manage and reuse TreeType instances
class TreeFactory {
  private static treeTypes = new Map<string, TreeType>();

  static getTreeType(name: string,color: string,texture: string): TreeType {
    const key = `${name}_${color}_${texture}`;

    if (!this.treeTypes.has(key)) {
      this.treeTypes.set(
        key,
        new TreeType(name, color, texture)
      );
    }
    return this.treeTypes.get(key)!;
  }
}
//Forest to manage and draw trees
class Forest {
  private trees: Tree[] = [];

  plantTree(x: number,y: number,name: string,color: string,texture: string): void {
    const type = TreeFactory.getTreeType(name,color,texture);
    this.trees.push(new Tree(x, y, type));
  }

  draw(): void {
    this.trees.forEach(tree => tree.draw());
  }
}
//Example usage
const forest = new Forest();

forest.plantTree(10, 20, "Oak", "Green", "oak.png");
forest.plantTree(30, 50, "Oak", "Green", "oak.png");
forest.plantTree(70, 90, "Pine", "DarkGreen", "pine.png");

forest.draw();