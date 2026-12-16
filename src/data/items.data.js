(function (App) {
  'use strict';

  App.ITEMS = [
  {
    "id": "emerald-gimlet",
    "name": "Emerald Gimlet",
    "category": "Gin",
    "price": 16,
    "unit": "glass",
    "badge": "House classic",
    "short": "A sharp gin sour brightened with lime leaf and celery.",
    "description": "A crisp gimlet with London dry gin, lime cordial, and a few drops of green chartreuse for lift.",
    "notes": "Gin, lime cordial, green chartreuse",
    "story": "The drink that opened the bar, finished with a thin cucumber ribbon that catches the light.",
    "fields": [
      "Gin",
      "Coupe",
      "Medium",
      "Cucumber ribbon"
    ],
    "tint": "#10322b",
    "image": "assets/images/items/emerald-gimlet.png",
    "facts": [
      [
        "Base",
        "Gin"
      ],
      [
        "Glass",
        "Coupe"
      ],
      [
        "Strength",
        "Medium"
      ],
      [
        "Garnish",
        "Cucumber ribbon"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "The drink that opened the bar, finished with a thin cucumber ribbon that catches the light."
      },
      {
        "title": "Method and balance",
        "body": "Emerald Gimlet is shaped by gin and coupe. A crisp gimlet with London dry gin, lime cordial, and a few drops of green chartreuse for lift. Gin, lime cordial, green chartreuse."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: medium and cucumber ribbon. The drink that opened the bar, finished with a thin cucumber ribbon that catches the light. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "emerald gimlet gin a sharp gin sour brightened with lime leaf and celery. a crisp gimlet with london dry gin, lime cordial, and a few drops of green chartreuse for lift. gin, lime cordial, green chartreuse the drink that opened the bar, finished with a thin cucumber ribbon that catches the light. house classic glass gin coupe medium cucumber ribbon",
    "model": {
      "concept": "cocktail",
      "variant": 0,
      "color": "#4a8a62"
    }
  },
  {
    "id": "brass-old-fashioned",
    "name": "Brass Old Fashioned",
    "category": "Whiskey",
    "price": 17,
    "unit": "glass",
    "badge": "Barrel aged",
    "short": "A warm old fashioned made with a house blend of rye and corn.",
    "description": "Rye and high-corn bourbon stirred with demerara syrup and two kinds of bitters, served over one clear rock.",
    "notes": "Rye, bourbon, demerara, bitters",
    "story": "We keep a small cask of the blend behind the bar and stir it to order with a big rock.",
    "fields": [
      "Whiskey",
      "Rocks",
      "Strong",
      "Orange twist"
    ],
    "tint": "#2e2114",
    "image": "assets/images/items/brass-old-fashioned.png",
    "facts": [
      [
        "Base",
        "Whiskey"
      ],
      [
        "Glass",
        "Rocks"
      ],
      [
        "Strength",
        "Strong"
      ],
      [
        "Garnish",
        "Orange twist"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "We keep a small cask of the blend behind the bar and stir it to order with a big rock."
      },
      {
        "title": "Method and balance",
        "body": "Brass Old Fashioned is shaped by whiskey and rocks. Rye and high-corn bourbon stirred with demerara syrup and two kinds of bitters, served over one clear rock. Rye, bourbon, demerara, bitters."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: strong and orange twist. We keep a small cask of the blend behind the bar and stir it to order with a big rock. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "brass old fashioned whiskey a warm old fashioned made with a house blend of rye and corn. rye and high-corn bourbon stirred with demerara syrup and two kinds of bitters, served over one clear rock. rye, bourbon, demerara, bitters we keep a small cask of the blend behind the bar and stir it to order with a big rock. barrel aged glass whiskey rocks strong orange twist",
    "model": {
      "concept": "cocktail",
      "variant": 1,
      "color": "#a85a2a"
    }
  },
  {
    "id": "velvet-sour",
    "name": "Velvet Sour",
    "category": "Whiskey",
    "price": 15,
    "unit": "glass",
    "badge": "Soft texture",
    "short": "A silky whiskey sour with a red wine float.",
    "description": "Bourbon, lemon, and a little egg white under a dry red wine float for a soft, fruity finish.",
    "notes": "Bourbon, lemon, egg white, red wine",
    "story": "The wine float is poured over the back of a spoon so it stays as a thin cap on top.",
    "fields": [
      "Whiskey",
      "Coupe",
      "Medium",
      "Red wine cap"
    ],
    "tint": "#331b21",
    "image": "assets/images/items/velvet-sour.png",
    "facts": [
      [
        "Base",
        "Whiskey"
      ],
      [
        "Glass",
        "Coupe"
      ],
      [
        "Strength",
        "Medium"
      ],
      [
        "Garnish",
        "Red wine cap"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "The wine float is poured over the back of a spoon so it stays as a thin cap on top."
      },
      {
        "title": "Method and balance",
        "body": "Velvet Sour is shaped by whiskey and coupe. Bourbon, lemon, and a little egg white under a dry red wine float for a soft, fruity finish. Bourbon, lemon, egg white, red wine."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: medium and red wine cap. The wine float is poured over the back of a spoon so it stays as a thin cap on top. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "velvet sour whiskey a silky whiskey sour with a red wine float. bourbon, lemon, and a little egg white under a dry red wine float for a soft, fruity finish. bourbon, lemon, egg white, red wine the wine float is poured over the back of a spoon so it stays as a thin cap on top. soft texture glass whiskey coupe medium red wine cap",
    "model": {
      "concept": "cocktail",
      "variant": 2,
      "color": "#c9a24a"
    }
  },
  {
    "id": "greenhouse-collins",
    "name": "Greenhouse Collins",
    "category": "Vodka",
    "price": 14,
    "unit": "glass",
    "badge": "Long and bright",
    "short": "A tall sparkling cocktail with cucumber, dill, and lemon.",
    "description": "A fresh long drink with vodka, cucumber water, dill syrup, lemon, and soda.",
    "notes": "Vodka, cucumber, dill, soda",
    "story": "Everything green is pressed in the kitchen each afternoon and kept cold in the well.",
    "fields": [
      "Vodka",
      "Highball",
      "Light",
      "Dill sprig"
    ],
    "tint": "#1d3426",
    "image": "assets/images/items/greenhouse-collins.png",
    "facts": [
      [
        "Base",
        "Vodka"
      ],
      [
        "Glass",
        "Highball"
      ],
      [
        "Strength",
        "Light"
      ],
      [
        "Garnish",
        "Dill sprig"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "Everything green is pressed in the kitchen each afternoon and kept cold in the well."
      },
      {
        "title": "Method and balance",
        "body": "Greenhouse Collins is shaped by vodka and highball. A fresh long drink with vodka, cucumber water, dill syrup, lemon, and soda. Vodka, cucumber, dill, soda."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: light and dill sprig. Everything green is pressed in the kitchen each afternoon and kept cold in the well. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "greenhouse collins vodka a tall sparkling cocktail with cucumber, dill, and lemon. a fresh long drink with vodka, cucumber water, dill syrup, lemon, and soda. vodka, cucumber, dill, soda everything green is pressed in the kitchen each afternoon and kept cold in the well. long and bright glass vodka highball light dill sprig",
    "model": {
      "concept": "cocktail",
      "variant": 3,
      "color": "#6a9a8a"
    }
  },
  {
    "id": "paloma-del-sur",
    "name": "Paloma del Sur",
    "category": "Tequila",
    "price": 15,
    "unit": "glass",
    "badge": "House favorite",
    "short": "A bright grapefruit paloma with a salt edge.",
    "description": "Blanco tequila, fresh grapefruit, lime, and soda over ice with a chilli salt rim.",
    "notes": "Tequila, grapefruit, lime, chilli salt",
    "story": "We press pink grapefruit each evening and use a light hand with the agave.",
    "fields": [
      "Tequila",
      "Highball",
      "Light",
      "Chilli salt rim"
    ],
    "tint": "#3b2a18",
    "image": "assets/images/items/paloma-del-sur.png",
    "facts": [
      [
        "Base",
        "Tequila"
      ],
      [
        "Glass",
        "Highball"
      ],
      [
        "Strength",
        "Light"
      ],
      [
        "Garnish",
        "Chilli salt rim"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "We press pink grapefruit each evening and use a light hand with the agave."
      },
      {
        "title": "Method and balance",
        "body": "Paloma del Sur is shaped by tequila and highball. Blanco tequila, fresh grapefruit, lime, and soda over ice with a chilli salt rim. Tequila, grapefruit, lime, chilli salt."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: light and chilli salt rim. We press pink grapefruit each evening and use a light hand with the agave. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "paloma del sur tequila a bright grapefruit paloma with a salt edge. blanco tequila, fresh grapefruit, lime, and soda over ice with a chilli salt rim. tequila, grapefruit, lime, chilli salt we press pink grapefruit each evening and use a light hand with the agave. house favorite glass tequila highball light chilli salt rim",
    "model": {
      "concept": "cocktail",
      "variant": 4,
      "color": "#c94f5a"
    }
  },
  {
    "id": "smoked-maple-rum",
    "name": "Smoked Maple Rum",
    "category": "Rum",
    "price": 16,
    "unit": "glass",
    "badge": "Winter menu",
    "short": "A dark rum cocktail with maple and smoked cinnamon.",
    "description": "Aged rum, maple syrup, and cinnamon smoke poured at the table over a single large cube.",
    "notes": "Aged rum, maple, cinnamon smoke",
    "story": "The glass is smoked under a small cloche and opened at the bar so the aroma arrives first.",
    "fields": [
      "Rum",
      "Rocks",
      "Strong",
      "Cinnamon smoke"
    ],
    "tint": "#2a1c12",
    "image": "assets/images/items/smoked-maple-rum.png",
    "facts": [
      [
        "Base",
        "Rum"
      ],
      [
        "Glass",
        "Rocks"
      ],
      [
        "Strength",
        "Strong"
      ],
      [
        "Garnish",
        "Cinnamon smoke"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "The glass is smoked under a small cloche and opened at the bar so the aroma arrives first."
      },
      {
        "title": "Method and balance",
        "body": "Smoked Maple Rum is shaped by rum and rocks. Aged rum, maple syrup, and cinnamon smoke poured at the table over a single large cube. Aged rum, maple, cinnamon smoke."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: strong and cinnamon smoke. The glass is smoked under a small cloche and opened at the bar so the aroma arrives first. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "smoked maple rum rum a dark rum cocktail with maple and smoked cinnamon. aged rum, maple syrup, and cinnamon smoke poured at the table over a single large cube. aged rum, maple, cinnamon smoke the glass is smoked under a small cloche and opened at the bar so the aroma arrives first. winter menu glass rum rocks strong cinnamon smoke",
    "model": {
      "concept": "cocktail",
      "variant": 5,
      "color": "#7a5a2a"
    }
  },
  {
    "id": "rose-gin-fizz",
    "name": "Rose Gin Fizz",
    "category": "Gin",
    "price": 15,
    "unit": "glass",
    "badge": "Floral",
    "short": "A soft gin fizz with rosewater and raspberry.",
    "description": "Gin, lemon, raspberry syrup, and a gentle measure of rosewater topped with soda.",
    "notes": "Gin, lemon, raspberry, rosewater",
    "story": "A cocktail for late spring, kept delicate so the rose sits behind the fruit.",
    "fields": [
      "Gin",
      "Highball",
      "Light",
      "Raspberry"
    ],
    "tint": "#351a27",
    "image": "assets/images/items/rose-gin-fizz.png",
    "facts": [
      [
        "Base",
        "Gin"
      ],
      [
        "Glass",
        "Highball"
      ],
      [
        "Strength",
        "Light"
      ],
      [
        "Garnish",
        "Raspberry"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "A cocktail for late spring, kept delicate so the rose sits behind the fruit."
      },
      {
        "title": "Method and balance",
        "body": "Rose Gin Fizz is shaped by gin and highball. Gin, lemon, raspberry syrup, and a gentle measure of rosewater topped with soda. Gin, lemon, raspberry, rosewater."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: light and raspberry. A cocktail for late spring, kept delicate so the rose sits behind the fruit. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "rose gin fizz gin a soft gin fizz with rosewater and raspberry. gin, lemon, raspberry syrup, and a gentle measure of rosewater topped with soda. gin, lemon, raspberry, rosewater a cocktail for late spring, kept delicate so the rose sits behind the fruit. floral glass gin highball light raspberry",
    "model": {
      "concept": "cocktail",
      "variant": 6,
      "color": "#6a3a5a"
    }
  },
  {
    "id": "non-alcoholic-sorrel",
    "name": "Sorrel Spritz",
    "category": "Zero proof",
    "price": 10,
    "unit": "glass",
    "badge": "Zero proof",
    "short": "A tart hibiscus and sorrel spritz with grapefruit and soda.",
    "description": "A bright zero-proof drink built from hibiscus, fresh sorrel, grapefruit, and soda.",
    "notes": "Hibiscus, sorrel, grapefruit, soda",
    "story": "We make the spritz with the same care as the cocktails: bitters, cordial, and a proper glass.",
    "fields": [
      "Zero proof",
      "Wine glass",
      "Zero proof",
      "Sorrel leaf"
    ],
    "tint": "#331b2a",
    "image": "assets/images/items/non-alcoholic-sorrel.png",
    "facts": [
      [
        "Base",
        "Zero proof"
      ],
      [
        "Glass",
        "Wine glass"
      ],
      [
        "Strength",
        "Zero proof"
      ],
      [
        "Garnish",
        "Sorrel leaf"
      ]
    ],
    "sections": [
      {
        "title": "The idea",
        "body": "We make the spritz with the same care as the cocktails: bitters, cordial, and a proper glass."
      },
      {
        "title": "Method and balance",
        "body": "Sorrel Spritz is shaped by zero proof and wine glass. A bright zero-proof drink built from hibiscus, fresh sorrel, grapefruit, and soda. Hibiscus, sorrel, grapefruit, soda."
      },
      {
        "title": "How to serve it",
        "body": "Worth knowing: zero proof and sorrel leaf. We make the spritz with the same care as the cocktails: bitters, cordial, and a proper glass. Ask the team for a personal recommendation if you are choosing between options."
      }
    ],
    "searchText": "sorrel spritz zero proof a tart hibiscus and sorrel spritz with grapefruit and soda. a bright zero-proof drink built from hibiscus, fresh sorrel, grapefruit, and soda. hibiscus, sorrel, grapefruit, soda we make the spritz with the same care as the cocktails: bitters, cordial, and a proper glass. zero proof glass zero proof wine glass zero proof sorrel leaf",
    "model": {
      "concept": "cocktail",
      "variant": 7,
      "color": "#8a2f4a"
    }
  }
];
})(window.GildedHourApp = window.GildedHourApp || {});
