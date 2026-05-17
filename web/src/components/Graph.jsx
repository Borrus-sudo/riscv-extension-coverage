import { useEffect, useRef } from 'react';
import { Network } from 'vis-network';
import graphData from '@/data/graph.json';

export default function Graph() {
    const containerRef = useRef(null);
    const networkRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) {
            return;
        }

        const data = {
            nodes: graphData.nodes,
            edges: graphData.edges,
        };

        const options = {
            autoResize: true,
            nodes: {
                shape: 'dot',
                size: 16,
                font: {
                    size: 12,
                    face: 'Space Mono',
                },
                borderWidth: 2,
            },
            edges: {
                width: 2,
                color: '#111',
                smooth: true,
            },
            physics: {
                stabilization: false,
            },
            interaction: {
                hover: true,
            },
        };

        if (networkRef.current) {
            networkRef.current.setData(data);
            networkRef.current.setOptions(options);
        } else {
            networkRef.current = new Network(containerRef.current, data, options);
        }

        return () => {
            if (networkRef.current) {
                networkRef.current.destroy();
                networkRef.current = null;
            }
        };
    }, []);

    return (
        <section className="rounded-base border-2 border-border bg-card p-6 shadow-shadow">
            <h2 className="text-xl font-heading">graph</h2>
            <p className="mt-2 text-sm text-muted-foreground">
                Instruction extension network built from the graph dataset.
            </p>
            <div
                ref={containerRef}
                className="mt-6 h-[520px] w-full rounded-base border-2 border-border bg-background"
            />
        </section>
    );
}
