# Configuration (/docs/props/configuration)



Shared settings live in `config.lua` at the resource root. The file returns the table.

```lua
local config = {
    versionCheck = true,
    debug = false,
    adminAce = 'group.admin',
    command = 'newprop',
    lodDistance = 150,
}

return config
```

| Option         | Type      | Default       | Description                                     |
| -------------- | --------- | ------------- | ----------------------------------------------- |
| `versionCheck` | `boolean` | `true`        | Check GitHub for a newer release on start       |
| `debug`        | `boolean` | `false`       | Print a server line when an admin places a prop |
| `adminAce`     | `string`  | `group.admin` | Principal that receives the editor command      |
| `command`      | `string`  | `newprop`     | Chat command that starts placement              |
| `lodDistance`  | `number`  | `150`         | Lod distance applied to spawned props           |

`debug` only enables that log line. There is no test command. The editor command stays available and follows `adminAce`.

`/newprop` is restricted to the `adminAce` principal. Place, move, and delete require the command permission ox\_lib grants that principal, and the server console cannot run the command. Move and delete are ox\_target options on saved props. Those options are added for players who pass the check when the resource starts.

Saved props are written to `placed_props`. The table is created on start. Existing tables gain a `bucket` column, and rows that predate it stay in bucket 0. `/newprop` stores the placer's current routing bucket. Moving a saved prop does not change that bucket, and the prop stays visible only while you are in it. The creator column stores a character id from the running framework. With no character id, it stores `license2`, then `license`, then a `player:` id for that server id.
