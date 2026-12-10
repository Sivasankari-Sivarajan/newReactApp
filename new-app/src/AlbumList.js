import {useState, useEffect} from 'react';

export default function AlbumList() {
    const [albums, setAlbums] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/albums')
            .then(response => response.json())
            .then(data => setAlbums(data))
            .catch(error => console.error('Error fetching albums:', error));
    }, []);

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>User ID</th>
                        <th>Id</th>
                        <th>Title</th>
                    </tr>
                </thead>
                <tbody>
                    {albums.map(album => (
                        <tr key={album.id}>
                            <td>{album.userId}</td>
                            <td>{album.id}</td>
                            <td>{album.title}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}