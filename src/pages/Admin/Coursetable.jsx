import React from 'react'
import { useNavigate } from 'react-router-dom';

const Coursetable = (props) => {

  const {course } = props;
  const navigate = useNavigate();


  return (
    <tr key={course.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{course.title}</td>
                <td className="px-4 py-2 border">{course.price}</td>
                <td className="px-4 py-2 border">
                  
                  <span className={
                    course.status=="published" ? "px-2 py-1 text-sm rounded bg-green-100 text-green-700":"px-2 py-1 text-sm rounded bg-blue-100 text-blue-700"
                  } >
                    {course.status}
                  </span>
                </td>
                <td className="px-4 py-2 border">
                  <button onClick={()=>navigate(`/admin/dashboard_page/courses/editcourse/${course._id}`)}
                   className="px-3 py-1 border rounded hover:bg-gray-100">
                    Edit
                  </button>
                </td>
    </tr>
   
  )
}

export default Coursetable