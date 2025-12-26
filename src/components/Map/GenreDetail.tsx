"use client";

export function GenreDetail({
    genre,
    onClose,
}: { genre: { label: string; description: string } | null; onClose: () => void }) {
    if (!genre) return null;

    return (
        <div
            style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '300px',
                background: 'rgba(20, 20, 20, 0.95)',
                backdropFilter: 'blur(10px)',
                padding: '20px',
                borderRadius: '8px',
                color: 'white',
                border: '1px solid #333',
                zIndex: 10,
                boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            }}
        >
            <button
                onClick={onClose}
                style={{
                    float: 'right',
                    background: 'none',
                    border: 'none',
                    color: '#888',
                    cursor: 'pointer',
                    fontSize: '16px',
                }}
                type="button"
            >
                ✕
            </button>
            <h2 style={{ marginTop: 0, marginBottom: '10px', color: '#ff0072' }}>{genre.label}</h2>
            <p style={{ lineHeight: '1.5', fontSize: '14px', color: '#ccc' }}>{genre.description}</p>
            <div style={{ marginTop: '20px' }}>
                <h3 style={{ fontSize: '14px', color: '#888', textTransform: 'uppercase' }}>Mock Playlist</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '10px' }}>
                    {[1, 2, 3].map((i) => (
                        <li
                            key={i}
                            style={{
                                background: '#333',
                                marginBottom: '5px',
                                padding: '8px',
                                fontSize: '12px',
                                borderRadius: '4px',
                                cursor: 'pointer',
                            }}
                        >
                            Song Example {i}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};