import { FaBookmark } from "react-icons/fa"
const JobCard = ({icons, company, role, tags,salary ,location }) => {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-md w-[300px]">
            <div className='flex justify-between items-center mb-3'>
                {icons}
                <h3 className="font-semi-bold text-lg">{company}</h3>
                <button className='flex gap-1 text-xs px-2 py-1 rounded-md bg-gray-400'>Save
                     <FaBookmark className="text-black cursor-pointer" />
                </button>
            </div>
            <p className="font-medium text-gray-800">{role}</p>
            <div className="flex gap-2 flex-wrap mb-6">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className="text-xs bg-gray-200 px-3 py-1 rounded-full"
                    >
                        {tag}
                    </span>
                ))}
            </div>
            <div className="flex justify-between items-center">
                <div>
                    <p className="font-semibold">{salary}</p>
                    <p className="text-xs text-gray-500">{location}</p>
                </div>

                <button className="bg-black text-white text-sm px-4 py-2 rounded-md">
                    Apply now
                </button>
            </div>

        </div>
    )
}

export default JobCard