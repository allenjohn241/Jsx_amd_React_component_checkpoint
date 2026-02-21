import { Card, Container } from "react-bootstrap";
import Name from "./name";
import Price from "./price";
import Description from "./description";
import Image from "./image";

const firstName = "Allen";

function App() {
  return (
    <>
      <Container className="d-flex flex-column align-items-center mt-5">

        <Card style={{ width: "22rem" }} className="shadow-lg p-3">
          <Image />
          <Card.Body>
            <Name />
            <Price />
            <Description />
          </Card.Body>
        </Card>

        <div className="mt-4 text-center">
          <h4>
            Hello, {firstName ? firstName : "there!"}
          </h4>

          {firstName && (
            <img
              src="https://i.pravatar.cc/150"
              alt="profile"
              style={{
                marginTop: "10px",
                borderRadius: "50%",
                width: "80px"
              }}
            />
          )}
        </div>

      </Container>
    </>
  );
}

export default App;
