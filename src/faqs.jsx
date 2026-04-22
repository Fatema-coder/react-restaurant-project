import {useState} from 'react'
import {FAQs} from './data.js'
import QuestionItem from './questionitem.jsx'

function FAQSection () {
    const [activeId, setActiveId] = useState(null);
    return (
        <section id='faqs' className='py-10 scroll-mt-44 md:scroll-mt-36 lg:scroll-mt-28'>
            <div className='max-w-6xl mx-auto  backdrop-blur-sm bg-white/10 px-4 grid md:grid-cols-2 gap-12 items-start border-2 border-white pb-6 lg:pt-6 lg:pb-10'>
            <div>
            <h1 className='text-5xl font-bold  text-center py-16 italic hover:text-amber-500'>Frequently Asked Questions</h1> </div>
            <div>{FAQs.map((item)=>(
            <QuestionItem key={item.id} {...item} activeId={activeId} setActiveId={setActiveId} />
           
        ))} </div></div></section>
    )
}
export default FAQSection;