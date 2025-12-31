import React from 'react';
import angles from '../assets/angles.json'
import type { FeelingsWheelProps } from './Wheel';
import SecondaryCell from './SecondaryCell';
import { darkenColor } from '../utils/colorUtils';
import './Table.css';

interface TableProperties {
    keyName: string;
    keyObject: object
    backgroundColor: string;
    rotation: number;
    onRotationChange: (angle: number) => void;
    angle: number;
}

export default function Table({rotation, onRotationChange} : FeelingsWheelProps) {
    const cells = [
        <PrimaryTable 
            keyName="Happy" 
            keyObject={angles.Happy} 
            backgroundColor="#e88605" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Happy["angle"]}
        />
        ,
        <PrimaryTable 
            keyName="Surprised" 
            keyObject={angles.Surprised} 
            backgroundColor="#49745f" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Surprised["angle"]}
        />
        ,
        <PrimaryTable 
            keyName="Bad" 
            keyObject={angles.Bad} 
            backgroundColor="#522f7a" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Bad["angle"]}
        />
        ,
        <PrimaryTable 
            keyName="Fearful" 
            keyObject={angles.Fearful} 
            backgroundColor="#d1288b" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Fearful["angle"]}
        />
        ,
        <PrimaryTable 
            keyName="Angry" 
            keyObject={angles.Angry} 
            backgroundColor="#cf2d3e" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Angry["angle"]}
        />
        ,
        <PrimaryTable 
            keyName="Disgusted" 
            keyObject={angles.Disgusted} 
            backgroundColor="#b35c30" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Disgusted["angle"]}
        />
        ,
        <PrimaryTable 
            keyName="Sad" 
            keyObject={angles.Sad} 
            backgroundColor="#332b54" 
            rotation={rotation} 
            onRotationChange={onRotationChange} 
            angle={angles.Sad["angle"]}
        />
    ]
    
    return (
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
            <tbody>
                <tr>
                    {cells}
                </tr>
            </tbody>
        </table>
    )
}

function PrimaryTable({keyName, keyObject, backgroundColor,  rotation, onRotationChange, angle}: TableProperties) : React.ReactElement
{    
    const hoverColor = darkenColor(backgroundColor, 0.3);
    
    return(
        <td
            key={keyName}
            onClick={() => onRotationChange(angle)}
            className="primary-cell"
            style={{
                '--background-color': backgroundColor,
                '--hover-color': hoverColor
            } as React.CSSProperties & { '--hover-color': string }}
        >
            {keyName}
            <SecondaryCell
            rotation={rotation}
            onRotationChange={onRotationChange}
            secondary={keyObject}
            backgroundColor={backgroundColor}
            />
        </td>
    )
}