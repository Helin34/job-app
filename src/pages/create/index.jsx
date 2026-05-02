
import Input from './input'
import "./create.scss"
import Select from './Select'
import { statusOpt, typeOpt } from '../../constants'
import api from "../../api/index"
import { createJob } from '../../redux/slice/jobSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


const Create = () => {

  const dispatch =useDispatch();
  const navigate =useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();
    
    const formData= new FormData(e.target);
    const jobData=Object.fromEntries(formData.entries());

    jobData.date=Date.now();
   
    api
    .post("/jobs",jobData)
    .then((res)=>{
      dispatch(createJob(res.data));
      navigate("/");
      toast.success("İş başarıyla eklendi")
    
    })
    .catch((err)=>{
      console.log(err.message)
      toast.error("İş eklenirken bir sorun oluştu")
    });
  }
  return (
    <div className='add-page'>
      <section className='container'>
        <h2>Yeni İş Ekle</h2>
        <form onSubmit={handleSubmit}>
          <Input label="Pozison" name="position"/>
          <Input label="Şirket" name="company"/>
          <Input label="Lokasyon" name="location"/>
          <Select label="Durum" name="status" options={statusOpt}/>
          <Select label="Tür" name="type" options={typeOpt}/>

      <div className='btn-wrapper'>
      
<button className='btn-shine'>Gönder</button>

</div>
        </form>
      </section>
    </div>
  )
}

export default Create
