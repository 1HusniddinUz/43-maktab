import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { FaMagnifyingGlass, FaChalkboardUser } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/badge'
import { teachers } from '@/data/teachers'
import { useLocalized } from '@/lib/useLocalized'

export default function Teachers() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const [query, setQuery] = React.useState('')

  const rows = React.useMemo(
    () =>
      teachers.map((teacher) => ({
        id: teacher.id,
        name: teacher.name,
        subject: tl(teacher.subject),
        category: tl(teacher.category),
        experience: teacher.experience,
      })),
    [tl],
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q),
    )
  }, [rows, query])

  const columns: GridColDef[] = [
    { field: 'name', headerName: t('pages.teachers.colName'), flex: 1.4, minWidth: 200 },
    { field: 'subject', headerName: t('pages.teachers.colSubject'), flex: 1.2, minWidth: 160 },
    { field: 'category', headerName: t('pages.teachers.colCategory'), flex: 1, minWidth: 140 },
    {
      field: 'experience',
      headerName: t('pages.teachers.colExperience'),
      type: 'number',
      width: 130,
      align: 'center',
      headerAlign: 'center',
    },
  ]

  return (
    <>
      <Seo title={t('pages.teachers.title')} description={t('pages.teachers.lead')} path="/oqituvchilar" />
      <PageHeader
        title={t('pages.teachers.title')}
        lead={t('pages.teachers.lead')}
        crumbs={[{ label: t('pages.teachers.title') }]}
      />

      <section className="container-site py-14">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-navy-800 dark:text-gold-200">
            <FaChalkboardUser className="size-5 text-gold-600" />
            <span className="font-medium">
              {teachers.length} {t('nav.teachers').toLowerCase()}
            </span>
            <Badge variant="muted">{t('common.placeholderNote')}</Badge>
          </div>
          <label className="relative w-full sm:w-80">
            <FaMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t('pages.teachers.searchPlaceholder')}
              placeholder={t('pages.teachers.searchPlaceholder')}
              className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            />
          </label>
        </div>

        <div className="rounded-lg border border-border bg-card" style={{ width: '100%', height: 640 }}>
          <DataGrid
            rows={filtered}
            columns={columns}
            initialState={{
              pagination: { paginationModel: { pageSize: 10, page: 0 } },
              sorting: { sortModel: [{ field: 'experience', sort: 'desc' }] },
            }}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
            disableColumnMenu
            localeText={{ noRowsLabel: t('common.noResults') }}
            sx={{
              border: 0,
              '& .MuiDataGrid-columnHeaders': { fontWeight: 700 },
              '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
                outline: 'none',
              },
            }}
          />
        </div>
      </section>
    </>
  )
}
