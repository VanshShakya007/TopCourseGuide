import React from "react";
import { toast } from "react-toastify";
import { FcLike,FcLikePlaceholder } from "react-icons/fc";

function Card({ course, likedCourses, setLikedCourses }) {
    function clickHandler() {
        if (likedCourses.includes(course.id)) {
            setLikedCourses((prev) => prev.filter((cid) => cid !== course.id));
            toast.warning("Like removed");
        } else {
            if (likedCourses.length === 0) {
                setLikedCourses([course.id]);
            } else {
                setLikedCourses((prev) => [...prev, course.id]);
            }
            toast.success("Liked Successfully");
        }
    }
    return (
        <div className="w-[300px] rounded-md overflow-hidden opacity-80 bg-gray-800">
            <div className="relative">
                <img src={course.image.url} alt={course.title} className="w-full" />
                
                <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-3 bottom-0 translate-y-1/2 flex items-center justify-center shadow-md">
                    <button className="cursor-pointer" onClick={clickHandler}>
{likedCourses.includes(course.id) ? (
        <FcLike fontSize="1.75rem" />
    ) : (
        <FcLikePlaceholder fontSize="1.75rem"/>
    )}             
     </button>
                </div>
            </div>
            
            <div className="pt-5 pb-3"> 
                <p className="text-white font-bold text-md px-3 pb-1">{course.title}</p>
                <p className="text-white px-3 text-sm">
                         {
                            course.description.length>100?
                            (course.description.substr(0,100))+'...':
                            (course.description)
                         }
                         </p>
             </div>
        </div>
    );
}
export default Card;