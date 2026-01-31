import React, { useMemo } from 'react'
import DetailsVies from '../components/DetailsVies'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { addComment, deleteSuggestion, toggleUpvote, updateSuggestion } from '../store/features/feedbackSlice';
import FeedbackModal from '../components/FeedbackModal';

function DetailPage() {

  const {id} = useParams();
  const sId = Number(id);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch= useDispatch();


  const suggestions = useSelector((state) => state.feedback.suggestions);
  const comments = useSelector((state) => state.feedback.comments);

  console.log("commss",comments)

  const feedback = useMemo(() =>{
     return suggestions.find((elm) => elm.id === sId);
  },[suggestions,sId]);


  if(!feedback){
    navigate("/");
    return null;
  }

  const isEditRoute = location.pathname.endsWith("/edit");
  const closeModal = () => navigate(-1);


  const handleUpvote = () => dispatch(toggleUpvote(feedback.id))

  const handleAddComments = (sId,comment) =>{
    dispatch(addComment({sId,comment}));
  }

  const handleUpdate = (payload) =>{
    dispatch(updateSuggestion(payload));
    closeModal();
  }

  const handleDelete= (id) =>{
    dispatch(deleteSuggestion(id));
    navigate("/");
  }

  return (
    <div className='max-w-3xl mx-auto space-y-6'>
      <DetailsVies 
        feedback={feedback}
        comments={comments[feedback.id]}
        onBack={() => navigate("/")}
        onUpvote={handleUpvote}
        onOpenEdit={() => navigate(`/feedback/${feedback.id}/edit`)}
        onAddComment={handleAddComments}
      />

      <FeedbackModal isOpen={isEditRoute}  onClose={closeModal} onUpdate={handleUpdate} onDelete={handleDelete} editFeedback={isEditRoute ? feedback : null} />
    </div>
  )
}

export default DetailPage
