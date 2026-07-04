import { definePreset } from '@primeuix/themes';
import Lara from '@primeuix/themes/lara';

/**
 * Preset personnalisé basé sur Lara — palette "santé" adaptée
 * au contexte OpenClinic GA : bleu médical comme couleur primaire,
 * vert comme couleur d'accent pour les statuts positifs.
 */
export const OpenClinicPreset = definePreset(Lara, {
  semantic: {
    primary: {
      50: '{sky.50}',
      100: '{sky.100}',
      200: '{sky.200}',
      300: '{sky.300}',
      400: '{sky.400}',
      500: '#0d6caa',
      600: '#0b5d91',
      700: '#0a4d78',
      800: '#083e60',
      900: '#062e48',
      950: '#041f30'
    },
    colorScheme: {
      light: {
        primary: {
          color: '#0d6caa',
          inverseColor: '#ffffff',
          hoverColor: '#0b5d91',
          activeColor: '#0a4d78'
        },
        surface: {
          0: '#ffffff',
          50: '#f7fafc',
          100: '#eef2f6',
          200: '#dde4eb',
          300: '#c3ced9',
          400: '#9aabba',
          500: '#728799',
          600: '#566b7d',
          700: '#445566',
          800: '#2f3e4d',
          900: '#1f2a36',
          950: '#131a22'
        }
      }
    }
  }
});
