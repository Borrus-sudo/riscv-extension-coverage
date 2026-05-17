import { useMemo, useState } from 'react';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import instructions from '@/data/instructions.json';

const PAGE_SIZE = 10;

export default function Instructions() {
    const rows = useMemo(
        () =>
            [...instructions].sort(
                (a, b) => b.extensions.length - a.extensions.length,
            ),
        [],
    );
    const [pageIndex, setPageIndex] = useState(0);
    const pageCount = Math.ceil(rows.length / PAGE_SIZE);
    const startIndex = pageIndex * PAGE_SIZE;
    const pageRows = rows.slice(startIndex, startIndex + PAGE_SIZE);

    const visiblePages = useMemo(() => {
        const totalPages = pageCount;
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i);
        }
        if (pageIndex <= 2) {
            return [0, 1, 2, 3];
        }
        if (pageIndex >= totalPages - 3) {
            return [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1];
        }
        return [pageIndex - 1, pageIndex, pageIndex + 1];
    }, [pageCount, pageIndex]);

    return (
        <section className="rounded-base border-2 border-border bg-card p-6 shadow-shadow">
            <h2 className="text-xl font-heading">Instructions</h2>
            <p className="mt-2 text-sm text-muted-foreground">
                Instructions present in more than one extension.
            </p>
            <div className="mt-6 text-left">
                <Table>
                    <TableCaption>
                        Sorted by extension count (highest first).
                    </TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Instruction</TableHead>
                            <TableHead>Extension count</TableHead>
                            <TableHead>Extensions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pageRows.map((record) => (
                            <TableRow key={record.name}>
                                <TableCell className="font-heading text-base">
                                    {record.name}
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">
                                    {record.extensions.length}
                                </TableCell>
                                <TableCell className="text-sm">
                                    {record.extensions.join(', ')}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <span className="block text-center">
                    Showing {startIndex + 1}-
                    {Math.min(startIndex + PAGE_SIZE, rows.length)} of{' '}
                    {rows.length}
                </span>
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    setPageIndex((prev) =>
                                        Math.max(prev - 1, 0),
                                    );
                                }}
                                className={
                                    pageIndex === 0
                                        ? 'pointer-events-none opacity-50'
                                        : ''
                                }
                            />
                        </PaginationItem>
                        {visiblePages[0] > 0 && (
                            <PaginationItem>
                                <PaginationLink
                                    href="#"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setPageIndex(0);
                                    }}
                                >
                                    1
                                </PaginationLink>
                            </PaginationItem>
                        )}
                        {visiblePages[0] > 1 && (
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )}
                        {visiblePages.map((page) => (
                            <PaginationItem key={page}>
                                <PaginationLink
                                    href="#"
                                    isActive={page === pageIndex}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setPageIndex(page);
                                    }}
                                >
                                    {page + 1}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                        {visiblePages[visiblePages.length - 1] <
                            pageCount - 2 && (
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )}
                        {visiblePages[visiblePages.length - 1] <
                            pageCount - 1 && (
                            <PaginationItem>
                                <PaginationLink
                                    href="#"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setPageIndex(pageCount - 1);
                                    }}
                                >
                                    {pageCount}
                                </PaginationLink>
                            </PaginationItem>
                        )}
                        <PaginationItem>
                            <PaginationNext
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    setPageIndex((prev) =>
                                        Math.min(prev + 1, pageCount - 1),
                                    );
                                }}
                                className={
                                    pageIndex === pageCount - 1
                                        ? 'pointer-events-none opacity-50'
                                        : ''
                                }
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </section>
    );
}
