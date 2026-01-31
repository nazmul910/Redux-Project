import { initailComments, initialSuggestions } from "../../data/initialData";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  suggestions: initialSuggestions,
  comments: initailComments,
};

const feedbackSliec = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    addSuggestion: (state, action) => {
      const payload = action.payload;
      const newSuggestions = {
        id: Date.now(),
        title: payload.title,
        description: payload.description,
        category: payload.category || "Feature",
        status: payload.status || "Planned",
        upvotes: 0,
        comments: 0,
        upvoted: false,
      };

      state.suggestions.push(newSuggestions);
    },

    updateSuggestion: (state, action) => {
      const updated = action.payload;

      state.suggestions = state.suggestions.map((item) =>
        item.id === updated.id ? { ...item, ...updated } : item,
      );
    },

    deleteSuggestion: (state, action) => {
      const id = action.payload;
      state.suggestions = state.suggestions.filter((elm) => elm.id !== id);
      delete state.comments[id];
    },

    toggleUpvote: (state, action) => {
      const id = action.payload;
      const item = state.suggestions.find((elm) => elm.id === id);
      if (!item) return;

      if (item.upvoted) {
        item.upvotes -= 1;
        item.upvoted = false;
      } else {
        item.upvotes += 1;
        item.upvoted = true;
      }
    },

    addComment: (state, action) =>{
        const {sId,comment} = action.payload;

        if(!state.comments[sId]) {
            state.comments[sId] = [];
        };
        state.comments[sId].push(comment);
        
        const item = state.suggestions.find((elm) => elm.id == sId);
        if(item){
            item.comments = (item.comments || 0 ) + 1;
        }
    },
  },
});


export const {
  addSuggestion,
  updateSuggestion,
  deleteSuggestion,
  toggleUpvote,
  addComment,
} = feedbackSliec.actions;

export default feedbackSliec.reducer;
