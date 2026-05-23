
import React from 'react';
import { SITE_NAME } from "../app/Head";
import LayoutWrapper from './LayoutWrapper';
import Banner from "./section/home1/Banner";
import Feature from "./section/home1/Feature";
import About from "./section/home1/About";
import Service from "./section/home1/Service";
import ChooseUs from "./section/home1/ChooseUs";
import Funfact from "./section/home1/Funfact";
import Video from "./section/home1/Video";
import Teams from "./section/home1/Teams";
import Feature2 from "./section/home1/Feature2";
import Testimonial from "./section/home1/Testimonial";
import Faqs from "./section/home1/Faqs";
import News from "./section/home1/News";
import Contact from "./section/home1/Contact";
import Clients from "./section/home1/Clients";

export const metadata = {
  title: `Home Layout1 || ${SITE_NAME}`,
};

const Home: React.FC = (): JSX.Element => {
    return (
        <>
        <LayoutWrapper>
            <Banner />
            <Feature />
            <About />
            <Service />
            <ChooseUs />
            <Funfact />
            <Video />
            <Teams />
            <Feature2 />
            <Testimonial />
            <Faqs />
            <News />
            <Contact />
            <Clients />
        </LayoutWrapper>
        </>
    );
};

export default Home;