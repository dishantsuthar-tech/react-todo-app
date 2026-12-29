import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ToastContainer } from "react-toastify";
import Wrapper from "./Wrapper.jsx";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")).render(
  <Wrapper>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={2000}
      theme="dark"
      newestOnTop
    />
  </Wrapper>,
);
