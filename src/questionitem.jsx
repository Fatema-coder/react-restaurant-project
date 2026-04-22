const QuestionItem = ({id, question, answer, activeId, setActiveId})=>{

const isOpen = id === activeId;

const handleClick = () => {
    setActiveId(isOpen? null : id);
};
return(
    <article className='text-black mx-9 md:mx-26 '>
        <div className='bg-white p-2 border-2 border-amber-500 my-2'>
        <header onClick={handleClick} className='flex justify-between items-center p-2'>
            <h4 className='font-bold'>{question}</h4>
            <span className="text-lg hover:text-amber-500">{isOpen ? "▲" : "▼"}</span>
        </header>
        {isOpen && <div className='flex gap-2'><span className='text-2xl'>•</span><p className='list-disc'>{answer}</p></div>}
        </div>
    </article>
)}
export default QuestionItem;