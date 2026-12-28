const Greetings = ({greet,name}) => {
  //const currentYear = new Date().getFullYear();
  // console.log(props);
  return (
    <>
      <div className="greating-card">
        <h3 className="demo">
          {greet} ,{name}
        </h3>
      </div>
    </>
  );
};

export default Greetings;
