class Config {
  private static instance: Config;

  private env: string;
  private apiUrl: string;
  private debug: boolean;

  private constructor() {
    console.log("Creating Config instance...");

    this.env = "production";
    this.apiUrl = "https://api.myapp.com";
    this.debug = false;
  }

  static getInstance(): Config {
    console.log("Requesting Config instance...");

    if (!Config.instance) {
      console.log("No instance found, creating new one");
      Config.instance = new Config();
    } else {
      console.log("Returning existing instance");
    }

    return Config.instance;
  }

  getEnv() {
    return this.env;
  }

  getApiUrl() {
    return this.apiUrl;
  }

  isDebug() {
    return this.debug;
  }

  setDebug(value: boolean) {
    console.log(`Debug mode changed: ${value}`);
    this.debug = value;
  }
}

function moduleA() {
  const config = Config.getInstance();

  console.log("Module A ENV:", config.getEnv());
  config.setDebug(true);
}

function moduleB() {
  const config = Config.getInstance();

  console.log("Module B API:", config.getApiUrl());
  console.log("Module B DEBUG:", config.isDebug());
}

moduleA();
console.log("---------------");
moduleB();

export {};