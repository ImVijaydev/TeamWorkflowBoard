# Team Workflow Board

A minimal Jira/Trello-style task board built with React, TypeScript, and Vite.

## Running the project

```bash
npm install
npm run dev      # dev server → http://localhost:5173
npm test         # run test suite
npm run build    # production build
```

## Project structure

```
src/
  types/          shared TypeScript interfaces (Task, Status, Priority, FilterState)
  utils/
    storage.ts    versioned localStorage read/write + migration logic
    filters.ts    URL ↔ FilterState serialisation helpers
  hooks/
    useTasks.ts   task CRUD state (create, update, delete, move)
    useFilters.ts filter/sort state, URL-synced via replaceState
    useTaskForm.ts form field state, validation, dirty tracking
    useToast.ts   ephemeral notification queue
  components/ui/  reusable component library
    Button        variants: primary / secondary / destructive / ghost; sizes: sm / md / lg
    TextInput     labelled input with inline error
    TextArea      labelled textarea with inline error
    Select        native select with custom arrow
    Tag           pill tag with optional remove button; PriorityBadge
    Modal         focus-trapped, keyboard-dismissible dialog
    Toast         auto-dismissing notification; ToastContainer
  features/
    board/        Board (DragDropContext wrapper), BoardColumn (Droppable),
                  TaskCard (Draggable), TaskModal (create/edit/delete)
    tasks/        TaskForm (form fields, tag input, dirty-check on cancel)
    filters/      FilterBar (search, status chips, priority chips, sort)
  test/
    app.test.tsx  integration tests: create, edit, filter, search-clear
    storage.test.ts unit tests: empty load, normal load, v1→v2 migration
```

## Key decisions

**No global state library.** `useTasks` owns all task data and passes handlers down. The scope is small enough that prop drilling to two levels is fine. If the board grew to 10+ features I'd reach for Zustand.

**CSS Modules.** Co-located with each component, zero runtime cost, no class name collisions, works fine with Vite out of the box.

**`@hello-pangea/dnd` for drag-and-drop.** Actively maintained fork of `react-beautiful-dnd`. The alternative was building pointer-event drag from scratch which wasn't worth it for an interview task.

**URL-synced filters.** `useFilters` serialises the current filter state into the URL query string on every change using `window.history.replaceState`. Refreshing or sharing a link restores the exact filter view. Filters are parsed back on mount.

## Storage versioning and migration

Tasks are stored under the key `twb_tasks` as JSON:

```json
{ "schemaVersion": 2, "tasks": [...] }
```

On load, if `schemaVersion` is missing or less than 2 the data is treated as v1 (which had no `tags` field). The migration fills `tags: []` on every task and re-saves. A toast is shown once to the user.

Adding another migration in future means: bump `SCHEMA_VERSION`, add a branch to `migrate()`.

## Refactor note

Originally `TaskModal` accepted `task | undefined` as a single optional prop and used a boolean `isOpen`. After writing the tests I realised the discriminated union (`mode: 'create' | 'edit'`) was cleaner because TypeScript then enforces that `onDelete` is only passed in edit mode — no runtime checks needed.

## Performance

I checked for unnecessary re-renders in React DevTools. `useTasks` exposes stable callback references via `useCallback`, so child components that receive those callbacks do not re-render when unrelated state changes. The main remaining re-render source is that the entire `Board` re-renders on every task update — acceptable at this scale, and fixable with `React.memo` on `BoardColumn` if needed.

## Known trade-offs

- Drag-and-drop is mocked in tests because jsdom does not implement the Pointer Events API that `@hello-pangea/dnd` requires.
- No pagination — all tasks render at once. Fine up to a few hundred tasks.
- No optimistic UI on move — state updates synchronously before any persistence, which is instant with localStorage.
