import AfterMainServices from "../components/AfterMainServices/AfterMainServices";
import CarouselImages from "../components/CarouselImages";
import Features from "../components/Features/Features";
import Layout from "../components/Layout";
import MainServices from "../components/MainServices";
import Schedule from "../components/Schedule";

export default function Home() {
  return (
    <Layout>
      <CarouselImages />
      <MainServices />
      <AfterMainServices />
      <Schedule />
      <Features />
    </Layout> 
  )
}
