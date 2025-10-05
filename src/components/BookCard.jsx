const BookCard = ({ book, onEdit }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        width: "200px",
        margin: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <img
        src={book.coverImage || "https://via.placeholder.com/150"}
        alt={book.title}
        style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "5px" }}
      />
      <h4>{book.title}</h4>
      <p>{book.author}</p>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
        <Link to={`/books/${book._id}`} style={{ textDecoration: "none", color: "blue" }}>
          Details
        </Link>
        {onEdit && (
          <button
            onClick={() => onEdit(book)}
            style={{
              background: "#A0522D",
              color: "#FFF5E1",
              border: "none",
              borderRadius: "5px",
              padding: "4px 8px",
              cursor: "pointer",
            }}
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};
