import React, { useState } from 'react';
import '../styles/Posters.css';
function Posters() {
  const [posters, setPosters] = useState([]);
  const [posterID, setPosterID] = useState('');
  const [posterTitle, setPosterTitle] = useState('');
  const [posterAuthor, setPosterAuthor] = useState('');
  const [posterCategory, setPosterCategory] = useState('');
  const AddPoster = () => {
if (posterID.trim() !== '' && posterTitle.trim() !== '' && posterAuthor.trim() !== '' && posterCategory.trim() !== '') {
posters.push({
        posterID: posterID,
        posterTitle: posterTitle,
        posterAuthor: posterAuthor,
        posterCategory: posterCategory,
      });
      setPosterID('');
      setPosterTitle('');
      setPosterAuthor('');
      setPosterCategory('');
      setPosters([...posters]);
    }
  };
  const RemovePoster = (id) => {
    setPosters(posters.filter((poster) => poster.posterID !== id));
  };
  return (
    <div className="pos">
      <h1>Poster List</h1>
      <input type="number" value={posterID} onChange={(e) => setPosterID(e.target.value)} placeholder="Poster ID" />
      <input type="text" value={posterTitle} onChange={(e) => setPosterTitle(e.target.value)} placeholder="Poster Title" />
      <input type="text" value={posterAuthor} onChange={(e) => setPosterAuthor(e.target.value)} placeholder="Author Name" />
      <input type="text" value={posterCategory} onChange={(e) => setPosterCategory(e.target.value)} placeholder="Category" />
      <button onClick={AddPoster}>Add</button>
      <table border='1.5'>
        <thead>
          <tr>
            <th>Poster ID</th>
            <th>Poster Title</th>
            <th>Author</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {posters.map(poster =>
           (  <tr key={poster.posterID}>
              <td>{poster.posterID}</td>
              <td>{poster.posterTitle}</td>
              <td>{poster.posterAuthor}</td>
              <td>{poster.posterCategory}</td>
              <td> <button onClick={() => RemovePoster(poster.posterID)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
export default Posters