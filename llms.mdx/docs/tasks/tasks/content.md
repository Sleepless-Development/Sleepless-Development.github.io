# Tasks (/docs/tasks/tasks)



A task is one tracked entry. An objective is one line in that entry. A location is a world pin: a blip, an area, a guide sprite, or an arrival that completes an objective.

Use a flat task for one step. Use `stages` when the player should finish one set of objectives before the next. Do not set `stages` and top-level `objectives` or `locations` on the same task.

## Flat task [#flat-task]

```lua
exports.sleepless_tasks:add({
    id = 'scrap',
    title = 'Collect scrap',
    description = 'The yard north of the city.',
    objectives = {
        { id = 'scrap', label = 'Scrap', current = 0, required = 5 },
    },
    locations = {
        {
            coords = vec3(2390.0, 3052.0, 48.0),
            objective = 'scrap',
            label = 'Yard',
            blip = { sprite = 1, color = 3, scale = 0.85, label = 'Yard' },
            area = { radius = 40.0, color = 3, alpha = 80 },
        },
    },
})
```

`id` is optional. The client generates `task-1`, `task-2`, and so on. A server call that omits `id` generates one shared id, such as `srv-1`, for every player in that call. Pass your own id when you want to update that task later. Adding the same id again replaces the task. A saved task keeps its progress, stage, and tracked state.

### Task fields [#task-fields]

| Field              | Default   | Description                                                                                                |
| ------------------ | --------- | ---------------------------------------------------------------------------------------------------------- |
| `id`               | generated | `string` or `number`. Client ids look like `task-1`. Server ids look like `srv-1`.                         |
| `title`            | required  | Header on the card                                                                                         |
| `description`      |           | Muted line under the title                                                                                 |
| `tracked`          | `true`    | Untracked tasks leave the panel. The player can untrack from the client.                                   |
| `indicator`        | `true`    | `false` hides the guide sprite for this task                                                               |
| `autoAdvance`      | `true`    | Move to the next stage when the current one is done                                                        |
| `removeOnComplete` | `false`   | Remove the task after `config.tracker.completeHold`                                                        |
| `focus`            | `true`    | `false` does not take the guide away from the task that already has it                                     |
| `persist`          | `false`   | Server only. Saves the task for that character. See [Saved tasks](/docs/tasks/exports/Server#saved-tasks). |
| `stage`            | `1`       | Starting stage index or stage id                                                                           |
| `objectives`       |           | Flat form. Do not combine with `stages`.                                                                   |
| `locations`        |           | Flat form. Do not combine with `stages`.                                                                   |
| `stages`           |           | Ordered steps. Do not combine with top-level `objectives` or `locations`.                                  |

## Objectives [#objectives]

An objective with `required` shows a count and a bar. The bar fills as `current` reaches `required`, and the objective completes at that point. `progress` (from 0 to 1) is a bar without a count. `current` without `required` shows the number only. An objective with neither is a checkbox: call `complete`. `text` is an extra muted line. `optional = true` does not block the stage. `bar = false` hides the bar.

| Field      | Description                                                                |
| ---------- | -------------------------------------------------------------------------- |
| `id`       | Required. Used by progress calls and by `location.objective`.              |
| `label`    | Required line of text                                                      |
| `text`     | Extra muted line. `false` in a patch clears it.                            |
| `current`  | Count so far                                                               |
| `required` | Count that completes the objective and shows `current/required`            |
| `progress` | Meter from 0 to 1. With `required`, `setMeter` also sets the count.        |
| `optional` | Does not block the stage                                                   |
| `complete` | Start the objective already done                                           |
| `bar`      | `false` hides the bar. The bar is on when `required` or `progress` is set. |

## Stages [#stages]

```lua
exports.sleepless_tasks:add({
    id = 'blacksmith',
    title = 'Learn blacksmithing',
    stages = {
        {
            id = 'gather',
            label = 'Gather materials',
            objectives = {
                { id = 'iron', label = 'Iron ore', current = 0, required = 10 },
                { id = 'copper', label = 'Copper ore', current = 0, required = 10, optional = true },
            },
            locations = {
                {
                    coords = vec3(2976.96, 2828.04, 45.41),
                    objective = 'iron',
                    label = 'Iron mine',
                    blip = { sprite = 618, color = 5, label = 'Iron mine' },
                    area = { radius = 40.0, color = 5 },
                },
            },
        },
        {
            id = 'smelt',
            label = 'Smelt the ore',
            objectives = {
                { id = 'travel', label = 'Travel to the smelter' },
                { id = 'smelt', label = 'Smelt iron', current = 0, required = 5 },
            },
            locations = {
                {
                    coords = vec3(1110.06, -2008.12, 31.06),
                    objective = 'travel',
                    label = 'Smelter',
                    arrive = 4.0,
                    blip = { sprite = 436, color = 1, label = 'Smelter', route = true },
                    area = { radius = 20.0, color = 1 },
                },
            },
        },
    },
})
```

Every required objective must be complete before the stage finishes. A stage made only of optional objectives does not finish by itself. With `autoAdvance`, the tracker moves to the next stage. On the last stage, the task completes even when `autoAdvance` is false. `setStage` takes a stage index or a stage id, and it is how you reopen a finished task.

`removeOnComplete` leaves the finished task up for `config.tracker.completeHold` milliseconds, then removes it. A task that is already complete when you add it stays until you remove it.

A stage `id` is optional. String ids are easier to pass to `setStage`. An omitted id becomes the stage index.

## Locations [#locations]

| Field       | Description                                                                         |
| ----------- | ----------------------------------------------------------------------------------- |
| `coords`    | `vector3`, `vector4`, or `{ x, y, z }`                                              |
| `objective` | Objective on the same stage. Required when `arrive` is set.                         |
| `label`     | Name used for the blip when the blip has no label of its own                        |
| `blip`      | `true` uses [blip defaults](/docs/tasks/configuration). A table overrides them.     |
| `area`      | `true` uses the config area radius. A table can set `radius`, `color`, and `alpha`. |
| `radius`    | Fallback radius when `area` is `true`                                               |
| `indicator` | `false` keeps the blip and hides the guide sprite for this pin                      |
| `arrive`    | Meters. Completes the linked objective when the player is inside that distance.     |

### Blip fields [#blip-fields]

| Field        | Description                                                                      |
| ------------ | -------------------------------------------------------------------------------- |
| `sprite`     | Blip sprite                                                                      |
| `color`      | Blip color                                                                       |
| `scale`      | Blip scale                                                                       |
| `label`      | Pause-map label                                                                  |
| `shortRange` | `false` keeps the blip on the pause map                                          |
| `route`      | Draw a GPS route. Only the focused guide gets a route, and only on a point blip. |

## What the player sees [#what-the-player-sees]

The guide uses the nearest location of the first incomplete required objective, then the first incomplete optional, then a location that is not tied to an objective. Finished tasks have no guide. Blips draw for the current stage only. A location hides when its objective is complete.

A finished task ignores further progress until `setStage`.
