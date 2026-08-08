import HeroHome from "../components/HeroHome";
import WhyChoose from "../components/WhyChoose";
import LatestPost from "../components/LatestPost";

function Home() {
  return (
    <>
      <HeroHome />
      <WhyChoose />
      <LatestPost limit={3} />
    </>
  );
}

export default Home;
