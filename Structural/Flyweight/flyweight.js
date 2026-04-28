//Treetype for shared data beetwen ALL trees
var TreeType = /** @class */ (function () {
    function TreeType(name, color, texture) {
        this.name = name;
        this.color = color;
        this.texture = texture;
    }
    TreeType.prototype.draw = function (x, y) {
        console.log("".concat(this.name, " tree at (").concat(x, ", ").concat(y, "), color: ").concat(this.color));
    };
    return TreeType;
}());
//Tree for unique or dynamic data beetwen trees
var Tree = /** @class */ (function () {
    function Tree(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
    }
    Tree.prototype.draw = function () {
        this.type.draw(this.x, this.y);
    };
    return Tree;
}());
//Factory to manage and reuse TreeType instances
var TreeFactory = /** @class */ (function () {
    function TreeFactory() {
    }
    TreeFactory.getTreeType = function (name, color, texture) {
        var key = "".concat(name, "_").concat(color, "_").concat(texture);
        if (!this.treeTypes.has(key)) {
            this.treeTypes.set(key, new TreeType(name, color, texture));
        }
        return this.treeTypes.get(key);
    };
    TreeFactory.treeTypes = new Map();
    return TreeFactory;
}());
//Forest to manage and draw trees
var Forest = /** @class */ (function () {
    function Forest() {
        this.trees = [];
    }
    Forest.prototype.plantTree = function (x, y, name, color, texture) {
        var type = TreeFactory.getTreeType(name, color, texture);
        this.trees.push(new Tree(x, y, type));
    };
    Forest.prototype.draw = function () {
        this.trees.forEach(function (tree) { return tree.draw(); });
    };
    return Forest;
}());
//Example usage
var forest = new Forest();
forest.plantTree(10, 20, "Oak", "Green", "oak.png");
forest.plantTree(30, 50, "Oak", "Green", "oak.png");
forest.plantTree(70, 90, "Pine", "DarkGreen", "pine.png");
forest.draw();
