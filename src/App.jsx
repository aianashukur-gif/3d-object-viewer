import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center, Bounds, Grid } from '@react-three/drei'
import './App.css'

function Car() {
  const { scene } = useGLTF('/models/car.glb')
  return <primitive object={scene} />
}

export default function App() {
  return (
    <div className="app">
      <header>
        <h2>OBJECT 3D</h2>
        <span>Interactive Model Viewer</span>
      </header>

      <main>
        <section className="viewer">
          <Canvas camera={{ position: [5, 3, 5], fov: 45 }}>
            <color attach="background" args={['#15171c']} />

            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 8, 5]} intensity={3} />

            <Suspense fallback={null}>
              <Bounds fit clip observe margin={1.5}>
                <Center bottom>
                  <Car />
                </Center>
              </Bounds>
            </Suspense>

            <Grid
              infiniteGrid
              fadeDistance={20}
              cellColor="#30343b"
              sectionColor="#505661"
            />

            <OrbitControls makeDefault />
          </Canvas>

          <div className="hint">
            ЛКМ — вращение | Колёсико — масштаб | ПКМ — перемещение
          </div>
        </section>

        <aside className="info">
          <span className="category">AUTOMOTIVE COLLECTION</span>

          <h1>Pixel Sport Car</h1>

          <p className="description">
            Спортивный автомобиль в стилистике Low Poly
            с пиксельным оформлением.
          </p>

          <h3>Характеристики модели</h3>

          <div className="spec">
            <span>Категория</span>
            <b>Автомобиль</b>
          </div>

          <div className="spec">
            <span>Стиль</span>
            <b>Low Poly</b>
          </div>

          <div className="spec">
            <span>Формат</span>
            <b>GLB</b>
          </div>

          <div className="spec">
            <span>Версия glTF</span>
            <b>2.0</b>
          </div>

          <div className="spec">
            <span>Количество мешей</span>
            <b>6</b>
          </div>

          <div className="spec">
            <span>Обзор</span>
            <b>360°</b>
          </div>

          <p className="author">
            Автор модели: egor.zuyev33
          </p>
        </aside>
      </main>
    </div>
  )
}