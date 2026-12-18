import { useEffect, useState } from "react";
import ProductListPresenter from "./ProductListPresenter";

const ProductListContainer = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function fetchUsers() {
    try {
      setLoading(true);
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!res.ok) {
        return setError('Something went wrong!')
      }

      const data = await res.json();
      setUsers(data);
    } catch(error) {
      setError(error?.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();

    return () => controller.abort();
  }, [])
  
  return (
    <>
      {/* <p>ProductListContainer</p> */}
      <ProductListPresenter
        users={users}
        error={error}
        loading={loading}
      />
    </>
  )
}

export default ProductListContainer;