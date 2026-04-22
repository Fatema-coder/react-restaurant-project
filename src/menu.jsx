import {useState} from 'react'
import {MenuItems} from './data.js'
function Menu() {
    const[activeCategory, setActiveCategory] = useState('All');
    const filterItems = activeCategory==='All'?MenuItems:MenuItems.filter(item => item.category === activeCategory);
    
    return(
        <div id="menu" className="scroll-mt-40 md:scroll-mt-36 lg:scroll-mt-28">
            <section className = 'w-full h-full font-bold'>
            <p className='py-2 text-center text-4xl font-bold italic'>Our Menu</p>
            <div className="flex flex-col md:flex-row md:justify-between py-10 md:px-12 md:py-8 lg:px-16">
                <div className="flex justify-center py-4 text-lg"> <button onClick={()=>setActiveCategory("All")} className='relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300'>All</button></div>

               <div className="flex flex-col items-center justify-center md:flex-row md:gap-4 lg:gap-9">
                <button onClick={()=>setActiveCategory("breakfast")} className='relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300'>Breakfast</button>
                  <button onClick={()=>setActiveCategory("lunch")} className='relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300'>Lunch</button>
                   <button onClick={()=>setActiveCategory("dinner")} className='relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300'>Dinner</button>
                    <button onClick={()=>setActiveCategory("drinks")} className='relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300'>Drinks</button>
               </div>
            </div>
              <div className='backdrop-blur-md bg-white/2 rounded-md text-black grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-9 md:p-12 lg:p-16 '>{filterItems.map(item =>  (
                <div key={item.id} className="flex flex-col justify-center items-center bg-white rounded-2xl p-2 border-2 border-amber-500">
                    <img src={item.image} alt={item.name} className ="aspect-square w-28 rounded-full border-2 border-gray-500 shadow-lg"/>
                  
                  <section className="flex flex-col sm:flex-row md:justify-between md:gap-10 md:px-3"> 
                    <div className="flex flex-col gap-1 py-2">
                    <h3 className='text-black font-bold text-lg'>{item.name}</h3>
                    <p className='text-slate-900 font-semibold'>{item.price}</p>
                    <p className='text-slate-900 font-semibold'>Rating: {item.rating}</p>
                    </div>
                <button className="text-black  text-3xl font-medium hover:text-amber-500">+</button>
                </section>
                </div> 
            ))}
            </div>
            </section>
        </div>
    )

}
export default Menu;