"use strict";

export class Shape {
  #name;
  #colour;

  constructor(name, colour) {
    this.name = name;
    this.colour = colour;
  }

  set name(name) { this.#name = name; }
  set colour(colour) { this.#colour = colour; }

  get name() { return this.#name; }
  get colour() { return this.#colour; }

  getInfo() { return `${this.#colour} ${this.#name}`; }
}