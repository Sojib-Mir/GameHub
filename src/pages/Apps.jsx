import MyContainer from "../components/MyContainer";
import { useLoaderData } from "react-router";
import App from "./App";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Apps = () => {
  const data = useLoaderData();
  UseTitle("Game-Apps || Gamehub");
  return (
    <Animotion>
      <MyContainer>
        <Animotion><MyContainer className="max-w-7xl p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mx-auto">
          {data.map((singleApp) => (
            <App key={singleApp.id} singleApp={singleApp} />
          ))}
        </MyContainer></Animotion>
      </MyContainer>
    </Animotion>
  );
};

export default Apps;
