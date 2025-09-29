import React, { useState, useEffect } from "react"
import api from "./api";

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    date: "",
    is_income: false,
    description: "",
  });

  const fetchTransactions = async () => {
    try {
      const response = await api.get("/transactions/");
      setTransactions(response.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } 
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleInputChange = (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setFormData({...formData, [event.target.name]: value });
  };

  const handleFormSubmit = async (event) => { 
    event.preventDefault();
    await api.post("/transactions/", formData);
    setFormData({
      amount: "",
      category: "",
      date: "",
      is_income: false,
      description: "",
    });
    fetchTransactions();
  };

  return (
    <div>
      {/* Navigation */}
      <nav className="navbar navbar-dark bg-primary">
        <a className="navbar-brand" href="/">Finance App</a>
      </nav>

      {/* Single Form Container */}
      <div className="container">
        <form onSubmit={handleFormSubmit}>
          
          {/* Amount Field */}
          <div className="mb-3 mt-4">
            <label className="form-label">Amount</label>
            <input 
              type="text" 
              className="form-control" 
              id="amount" 
              name='amount' 
              value={formData.amount} 
              onChange={handleInputChange}
            />
          </div>

          {/* Description Field */}
          <div className="mb-3">
            <label className="form-label">Description</label>
            <input 
              type="text" 
              className="form-control" 
              id="description" 
              name='description' 
              value={formData.description} 
              onChange={handleInputChange}
            />
          </div>

          {/* Category Field */}
          <div className="mb-3">
            <label className="form-label">Category</label>
            <input 
              type="text" 
              className="form-control" 
              id="category" 
              name='category' 
              value={formData.category} 
              onChange={handleInputChange}
            />
          </div>

          {/* Date Field */}
          <div className="mb-3">
            <label className="form-label">Date</label>
            <input 
              type="text" 
              className="form-control" 
              id="date" 
              name='date' 
              value={formData.date} 
              onChange={handleInputChange}
            />
          </div>

          {/* Income Checkbox - FIXED */}
          <div className="mb-3">
            <div className="form-check">
              <input 
                type='checkbox' 
                className="form-check-input"
                id='is_income' 
                name='is_income'  
                checked={formData.is_income} // Changed from value to checked
                onChange={handleInputChange}
              />
              <label htmlFor="is_income" className="form-check-label">
                Is Income?
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button type='submit' className="btn btn-primary">Submit</button>
        </form>
      </div>

      {/* Transactions List (Optional) */}
      <div className="container mt-4">
        <h3>Transactions</h3>
        <ul className="list-group">
          {transactions.map(transaction => (
            <li key={transaction.id} className="list-group-item">
              {transaction.description} - ${transaction.amount}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;