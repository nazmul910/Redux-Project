import React from "react";
import FeedbackItems from "./FeedbackItems";

function FeedbackList({ suggestions, category, onView, onUpvote, sortBy }) {
  const filtered = suggestions.filter(
    (elm) => category === "All" || elm.category === category,
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Most Upvotes") return b.upvotes - a.upvotes;
    if (sortBy === "Least Upvotes") return b.upvotes - a.upvotes;
    if (sortBy === "Most Comments") return b.comments - a.comments;
    if (sortBy === "Least Comments") return b.comments - a.comments;
  });

 if(sortBy.length === 0){
   return(
      <div className='bg-white rounded-xl p-12 text-center'>
          <p className='text-gray-500 text-lg'>No suggestions found. Add one!</p>
      </div>
  )
 }

  return (
    <div className=" space-y-4">
     {
      sorted?.map((elm) => (
         <FeedbackItems key={elm.id} suggestions={elm} onUpvote={onUpvote} onView={onView}  />
      ))
     }
    </div>
  );
}

export default FeedbackList;
