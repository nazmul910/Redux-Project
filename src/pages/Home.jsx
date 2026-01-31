import React, { useMemo, useState } from 'react'
import Navbar from '../components/Layout/Navbar'
import FeedbackList from '../components/FeedbackList'
import FeedbackModal from '../components/FeedbackModal'
import { useNavigate,useLocation } from 'react-router-dom'

import {useDispatch,useSelector} from 'react-redux'
import { addSuggestion, toggleUpvote } from '../store/features/feedbackSlice'

function Home() {

    const dispatch = useDispatch() ;
    const navigate = useNavigate();
    const location = useLocation();

    const suggestons = useSelector((state) => state.feedback.suggestions);

    console.log("suss:",suggestons);

    const [filterCategory,setFilterCategory] = useState("All");
    const [sortBy,setSortBy] = useState("Most Upvotes");

    const modelOpen = location.pathname === '/add';
    const readmapcounts = useMemo(() => ({
        planned: suggestons.filter((elm) => elm.status === "Planned").length,
        inProgress: suggestons.filter((elm) => elm.status === "In-Progress").length,
        live: suggestons.filter((elm) => elm.status === "live").length
    }),[suggestons]);


    const openAdd = () => navigate("/add");
    const closeModel = () => navigate(-1);

    const handleAdd = (payload) =>{
        dispatch(addSuggestion(payload));
        closeModel();
    }

    const handleUpvites = (id) => dispatch(toggleUpvote(id));
    const handleView = (item) =>{
        navigate(`/feedback/${item.id}`)
    }

  return (
    <div className='max-w-6xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
            <Navbar category={filterCategory}  setCategory={setFilterCategory} openRoadmap={() =>navigate("/roadmap")} openAdd={openAdd} readmapcounts={readmapcounts} />

            <div className='lg:col-span-3 space-y-6'>
                <div className='bg-gray-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
                    <div className='flex items-center gap-4 flex-wrap'>
                        <span className='text-white font-bold'>{suggestons.length}</span>
                        <div className='flex items-center gap-2'>
                            <span className='text-gray-300 text-sm'> Sort by:</span>
                            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} name="" id="" className='bg-transparent text-gray-400 font-semibold text-sm border-none outline-none cursor-pointer'>
                                <option value="Most Upvotes">Most Upvotes</option>
                                <option value="Least Upvotes">Least Upvotes</option>
                                <option value="Most Comments">Most Comments</option>
                                <option value="Least Comments">Least Commnets</option>
                            </select>
                        </div>
                    </div>
                    <button onClick={openAdd} className='bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all whitespace-normal'>
                        +Add Feedback
                    </button>
                </div>

                <FeedbackList
                    suggestions={suggestons}
                    category={filterCategory}
                    onView={handleView}
                    sortBy={sortBy}
                    onUpvote={handleUpvites}
                />

            </div>
        </div>

        <FeedbackModal isOpen={modelOpen} onClose={closeModel} onAdd={handleAdd} editFeedback={null} />
    </div>
  )
}

export default Home
