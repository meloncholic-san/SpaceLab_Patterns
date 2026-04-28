//File item representing a file
var FileItem = /** @class */ (function () {
    function FileItem(name) {
        this.name = name;
    }
    FileItem.prototype.show = function (indent) {
        if (indent === void 0) { indent = ""; }
        console.log(indent + "📄 " + this.name);
    };
    return FileItem;
}());
//Folder item representing a folder that can contain files and other folders
var Folder = /** @class */ (function () {
    function Folder(name) {
        this.name = name;
        this.children = [];
    }
    Folder.prototype.add = function (item) {
        this.children.push(item);
    };
    Folder.prototype.show = function (indent) {
        if (indent === void 0) { indent = ""; }
        console.log(indent + "📁 " + this.name);
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            child.show(indent + "   ");
        }
    };
    return Folder;
}());
//Example usage
var root = new Folder("Root");
var docs = new Folder("Documents");
docs.add(new FileItem("resume.pdf"));
docs.add(new FileItem("notes.txt"));
var images = new Folder("Images");
images.add(new FileItem("photo.png"));
root.add(docs);
root.add(images);
root.add(new FileItem("todo.md"));
root.show();
