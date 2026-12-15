import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["scripts/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: {
        ...globals.browser
      }
    },
    rules: {
      "no-unused-vars": ["warn", { varsIgnorePattern: "^(FLAVORS|flavorKeys|currentIndex|isAnimating|switchFlavor|renderIngredients|selectFromModal|updateQty)$" }],
      "no-redeclare": "error",
      "no-undef": "error"
    }
  },
  {
    files: ["scripts/index.js"],
    languageOptions: {
      globals: {
        renderIngredients: "readonly"
      }
    }
  },
  {
    files: ["scripts/parallax-fruit.js"],
    languageOptions: {
      globals: {
        isAnimating: "readonly"
      }
    }
  },
  {
    files: ["scripts/modals-cart.js"],
    languageOptions: {
      globals: {
        FLAVORS: "readonly",
        flavorKeys: "readonly",
        currentIndex: "readonly",
        switchFlavor: "readonly"
      }
    }
  }
];