import styled from "styled-components";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Products from "./Products";
import Cart from "./Cart";
import { ShopProvider } from "./ShopContext";

const App = () => {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Wrapper>
          <LinksWrapper>
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
          </LinksWrapper>

          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Wrapper>
      </BrowserRouter>
    </ShopProvider>
  );
};

export default App;

// Стили остаются без изменений
const Wrapper = styled.div`
  font-family: "Roboto";
  margin: 40px;

  display: grid;
  row-gap: 20px;
  justify-content: center;
`;

const LinksWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-evenly;

  a {
    text-decoration: none;
    color: #bb7250;

    &:hover {
      color: #bb7250;
      font-weight: bold;
      text-decoration: underline;
    }
  }
`;
