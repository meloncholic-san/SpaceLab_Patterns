//Reciever - the object that performs the actual action when a command is executed
class Light {
  on(): void {
    console.log("Light ON");
  }

  off(): void {
    console.log("Light OFF");
  }
}
//Interface for Command
interface Command {
  execute(): void;
}
//Concrete Command for turning the light on
class LightOnCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.on();
  }
}

class LightOffCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.off();
  }
}
//Invoker that holds a command and can execute it
class RemoteControl {
  private command?: Command;

  setCommand(command: Command): void {
    this.command = command;
  }

  pressButton(): void {
    this.command?.execute();
  }
}
//Client code
const light = new Light();

const lightOn = new LightOnCommand(light);
const lightOff = new LightOffCommand(light);

const remote = new RemoteControl();

remote.setCommand(lightOn);
remote.pressButton();

remote.setCommand(lightOff);
remote.pressButton();