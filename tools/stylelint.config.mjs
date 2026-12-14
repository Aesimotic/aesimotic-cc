// Enforces the design-token rules. Raw values are only allowed in ixtokens.css.

const keywords = [
  "0",
  "auto",
  "inherit",
  "initial",
  "unset",
  "revert",
  "none",
  "transparent",
  "currentcolor",
];

export default {
  extends: ["stylelint-config-standard"],
  plugins: ["stylelint-declaration-strict-value"],
  rules: {
    "declaration-no-important": true,

    // No raw colours anywhere, including inside shorthands like "border" and "background".
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": [
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "hwb",
      "lab",
      "lch",
      "oklab",
      "oklch",
      "color",
    ],

    // These properties must use a var(--token) or one of the keywords above.
    "scale-unlimited/declaration-strict-value": [
      [
        "/color$/",
        "fill",
        "stroke",
        "font-family",
        "font-size",
        "font-weight",
        "border-radius",
        "box-shadow",
        "/^margin/",
        "/^padding/",
        "/gap$/",
      ],
      { ignoreValues: keywords, ignoreFunctions: false },
    ],

    // Mobile-first: base styles are for small screens, then widen with (width >= ...).
    "media-feature-name-disallowed-list": ["max-width", "max-device-width"],
  },
  overrides: [
    {
      // The one file where raw values are defined.
      files: ["**/ixtokens.css"],
      rules: {
        "color-no-hex": null,
        "function-disallowed-list": null,
      },
    },
  ],
};
