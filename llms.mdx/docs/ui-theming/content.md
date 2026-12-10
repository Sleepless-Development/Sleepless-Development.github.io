# UI Theming (/docs/ui-theming)



Sleepless UI resources can use one accent color across the server. Set the shared color in `server.cfg` before starting the resources:

```ini
setr sleepless:ui:primary "#31a4fc"
```

Use any six-digit RGB hex color. The leading `#` is optional. The `setr` command replicates the convar to clients.

## Override one resource [#override-one-resource]

Set a resource-specific convar to give one UI its own color:

```ini
setr sleepless:ui:primary "#31a4fc"
setr sleepless_inventory:ui:primary "#e87935"
setr sleepless_housing:ui:primary "#a78bfa"
```

The resource name must match its running name. A resource-specific value takes priority over the shared value. If the override is empty or unset, the shared color applies. If both are unset or invalid, that resource keeps its existing config or theme color.

Restart the affected resources after changing convars. Existing NUI and DUI pages read the color when they load.

## Supported interfaces [#supported-interfaces]

| Resource                 | Themed interface                                                                        |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `sleepless_interact`     | Interaction display, when `config.syncAccent` is `true`. `config.themeColor` still wins |
| `sleepless_lootbox`      | Lootbox accent                                                                          |
| `sleepless_prompts`      | Prompt HUD                                                                              |
| `sleepless_tasks`        | Tracker and guide sprite                                                                |
| `sleepless_waypoints`    | Default waypoint and timer colors                                                       |
| `sleepless_crafting`     | Crafting UI                                                                             |
| `sleepless_fishing`      | Fishing UI                                                                              |
| `sleepless_housing`      | Furniture UI and housing tablet                                                         |
| `sleepless_inventory`    | Inventory UI                                                                            |
| `sleepless_licensetests` | License test terminal                                                                   |
| `sleepless_mining`       | Mining UI                                                                               |
| `sleepless_salvaging`    | Salvaging UI                                                                            |
| `sleepless_skills`       | Skills UI, including the phone app                                                      |
| `sleepless_woodcutting`  | Woodcutting UI                                                                          |

The convar controls the primary accent. Intentional colors such as errors, loot rarity, white action icons, and explicitly supplied waypoint or timer colors keep their meaning. Resources that only display ox\_lib menus use ox\_lib's own theme settings.
