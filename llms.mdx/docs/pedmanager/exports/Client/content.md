# Client Exports (/docs/pedmanager/exports/Client)



## addPed [#addped]

Add a new ped to be handled by the manager. Supports target options, interact options, prompt options, animations, props, scenarios, and lifecycle callbacks.

```lua
local pedPoint = exports.sleepless_pedmanager:addPed(data)
```

### Parameters [#parameters]

| Parameter | Type        | Description                                   |
| --------- | ----------- | --------------------------------------------- |
| `data`    | `PedConfig` | A table containing the ped configuration data |

### PedConfig Properties [#pedconfig-properties]

| Property          | Type                                                                                             | Required | Description                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `model`           | `string \| number`                                                                               | Yes      | A hash or string for the ped model                                                                                                             |
| `coords`          | `vector4 \| vector4[] \| vector3 \| { x: number, y: number, z: number, w?: number } \| number[]` | Yes      | Spawn coordinates. A plain `{x, y, z}` table or a `[x, y, z, w]` array is accepted                                                             |
| `heading`         | `number`                                                                                         | No       | Facing used when a coord has no `w`                                                                                                            |
| `scenario`        | `string`                                                                                         | No       | The name of a scenario for the ped to play when spawned                                                                                        |
| `animation`       | `table`                                                                                          | No       | Animation data (see below)                                                                                                                     |
| `prop`            | `table`                                                                                          | No       | Prop attachment data (see below)                                                                                                               |
| `targetOptions`   | `table`                                                                                          | No       | An array of [ox\_target options](https://overextended.dev/ox_target)                                                                           |
| `interactOptions` | `table`                                                                                          | No       | A [sleepless\_interact Option or array of Options](/docs/interact/interact-options)                                                            |
| `promptOptions`   | `table`                                                                                          | No       | A [sleepless\_prompts entry or array of entries](/docs/prompts/prompt-options). Registered on the ped while it is spawned                      |
| `promptSettings`  | `table`                                                                                          | No       | Optional [world target settings](/docs/prompts/exports/Client#world-targets): `position`, `layout`, `separator`, `offset`, `order`, `distance` |
| `renderDistance`  | `number`                                                                                         | No       | Distance from the player at which the ped spawns                                                                                               |
| `onSpawn`         | `function(ped?: number)`                                                                         | No       | Callback called right **after** the ped is spawned                                                                                             |
| `onDespawn`       | `function(ped?: number)`                                                                         | No       | Callback called right **before** the ped is despawned                                                                                          |

### Animation Properties [#animation-properties]

| Property | Type     | Required | Description          |
| -------- | -------- | -------- | -------------------- |
| `dict`   | `string` | Yes      | Animation dictionary |
| `anim`   | `string` | Yes      | Animation name       |
| `flag`   | `number` | No       | Animation flag       |

### Prop Properties [#prop-properties]

| Property    | Type               | Required | Description                                         |
| ----------- | ------------------ | -------- | --------------------------------------------------- |
| `propModel` | `string \| number` | Yes      | Model hash or string for the prop                   |
| `bone`      | `string \| number` | Yes      | Bone name or index of the ped to attach the prop to |
| `pos`       | `vec3`             | No       | Position offset of the prop relative to the bone    |
| `rot`       | `vec3`             | No       | Rotation of the prop relative to the bone           |

### Returns [#returns]

| Type                             | Description                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `ox_lib point \| ox_lib point[]` | Returns a single `ox_lib` point if one coordinate was provided, or an array of points if multiple coordinates were provided |

<Callout type="info">
  Use either `scenario` **or** `animation`, not both. If both are provided, the scenario will be used.
</Callout>

### Example: Basic Ped with Target Options [#example-basic-ped-with-target-options]

```lua
local pedPoint = exports.sleepless_pedmanager:addPed({
    model = "a_m_m_business_01",
    coords = vec4(200.0, -900.0, 30.0, 180.0),
    scenario = "WORLD_HUMAN_CLIPBOARD",
    renderDistance = 15.0,
    targetOptions = {
        {
            icon = "fas fa-comments",
            label = "Talk",
            serverEvent = "myresource:talkToNpc",
        },
    },
})
```

### Example: Multiple Locations [#example-multiple-locations]

```lua
local pedPoints = exports.sleepless_pedmanager:addPed({
    model = "a_m_m_business_01",
    coords = {
        vec4(-1665.45, -3143.31, 13.99, 281.13),
        vec4(-1664.45, -3142.31, 13.99, 181.13),
    },
    scenario = "WORLD_HUMAN_STAND_IMPATIENT",
    renderDistance = 10.0,
})

-- pedPoints is an array of ox_lib points when multiple coords are provided
```

### Example: Animation with Prop and Interact Options [#example-animation-with-prop-and-interact-options]

```lua
local pedPoints = exports.sleepless_pedmanager:addPed({
    model = "u_m_y_zombie_01",
    coords = {
        vec4(-1665.4545, -3143.3169, 13.9914, 281.1344),
        vec4(-1664.4545, -3142.3169, 13.9914, 181.1344),
    },
    renderDistance = 8.0,
    animation = {
        dict = "amb@code_human_in_bus_passenger_idles@female@tablet@idle_a",
        anim = "idle_a",
        flag = 63,
    },
    prop = {
        propModel = "prop_cs_tablet",
        bone = 28422,
        rot = vec3(0.0, 0.0, 0.03),
        pos = vec3(0.0, 0.0, 0.03),
    },
    targetOptions = {
        {
            icon = "fas fa-money-bill-alt",
            label = "Something",
            serverEvent = "some_event",
        },
    },
    interactOptions = {
        {
            label = "Talk to Ped",
            name = "talk_to_ped",
            icon = "comments",
            distance = 2.0,
            onSelect = function(data)
                print("Talking to ped")
            end,
            canInteract = function(entity, distance, coords, name)
                return distance < 2.0
            end,
        },
        {
            label = "Trade with Ped",
            name = "trade_with_ped",
            icon = "hand-holding-dollar",
            distance = 2.0,
            cooldown = 1500,
            onSelect = function(data)
                print("Trading with ped")
            end,
        },
    },
    onSpawn = function(ped)
        GiveWeaponToPed(ped, `WEAPON_RPG`, 100, false, true)
        SetCurrentPedWeapon(ped, `WEAPON_RPG`, true)
    end,
    onDespawn = function(ped)
        -- cleanup logic here
    end,
})
```

### Example: Prompt Options [#example-prompt-options]

`promptOptions` is passed to `sleepless_prompts:addLocalEntity` when the ped spawns, and removed when it despawns. `sleepless_prompts` has to be started. Each entry needs a `label` and a `control`, `keybind`, `key`, or `icon`.

`export` runs on the resource that called `addPed`. `onSelect` wins when both are set, same as prompts.

```lua
local pedPoint = exports.sleepless_pedmanager:addPed({
    model = "a_m_m_business_01",
    coords = vec4(200.0, -900.0, 30.0, 180.0),
    scenario = "WORLD_HUMAN_CLIPBOARD",
    renderDistance = 15.0,
    promptOptions = {
        {
            name = "talk",
            label = "Talk",
            control = 38,
            distance = 2.5,
            onSelect = function(data)
                print(data.entity, data.distance)
            end,
        },
        {
            name = "trade",
            label = "Trade",
            control = 47,
            distance = 2.5,
            onSelect = function(data)
                print("Trading with ped")
            end,
        },
    },
    promptSettings = {
        position = "bottom-center",
        distance = 2.5,
    },
})
```

<Callout type="warn">
  Make sure ped models are valid and streamable. If a model fails to load, the ped will not spawn and no error may be thrown.
</Callout>
