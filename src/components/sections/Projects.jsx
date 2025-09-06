import RevealOnScroll from "../RevealOnScroll";


const Projects = () => {


    return (
        <section id="projects" className="flex justify-center items-center py-20 min-h-screen">
            

                <div className="mx-auto px-4 max-w-5xl">
                    <h2 className="bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-8 font-bold text-transparent text-3xl text-center">Featured Projects</h2>

                    <div className="gap-6 grid grid-cols-1 md:grid-cols-2">
                        <div className="hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] p-6 border border-white/10 hover:border-blue-500/30 rounded-xl hover:-translate-y-1">
                            <h3 className="mb-2 font-bold text-xl">Car Selling Platform</h3>
                            <p className="mb-4 text-gray-400">Developed full-stack web application using Django and PostgreSQL. Integrated real-time functionality with AJAX and designed UI using Bootstrap. Implemented user authentication, car listings.
                            </p>
                            <div>
                                {["Django", "PostgreSQL", "AJAX", "Bootstrap"].map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] px-3 py-1 rounded-full text-blue-500 text-sm transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="flex justify-between items-center">
                                <a  className="my-4 text-blue-400 hover:text-blue-300 transition-colors" href="#">View Project → </a>
                            </div>
                        </div>
                        <div className="hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] p-6 border border-white/10 hover:border-blue-500/30 rounded-xl hover:-translate-y-1">
                            <h3 className="mb-2 font-bold text-xl">Blogging Website</h3>
                            <p className="mb-4 text-gray-400">Created blog platform with user registration, article posting, and commenting features. Deployed the application on PythonAnywhere with a mobile-responsive design..
                            </p>
                            <div>
                                {["Django", "PostgreSQL", "Bootstrap", "Pythonanywhere "].map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] px-3 py-1 rounded-full text-blue-500 text-sm transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="flex justify-between items-center">
                                <a  className="my-4 text-blue-400 hover:text-blue-300 transition-colors" href="#">View Project → </a>
                            </div>
                        </div>
                    </div>
                </div>
            
        </section>
    )
}


export default Projects;