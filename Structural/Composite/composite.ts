//Interface for the file system items (files and folders)
interface FileSystemItem {
  show(indent?: string): void;
}
//File item representing a file
class FileItem implements FileSystemItem {
  constructor(private name: string) {}

  show(indent: string = ""): void {
    console.log(indent + "📄 " + this.name);
  }
}
//Folder item representing a folder that can contain files and other folders
class Folder implements FileSystemItem {
  private children: FileSystemItem[] = [];

  constructor(private name: string) {}

  add(item: FileSystemItem): void {
    this.children.push(item);
  }

  show(indent: string = ""): void {
    console.log(indent + "📁 " + this.name);

    for (const child of this.children) {
      child.show(indent + "   ");
    }
  }
}
//Example usage
const root = new Folder("Root");

const docs = new Folder("Documents");
docs.add(new FileItem("resume.pdf"));
docs.add(new FileItem("notes.txt"));

const images = new Folder("Images");
images.add(new FileItem("photo.png"));

root.add(docs);
root.add(images);
root.add(new FileItem("todo.md"));

root.show();