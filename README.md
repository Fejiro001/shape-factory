# Shape Factory

## Description

Shape Factory is an interactive web application that allows users to generate and display different shapes with selected colors. The project focuses on object-oriented programming in JavaScript, dynamic DOM manipulation, and building reusable components using classes.

## Features

- Create shapes dynamically based on user selection
- Supports multiple shapes (e.g., circles and squares)
- Apply different colors to generated shapes
- Displays multiple shapes within a grid layout
- Uses a reusable Shape class to manage shape properties
- Interactive UI with event handling

## Key Implementation Details

#### Dynamic Shape Creation
```js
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
```

## Technologies Used

- HTML5 (structure and layout)
- CSS3 (grid, styling, shapes)
- JavaScript (ES6 classes, DOM manipulation, events)

## Concepts Demonstrated

- Object-Oriented Programming (OOP)
- Class-based design
- DOM manipulation
- Event-driven programming
- Dynamic UI rendering

## Demo

Click [here](https://fejiro001.github.io/shape-factory/) to demo
