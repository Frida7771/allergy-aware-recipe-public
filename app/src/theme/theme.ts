import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
      primary: {
        main: '#FFA500', // Orange color for primary
      },
      secondary: {
        main: '#FFFFFF', // White color for secondary
      },
      background: {
        default: '#FFFFFF', // White background
        paper: '#FFFFFF',   // White paper background
      },
      text: {
        primary: '#000000', // Black text for readability
        secondary: '#FFA500', // Optional orange secondary text
      },
    },
    typography: {
      fontFamily: 'Arial, sans-serif', // Customize the font family if needed
    },
  });

export default theme;