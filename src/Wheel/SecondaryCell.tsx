import type { FeelingsWheelProps } from './Wheel';
import './SecondaryCell.css';
import { darkenColor } from '../utils/colorUtils';

interface SecondaryCellProps extends FeelingsWheelProps {
    secondary: Record<string, any>;
    backgroundColor: string;
}

interface TertiaryCellProps extends FeelingsWheelProps {
    tertiary: Record<string, any>;
    backgroundColor: string;
}

export default function SecondaryCell({rotation, onRotationChange, secondary, backgroundColor} : SecondaryCellProps) {
    const secondaryColor = darkenColor(backgroundColor, 0.15);
    const secondaryHoverColor = darkenColor(backgroundColor, 0.4);
    const cells = [];
    for (const key in secondary) {
        if (key == "angle") {
            continue
        }
        cells.push(
            <tr 
                key={key} 
                onClick={(e) => {
                    e.stopPropagation();
                    onRotationChange(secondary[key]["angle"]);
                }}
                className="secondary-cell-row"
                style={{
                    '--background-color': secondaryColor,
                    '--secondary-hover-color': secondaryHoverColor
                } as React.CSSProperties & { '--secondary-hover-color': string }}
            >
                <td className="secondary-cell-content">
                    {key}
                    <TertiaryCell
                    rotation={rotation}
                    onRotationChange={onRotationChange}
                    tertiary={secondary[key]}
                    backgroundColor={backgroundColor}
                    />
                </td>
            </tr>
        );
    }
    
    return (
        <div className="secondary-cell-container">
            <table className="secondary-cell-table">
                <tbody>
                    {cells}
                </tbody>
            </table>
        </div>
    )
}

function TertiaryCell({rotation, onRotationChange, tertiary, backgroundColor}: TertiaryCellProps) {
    const tertiaryColor = darkenColor(backgroundColor, 0.3);
    const tertiaryHoverColor = darkenColor(backgroundColor, 0.5);
    
    const cells = [];
    for (const key in tertiary) {
        if (key == "angle") {
            continue
        }
        cells.push(                    
                <div className="tertiary-cell-row"
                    key={key} 
                    onClick={(e) => {
                        e.stopPropagation();
                        onRotationChange(tertiary[key]["angle"]);
                    }}
                    style={{
                        '--background-color': tertiaryColor,
                        '--tertiary-hover-color': tertiaryHoverColor
                    } as React.CSSProperties & { '--tertiary-hover-color': string }}
                    >
                    <div className="tertiary-cell-content">
                        {key}
                    </div>
                </div>
        )
    }

    return (
        <div className="tertiary-cell-container">
            <div className="tertiary-cell-table">
                {cells}
            </div>
        </div>
    )
}

