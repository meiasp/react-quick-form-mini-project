function MovieList({ movies, selectedMovie, onChange, error }) {
    return (
      // v ทำหน้าที่คล้าย label แต่ใช้กับทั้งกลุ่ม
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-medium">เลือกหนังที่คุณชอบ</legend>
  
        {movies.map((movie) => ( //เอาหนังใน array มา map สร้าง label อันละเรื่อง
          <label
            key={movie.title} //ของที่สร้างจาก map ต้องมี unique value เลยใช้เป็นขื่อหนัง
            className="flex cursor-pointer items-center gap-3 rounded-md border border-gray-300 p-3"
          >
            <input
              type="radio"
              name="movie"
              value={movie.title}
              checked={selectedMovie === movie.title}
              onChange={onChange}
            />
            <span>
              <span className="font-medium">{movie.title}</span> ({movie.year})
              <span className="block text-sm text-gray-500">ผู้กำกับ: {movie.director}</span>
            </span>
          </label>
        ))}
  
        {error && <p className="text-sm text-red-500">{error}</p>}
      </fieldset>
    );
  }
  
  export default MovieList;