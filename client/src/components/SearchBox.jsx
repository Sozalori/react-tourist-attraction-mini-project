function SearchBox({ value, onChange }) {
  return (
    <div className="mb-10 flex flex-col">
      <label className="text-xs">ค้นหาที่เที่ยว</label>
      <input
        className="border-b border-gray-300 py-1.5 text-center text-xs outline-none placeholder:text-gray-500"
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBox;