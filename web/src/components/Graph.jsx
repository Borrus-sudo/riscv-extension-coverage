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
                size: 18,
                font: {
                    size: 16,
                    face: 'Space Mono',
                    color: '#000',
                },
                color: {
                    background: '#04e17a',
                    border: 'var(--border)',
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
            networkRef.current = new Network(
                containerRef.current,
                data,
                options,
            );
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
            <h2 className="text-xl font-heading">Graph</h2>
            <p className="mt-2 text-sm text-muted-foreground">
                Extensions having instructions in common!
            </p>
            <div
                ref={containerRef}
                className="mt-6 h-[520px] w-full rounded-base border-2 border-border bg-background"
            />
        </section>
    );
}
