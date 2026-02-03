import React from 'react';


const Error = () => {
    return (
        <div className="error" style={{ display: 'flex',flexDirection:"column", justifyContent: 'center', margin: '50px', alignItems: 'center', padding: '20px', borderRadius: '10px', backgroundColor: '#f8d7da', color: '#721c24' }}>
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you are looking for does not exist.</p>
        </div>
    );
}

export default Error;