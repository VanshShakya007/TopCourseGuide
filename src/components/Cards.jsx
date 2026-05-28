import React, { useState } from "react";
import Card from "./Card";

function Cards({ courses, category = "All" }) { 
    const [likedCourses, setLikedCourses] = useState([]);

    const getCourses = () => {
        if (!courses) return [];

        if (category === "All") {
            let allCourses = [];
            Object.values(courses).forEach((courseCategory) => {
                courseCategory.forEach((course) => {
                    allCourses.push(course);
                });
            });
            return allCourses;
        } 
        
        return courses[category] || [];
    };

    const currentCoursesList = getCourses();

    return (
        <div className="flex flex-wrap justify-center gap-5 mb-5">
            {currentCoursesList.length > 0 ? (
                currentCoursesList.map((course) => (
                    <Card
                        key={course.id}
                        course={course}
                        likedCourses={likedCourses}
                        setLikedCourses={setLikedCourses}
                    />
                ))
            ) : (
                <p className="text-white text-xl">No courses found.</p>
            )}
        </div>
    );
}

export default Cards;