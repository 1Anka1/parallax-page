import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import { Firefly } from '../Firefly/Firefly';

//style + IMG
import style from './ParallaxLayers.module.css';
import layerBase from '../../assets/img/layer-base.png';
import layerMiddle from '../../assets/img/layer-middle.png';
import layerFront from '../../assets/img/layer-front.png';
import layerGround from '../../assets/img/layer-ground.png';
import layerDungeon from '../../assets/img/layer-dungeon.jpg';

export const ParallaxLayers = () => {
  return (
    <Parallax pages={1.5} className={style.parallaxContentLayer}>
      <ParallaxLayer offset={0} speed={1}>
        <div
          className={`${style.layer} ${style.layerBase}`}
          style={{ backgroundImage: `url(${layerBase})` }}
        />
      </ParallaxLayer>

      <ParallaxLayer offset={0} speed={1.1}>
        <div
          className={`${style.layer} ${style.layerMiddle}`}
          style={{ backgroundImage: `url(${layerMiddle})` }}
        />
      </ParallaxLayer>

      <ParallaxLayer offset={0} speed={1.2}>
        <div
          className={`${style.layer} ${style.layerFront}`}
          style={{ backgroundImage: `url(${layerFront})` }}
        />
      </ParallaxLayer>

      <ParallaxLayer offset={0} speed={1.2}>
        <div className={style.layerHeader}>
          <h1 className={style.layersTitle}>Welcome to the</h1>
          <p className={style.layersCaption}>Fairy Forest</p>
        </div>
      </ParallaxLayer>

      <ParallaxLayer offset={0} speed={1}>
        <Firefly x={300} />
        <Firefly x={-300} />
      </ParallaxLayer>

      <ParallaxLayer offset={0.5} speed={1.2}>
        <div
          className={`${style.layerGround} ${style.layerGround}`}
          style={{ backgroundImage: `url(${layerGround})` }}
        />
      </ParallaxLayer>

      <ParallaxLayer offset={0.98} speed={1}>
        <div
          className={`${style.layer} ${style.layerDungeon}`}
          style={{ backgroundImage: `url(${layerDungeon})` }}
        />
      </ParallaxLayer>

      <ParallaxLayer offset={0.99} speed={1.2}>
        <div className={style.layerHeader}>
          <p className={style.layersCaption}>
            This is an example of working with the Parallax effect.
          </p>
          <footer className={style.copy}>© Anna Kasianenko</footer>
        </div>
      </ParallaxLayer>
    </Parallax>
  );
};
