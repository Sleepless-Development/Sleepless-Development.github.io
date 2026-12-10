# Events (/docs/tasks/events)



These are local client events. Listen with `AddEventHandler`. The task argument is a copy. Changing it does not change the tracker.

```lua
AddEventHandler('sleepless_tasks:client:completed', function(task)
    if task.id ~= 'scrap' then return end
end)
```

| Event                                  | Arguments         | When                                                                               |
| -------------------------------------- | ----------------- | ---------------------------------------------------------------------------------- |
| `sleepless_tasks:client:added`         | task              | A task was created or replaced                                                     |
| `sleepless_tasks:client:updated`       | task              | A patch changed the task                                                           |
| `sleepless_tasks:client:progressed`    | task, objectiveId | An objective count, meter, or completion changed                                   |
| `sleepless_tasks:client:stageAdvanced` | task, stageIndex  | `autoAdvance` moved the task to the next stage                                     |
| `sleepless_tasks:client:stageFinished` | task, stageIndex  | The stage is done and `autoAdvance` is false, so the task is waiting on `setStage` |
| `sleepless_tasks:client:completed`     | task              | The last stage is done                                                             |
| `sleepless_tasks:client:removed`       | id                | The task left the tracker                                                          |
| `sleepless_tasks:client:focused`       | task              | That task became the focused guide                                                 |

There are no server events. Read a player's task from the [server exports](/docs/tasks/exports/Server) when the server needs the current copy.
