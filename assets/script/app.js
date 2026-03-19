"use strict";
import { Shape } from "./Shape.js";
import { getElement, select, listen } from "./util.js";

const factoryContainer = select(".factory-container");
const createBtn = select(".create-btn");
const instructions = select(".instructions");
const shapeSelector = getElement("shape-select");
const colourSelector = getElement("colour-select");

const shapesArray = [];
const colours = { Blue: "#09f", Green: "#9f0", Orange: "#f90", Pink: "#f09", Purple: "#90f" };

function createDivChild(shapeObject) {
  const newChild = document.createElement("div");
  let childShape = shapeObject.name.toLowerCase();
  let childColor = colours[shapeObject.colour];

  newChild.classList.add(childShape, `item-${shapesArray.length}`);

  newChild.style.backgroundColor = childColor;
  factoryContainer.appendChild(newChild);
}

function createShape() {
  let shapeValue = shapeSelector.value;
  let colourValue = colourSelector.value;

  if (shapeValue && colourValue) {
    if (shapesArray.length < 20) {
      let newShape = new Shape(shapeValue, colourValue);
      shapesArray.push(newShape);
      createDivChild(newShape);
    }
  } else if (shapeValue === "" || colourValue === "") {
    instructions.textContent = "Please select a shape and colour";
  }
}

function checkFactorySize() {
  if (shapesArray.length === 20) {
    instructions.textContent = "Storage is full!";
    createBtn.value = "Clear";
    createBtn.classList.add("clear");
  }
}

function clearShapeFactory() {
  createBtn.value = "Create";
  createBtn.classList.remove("clear");

  shapesArray.length = 0;
  factoryContainer.textContent = "";
  instructions.textContent = "Select a shape and colour to start";

  shapeSelector.value = "";
  colourSelector.value = "";
}

listen("click", createBtn, () => {
  if (createBtn.classList.contains("clear")) {
    clearShapeFactory();
  } else {
    checkFactorySize();
    createShape();
  }
});

listen("click", factoryContainer, (e) => {
  let clickedChildIndex = Array.from(factoryContainer.children).indexOf(e.target);

  if (clickedChildIndex >= 0) {
    let clickedChildObject = shapesArray[clickedChildIndex];
    instructions.textContent = `Unit ${clickedChildIndex + 1}: ${clickedChildObject.getInfo()}`;
  }
});
