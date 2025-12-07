import { useEffect } from 'react';

import Section1 from '../../app/UI/Inicio/inicio';

export default function Route(){

    useEffect(() => {
        window.scrollTo(0, 0);
      }, []);

    return (
    <>

        <Section1/>
    </>
    )
}