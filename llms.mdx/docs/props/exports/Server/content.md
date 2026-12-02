# Server Exports (/docs/props/exports/Server)



Call these with `exports.sleepless_props`. The invoking resource owns the runtime props it registers. Stopping that resource deletes them.

Props spawn for players streaming the cell in the prop's routing bucket. The default bucket is 0. Each client creates a local object, so players in other buckets do not see it. Function callbacks are omitted from the client payload. Plain `options` and `metadata` tables are replicated.

***

## register [#register]

Create or replace one runtime prop. Returns the id.

```lua
local id = exports.sleepless_props:register({
    id = 'crate-1',
    model = 'prop_box_wood02a_pu',
    pos = vec3(0.0, 0.0, 72.0),
    rot = vec3(0.0, 0.0, 0.0),
    metadata = { durability = 10 },
    bucket = 'hotel_lobby',
})
```

Passing an `id` that this resource already registered replaces that prop. Fields you omit use their defaults. A new `pos` moves it between cells. A new `bucket` moves it to that routing bucket.

| Property       | Type                | Description                                                                                                                                                                              |
| -------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model`        | `string \| number`  | Model name or hash                                                                                                                                                                       |
| `pos`          | `vector3`           | World position. The cell is derived from this                                                                                                                                            |
| `rot`          | `vector3?`          | World rotation. Defaults to `vec3(0.0, 0.0, 0.0)`                                                                                                                                        |
| `id`           | `string?`           | Stable id. One is generated when omitted. Reuse it to replace this resource's prop                                                                                                       |
| `type`         | `string?`           | Defaults to `static`                                                                                                                                                                     |
| `isFrozen`     | `boolean?`          | Defaults to `true`                                                                                                                                                                       |
| `bucket`       | `number \| string?` | Routing bucket id, or a `sleepless_routing` name. Defaults to `0`. A number does not need `sleepless_routing`. A name requires it to be started, and the name must already be registered |
| `metadata`     | `table?`            | Replicated with the prop                                                                                                                                                                 |
| `options`      | `table?`            | Replicated option table. Functions are dropped                                                                                                                                           |
| `interactType` | `string?`           | Client export used for `options`. Defaults to `sleepless_interact`                                                                                                                       |

### Returns [#returns]

| Type      | Description                                                                                                                                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `string?` | Assigned id. Nil when `options` is not a table, `model` is not a string or number, `pos` is not a `vector3`, `bucket` is negative, not a number or known routing name, or the export is not called by a resource |

***

## update [#update]

Replace fields on a runtime prop this resource registered. A new `pos` moves the prop between cells. A new `bucket` removes it from the old routing bucket and streams it in the new one. An unknown bucket name changes nothing and returns `false`.

```lua
local updated = exports.sleepless_props:update(id, {
    pos = vec3(1.0, 0.0, 72.0),
    metadata = { durability = 9 },
})
```

`id`, `resource`, `object`, `cellId`, and `spawnToken` in the partial table are ignored. `cellId` is recalculated from `pos`. A `pos` or `rot` that is not a `vector3` keeps the current value. `bucket` accepts a number or a registered `sleepless_routing` name, and is stored as the numeric id.

### Returns [#returns-1]

| Type      | Description                                                                              |
| --------- | ---------------------------------------------------------------------------------------- |
| `boolean` | `true` when the prop belonged to the invoking resource and the partial table was applied |

***

## delete [#delete]

Delete one runtime prop by id.

```lua
local deleted = exports.sleepless_props:delete(id)
```

### Returns [#returns-2]

| Type      | Description                                            |
| --------- | ------------------------------------------------------ |
| `boolean` | `true` when the prop existed for the invoking resource |

***

## clear [#clear]

Delete every runtime prop the invoking resource registered.

```lua
exports.sleepless_props:clear()
```

***

## getProp [#getprop]

Read one runtime prop owned by the invoking resource.

```lua
local prop = exports.sleepless_props:getProp(id)
```

### Returns [#returns-3]

| Type     | Description                                                                                |
| -------- | ------------------------------------------------------------------------------------------ |
| `table?` | The stored prop, including `bucket` and `metadata`. `bucket` is the numeric routing bucket |

***

## setMetadata [#setmetadata]

Replace the `metadata` table and replicate it.

```lua
local updated = exports.sleepless_props:setMetadata(id, { durability = 8 })
```

### Returns [#returns-4]

| Type      | Description                                                                      |
| --------- | -------------------------------------------------------------------------------- |
| `boolean` | `true` when the prop belonged to the invoking resource and `metadata` is a table |
