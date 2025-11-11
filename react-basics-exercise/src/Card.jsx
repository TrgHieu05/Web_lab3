export default function Card({title, children}) {
    return (
        <div style={{
            border: '2px solid #003477ff',
            borderRadius: '10px',
            padding: '10px',
            margin: '10px',
            backgroundColor: '#f9f9f9',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#2282ffff',
        }}> 
            <h3 className="card-title">{title}</h3>
            <hr style={{width: '80%'}}></hr>
            <div className="card-content">
                {children}
            </div>
        </div>
    )
}