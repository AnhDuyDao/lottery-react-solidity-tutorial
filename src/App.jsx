import { useState, useEffect } from "react";

import "./App.css";

import lottery from "./lottery";
import web3 from "./web3";

function App() {
   const [manager, setManager] = useState("");
   const [players, setPlayers] = useState([]);
   const [balance, setBalance] = useState("");
   const [value, setValue] = useState("");
   const [message, setMessage] = useState("");

   useEffect(() => {
      const fetchManager = async () => {
         const managerAddress = await lottery.methods.manager().call();
         console.log(managerAddress);
         setManager(managerAddress);
      };
      fetchManager();
   }, []);

   useEffect(() => {
      const fetchPlayers = async () => {
         const players = await lottery.methods.getPlayers().call();
         console.log(players);
         setPlayers(players);
      };
      fetchPlayers();
   }, []);

   useEffect(() => {
      const fetchBalance = async () => {
         const balance = await web3.eth.getBalance(lottery.options.address);
         console.log(balance);
         setBalance(balance);
      };
      fetchBalance();
   }, []);

   const handleSubmit = async (event) => {
      event.preventDefault();
      const accounts = await web3.eth.getAccounts();
      setMessage("Waiting on transaction success...");
      await lottery.methods.enter().send({
         from: accounts[0],
         value: web3.utils.toWei(value, "ether"),
      });
      setMessage("You have been entered!");
      setValue("");
   };

   const handleClick = async () => {
      const accounts = await web3.eth.getAccounts();

      setMessage("Waiting on transaction success...");

      await lottery.methods.pickWinner().send({
         from: accounts[0],
      });
      setMessage("A winner has been picked!");
   };

   return (
      <>
         <div>
            <h2>Lottery Contract</h2>
            <p>This contract is managed by {manager}</p>
            <p>
               There are currently {players.length} people entered, competing to
               win {web3.utils.fromWei(balance, "ether")} ether!
            </p>
            <hr />
            <form onSubmit={handleSubmit}>
               <h4>Want to try your luck?</h4>
               <div>
                  <label htmlFor="">Amount of ether to enter</label>
                  <input
                     value={value}
                     onChange={(e) => setValue(e.target.value)}
                  />
               </div>
               <button type="submit">Enter</button>
            </form>
            <hr />
            <h4>Ready to pick a winner?</h4>
            <button onClick={handleClick}>Pick a winner!</button>
            <hr />
            <h1>{message}</h1>
         </div>
      </>
   );
}

export default App;
