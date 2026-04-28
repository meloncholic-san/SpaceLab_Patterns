"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Memento class
var EditorMemento = /** @class */ (function () {
    function EditorMemento(content) {
        this.content = content;
    }
    return EditorMemento;
}());
//Originator class
var Editor = /** @class */ (function () {
    function Editor() {
        this.content = "";
    }
    Editor.prototype.type = function (text) {
        this.content += text;
    };
    Editor.prototype.getContent = function () {
        return this.content;
    };
    Editor.prototype.save = function () {
        return new EditorMemento(this.content);
    };
    Editor.prototype.restore = function (memento) {
        this.content = memento.content;
    };
    return Editor;
}());
// Caretaker class
var History = /** @class */ (function () {
    function History() {
        this.states = [];
    }
    History.prototype.push = function (state) {
        this.states.push(state);
    };
    History.prototype.pop = function () {
        return this.states.pop();
    };
    return History;
}());
// Client code
var editor = new Editor();
var history = new History();
editor.type("Hello ");
history.push(editor.save());
editor.type("World");
history.push(editor.save());
console.log(editor.getContent());
history.pop();
var prev = history.pop();
if (prev) {
    editor.restore(prev);
}
console.log(editor.getContent());
//Common memento pattern using refrence in memento class for 
