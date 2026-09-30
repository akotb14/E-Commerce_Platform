
const AddressForm = ({formData,setFormData}:any) => {
  

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    
    <div className='flex flex-col gap-3 '>
      <div className='flex gap-3'>
        <input 
          type='text' 
          name='firstName' 
          value={formData.firstName} 
          onChange={handleChange} 
          placeholder='First Name' 
          className='w-full px-2 py-1 border rounded-md mr-2' 
        />
        <input 
          type='text' 
          name='lastName' 
          value={formData.lastName} 
          onChange={handleChange} 
          placeholder='Last Name' 
          className='w-full px-2 py-1 border rounded-md' 
        />
      </div>
      <input 
        type='text' 
        name='email' 
        value={formData.email} 
        onChange={handleChange} 
        placeholder='Email address' 
        className='w-full px-2 py-1 border rounded-md' 
      />
      <div className='flex gap-3'>
        <input 
          type='text' 
          name='country' 
          value={formData.country} 
          onChange={handleChange} 
          placeholder='Country' 
          className='w-full px-2 py-1 border rounded-md' 
        />
        <input 
          type='text' 
          name='city' 
          value={formData.city} 
          onChange={handleChange} 
          placeholder='City' 
          className='w-full px-2 py-1 border rounded-md mr-2' 
        />
      </div>
      <div className='flex gap-3'>
        <input 
          type='text' 
          name='street' 
          value={formData.street} 
          onChange={handleChange} 
          placeholder='Street' 
          className='w-full px-2 py-1 border rounded-md' 
        />
        <input 
          type='text' 
          name='building' 
          value={formData.building} 
          onChange={handleChange} 
          placeholder='Building' 
          className='w-full px-2 py-1 border rounded-md mr-2' 
        />
      </div>
      <div className='flex gap-3'>
        <input 
          type='text' 
          name='floor' 
          value={formData.floor} 
          onChange={handleChange} 
          placeholder='Floor' 
          className='w-full px-2 py-1 border rounded-md' 
        />
        <input 
          type='text' 
          name='apartment' 
          value={formData.apartment} 
          onChange={handleChange} 
          placeholder='Apartment' 
          className='w-full px-2 py-1 border rounded-md mr-2' 
        />
      </div>
      <div className='flex gap-3'>
        <input 
          type='text' 
          name='state' 
          value={formData.state} 
          onChange={handleChange} 
          placeholder='State' 
          className='w-full px-2 py-1 border rounded-md' 
        />
        <input 
          type='text' 
          name='postalCode' 
          value={formData.postalCode} 
          onChange={handleChange} 
          placeholder='Postal Code' 
          className='w-full px-2 py-1 border rounded-md mr-2' 
        />
      </div>
      <input 
        type='text' 
        name='phoneNumber' 
        value={formData.phoneNumber} 
        onChange={handleChange} 
        placeholder='Phone Number' 
        className='w-full px-2 py-2 border rounded-md' 
      />
    </div>
  );
};

export default AddressForm;
