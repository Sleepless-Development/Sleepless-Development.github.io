# Client Exports (/docs/props/exports/Client)



Call these with `exports.sleepless_props`. Client props exist on this client. They are removed when the invoking resource stops, or when `sleepless_props` stops.

***

## registerPropType [#registerproptype]

Register a prop type. Saved props and runtime props with that `type` call `onSpawn` and `onDespawn` on this client. Registering a type respawns props in the cells this client is streaming.

```lua
exports.sleepless_props:registerPropType({
    label = 'Crate',
    type = 'crate',
    filter = {
        [`prop_box_wood02a_pu`] = true,
    },
    onSpawn = function(propData)
    end,
    onDespawn = function(propData)
    end,
})
```

### PropTypeData [#proptypedata]

| Property    | Type                              | Description                                                   |
| ----------- | --------------------------------- | ------------------------------------------------------------- |
| `label`     | `string?`                         | Label shown in the editor type list. Defaults to `type`       |
| `type`      | `string`                          | Type stored on the prop                                       |
| `filter`    | `table<number\|string, boolean>?` | When set, the editor only accepts these model names or hashes |
| `onSpawn`   | `fun(propData: PropData)?`        | Called after the local object exists                          |
| `onDespawn` | `fun(propData: PropData)?`        | Called before the local object is deleted                     |

`static` is registered by default.

***

## registerRuntimeProps [#registerruntimeprops]

Spawn one prop or a list on this client. Returns the ids assigned to them.

```lua
local ids = exports.sleepless_props:registerRuntimeProps({
    {
        model = 'prop_box_wood02a_pu',
        pos = vec3(0.0, 0.0, 72.0),
        rot = vec3(0.0, 0.0, 0.0),
        interactType = 'sleepless_interact',
        options = {
            {
                label = 'Open',
                onSelect = function()
                end,
            },
        },
    },
})
```

A single prop table is accepted as well as an array.

| Property       | Type               | Description                                                     |
| -------------- | ------------------ | --------------------------------------------------------------- |
| `model`        | `string \| number` | Model name or hash                                              |
| `pos`          | `vector3`          | World position                                                  |
| `rot`          | `vector3?`         | World rotation. Defaults to `vec3(0.0, 0.0, 0.0)`               |
| `id`           | `string?`          | Id to reuse. One is generated when omitted                      |
| `type`         | `string?`          | Prop type. Defaults to `static`                                 |
| `isFrozen`     | `boolean?`         | Defaults to `true`                                              |
| `options`      | `table?`           | Options passed to `interactType`                                |
| `interactType` | `string?`          | Export resource for `options`. Defaults to `sleepless_interact` |
| `onSpawn`      | `function?`        | Called after spawn on this client                               |
| `onDespawn`    | `function?`        | Called before despawn on this client                            |

These props are not written to the database and are not sent to other players. They are not stored on a routing bucket. This client spawns them whenever it streams their cell, including after it changes bucket.
