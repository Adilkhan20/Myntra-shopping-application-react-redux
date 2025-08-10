import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import FetchItem from "../components/FetchItem";
import LoadingSpinner from "../components/LoadingSpinner";
import { useSelector } from "react-redux";
function App() {
    const fetchSlice = useSelector((state) => state.FetchStatus);
  return (
    <>
      <Header />
      <FetchItem></FetchItem>
      {fetchSlice.currentlyFetching?
      <LoadingSpinner></LoadingSpinner>
      :<Outlet />}
      <Footer />
    </>
  );
}
export default App;
