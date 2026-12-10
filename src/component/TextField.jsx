function TextField({ label, id, name, type = "text", value, onChange, error }) {
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className="rounded-md border border-gray-300 px-3 py-2"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  }
  
  export default TextField;