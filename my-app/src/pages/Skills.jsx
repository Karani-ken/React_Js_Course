import React from "react";
import SkillCard from "../component/Card";


export default function Skills() {
let user = mike;
    const skills = [
        {
            id: 1,
            title: "coding",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9H8thKnkyn6ACTJUx5z7KniG6-byvjwfZpPqldml0qA&s=10",
            description: "This is a coding descrption"
        },
        {
            id: 2,
            title: "UI/UX",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9H8thKnkyn6ACTJUx5z7KniG6-byvjwfZpPqldml0qA&s=10",
            description: "This is a UI/UX descrption"
        },
        {
            id: 3,
            title: "Videography",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9H8thKnkyn6ACTJUx5z7KniG6-byvjwfZpPqldml0qA&s=10",
            description: "This is a videography descrption"
        }
    ]

    if (!user) return (<p>Please sign in</p>)
    return (
        <section className="h-screen p-5 m-5">
            <h1 className="text-2xl text-center"> {user} Skills</h1>
            <div className="flex justify-between m-5">
                {
                    skills.map(skill => <SkillCard title={skill.title} image={skill.image} description={skill.description} key={skill.id} />)
                }
            </div>

        </section>
    )
}