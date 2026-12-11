import whispyr from '../../assets/whispyr.jpg'
import socialscout from '../../assets/socialScout.jpeg'
import ss from '../../assets/Screenshot 2022-09-30 at 10.49 3.png'
import icon from '../../assets/icon-park-solid_click.png'
//import shadow from "../../assets/Gradient.png"
import { motion } from "motion/react"

const Project = () => {
  return (
    <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className='md:px-[2%]'
    >
        <h2 className='project-title md:hidden text-purple-500 text-[2.1rem]'>Featured Project</h2>
        <div className='project-card md:flex md:relative'>
            <div className='md:w-1/2 '>
                <h4 className='text-purple-500 text-xl'>Featured Project</h4>
                <h1
                    className='text-[2.5rem] md:text-4xl'
                >Whispyr</h1>
                <p className='card my-12 text-[0.8rem] md:text-[1rem]  md:absolute md:right-[45%] md:z-10 bg-transparent backdrop-blur-md shadow-md p-10 md:leading-loose rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.4)]'>A web app that turns every whisper into words. Record lectures, meetings, conversations and let AI transcribe them into searchable and editable text. Upload, transcribe, copy and export transcribed text. No plugins, no installs - works on any device.</p>
                <div className='project-url flex gap-4 md:absolute md:bottom-0 cursor-pointer'>
                   <motion.a 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title='Live Demo'
                        href="https://whispyr.vercel.app/"
                        className='bg-[#8b5cf6] px-6 py-2 rounded-lg font-semibold hover:bg-transparent hover:border-purple-500 hover:border-1'
                    >
                        View Project
                   </motion.a>
                   <motion.a 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        title='Github Repo'
                        href="https://github.com/maracodez/Whispyr-"
                    >
                        <img src={icon} alt="" />
                    </motion.a>
                </div>
            </div>
            <div 
                className='project-image md:w-1/2 relative shadow-lg md:mt-4'
            >
                <img src={whispyr} alt="" className='card-img absolute right-0 md:bottom-0 top-0 md:left-12 rounded-xl md:w-[93%] md:h-[90%]'/>
                <img src={ss} alt="" className='rounded-xl'/>
            </div>
        </div>
        <div className='project-card2 md:flex mt-10 relative shadow-lg'>
            <div className='project-image2 md:w-1/2 relative shadow-lg mt-4'>
                <img src={socialscout} alt="" className='card-img2 absolute  right-12 top-0 left-0 rounded-xl w-[93%] h-[90%] md:h-[80%]'/>
                <img src={ss} alt="" className='rounded-xl'/>
            </div>
            <h1 className='project-scrn-title md:hidden text-[3rem]'>SocialScout</h1>
            <div className='project-2 w-full md:w-1/2 text-right md:relative md:min-h-[300px]'>
                <h4 className='text-purple-500'>Featured Project</h4>
                <h1 className=' hidden md:block text-[3rem]'>SocialScout</h1>
                <p className='card-2 my-14 text-[1.2rem]  md:absolute md:left-[-9%] md:top-[10%] md:z-10 bg-transparent backdrop-blur-md shadow-md p-10 leading-loose rounded-xl text-left shadow-[0_0_30px_rgba(0,0,0,0.4)]'>A web app for visualizing business competitors on twitter. Search your competitors, their price, strategy and detailed analytical information about each handle. Add desired competitor that you already know their and scan.</p>
                <div 
                    className='project-url2 flex gap-4 md:absolute md:bottom-0 md:right-0 cursor-pointer'
                >
                    <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }} 
                        title='Live Demo'
                        href="https://social-scout-black.vercel.app/"
                        className='bg-[#8b5cf6] px-6 py-2 rounded-lg font-semibold hover:bg-transparent hover:border-purple-500 hover:border-1'
                    >
                        View Project
                   </motion.a>
                    <motion.a 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        title='Github Repo'
                        href="https://github.com/maracodez/social-scout"
                    >
                        <img src={icon} alt="" />
                    </motion.a>
                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default Project