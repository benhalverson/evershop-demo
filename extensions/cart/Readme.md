# Shopping Cart Extension

This extension provides shopping cart functionality for your EverShop store.

## Features

- Cart list view displaying all items in the cart
- Cart item details view showing individual item information
- GraphQL API for fetching cart data

## Enable/Disable the extension

To enable the extension, modify the configuration file `config/default.json` and add the cart extension:

```json
{
  "system": {
    "extensions": [
      {
        "name": "cart",
        "resolve": "extensions/cart",
        "enabled": true
      }
    ]
  }
}
```

> **Warning**
> Enable/disable the extension requires running the command `npm run build` again.

## Routes

- `/cart` - Shopping cart list view
- `/cart/:id` - Shopping cart item details view
