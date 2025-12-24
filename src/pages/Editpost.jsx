import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

export default function Editpost() {
  const {id} = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors,setErrors] = useState();

  useEffect(()=>{
  getPostbyid();
  },[]);

  const getPostbyid = async () =>{
   const response = await api.get(`/post-by-id/${id}`)
   setFormData({
    title: response.data.title || "", 
    author: response.data.author || "", 
    category: response.data.category || "", 
    status: response.data.status || "", 
    content: response.data.content || "", 
    id: id,
   });
  };



  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    status: "",
    content: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await api.post("/edit-post", formData);
      navigate('/');
    } catch (error) {
      if(error.response.status===422){
     setErrors(error.response.data.message);
      }else{
        setErrors('something went wrong');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="display-4">Create New Post</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active">Create Post</li>
            </ol>
          </nav>
        </div>
      </div>
      {errors && 
      <div className="alert alert-danger">{errors}</div>
      }
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Post Details</h5>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Author</label>
                <input
                  type="text"
                  className="form-control"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Select category</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Programming">Programming</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="">Select status</option>
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea
                className="form-control"
                rows="8"
                name="content"
                value={formData.content}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
              <Link to="/" className="btn btn-secondary me-md-2">
                Cancel
              </Link>

              {isSubmitting ? (
                <button type="button" className="btn btn-primary" disabled>
                  Saving...
                </button>
              ) : (
                <button type="submit" className="btn btn-primary">
                  Update Post
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}