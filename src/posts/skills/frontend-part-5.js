const post = {
    blocks: [
        { type: "p", text: "Old Redux tutorials show action constants, switch statements and spread operators everywhere. Redux Toolkit is the official way to write Redux now, and it removes almost all of that." },

        { type: "h2", text: "How data moves" },
        { type: "flow", caption: "One direction, and every change has a name you can see in Redux DevTools.", steps: [
            ["Component", "dispatches an action"],
            ["Middleware", "handles async work"],
            ["Reducer", "returns the next state"],
            ["Store", "one source of truth"],
            ["Selector", "picks data for the UI"],
        ] },

        { type: "h2", text: "A complete slice" },
        { type: "code", lang: "javascript", code: `import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit";

export const loadTasks = createAsyncThunk("tasks/load", async (_, { rejectWithValue }) => {
  const response = await fetch("/api/tasks");
  if (!response.ok) return rejectWithValue("Could not load tasks");
  return response.json();
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: { items: [], status: "idle", error: null },
  reducers: {
    toggled(state, action) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) task.done = !task.done; // safe: Immer makes an immutable copy
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTasks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadTasks.fulfilled, (state, action) => {
        state.status = "ready";
        state.items = action.payload;
      })
      .addCase(loadTasks.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload ?? "Unknown error";
      });
  },
});

export const { toggled } = tasksSlice.actions;
export default tasksSlice.reducer;

export const selectOpenTasks = createSelector(
  [(state) => state.tasks.items],
  (items) => items.filter((task) => !task.done),
);` },
        { type: "p", text: "The line task.done = !task.done looks like a mutation, but Immer records it and produces a new object. This is only safe inside createSlice and createReducer." },
        { type: "p", text: "createSelector remembers its last result. Without it, filter returns a new array every time and the component renders more than it needs to." },

        { type: "h2", text: "Server data: let RTK Query do it" },
        { type: "p", text: "If most of your slices are copies of API responses with loading flags, use RTK Query. You describe the endpoints and get caching, loading states and refetching as hooks." },

        { type: "h2", text: "Do you need Redux?" },
        { type: "table", head: ["Situation", "Better choice"], rows: [
            ["Server data with caching", "RTK Query or TanStack Query"],
            ["Theme or current user", "React Context"],
            ["One form or one page", "useState or useReducer"],
            ["Many screens changing shared client state", "Redux Toolkit"],
            ["You need a full history of changes", "Redux Toolkit"],
        ] },

        { type: "h2", text: "Habits that keep a store healthy" },
        { type: "ul", items: [
            ["Name actions as events", "orderSubmitted says what happened, setLoading doesn't."],
            ["Store IDs once", "keep items in a lookup by ID and lists of IDs, so an item is updated in one place."],
            ["Keep state serializable", "no promises, class instances or functions."],
            ["Don't store derived values", "use a selector."],
        ] },
    ],
};

export default post;
