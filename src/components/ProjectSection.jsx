import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Booking Movie Ticket",
        description: "A beautiful Movie Booking website Using React, TailwindCSS, Node, Express, MongoDB.",
        image: "/bookingmovie.png",
        tags: ["React", "TailwindCSS", "Mongodb", "Express", "Node"],
        // demoUrl: "#",
        githubUrl: "#",
    },
    {
        id: 2,
        title: "Chat Application",
        description:
            "Real- time chat app enabling instant messaging using Socket.io with a responsive React interface.",
        image: "/chatapp.png",
        tags: ["React", "TailwindCSS", "Socket.io", "Nodejs", "Express", "Mongodb"],
        // demoUrl: "#",
        githubUrl: "https://github.com/Maimoona-123/Realtime-chatApp.git",
    },
    {
        id: 3,
        title: "Blood Bank Application",
        description:
            "ReactJs application for managing real time data, donor information, and blood inventory with Firebase and Redux.",
        image: "/blood.png",
        tags: ["React", "TailwindCSS", "Firebase", "Redux",],
        // demoUrl: "#",
        githubUrl: "https://github.com/Maimoona-123/blood-bank.git",
    },

    {
        id: 4,
        title: "Bridal E-Commerce",
        description:
            "Built a React.js Bridal E-commerce website enabling customers across Pakistan to browse dresses and place orders online",
        image: "/birdal project.png",
        tags: ["React", "TailwindCSS", "Firebase"],
        // demoUrl: "#",
        githubUrl: "https://github.com/Maimoona-123/Bridal-E-commerce.git",
    },

    {
        id: 5,
        title: "Education",
        description:
            "Built an online education platform where students can learn remotely, mentors conduct live classes, and Google Meet is integrated for virtual sessions.",
        image: "/mentor.png",
        tags: ["React", "TailwindCSS", "MongoDB", "Node.js", "Redux"],
        // demoUrl: "#",
        githubUrl: "https://github.com/Maimoona-123/Mentor-SkillBridge.git",
    },

    {
        id: 5,
        title: "GSAP cocktail",
        description:
            "Built an interactive cocktail website featuring 3D animations and smooth transitions using GSAP.",
        image: "/juice.png",
        tags: ["React", "TailwindCSS", "3D animation",],
        // demoUrl: "#",
        githubUrl: "https://github.com/Maimoona-123/gsap_cocktails.git",
    },
];

export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    {" "}
                    Featured <span className="text-primary"> Projects </span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my recent projects. Each project was carefully
                    crafted with attention to detail, performance, and user experience.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, key) => (
                        <div
                            key={key}
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4">
                                    {project.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        {/* <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <ExternalLink size={20} />
                                        </a> */}
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        target="_blank"
                        href="https://github.com/Maimoona-123"
                    >
                        Check My Github <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};