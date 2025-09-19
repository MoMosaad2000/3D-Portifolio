
import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';

export function Astronaut(props) {
    const group = useRef();
    const { nodes, materials } = useGLTF('/models/mimic.glb');


    //const { actions } = useAnimations(animations, group)
    return (
        <group ref={group} {...props} dispose={null}>
            <group name="Sketchfab_Scene">
                <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
                    <group
                        name="2e48d19745084b86919f503dfbd6a7e4fbx"
                        rotation={[Math.PI / 2, 0, 0]}
                        scale={0.01}>
                        <group name="Object_2">
                            <group name="RootNode">
                                <group name="Mimic" rotation={[-Math.PI / 1.8, 0.5, -0.5]} scale={4}>
                                    <group name="Object_5">
                                        <primitive object={nodes._rootJoint} />
                                        <skinnedMesh
                                            name="Object_120"
                                            geometry={nodes.Object_120.geometry}
                                            material={materials.TorsoMat}
                                            skeleton={nodes.Object_120.skeleton}
                                        />
                                        <skinnedMesh
                                            name="Object_121"
                                            geometry={nodes.Object_121.geometry}
                                            material={materials.LimbsMat}
                                            skeleton={nodes.Object_121.skeleton}
                                        />
                                        <skinnedMesh
                                            name="Object_122"
                                            geometry={nodes.Object_122.geometry}
                                            material={materials.EyeMat}
                                            skeleton={nodes.Object_122.skeleton}
                                        />
                                        <group name="Object_119" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                                    </group>
                                </group>
                                <group name="MimicMesh" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                            </group>
                        </group>
                    </group>
                </group>
            </group>
        </group>
    )
}
useGLTF.preload('/models/mimic.glb');
