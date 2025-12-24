import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import moment from "moment";

export default function Home() {

  const [isLoading, setIsLoading] = useState(false);
  const [allpost,setAllPost] = useState([]);
  const [deleteid,setDeleteId] = useState(0);

  useEffect(()=>{
    getAllpost();
  },[]);
  
  const getAllpost = async () =>{
    setIsLoading(true);
    try{
      const response = await api.get('/get-all-post');
      setAllPost(response.data.allpost);
    }catch(error){
      console.log(error);
    }finally{
      setIsLoading(false);
    }
  };

  // 👉 ye function sirf id set karega
  const deletemodal = (id) =>{
    setDeleteId(id);
  };

  // 👉 ye API call karega
  const deletepost = async () =>{
    try{
      await api.post('/delete-post',{ deleteid });
      getAllpost(); 
      const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
      modal.hide();
    }catch(error){
      console.log(error);
    }
  };

  return (
    <div>
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-12 text-center">
            <h1 className="display-4">Post Management System</h1>
            <p className="lead">Manage your posts efficiently</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">All Posts</h5>
            <Link to="/create-new-post" className="btn btn-sm btn-warning me-1">
       <i className="fas fa-edit"></i> Create New
        </Link>
          </div>
          
          <div className="card-body">
            {isLoading ? <center>Loading..</center> :
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allpost.map((item,index)=>(
                  <tr key={item.id}>
                    <td>{index+1}</td>
                    <td><Link to="#">{item.title}</Link></td>
                    <td>{item.author}</td>
                    <td>{item.category}</td>
                    <td>
                      {item.status==="Published" ?
                      <span className="badge bg-success">{item.status}</span>
                      : item.status==="Draft" ?
                      <span className="badge bg-danger">{item.status}</span>
                        :
                        <span className="badge bg-warning">{item.status}</span>
                       }        
                    </td>
                    <td>{moment(item.created_at).format('MMM D, YYYY h:mm A')}</td>
                    <td>
                      <td>
                   <button className="btn btn-sm btn-info me-1">
                     <i className="fas fa-eye"></i>
                </button>

              <Link to={`/edit-post/${item.id}`} className="btn btn-sm btn-warning me-1">
  <i className="fas fa-edit"></i>
</Link>


                  <button className="btn btn-sm btn-danger" onClick={()=>deletemodal(item.id)} data-bs-toggle="modal" data-bs-target="#deleteModal">
                <i className="fas fa-trash"></i>
          </button>
     </td>

                 </td>
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>
               } 
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
<div className="modal fade" id="deleteModal" tabIndex="-1" aria-labelledby="deleteModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">

      <div className="modal-header bg-danger text-white">
        <h5 className="modal-title" id="deleteModalLabel">Confirm Deletion</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>

      <div className="modal-body">
        Are you sure you want to delete this post? This action cannot be undone.
      </div>

      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
          Cancel
        </button>

        <button type="button" className="btn btn-danger" onClick={deletepost} id="confirm-delete">
          Delete
        </button>
      </div>

    </div>
  </div>
</div>

    </div>
  );
}
