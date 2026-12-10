# Server Exports (/docs/tasks/exports/Server)



Server exports take a target first: a player id, a list of ids, or `-1`. `-1` is everyone online at that moment. Someone who joins later does not receive that task. Add it from your own player-loaded handler if they should. Offline ids are skipped. If nobody in the target is online, the call returns `no_players`.

Each player gets an independent copy. Omit `id` and every player in that call shares one generated id (`srv-1`). Pass an id when you need to update the task later.

The arguments after the target match the [client exports](/docs/tasks/exports/Client). There is no server `hide`, `show`, or `getFocus`.

```lua
local id = exports.sleepless_tasks:add(source, {
    id = 'scrap',
    title = 'Collect scrap',
    removeOnComplete = true,
    objectives = {
        { id = 'scrap', label = 'Scrap', required = 5 },
    },
})

exports.sleepless_tasks:addProgress(source, id, 'scrap', 1)
exports.sleepless_tasks:setFocus(source, id)

local task = exports.sleepless_tasks:get(source, id)
```

`bad_target` means the target was not a player id, a list, or `-1`. The other error codes match the client.

## Who owns the task [#who-owns-the-task]

A server task uses the same id on the client. If the player already had a local task with that id, the server copy replaces it. Local progress calls then return `remote_task`.

Focus and collapse stay on the client. A player untrack stays on the client for a task that is not saved. A server change to `tracked` wins over that untrack.

Arrival on a server task is checked on the server. The player must be within `arrive` plus 3 meters. The client does not complete that objective itself.

Tasks without `persist` stay in memory until they are removed, the player disconnects, or the resource that created them stops. Restarting sleepless\_tasks clears them too.

## Saved tasks [#saved-tasks]

Set `persist = true` to keep the task for that character. Pass your own id. [oxmysql](https://github.com/communityox/oxmysql) must be started before this resource, and the player needs a character id from qbx, qb, esx, or ox\_core. The `sleepless_tasks` table is created on start. A client `add` cannot set `persist`.

```lua
exports.sleepless_tasks:add(source, {
    id = 'blacksmith',
    persist = true,
    title = 'Learn blacksmithing',
    stages = {
        {
            id = 'gather',
            objectives = {
                { id = 'iron', label = 'Iron ore', required = 10 },
            },
        },
    },
})
```

The row is restored when that character comes online and when this resource restarts. Call `add` again with the same id to refresh the title, stages, and locations. Saved progress, the current stage, and `tracked` stay. Objective ids that are still present keep their counts. New objectives start from the values in that call. Use stable string ids on stages and objectives so a later edit still matches.

`remove` deletes that row. `removeAll` deletes every saved task for that character. To start a task over, remove it and add it again.

A player untrack is saved for a persistent task. `setTracked` still changes it. `removeOnComplete` deletes the row after the hold. If the player leaves during that hold, the finished task is removed the next time they connect.

`no_character` means the target is online but has no character id yet. Missing `oxmysql`, or a persistent task with no id, raises an error.

## add [#add]

```lua
exports.sleepless_tasks:add(-1, {
    id = 'meeting',
    title = 'Come to the hall',
    objectives = {
        { id = 'arrive', label = 'Reach the hall' },
    },
})
```

## update [#update]

```lua
exports.sleepless_tasks:update(source, id, { title = 'Collect more scrap' })
```

## remove [#remove]

```lua
exports.sleepless_tasks:remove({ source, otherId }, id)
```

## removeAll [#removeall]

Removes the tasks this server is storing for that player, and tells their client to delete those ids. Tasks that exist only on the client stay.

```lua
exports.sleepless_tasks:removeAll(source)
```

## Progress [#progress]

`addProgress`, `setProgress`, `setMeter`, `complete`, and `setObjective` take the target, then the same arguments as the client.

```lua
exports.sleepless_tasks:addProgress(source, id, 'scrap', 1)
exports.sleepless_tasks:setProgress(source, id, 'scrap', 4)
exports.sleepless_tasks:setMeter(source, id, 'scrap', 0.8)
exports.sleepless_tasks:complete(source, id, 'arrive')
exports.sleepless_tasks:setObjective(source, id, 'scrap', { required = 8 })
```

## setStage [#setstage]

```lua
exports.sleepless_tasks:setStage(source, id, 2)
```

## setTracked [#settracked]

```lua
exports.sleepless_tasks:setTracked(source, id, true)
```

## setFocus [#setfocus]

```lua
exports.sleepless_tasks:setFocus(source, id)
```

## get [#get]

A copy of that player's task, or `nil` when they do not have it. `get` takes one player id, not a list or `-1`.

```lua
local task = exports.sleepless_tasks:get(source, id)
```

## getAll [#getall]

A copy of every task on that player. Takes one player id.

```lua
local tasks = exports.sleepless_tasks:getAll(source)
```
