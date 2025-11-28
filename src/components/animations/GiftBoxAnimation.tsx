import { useEffect, useRef } from 'react'
import './GiftBoxAnimation.css'

interface GiftBoxAnimationProps {
  boxColor?: string
  ribbonColor?: string
  bowColor?: string
  size?: number
}

function GiftBoxAnimation({ 
  boxColor = 'hsl(10 90% 90%)',
  ribbonColor = 'hsl(15 100% 50%)',
  bowColor = 'hsl(10 80% 50%)',
  size = 100
}: GiftBoxAnimationProps) {
  const sceneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.style.setProperty('--size', `${size}px`)
      sceneRef.current.style.setProperty('--box', boxColor)
      sceneRef.current.style.setProperty('--ribbon', ribbonColor)
      sceneRef.current.style.setProperty('--bow', bowColor)
    }
  }, [size, boxColor, ribbonColor, bowColor])

  return (
    <div className="gift-box-animation-wrapper">
      <div className="scene" ref={sceneRef}>
        <div className="drop-shadow"></div>
        <div className="shadow"></div>
        
        <div className="gift-slider">
          <div className="gift-riser">
            <div className="gift">
              <div className="cuboid">
                <div className="cuboid__side"></div>
                <div className="cuboid__side"></div>
                <div className="cuboid__side"></div>
                <div className="cuboid__side"></div>
                <div className="cuboid__side"></div>
                <div className="cuboid__side">
                  <div className="lid">
                    <div className="cuboid">
                      <div className="cuboid__side"></div>
                      <div className="cuboid__side"></div>
                      <div className="cuboid__side"></div>
                      <div className="cuboid__side"></div>
                      <div className="cuboid__side">
                        <div className="bobble">
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                          <div className="bobble__segment"></div>
                        </div>
                      </div>
                      <div className="cuboid__side"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tumble-drop">
          <div className="tumble-gift">
            <div className="tumbler">
              <div className="tumble tumble--one">
                <div className="tumble tumble--two">
                  <div className="tumble tumble--three">
                    <div className="tumble tumble--four">
                      <div className="tumble tumble--five">
                        <div className="tumble tumble--six">
                          <div className="tumble tumble--seven">
                            <div className="tumble tumble--eight">
                              <div className="inner-gift">
                                <div className="cuboid">
                                  <div className="cuboid__side"></div>
                                  <div className="cuboid__side"></div>
                                  <div className="cuboid__side"></div>
                                  <div className="cuboid__side"></div>
                                  <div className="cuboid__side"></div>
                                  <div className="cuboid__side">
                                    <div className="lid">
                                      <div className="cuboid">
                                        <div className="cuboid__side"></div>
                                        <div className="cuboid__side"></div>
                                        <div className="cuboid__side"></div>
                                        <div className="cuboid__side"></div>
                                        <div className="cuboid__side">
                                          <div className="bobble">
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                            <div className="bobble__segment"></div>
                                          </div>
                                        </div>
                                        <div className="cuboid__side"></div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GiftBoxAnimation

