/// <reference types="node" />

declare global {
  namespace NodeJS {
    export interface ProcessEnv {}
  }

  interface IObject {
    [key: string]: any;
  }
}

export {};
