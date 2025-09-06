import RevealOnScroll from "../RevealOnScroll";

const Home = () => {
    return (
        <>
            <section id="home" className="relative flex justify-center items-center min-h-screen">
                
                    <div className="z-10 px-4 text-center">
                        <h1 className="bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-6 font-bold text-transparent text-5xl md:text-7xl">Hi, I'm Ahmad Faraz</h1>
                        <p className="mx-auto mb-8 max-w-lg text-gray-400 text-lg">
                            I'm a full-stack developer who loves creating clean, scalable web applications. 
                            My goal is to build solutions that offer both exceptional performance and a 
                            delightful user experience.
                        </p>
                        <div className="flex justify-center space-x-4">
                            <a href="#projects" className="relative bg-blue-500 hover:shadow-[0_0_15px_rgba(59_130_246_0.4)] px-6 py-3 rounded overflow-hidden font-medium text-white transition hover:-translate-y-0.5">View Projects</a>
                            
                            <a href="#contact" className="relative hover:bg-blue-500/10 hover:shadow-[0_0_15px_rgba(59_130_246_0.2)] px-6 py-3 border border-blue-500/50 rounded overflow-hidden font-medium text-white transition-all hover:-translate-y-0.5 duration-200">Contact Me</a>
                        </div>
                    </div>
                
            </section>
        </>
    )
}


export default Home;