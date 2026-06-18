export function studentReducer(state, action) {
  switch (action.type) {
    case "LOAD_STUDENTS":
      return action.payload;
    case "ADD_STUDENT":
      return [...state, action.payload];
    case "DELETE_STUDENT":
      return state.filter((s) => s.id !== action.payload);
    case "UPDATE_STUDENT":
      return state.map((s) =>
        s.id === action.payload.id ? action.payload : s
      );
    default:
      return state;
  }
}