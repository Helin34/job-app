import React, { useEffect, useState } from "react"
import Select from "../../pages/create/Select";
import Input from "../../pages/create/Input";
import {sortOpt, statusOpt,typeOpt} from "../../constants";
import "../../pages/create/create.scss";
import api from "../../api/index"
import { setError, setJobs, setLoading } from "../../redux/slice/jobSlice";
import { useDispatch } from "react-redux";



const Filter= () => {
  const [text,setText]=useState("");
  const [debouncedText,setDebouncedText]=useState("");
  const dispatch=useDispatch("");
  const [status,setStatus]=useState("");
  const [type,setType]=useState("");
  const [sort,setSort]=useState("");


   
  useEffect(() => {
  let sortField = "date";
  let order = "desc";

  if (sort === "a-z") {
    sortField = "company";
    order = "asc";
  } else if (sort === "z-a") {
    sortField = "company";
    order = "desc";
  } else if (sort === "en eski") {
    sortField = "date";
    order = "asc";
  } else if (sort === "en yeni") {
    sortField = "date";
    order = "desc";
  }

  const params = {};

  if (debouncedText) params.q = debouncedText;
  if (status) params.status = status;
  if (type) params.type = type;

  params._sort = sortField;
  params._order = order;

  dispatch(setLoading());

  api
    .get("/jobs", { params })
    .then((res) => dispatch(setJobs(res.data)))
    .catch((err) => dispatch(setError(err.message)));

}, [debouncedText, status, type, sort]);
    const handleReset=(e)=>{
      e.target.reset();

      setText();
      setDebouncedText();
      setSort();
      setType();
      setStatus();


    }


 
  return (
    <div className="filter-sec">
     <h2>Filtreleme Formu</h2>

     <form onReset={handleReset}>
      <Input label="Ara" handleChange={(e)=>setText(e.target.value)}/>
      <Select label="Durum" handleChange={(e)=>setStatus(e.target.value)} options={statusOpt}/>
      <Select label="Tür" options={typeOpt} handleChange={(e)=>setType(e.target.value)} />
      <Select label="Sırala" options={sortOpt} handleChange={(e)=>setSort(e.target.value)}/>
      
      <button type="reset" className='btn-shine'>Filtreleri Sıfırla</button>

     </form>
    </div>
  )
}

export default React.memo(Filter)
