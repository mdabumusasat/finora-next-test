import React from "react";
import { SITE_NAME } from "../Head";
import LayoutWrapper from "../LayoutWrapper";
import PageTitle from "../components/PageTitle";
import About from "../section/home1/About";
import Service from "../section/home1/Service";
import ChooseUs from "../section/home1/ChooseUs";
import Funfact from "../section/home1/Funfact";
import Video from "../section/home1/Video";
import Teams from "../section/about/Teams";

export const metadata = {
  title: `About Pages || ${SITE_NAME}`,
};

const AboutPage: React.FC = (): JSX.Element => {
    return (
        <>
        <LayoutWrapper>
            <PageTitle pageName="About Us" />
            <About />
            <Service />
            <ChooseUs />
            <Funfact />
            <Video />
            <Teams />
        </LayoutWrapper>
        </>
    );
};

export default AboutPage;