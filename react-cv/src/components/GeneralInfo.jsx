export function GeneralInfo({data, onChange}) {
  return (
      <div className="general-info-form">
        <h2>General Information</h2>

        <input 
          type="text"
          name="firstName"
          placeholder="Name"
          value={data.firstName || ''}
          onChange={onChange}
        />

        <input 
          type="text"
          name="lastName"
          placeholder="Surname"
          value={data.lastName || ''}
          onChange={onChange}
        />

        <input 
          type="text"
          name="email"
          placeholder="Email"
          value={data.email || ''}
          onChange={onChange}
        />

        <input 
          type="text"
          name="phone"
          placeholder="Phone"
          value={data.phone || ''}
          onChange={onChange}
        />

        <input 
          type="text"
          name="address"
          placeholder="Address"
          value={data.address || ''}
          onChange={onChange}
        />
        
        <input 
          type="text"
          name="city"
          placeholder="Residence"
          value={data.city || ''}
          onChange={onChange}
        />
      </div>
  );
}