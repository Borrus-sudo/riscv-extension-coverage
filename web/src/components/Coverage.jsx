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
import coverage from '@/data/coverage.json';

const PAGE_SIZE = 10;

function usePagination(items) {
    const [pageIndex, setPageIndex] = useState(0);
    const pageCount = Math.ceil(items.length / PAGE_SIZE);
    const startIndex = pageIndex * PAGE_SIZE;
    const pageRows = items.slice(startIndex, startIndex + PAGE_SIZE);

    const visiblePages = useMemo(() => {
        if (pageCount <= 5) {
            return Array.from({ length: pageCount }, (_, i) => i);
        }
        if (pageIndex <= 2) {
            return [0, 1, 2, 3];
        }
        if (pageIndex >= pageCount - 3) {
            return [pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1];
        }
        return [pageIndex - 1, pageIndex, pageIndex + 1];
    }, [pageCount, pageIndex]);

    return {
        pageIndex,
        setPageIndex,
        pageCount,
        startIndex,
        pageRows,
        visiblePages,
    };
}

function PaginationControls({
    pageIndex,
    pageCount,
    startIndex,
    totalCount,
    visiblePages,
    onPageChange,
}) {
    return (
        <div className="mt-4 space-y-3 text-sm text-muted-foreground">
            <span className="block text-center">
                Showing {startIndex + 1}-
                {Math.min(startIndex + PAGE_SIZE, totalCount)} of {totalCount}
            </span>
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            href="#"
                            onClick={(event) => {
                                event.preventDefault();
                                onPageChange(Math.max(pageIndex - 1, 0));
                            }}
                            className={
                                pageIndex === 0 ? 'pointer-events-none opacity-50' : ''
                            }
                        />
                    </PaginationItem>
                    {visiblePages[0] > 0 && (
                        <PaginationItem>
                            <PaginationLink
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    onPageChange(0);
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
                                    onPageChange(page);
                                }}
                            >
                                {page + 1}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    {visiblePages[visiblePages.length - 1] < pageCount - 2 && (
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                    )}
                    {visiblePages[visiblePages.length - 1] < pageCount - 1 && (
                        <PaginationItem>
                            <PaginationLink
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    onPageChange(pageCount - 1);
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
                                onPageChange(Math.min(pageIndex + 1, pageCount - 1));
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
    );
}

function Coverage() {
    const common = useMemo(
        () => [...coverage.common].sort((a, b) => a.localeCompare(b)),
        [],
    );
    const manual = useMemo(
        () => [...coverage.only_manual].sort((a, b) => a.localeCompare(b)),
        [],
    );
    const instr = useMemo(
        () => [...coverage.only_instr_dict].sort((a, b) => a.localeCompare(b)),
        [],
    );

    const commonPagination = usePagination(common);
    const manualPagination = usePagination(manual);
    const instrPagination = usePagination(instr);

    return (
        <section className="rounded-base border-2 border-border bg-card p-6 shadow-shadow">
            <h2 className="text-xl font-heading">Coverage</h2>
            <p className="mt-2 text-sm text-muted-foreground">
                Extension coverage between instr_dict and the risc-v manual.
            </p>
            <div className="mt-6 grid gap-4 text-left sm:grid-cols-3">
                <div className="rounded-base border-2 border-border bg-background p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Common
                    </p>
                    <p className="mt-2 text-2xl font-heading">
                        {coverage.common.length}
                    </p>
                </div>
                <div className="rounded-base border-2 border-border bg-background p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Only manual
                    </p>
                    <p className="mt-2 text-2xl font-heading">
                        {coverage.only_manual.length}
                    </p>
                </div>
                <div className="rounded-base border-2 border-border bg-background p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Only instr_dict
                    </p>
                    <p className="mt-2 text-2xl font-heading">
                        {coverage.only_instr_dict.length}
                    </p>
                </div>
            </div>

            <div className="mt-8 space-y-8 text-left">
                <div>
                    <Table>
                        <TableCaption>Common entries.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Extension</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {commonPagination.pageRows.map((name) => (
                                <TableRow key={`common-${name}`}>
                                    <TableCell className="font-heading text-base">
                                        {name}
                                    </TableCell>
                                    <TableCell className="text-sm">Common</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <PaginationControls
                        pageIndex={commonPagination.pageIndex}
                        pageCount={commonPagination.pageCount}
                        startIndex={commonPagination.startIndex}
                        totalCount={common.length}
                        visiblePages={commonPagination.visiblePages}
                        onPageChange={commonPagination.setPageIndex}
                    />
                </div>

                <div>
                    <Table>
                        <TableCaption>Only in manual.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Extension</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {manualPagination.pageRows.map((name) => (
                                <TableRow key={`manual-${name}`}>
                                    <TableCell className="font-heading text-base">
                                        {name}
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        Manual only
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <PaginationControls
                        pageIndex={manualPagination.pageIndex}
                        pageCount={manualPagination.pageCount}
                        startIndex={manualPagination.startIndex}
                        totalCount={manual.length}
                        visiblePages={manualPagination.visiblePages}
                        onPageChange={manualPagination.setPageIndex}
                    />
                </div>

                <div>
                    <Table>
                        <TableCaption>Only in instr_dict.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Extension</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {instrPagination.pageRows.map((name) => (
                                <TableRow key={`instr-${name}`}>
                                    <TableCell className="font-heading text-base">
                                        {name}
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        instr_dict only
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <PaginationControls
                        pageIndex={instrPagination.pageIndex}
                        pageCount={instrPagination.pageCount}
                        startIndex={instrPagination.startIndex}
                        totalCount={instr.length}
                        visiblePages={instrPagination.visiblePages}
                        onPageChange={instrPagination.setPageIndex}
                    />
                </div>
            </div>
        </section>
    );
}

export default Coverage;
