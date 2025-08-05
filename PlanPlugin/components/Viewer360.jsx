import { useEffect, useRef } from "react";
import {Viewer} from "@photo-sphere-viewer/core";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/plan-plugin/index.css";
import {PlanPlugin}  from "@photo-sphere-viewer/plan-plugin";


export default function Viewer360({imageUrl}) {

  const containerRef = useRef(null);

  //Simple 360º viewer------------------------

  {/* useEffect(() => {
    console.log("imageurl: ", imageUrl);

    const viewer = new Viewer({
      container: containerRef.current,
      panorama: imageUrl,
    });

    return () => viewer.destroy();
  }, [imageUrl]); */}

   //todo aca por não funcionar porque vem tudo dentro de um array é necessário ir buscar o que se pretende.
  //TestPlanPlugin----------------------------------


  useEffect(() => {
    console.log("dados passados: ",imageUrl);

    const viewer = new Viewer({
      container: containerRef.current,
      panorama: imageUrl,
      loadingImg: imageUrl, // mostra a imagem do local quando está a carregar os dados
      caption: 'caption',

      plugins:[
        PlanPlugin.withConfig({
          defaultZoom:10,
          coordinates:[-7.18384, 41.01165],
          bearing:'120deg'
        }),
      ],
    });

    return () => viewer.destroy();
  }, [imageUrl]);



  return (
      <div
          ref={containerRef}
          style={{ width: "100%", height: "400px", marginTop: "1rem" }}
      />
  );
}


