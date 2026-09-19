import React from "react";
import ProjectCard from "../elements/ProjectCard";
import { projects } from "../../data/config";

interface ProjectsSectionProps { }

const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
    return (
        <section id="projects" className="container-secondary">
            <div className="content-margin content-padding">
                <div className="center-content-horizontal-column">
                    <h2>Projects</h2>
                    <div style={{display: 'flex', flexDirection: 'row', flexWrap:'wrap', gap: '1em'}}>
                        {projects.map((project) => (
                            <ProjectCard key={project.id}
                                id={project.id} 
                                title={project.title} 
                                shortDesc={project.short} 
                                technologies={project.technologies}/>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;