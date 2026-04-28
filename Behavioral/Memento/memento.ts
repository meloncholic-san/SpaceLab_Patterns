//Memento class
class EditorMemento {
  constructor(public readonly content: string) {}
}
//Originator class
class Editor {
  private content = "";

  type(text: string): void {
    this.content += text;
  }

  getContent(): string {
    return this.content;
  }

  save(): EditorMemento {
    return new EditorMemento(this.content);
  }

  restore(memento: EditorMemento): void {
    this.content = memento.content;
  }
}
// Caretaker class
class History {
  private states: EditorMemento[] = [];

  push(state: EditorMemento): void {
    this.states.push(state);
  }

  pop(): EditorMemento | undefined {
    return this.states.pop();
  }
}

// Client code
const editor = new Editor();
const history = new History();

editor.type("Hello ");
history.push(editor.save());

editor.type("World");
history.push(editor.save());

console.log(editor.getContent());

history.pop();

const prev = history.pop();

if (prev) {
  editor.restore(prev);
}

console.log(editor.getContent());

export {};

//Common memento pattern using refrence in memento class for 