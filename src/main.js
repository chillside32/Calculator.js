import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/style.scss";

import { createCalculator } from "./components/calculator";
import { renderNumberButtons } from "./components/number-buttons";
import { renderMathButtons } from "./components/math-buttons";
import { updateDisplay } from "./utils/helpers";

createCalculator();
renderNumberButtons();
renderMathButtons();
updateDisplay();
