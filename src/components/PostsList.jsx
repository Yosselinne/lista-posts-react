import { useState, useEffect } from "react";

function PostsList() {

    // Estado para guardar las publicaciones
    const [posts, setPosts] = useState([]);

    // Estado para loading
    const [loading, setLoading] = useState(true);

    // Estado para error
    const [error, setError] = useState(null);

    // Estado para el buscador
    const [search, setSearch] = useState("");

    // useEffect para consumir la API
    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Error al obtener los datos");
                }
                return response.json();
            })
            .then((data) => {
                setPosts(data.slice(0, 10));
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });

    }, []);

    // Filtrar posts según búsqueda
    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.body.toLowerCase().includes(search.toLowerCase())
    );

    // Loading
    if (loading) {
        return (
            <p className="text-center mt-4">
                Cargando publicaciones...
            </p>
        );
    }

    // Error
    if (error) {
        return (
            <p className="text-center text-danger">
                Error: {error}
            </p>
        );
    }

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Buscador
            </h2>

            {/* Buscador */}

            <div className="mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar publicaciones..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="row">

                {filteredPosts.length === 0 ? (
                    <p className="text-center">
                        No se encontraron resultados
                    </p>
                ) : (
                    filteredPosts.map((post) => (
                        <div
                            className="col-md-6 mb-3"
                            key={post.id}
                        >
                            <div className="card h-100">

                                <div className="card-body">

                                    <h5 className="card-title">
                                        {post.title}
                                    </h5>

                                    <p className="card-text">
                                        {post.body}
                                    </p>

                                </div>

                            </div>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default PostsList;