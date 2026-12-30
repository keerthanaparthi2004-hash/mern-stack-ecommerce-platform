const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className='footer'>
      <p>ShopKart &copy; {year}</p>
      <p>Best products at the best prices</p>
    </footer>
  );
};

export default Footer;