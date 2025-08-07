import React from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { Card } from 'react-native-elements';
import Svg, { Line, Circle, Polygon, Text as SvgText } from 'react-native-svg';

const categories = [
    'Physical',
    'Financial',
    'Business',
    'Lifestyle',
    'Mental',
    'Spiritual',
    'Family',
    'Relationship'
];

const AssesssmentGrid = ({ data }) => {
    const size = 300;
    const center = size / 2;
    const numLevels = 10;
    const radius = center - 20;
    const angleStep = (2 * Math.PI) / categories.length;

    const polarToCartesian = (angle, level) => {
        const r = (level / numLevels) * radius;
        return {
            x: center + r * Math.sin(angle),
            y: center - r * Math.cos(angle),
        };
    };

    const points = categories.map((category, i) => {
        const angle = i * angleStep;
        const level = data[category] || 0;
        return polarToCartesian(angle, level);
    });

    const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

    return (
        <Card>
            <Card.Title style={{ fontSize: 16, marginBottom: 10 }}>Assessment Grid</Card.Title>
            <Card.Divider />
            <Svg height={size} width={size}>
                {/* Radial lines and ticks */}
                {categories.map((category, i) => {
                    const angle = i * angleStep;
                    const outer = polarToCartesian(angle, numLevels);
                    return (
                        <React.Fragment key={category}>
                            {/* Axis line */}
                            <Line x1={center} y1={center} x2={outer.x} y2={outer.y} stroke="black" />
                            {/* Label */}
                            <SvgText
                                x={outer.x}
                                y={outer.y}
                                fontSize="10"
                                textAnchor="middle"
                            >
                                {category}
                            </SvgText>
                        </React.Fragment>
                    );
                })}

                {/* Polygon connecting points */}
                <Polygon points={polygonPoints} fill="rgba(0, 150, 255, 0.3)" stroke="blue" strokeWidth={2} />

                {/* Data points */}
                {points.map((p, i) => (
                    <Circle key={i} cx={p.x} cy={p.y} r={4} fill="blue" />
                ))}
            </Svg>
        </Card>
    )
}

export default AssesssmentGrid;