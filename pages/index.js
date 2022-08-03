import AfterMainServices from "../components/AfterMainServices/AfterMainServices";
import CarouselImages from "../components/CarouselImages";
import Features from "../components/Features/Features";
import ImagenesCarousel from "../components/ImagenesCarousel";
import Layout from "../components/Layout";
import MainServices from "../components/MainServices";
import Schedule from "../components/Schedule";

export default function Home() {
  return (
    <Layout>
      {/* <CarouselImages /> */}
      <ImagenesCarousel />
      <MainServices />
      <AfterMainServices />
      <Schedule />
      <Features />
    </Layout> 
  )
}
