import {useState} from 'react'
import {TopFoods} from './data';
function Home() {
    const [index, setIndex]= useState(0);
    const {image, name, price, rating}= TopFoods[index];

const checkNumber = (number) => {
    if(number > TopFoods.length-1){
        return 0;
    }if(number < 0){
        return TopFoods.length-1
    }
    return number;
}

const nextPerson = () =>{
    setIndex((index)=>{
        let newIndex = index + 1;
        return checkNumber(newIndex);
    })
}
const prevPerson = () =>{
    setIndex((index)=>{
        let newIndex= index - 1;
        return checkNumber(newIndex);
    })
}

  return(
        <div id="home" className='scroll-mt-44 md:scroll-mt-36 lg:scroll-mt-28'>
            <header className=' flex flex-col justify-center items-center mt-24 px-6 md:px-10 lg:px-16 mb-20'>
                <div className='flex flex-col items-center md:flex-row gap-12 md:gap-20 lg:gap-28'>
                    <article className='w-80 h-60 md:w-80 lg:w-96 backdrop-blur-md bg-white/5 rounded-md'>
                        <p className='text-center font-bold italic text-lg px-3 py-5'> Food so good its irresistible. Every dish here is made to capture ur soul and your taste buds
                        </p>
                            <div className='flex justify-center items-center gap-12 mx-3 my-9'>
                                <button onClick={() => {
                                     const menuSection = document.getElementById('menu');

                                     menuSection?.scrollIntoView({ behavior: 'smooth' });
                                     }} className='px-5 py-2 rounded-full bg-amber-500 shadow-md font-medium hover:bg-amber-400 transition'>View Menu</button>
                                <button className='px-5 py-2 border font-bold border-white/30 text-white hover:text-amber-500 hover:bg-white/10 transition'>Order Now</button>
                            </div>
                        </article>
                
                        <figure className='relative aspect-square rounded-full backdrop-blur-sm bg-white/5 border border-white/10 shadow-2xl w-48 md:w-64 lg:w-72'>
                    <img src='/images/testimonials/beautiful-food.jpg' alt='gourmet-burger' className='w-full h-full rounded-full object-cover'/>
                    <figcaption className='text-center font-medium italic pt-2'>Fine Dining Experience</figcaption>
                    </figure>
                </div>
            </header>
            <main className='px-5 py-6'>
                    <h2 className='text-3xl md:text-4xl font-bold italic text-center pb-10'>Top Foods</h2>
                    <div className='backdrop-blur-md bg-white/5 py-6 rounded-lg max-w-xs mx-auto md:py-2 md:max-w-sm md:mx-auto lg:hidden'>

                        <div className='bg-white rounded-2xl shadow-xl mx-6 py-2 md:mx-8 md:my-5 md:py-4 border-2 border-amber-500'>
                          
                        <img src={image} alt={name} className='aspect-square w-28 md:w-32 rounded-full my-4 mx-auto border-2 border-gray-500 shadow-lg'/>

                         <div className='flex justify-between px-3 md:px-6'>
                        <div className='py-3 flex flex-col gap-1 '>
                    <h3 className='text-black font-bold text-lg'>{name}</h3>
                    <p className='text-slate-900 font-semibold'>Price: {price}</p>
                    <p className='text-slate-900 font-semibold'>Rating: {rating}</p>
                     </div>
                    <button className="text-black  text-3xl font-medium pt-10 hover:text-amber-500">+</button>
                   </div>
                    </div>
                    <div className='text-white flex justify-between px-4 md:px-10 pt-4 text-2xl font-bold'>
                          <button className='hover:text-amber-500' onClick={prevPerson}><i className="fa-solid fa-less-than"></i></button>
                        <button className='hover:text-amber-500' onClick={nextPerson}><i className="fa-solid fa-greater-than"></i></button>
                    </div>
                    </div>

                    <div className="hidden lg:flex justify-center gap-6">{TopFoods.map(food=>(
                        <div className='backdrop-blur-md bg-white/5 rounded-lg py-6 w-72 transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer' key={food.id}>
                            <div className='bg-white rounded-2xl shadow-xl mx-6 py-2'>  <img src={food.image} alt={food.name} className='aspect-square w-28 md:w-32 rounded-full my-4 mx-auto border-2 border-gray-500 shadow-md'/>
                              <div className='flex justify-between px-3'>
                        <div className='py-3 flex flex-col gap-1 '>
                    <h3 className='text-black font-bold text-lg'>{food.name}</h3>
                    <p className='text-slate-900 font-semibold'>Price: {food.price}</p>
                    <p className='text-slate-900 font-semibold'>Rating: {food.rating}</p>
                     </div>
                    <button className="text-black  text-3xl font-medium pt-10 hover:text-amber-500">+</button>
                   </div>
                   </div>
                        </div>
                        ))}
                        </div>
            </main> 
        </div>
    )
}
export default Home;
