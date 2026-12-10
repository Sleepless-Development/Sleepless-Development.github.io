# Client Exports (/docs/tasks/exports/Client)



Call these with `exports.sleepless_tasks`. They change the local tracker.

Load the helper if you want `tasks.*` instead of the export on every call:

```lua
client_script '@sleepless_tasks/init.lua'
```

```lua
tasks.add({
    title = 'Collect scrap',
    objectives = {
        { id = 'scrap', label = 'Scrap', required = 5 },
    },
})
```

Mutations return `true`, or `nil` and `{ code, message }`. `add` returns the task id. `get` and `getAll` return copies. Changing a copy does not change the tracker. A missing title, or any other payload the resource cannot use, raises an error.

| Code                | Meaning                                               |
| ------------------- | ----------------------------------------------------- |
| `missing_task`      | That id is not on this client                         |
| `missing_objective` | That objective is not on the task                     |
| `missing_stage`     | That stage index or id is not on the task             |
| `remote_task`       | The server owns this task. Change it from the server. |

Focus, collapse, and untrack stay on this client, including for server tasks. An untrack survives the next server sync until the server itself changes `tracked`. A finished task ignores further progress until `setStage`.

Field tables for a task, objective, stage, and location are on the [Tasks](/docs/tasks/tasks) page.

***

## add [#add]

Create or replace a local task. Removed when the calling resource stops. Returns the id.

```lua
local id = exports.sleepless_tasks:add({
    title = 'Collect scrap',
    objectives = {
        { id = 'scrap', label = 'Scrap', required = 5 },
    },
})
```

Adding the same id again replaces that task.

***

## update [#update]

Change `title`, `description`, `tracked`, `indicator`, `autoAdvance`, or `removeOnComplete`. Pass `description = false` to clear the description.

```lua
exports.sleepless_tasks:update(id, {
    title = 'Collect more scrap',
    description = false,
})
```

***

## remove [#remove]

Remove one task.

```lua
exports.sleepless_tasks:remove(id)
```

***

## removeAll [#removeall]

Remove every task currently shown on this client. This does not clear the server copy. The next server update for that task sends it again.

```lua
exports.sleepless_tasks:removeAll()
```

***

## addProgress [#addprogress]

Add to a count. `amount` defaults to 1.

```lua
local ok, err = exports.sleepless_tasks:addProgress(id, 'scrap', 1)
if not ok then
    lib.print.error(err.message)
end
```

***

## setProgress [#setprogress]

Set the count. A value below `required` opens the objective again.

```lua
exports.sleepless_tasks:setProgress(id, 'scrap', 3)
```

***

## setMeter [#setmeter]

Set a meter from 0 to 1. When the objective has `required`, this also sets the count.

```lua
exports.sleepless_tasks:setMeter(id, 'scrap', 0.4)
```

***

## complete [#complete]

Complete an objective. Use this for a checkbox objective that has no count.

```lua
exports.sleepless_tasks:complete(id, 'travel')
```

***

## setObjective [#setobjective]

Change `label`, `text`, `optional`, `bar`, `required`, `current`, or `progress`. Pass `text = false` to clear the extra line.

```lua
exports.sleepless_tasks:setObjective(id, 'scrap', {
    label = 'Clean scrap',
    required = 8,
})
```

***

## setStage [#setstage]

Show a stage by index or id. This also reopens a finished task. Indexes start at 1.

```lua
exports.sleepless_tasks:setStage(id, 'smelt')
exports.sleepless_tasks:setStage(id, 2)
```

***

## setTracked [#settracked]

Track or untrack. `tracked` must be `true` or `false`.

```lua
exports.sleepless_tasks:setTracked(id, false)
```

***

## setFocus [#setfocus]

Focus a tracked task and expand it.

```lua
exports.sleepless_tasks:setFocus(id)
```

***

## getFocus [#getfocus]

Id of the focused task, or `nil`.

```lua
local focusId = exports.sleepless_tasks:getFocus()
```

***

## get [#get]

A copy of one task, or `nil`.

```lua
local task = exports.sleepless_tasks:get(id)
```

The copy includes `id`, `title`, `description`, `tracked`, `indicator`, `autoAdvance`, `removeOnComplete`, `persist`, `stage`, `stageId`, `stageIndex`, `finished`, `focused`, `remote`, and `stages`.

***

## getAll [#getall]

A copy of every task.

```lua
local tasks = exports.sleepless_tasks:getAll()
```

***

## hide [#hide]

Hide the panel and the guide sprite. Blips stay.

```lua
exports.sleepless_tasks:hide()
```

***

## show [#show]

Show the panel and the guide sprite.

```lua
exports.sleepless_tasks:show()
```
