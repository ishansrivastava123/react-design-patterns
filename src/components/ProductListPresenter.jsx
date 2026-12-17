/* eslint-disable react-hooks/purity */
import Loader from "./common/Loader"

const ProductListPresenter = ({ users, error, loading }) => {
  if (loading) {
    return <Loader message='Loading Users' />
  }

  if (error) {
    return <Error message={error} />
  }
  
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        border: '8px double white',
        borderRadius: '10px',
        margin: '20px auto',
        padding: '20px'
      }}
    >
      {
        users.map((user) => (
          <div
            style={{
              border: '2px solid #555',
              borderRadius: '5px',
              margin: '20px',
              padding: '10px'
            }}
          >
            <p className="counter">Name: {user.name}</p>
            <p style={{ fontSize: 14, margin: '10px auto' }}>Email: {user.email}</p>
            <img
              height="200px"
              width="200px"
              src={`https://i.pravatar.cc/${Math.floor(Math.random() * 100) + 200}`}
              alt="Random Users"
              style={{ borderRadius: '5px' }}
            />
          </div>
        ))
      }
    </div>
  )
}

export default ProductListPresenter