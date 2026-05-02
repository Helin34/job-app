

const Select = ({label,name,options,handleChange}) => {
  return (
    <div>
        <label htmlFor={name}> {label}  </label>
            <select id={name} name={name} onChange={handleChange}>
                <option value="">
                    Seçiniz
                </option>
                {options.map((item)=>(
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}

            </select>
     
      
    </div>
  )
}

export default Select
