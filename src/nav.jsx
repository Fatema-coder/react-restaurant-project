import react from "react";
import {useState, useEffect} from "react";
 function Nav () {
  const [scrolled,setScrolled] = useState(false);
  const [hamMenu, setHamMenu]= useState(false);

  useEffect(()=>{
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => 
      window.removeEventListener('scroll', handleScroll)
  },[])

  const toggleHamMenu =()=>{
    setHamMenu(!hamMenu);
  }
    return(
        <nav className={`sticky top-0 z-20 w-full flex justify-between px-10 transition-all duration-300 ${scrolled ? 'py-2 bg-black/60': 'py-5 bg-white/5'} backdrop-blur-md`}>
         <a href="#home"><img src='/images/logo.png' alt="logo" className="w-16 h-12"/></a>
          <div>
         {!hamMenu && (
           <div className="sm:hidden text-xl" onClick={toggleHamMenu}>
          <i className="fa-solid fa-list"></i>
         </div>
         )}

         {hamMenu && (
          <div className="sm:hidden text-xl" onClick={toggleHamMenu}>
            <i className="fa-solid fa-xmark text-white pl-10"></i>
          </div>

         )}

    <ul className={`${hamMenu? 'block' : 'hidden'} sm:flex gap-12 pt-2`}>
      <li className='cursor-pointer font-semibold hover:text-amber-400 transition'><a href="#home">Home</a></li>
      <li className='cursor-pointer font-semibold hover:text-amber-400 transition'><a href="#menu">Menu</a></li>
      <li className='cursor-pointer font-semibold hover:text-amber-400 transition'><a href="#faqs">FAQ</a></li>
    </ul> 
    </div>
  </nav>
    )
 }
 export default Nav;