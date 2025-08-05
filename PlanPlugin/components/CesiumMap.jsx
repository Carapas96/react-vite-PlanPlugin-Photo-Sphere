import { useEffect, useRef } from "react";
import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

// Configuração necessária para Cesium funcionar corretamente
Cesium.Ion.defaultAccessToken = undefined; // Deixa vazio se não usares Cesium ion

export default function CesiumMap({onPointSelect}) {
  const cesiumContainer = useRef(null);

  useEffect(() => {
    let viewer;
    try {
      viewer = new Cesium.Viewer(cesiumContainer.current, {
        //terrainProvider: new Cesium.EllipsoidTerrainProvider(),
        imageryProvider: new Cesium.OpenStreetMapImageryProvider({
          url: "https://a.tile.openstreetmap.org/",
        }),
        //some configuration to disable
        terrainProvider: new Cesium.EllipsoidTerrainProvider(),
        baseLayer: false, // this remove tiles selector
        animation: false,
        timeline: false,
        infoBox: false,
        homeButton: false,
        selectionIndicator: false,
      });
      console.log("viewer criado status: ", viewer);

      //fly to - para fazer o fly add viewer.flyTo(entity);
      // Adiciona ponto de referência (Lisboa, por exemplo)
      //criar const entity = viewer.entities.add({});
      viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(-7.183840, 41.011650, 0),
        point: {pixelSize: 10, color: Cesium.Color.YELLOW},
        label: {
          text: "nohere",
          font: "16px sans-serif",
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          outlineWidth: 2,
          verticalOrigin: Cesium.VerticalOrigin.TOP,
          pixelOffset: new Cesium.Cartesian2(0, -20),
        },
      });

      //Example how work Polyline - the google street view use polylines to identify all road with coverage
      // is this i need for the project
      // Exemplo de polyline azul entre três pontos em Portugal
      viewer.entities.add({
        polyline: {
          positions: Cesium.Cartesian3.fromDegreesArray([
            -9.142685, 38.736946,  // Lisboa
            -8.611, 41.145,        // Porto
            -7.866, 39.823         // Castelo Branco - the line concanet the 3 lines in 1
          ]),
          width: 4,
          material: Cesium.Color.BLUE.withAlpha(0.6),
          clampToGround: true,
        }
      });

      //other polyline example
      viewer.entities.add({
        polyline: {
          positions: Cesium.Cartesian3.fromDegreesArray([
            -75, 35, -125, 35
          ]),
          width: 4,
          material: Cesium.Color.GREEN,
        }
      });

      //TODO add DataSources das vias de Portugal continental e ilhas para criar polylines que façam a cobertura real das vias terrestres
      //TODO Para isso foi necessário descarregar um ficheiro geoJson do site https://extract.bbbike.org/ - uso só para testess
      /*Vai ser necessário arrranjar um ficheiro geoJson mais fidedigno - tenho na pasta OSM localizada em \autdoorview\osm que
      contem um ficheiro osm.pbf que descarregai do geofabrik https://www.geofabrik.de/ é necessário converter para geoJson (já o tentei fazer mas nunca tive sucesso)*/
      {/* console.log('estou antes do cesium GeoJsonDataSource');
      Cesium.GeoJsonDataSource.load('../osm/bbbbike_lisboa.osm.geojson', {
        clampToGround: false
      }).then(dataSource => {
        console.log('vou add a datasource');
        viewer.dataSources.add(dataSource);
        viewer.flyTo(dataSource);
        console.log('dataSources carregadas ?: ', dataSource.entities.values.length);

        // Estilizar as vias (opcional)
        dataSource.entities.values.forEach(entity => {
          if (entity.polyline) {
            entity.polyline.material = Cesium.Color.RED;
            entity.polyline.width = 1.5;
          }

        });
      }).catch(error =>{
        console.error('erro ao carregar geoJson: ', error);
      }); */}

      // adiciona os pontos no globo
      //só pode fazer o fetch depois do viewer estar carregado e seguro
      fetch("http://localhost:8080/streetview/map/withpoints")
          .then((res) => res.json())
          .then((points) => {

            if(!viewer) throw new Error("viewer não inicializado");
            console.log("Pontos recebidos:", points);
            points.forEach((point) => {
              viewer.entities.add({
                position: Cesium.Cartesian3.fromDegrees(point.longitude, point.latitude),
                billboard: {
                  image: "https://cdn-icons-png.flaticon.com/512/252/252025.png",
                  width: 32,
                  height: 32,
                },
                properties: {
                  imageUrl: point.imageUrl,
                  id: point.id,
                  latitude: point.latitude,
                  longitude: point.longitude,
                },
                label: {
                  text: `Ponto ${point.id}`,
                  font: "14px sans-serif",
                  showBackground: true,
                  horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
                  pixelOffset: new Cesium.Cartesian2(20, 0),
                },
              });
            });

            // evento do click que vai permitir abrir a foto do local
            viewer.screenSpaceEventHandler.setInputAction((click) => {
              const picked = viewer.scene.pick(click.position);
              if (picked?.id?.properties?.imageUrl) {
                const imageUrl = picked.id.properties.imageUrl.getValue();
                const latitude = picked.id.properties.latitude.getValue();
                const longitude = picked.id.properties.longitude.getValue();
                console.log("imageurl do picked: ", imageUrl);
                //const fileName  = picked.id.properties.imageUrl.getValue();
                //const imageUrl = `http://localhost:8080/images/${fileName}`;
                onPointSelect(imageUrl); // passa os valores num array causa problem a ir buscar a imagem
              }
            }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
          })
          .catch((err) => {
            console.error("Erro ao buscar dados:", err);
          });
    } catch (err){
      console.error("erro ao carregar viewer", err);
    }
    return () => {
      if(viewer && !viewer.isDestroyed())viewer.destroy();
    };
    console.log("a destruir o viewer");
  }, [onPointSelect]);

  return (
      <div
          id="cesiumContainer"
          ref={cesiumContainer}
          style={{ width: "100%", height: "500px" }}
      />
  );
}