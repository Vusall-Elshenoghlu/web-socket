import ReactDOM from "react-dom/client";
import { JssProvider } from "react-jss";
import App from "./App";

import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <JssProvider>
    <App />
  </JssProvider>
);