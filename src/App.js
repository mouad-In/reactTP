import react, { useState } from 'react';
import './App.css';



const Header = () => {
  return (
    <div>
      <header>
        <h2 className="content"> DEVOFS202 Biblio</h2>
      </header>
    </div>
  );
}
const Footer = () => {
  return (
    <div>
      <footer className="footer">
        <strong>DEVOFS202 Biblio</strong>
      </footer>
    </div>
  );
}
const DashedList = () => {
  const Livres = [
    {
      "title": "1984", "author": "George Orwell", "publicationYear":
        1949, "genre": "Dystopian", "rating": 4.8
    },
    { "title": "To Kill a Mockingbird", "author": "HarperLee", "publicationYear": 1960, "genre": "Classic", "rating": 4.9 },
    { "title": "The Great Gatsby", "author": "F. ScottFitzgerald", "publicationYear": 1925, "genre": "Classic", "rating": 4.4 },
    {
      "title": "Pride and Prejudice", "author": "Jane Austen", "publicationYear":
        1813, "genre": "Romance", "rating": 4.7
    },
    {
      "title": "Moby-Dick", "author": "Herman Melville", "publicationYear":
        1851, "genre": "Adventure", "rating": 4.1
    },
    {
      "title": "War and Peace", "author": "Leo Tolstoy", "publicationYear":
        1869, "genre": "Historical Fiction", "rating": 4.5
    },
    {
      "title": "The Alchemist", "author": "Paulo Coelho", "publicationYear":
        1988, "genre": "Philosophical Fiction", "rating": 4.7
    }
  ]
  return (
    <div>
      <ul style={{ listStyle: "none", paddingLeft: 0, alignItems: "center" }}>
        {Livres.map((livre, index) => (
          <li key={index} style={{ marginBottom: "6px", alignItems: "center", textAlign: "center" }}>
            -{livre.title} ({livre.author}-{livre.publicationYear})

          </li>))}
      </ul>

    </div>
  );
}
const TableList = () => {
  const Livres = [
    {
      "title": "1984", "author": "George Orwell", "publicationYear":
        1949, "genre": "Dystopian", "rating": 4.8
    },
    { "title": "To Kill a Mockingbird", "author": "HarperLee", "publicationYear": 1960, "genre": "Classic", "rating": 4.9 },
    { "title": "The Great Gatsby", "author": "F. ScottFitzgerald", "publicationYear": 1925, "genre": "Classic", "rating": 4.4 },
    {
      "title": "Pride and Prejudice", "author": "Jane Austen", "publicationYear":
        1813, "genre": "Romance", "rating": 4.7
    },
    {
      "title": "Moby-Dick", "author": "Herman Melville", "publicationYear":
        1851, "genre": "Adventure", "rating": 4.1
    },
    {
      "title": "War and Peace", "author": "Leo Tolstoy", "publicationYear":
        1869, "genre": "Historical Fiction", "rating": 4.5
    },
    {
      "title": "The Alchemist", "author": "Paulo Coelho", "publicationYear":
        1988, "genre": "Philosophical Fiction", "rating": 4.7
    }
  ]
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>informations about books</h2>
      <table border={1}>
        <th>Title</th>
        <th>Author</th>
        <th>PublicationYear</th>
        <th>Genre</th>
        <th>Rating</th>
        {Livres.map((livre, index) => (
          <tr key={index} >
            <td>
              {livre.title}
            </td>
            <td>
              {livre.author}
            </td>
            <td>{livre.publicationYear}</td>
            <td>{livre.genre}</td>
            <td>{livre.rating}</td>

          </tr>))}

      </table>

    </div>
  );
}
const LivreImg = (props) => {
  return (
    <img
      src={props.src}
      alt="Livre"
      style={{ width: "150px", borderRadius: "8px" }}
    />
  );
};

const LivreTitle = (props) => {
  return (
    <div>
      <h3>{props.title}</h3>
    </div>
  );
};

const LivrePrice = (props) => {
  return (
    <div>
      <p>{props.price} MAD</p>
    </div>
  );
};

const Livre = (props) => {
  return (
    <div
      style={{
        width: "200px",
        background: "white",
        borderRadius: "10px",
        padding: "15px",
        boxShadow: "0 0 8px rgba(0,0,0,0.1)",
        textAlign: "center",
        margin: "20px auto",
      }}
    >
      <LivreImg src={props.img} />
      <LivreTitle title={props.title} />
      <LivrePrice price={props.price} />
      <button
        style={{
          width: "100%",
          marginTop: "10px",
          padding: "10px",
          background: "#2ecceb",
          border: "none",
          borderRadius: "6px",
          color: "white",
          cursor: "pointer",
        }}
      >
        Read More…
      </button>
    </div>
  );
};


const ListLivre = () => {

  const Livres = [
    {
      title: "1984",
      author: "George Orwell",
      publicationYear: 1949,
      genre: "Dystopian",
      rating: 4.8,
      price: 14.99,
      img: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg"
    },
    {
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      publicationYear: 1960,
      genre: "Classic",
      rating: 4.9,
      price: 12.49,
      img: "https://m.media-amazon.com/images/I/81OtwZ2ix-L.jpg"
    },
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      publicationYear: 1925,
      genre: "Classic",
      rating: 4.4,
      price: 10.99,
      img: "https://m.media-amazon.com/images/I/81af+MCATTL.jpg"
    },
    {
      title: "Pride and Prejudice",
      author: "Jane Austen",
      publicationYear: 1813,
      genre: "Romance",
      rating: 4.7,
      price: 9.99,
      img: "https://m.media-amazon.com/images/I/81UWgnVKRTL.jpg"
    },
    {
      title: "Moby-Dick",
      author: "Herman Melville",
      publicationYear: 1851,
      genre: "Adventure",
      rating: 4.1,
      price: 11.50,
      img: "https://m.media-amazon.com/images/I/71dQ0sE4rUL.jpg"
    },
    {
      title: "War and Peace",
      author: "Leo Tolstoy",
      publicationYear: 1869,
      genre: "Historical Fiction",
      rating: 4.5,
      price: 18.99,
      img: "https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg"
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      publicationYear: 1988,
      genre: "Philosophical Fiction",
      rating: 4.7,
      price: 13.99,
      img: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"
    }
  ];


  const [genreFilter, setGenreFilter] = useState("All");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const genres = ["All", ...new Set(Livres.map(livre => livre.genre))];


  let filteredLivres = Livres.filter(livre =>
    (genreFilter === "All" || livre.genre === genreFilter) &&
    livre.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  if (sortField) {
    filteredLivres.sort((a, b) => {
      let valA = sortField === "year" ? a.publicationYear : a.rating;
      let valB = sortField === "year" ? b.publicationYear : b.rating;
      if (sortOrder === "asc") return valA - valB;
      else return valB - valA;
    });
  }
  const totalPages = Math.ceil(filteredLivres.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentLivres = filteredLivres.slice(startIndex, startIndex + itemsPerPage);
  return (

    <div>
      
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <label>Filtrer par genre : </label>
        <select value={genreFilter} onChange={e => setGenreFilter(e.target.value)}>
          {genres.map((g, i) => <option key={i} value={g}>{g}</option>)}
        </select>

        <label style={{ marginLeft: "20px" }}>Trier par : </label>
        <select value={sortField} onChange={e => setSortField(e.target.value)}>
          <option value="">-- Aucun --</option>
          <option value="year">Année de publication</option>
          <option value="rating">Rating</option>
        </select>

        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="asc">Croissant</option>
          <option value="desc">Décroissant</option>
        </select>

        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ marginLeft: "20px", padding: "5px" }}
        />
      </div>

      
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: "20px"
      }}>
        {currentLivres.map((livre, index) => (
          <Livre key={index} img={livre.img} title={livre.title} price={livre.price} />
        ))}
      </div>

      
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          style={{ marginRight: "10px" }}
        >
          Précédent
        </button>
        <span>Page {currentPage} / {totalPages}</span>
        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          style={{ marginLeft: "10px" }}
        >
          Suivant
        </button>
      </div>
    </div>

  );
};





export default function App() {
  return (
    <div className="app">
      <Header />
      <DashedList />
      <TableList />
      <h1 style={{ textAlign: "center" }}>Liste des Livres</h1>
      <ListLivre />
      <Footer />

    </div>
  );
}