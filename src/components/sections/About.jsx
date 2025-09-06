import RevealOnScroll from "../RevealOnScroll"

const About = () => {

    const frontendSkills = [
        "HTML",
        "CSS",
        "Tailwind CSS",
        "React"
    ]

    const backendSkills = [
        "Python",
        "Django",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Mongodb"
    ]

    return (
            <section id="about" className="flex justify-center items-center py-20 min-h-screen">


                    <div className="mx-auto px-4 max-w-3xl">
                        <h2 className="bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-8 font-bold text-transparent text-3xl text-center">About Me</h2>

                        <div className="p-8 border border-white/10 rounded-xl transition-all hover:-translate-y-1">
                            <p className="mb-6 text-gray-300">
                                Passionate developer with expertise in building scalable web applications and creating innovative solutions.
                            </p>

                            <div className="gap-6 grid grid-cols-1 md:grid-cols-2">
                                <div className="p-6 rounded-xl transition-all hover:-translate-y-1">
                                    <h3 className="mb-4 font-bold text-xl">Frontend</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {frontendSkills.map((tech, key) => (
                                            <span
                                            key={key}
                                            className="bg-blue-500/10 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] px-3 py-1 rounded-full text-blue-500 text-sm transition">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-6 rounded-xl transition-all hover:-translate-y-1">
                                    <h3 className="mb-4 font-bold text-xl">Backend</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {backendSkills.map((tech, key) => (
                                            <span
                                                key={key}
                                                className="bg-blue-500/10 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] px-3 py-1 rounded-full text-blue-500 text-sm transition"
                                            >{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="gap-6 grid grid-cols-1 md:grid-cols-2 mt-8">
                            <div className="p-6 border border-white/10 rounded-xl transition-all hover:-translate-y-1">
                                <h3 className="mb-4 font-bold text-xl">📖 Education</h3>
                                <ul className="space-y-2 text-gray-300 list-disc list-inside">
                                    <li>
                                        <strong>B.S. in Software Engineering</strong> - Superior University (2022-2026)
                                    </li>
                                    <li>
                                        Relevant Coursework: Data Structures, Web Development, 
                                    </li>
                                </ul>
                            </div>
                            <div className="p-6 border border-white/10 rounded-xl transition-all hover:-translate-y-1">
                                <h3 className="mb-4 font-bold text-xl">💼 Work Experience</h3>
                                <div className="space-y-4 text-gray-300">
                                    <div>
                                        <h4><strong>Freelance Web Developer</strong> 2024</h4>
                                        <p>Debugged and deployed a client's website to PythonAnywhere.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                
            </section>
    )
}


export default About;