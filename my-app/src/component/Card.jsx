
const SkillCard = ({ title, description, image, user }) => {

   
    return (
        <div className="border p-3 rounded-xl w-56">
            <h2 className="text-center font-black">{title}</h2>
            <img src={image} alt="" className="h-56 w-56" />
            <p className="text-center p-3">{description}</p>
        </div>
    )
}


export default SkillCard