import { createTheme } from "@mui/material";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#e000a1ff",
    },
    secondary: {
      main: "#5A20CB",
    },
    black: {
      main: "#242B2E",
    },
    background: {
      main: "#050505ff",
      default: "#000000ff",
      paper: "#000000ff",
    },
    textColor: {
      main: "#ffffffff",
    },
  },
});

export default darkTheme;
