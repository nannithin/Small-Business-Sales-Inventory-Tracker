'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'
import { DotSquare, EllipsisVertical } from 'lucide-react'

// Sample payment data
const data = [
  { id: '1', name: 'Shang Chain', price: 699, stock: '428 items left 20 sold', category: 'Fashion', rating: '4.5' },
  { id: '2', name: 'Kevin Lincoln', price: 242, stock: '428 items left', category: 'Fashion', rating: '4.5'  },
  { id: '3', name: 'Milton Rose', price: 655, stock: '428 items left', category: 'Fashion', rating: '4.5'  },
  { id: '4', name: 'Silas Ryan', price: 874, stock: '428 items left', category: 'Fashion', rating: '4.5'  },
  { id: '5', name: 'Ben Tenison', price: 541, stock: '428 items left', category: 'Fashion', rating: '4.5'  }
]

// Column definitions
const columns = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    enableSorting: false,
    enableHiding: false
  },
  { accessorKey: 'name', header: 'Name', cell: ({ row }) => <div className='font-medium '>{row.getValue('name')}</div> },
  {
    accessorKey: 'price',
    header: () => <div className='text-right'>Price</div>,
    cell: ({ row }) => {
      const price = parseFloat(row.getValue('price'))
      const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
      return <div className='text-right font-medium'>{formatted}</div>
    }
  },
  {
  accessorKey: 'stock',
  header: 'Stock',
  cell: ({ row }) => {
    const stockText = row.getValue('stock') // "428 items left 20 sold"
    const parts = stockText.split(' ') // ["428", "items", "left", "20", "sold"]
    
    // Join first 3 words and last 2 words separately
    const line1 = parts.slice(0, 3).join(' ')
    const line2 = parts.slice(3).join(' ')

    return (
      <div className="flex flex-col">
        <span>{line1}</span>
        <span>{line2}</span>
      </div>
    )
  }
},
  { accessorKey: 'category', header: 'Category', cell: ({ row }) => <div className='lowercase'>{row.getValue('category')}</div> },
  { accessorKey: 'rating', header: 'Rating', cell: ({ row }) => <div className='lowercase'>{row.getValue('rating')}</div> },
  { accessorKey: 'action', header: 'Action', cell: ({ row }) => <div className='lowercase'><EllipsisVertical size={20}/></div> },
  
]

const Products = () => {
  const [sorting, setSorting] = useState([])
  const [columnFilters, setColumnFilters] = useState([])
  const [columnVisibility, setColumnVisibility] = useState({})
  const [rowSelection, setRowSelection] = useState({})

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: { sorting, columnFilters, columnVisibility, rowSelection }
  })

  return (
    <div className="p-5 w-full space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold">Product List</h1>
      </div>

      {/* Actions */}
      <div className=" shadow-sm rounded-md space-y-8">
        <div className="flex items-center justify-between p-5 pb-0">
          <h1 className="font-medium">All product list</h1>
          <div className="flex items-center gap-5">
            <Button>Add product</Button>
            <Button>Import products</Button>
          </div>
        </div>
        <div className="">
        <Table className="w-full">
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className='h-24 text-center'>
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      </div>

      {/* Table */}
      
    </div>
  )
}

export default Products
