// third-party
import { presetPalettes } from '@ant-design/colors';

// project imports
import ThemeOption from './theme';
import { extendPaletteWithChannels } from 'utils/colorUtils';

const greyAscent = ['#fafafa', '#bfbfbf', '#434343', '#1f1f1f'];

// ==============================|| GREY COLORS BUILDER ||============================== //
function buildGrey() {
  let greyPrimary = [
    '#ffffff',
    '#fafafa',
    '#f5f5f5',
    '#f0f0f0',
    '#d9d9d9',
    '#bfbfbf',
    '#8c8c8c',
    '#595959',
    '#262626',
    '#141414',
    '#000000'
  ];
  let greyConstant = ['#fafafb', '#e6ebf1'];
  return [...greyPrimary, ...greyAscent, ...greyConstant];
}

// Tactical Industrial Palette for AMS
const tacticalPalette = {
  primary: {
    main: '#262626', // Deep Charcoal (Industrial feel)
    contrastText: '#ffffff'
  },
  secondary: {
    main: '#f97316' // Safety Orange (For alerts and batch highlights)
  },
  success: {
    main: '#22c55e' // Signal Green (In-stock / Passed Inspection)
  },
  error: {
    main: '#ef4444' // Danger Red (Expired / Out of Stock)
  },
  grey: {
    50: '#f9fafb',
    100: '#f3f4f6'
    // ... use slate/zinc grays for a more modern look
  },
  background: {
    default: '#f4f4f5', // Zinc background
    paper: '#ffffff'
  }
};

// ==============================|| DEFAULT THEME - PALETTE ||============================== //
export function buildPalette(presetColor) {
  const lightColors = { ...presetPalettes, grey: buildGrey() };
  const lightPaletteColor = ThemeOption(lightColors, presetColor);
  const commonColor = { common: { black: '#000', white: '#fff' } };
  const extendedLight = extendPaletteWithChannels(lightPaletteColor);
  const extendedCommon = extendPaletteWithChannels(commonColor);
  return {
    light: {
      mode: 'light',
      ...extendedCommon,
      ...extendedLight,
      text: {
        primary: extendedLight.grey[700],
        secondary: extendedLight.grey[500],
        disabled: extendedLight.grey[400]
      },
      action: { disabled: extendedLight.grey[300] },
      divider: extendedLight.grey[200],
      background: {
        paper: extendedLight.grey[0],
        default: extendedLight.grey.A50
      }
    }
  };
}

// Typography Tip: Use a Monospace font for Serial Numbers and Batch IDs
// in your theme.js typography section:
// fontFamily: '"Inter", "Roboto Mono", monospace'

export default tacticalPalette;
