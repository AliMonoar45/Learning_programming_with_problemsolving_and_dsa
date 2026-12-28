import Unauthorized from "./Unauthorized";

const Greetings = ({
  greet = "Hello",
  name = "Bangladesh",
  isLogedin = false,
}) => {
  if (!isLogedin) {
    return <Unauthorized name={name} />;
  }

  return (
    <div className="greating-card">
      <h3 className="demo">
        {greet}, {name}
      </h3>
    </div>
  );
};

export default Greetings;
