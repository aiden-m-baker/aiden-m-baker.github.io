import React from "react";

interface ProjectCardProps { 
    id: string,
    title: string,
    shortDesc: string,
    technologies: string[],

}

const ProjectCard: React.FC<ProjectCardProps> = ({id, title, shortDesc, technologies}) => {
    return (
        <div className="card">
            <p>{id}</p>
            <p>{title}</p>
            <p>{shortDesc}</p>
            <p>{technologies}</p>
        </div>
    );
};

export default ProjectCard;