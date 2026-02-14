import styled from "styled-components";
import ProductCard from "./ProductCard";
import { useShop } from "./useShop";

const Cart = () => {
  const { products, total } = useShop();

  if (!products) {
    return <div>Loading...</div>;
  }

  console.log("products", products);
  return (
    <>
      <Title>Your cart total is {total}.00$</Title>

      {products.map((product, index) => {
        return <ProductCard {...product} inShop={false} key={index} />;
      })}
    </>
  );
};

export default Cart;

const Title = styled.p`
  font-weight: bold;
  font-size: 20px;
  margin-top: 20px;
  color: black;
`;
