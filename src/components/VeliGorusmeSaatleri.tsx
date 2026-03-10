import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Plus, Trash2, Save, X, Pencil, Clock } from 'lucide-react'

// Hafta içi günler — silinmez
const WEEKDAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma']
// Admin tarafından eklenip silinebilecek hafta sonu günleri
const WEEKEND_OPTIONS = ['Cumartesi', 'Pazar']

const ROWS_KEY = 'veli.gorusme.saatleri'
const DAYS_KEY = 'veli.gorusme.gunler'
const TITLE_KEY = 'veli.gorusme.baslik'

interface MeetingRow {
    id: string
    teacher: string
    branch: string
    times: { [day: string]: string }
}

const defaultRows: MeetingRow[] = [
    { id: '1', teacher: 'Öğretmen Adı Soyadı', branch: 'Branş', times: { Pazartesi: '', Salı: '', Çarşamba: '13:20-14:00', Perşembe: '13:20-14:00', Cuma: '' } },
    { id: '2', teacher: 'Öğretmen Adı Soyadı', branch: 'Branş', times: { Pazartesi: '13:20-14:00', Salı: '', Çarşamba: '', Perşembe: '', Cuma: '13:20-14:00' } },
]

const thStyle: React.CSSProperties = {
    padding: '11px 14px',
    textAlign: 'left',
    color: '#fff',
    fontWeight: 700,
    fontSize: '12px',
    letterSpacing: '0.5px',
    borderRight: '1px solid rgba(255,255,255,0.1)',
    whiteSpace: 'nowrap',
    textTransform: 'uppercase',
}

const tdStyle: React.CSSProperties = {
    padding: '9px 14px',
    borderBottom: '1px solid #e2e8f0',
    borderRight: '1px solid #e2e8f0',
    verticalAlign: 'middle',
}

const inputStyle: React.CSSProperties = {
    border: '1px solid #fbbf24',
    borderRadius: '5px',
    padding: '3px 7px',
    fontSize: '12.5px',
    outline: 'none',
    width: '100%',
    background: '#fffbeb',
}

const VeliGorusmeSaatleri = () => {
    const { globalLists, updateGlobalListItem, addGlobalListItem, deleteGlobalListItem, globals, updateGlobalText } = useData()
    const { isAdmin } = useAuth()

    const [editingId, setEditingId] = useState<string | null>(null)
    const [editBuffer, setEditBuffer] = useState<MeetingRow | null>(null)
    const [editingTitle, setEditingTitle] = useState(false)
    const [titleBuffer, setTitleBuffer] = useState('')

    const currentTitle = globals[TITLE_KEY] || '2025-2026 Eğitim Yılı — Öğretmen-Veli Görüşme Gün ve Saatleri'

    // Aktif hafta sonu günleri (DB'den)
    const extraDays: string[] = Array.isArray(globalLists[DAYS_KEY]) ? globalLists[DAYS_KEY] as string[] : []
    const activeDays = [...WEEKDAYS, ...extraDays]

    const rows: MeetingRow[] = Array.isArray(globalLists[ROWS_KEY]) && globalLists[ROWS_KEY].length > 0
        ? globalLists[ROWS_KEY] as MeetingRow[]
        : defaultRows

    // Hafta sonu günü ekle
    const handleAddWeekendDay = (day: string) => {
        if (extraDays.includes(day)) return
        addGlobalListItem(DAYS_KEY, day, [])
    }

    // Hafta sonu günü kaldır
    const handleRemoveWeekendDay = (day: string) => {
        const idx = extraDays.indexOf(day)
        if (idx === -1) return
        if (!confirm(`"${day}" sütununu kaldırmak istediğinize emin misiniz?\nO günün saatleri silinmez, sadece sütun gizlenir.`)) return
        deleteGlobalListItem(DAYS_KEY, idx, [])
    }

    const handleEdit = (row: MeetingRow) => {
        setEditingId(row.id)
        setEditBuffer({ ...row, times: { ...row.times } })
    }

    const handleSave = () => {
        if (!editBuffer) return
        const idx = rows.findIndex(r => r.id === editBuffer.id)
        if (idx !== -1) updateGlobalListItem(ROWS_KEY, idx, editBuffer, defaultRows)
        setEditingId(null)
        setEditBuffer(null)
    }

    const handleCancel = () => {
        setEditingId(null)
        setEditBuffer(null)
    }

    const handleDelete = (id: string) => {
        const idx = rows.findIndex(r => r.id === id)
        if (idx !== -1) deleteGlobalListItem(ROWS_KEY, idx, defaultRows)
    }

    const handleAdd = () => {
        const times: { [k: string]: string } = {}
        activeDays.forEach(d => (times[d] = ''))
        addGlobalListItem(ROWS_KEY, {
            id: Date.now().toString(),
            teacher: 'Yeni Öğretmen',
            branch: 'Branş',
            times
        }, defaultRows)
    }

    // Henüz eklenmemiş hafta sonu günleri
    const availableToAdd = WEEKEND_OPTIONS.filter(d => !extraDays.includes(d))

    return (
        <section style={{ background: '#f8f7f4', borderBottom: '2px solid #e5e0d6' }} className="py-8 px-4">
            <div className="container-custom" style={{ maxWidth: '1200px' }}>

                {/* Başlık */}
                <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
                    <div className="flex items-center gap-3 flex-wrap">
                        <div style={{ background: 'linear-gradient(135deg, #d97706, #b45309)', borderRadius: '10px', padding: '8px' }}>
                            <Clock style={{ color: 'white', width: 22, height: 22 }} />
                        </div>

                        {editingTitle && isAdmin ? (
                            <div className="flex items-center gap-2">
                                <input
                                    value={titleBuffer}
                                    onChange={e => setTitleBuffer(e.target.value)}
                                    className="border border-amber-400 rounded px-3 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-300"
                                    style={{ minWidth: '320px' }}
                                />
                                <button onClick={() => { updateGlobalText(TITLE_KEY, titleBuffer); setEditingTitle(false) }}
                                    className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600 flex items-center gap-1">
                                    <Save className="w-3 h-3" /> Kaydet
                                </button>
                                <button onClick={() => setEditingTitle(false)} className="bg-gray-300 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-400">
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#1e293b', margin: 0, lineHeight: 1.3 }}>
                                    {currentTitle}
                                </h2>
                                {isAdmin && (
                                    <button onClick={() => { setTitleBuffer(currentTitle); setEditingTitle(true) }}
                                        className="text-amber-600 hover:text-amber-800 p-1 rounded" title="Başlığı düzenle">
                                        <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Sağ üst: Gün ekle/kaldır + Satır Ekle */}
                    {isAdmin && (
                        <div className="flex items-center gap-2 flex-wrap">
                            {/* Eklenmiş hafta sonu günleri — × ile kaldır */}
                            {extraDays.map(day => (
                                <button key={day} onClick={() => handleRemoveWeekendDay(day)}
                                    style={{ background: '#fef3c7', color: '#b45309', border: '1px solid #fde68a', borderRadius: '7px', padding: '5px 12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    title={`${day} sütununu kaldır`}>
                                    {day} <X style={{ width: 12, height: 12 }} />
                                </button>
                            ))}
                            {/* Henüz eklenmemiş hafta sonu günleri — + ile ekle */}
                            {availableToAdd.map(day => (
                                <button key={day} onClick={() => handleAddWeekendDay(day)}
                                    style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #6ee7b7', borderRadius: '7px', padding: '5px 12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    title={`${day} sütunu ekle`}>
                                    <Plus style={{ width: 12, height: 12 }} /> {day}
                                </button>
                            ))}
                            <button onClick={handleAdd}
                                style={{ background: 'linear-gradient(135deg, #d97706, #b45309)', color: 'white', border: 'none', borderRadius: '8px', padding: '7px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Plus style={{ width: 15, height: 15 }} /> Satır Ekle
                            </button>
                        </div>
                    )}
                </div>

                {/* Tablo */}
                <div style={{ overflowX: 'auto', borderRadius: '10px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', fontSize: '13.5px', tableLayout: 'auto' }}>
                        <thead>
                            <tr style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)' }}>
                                <th style={thStyle}>ÖĞRETMEN ADI-SOYADI</th>
                                <th style={thStyle}>BRANŞI</th>
                                {WEEKDAYS.map(d => <th key={d} style={thStyle}>{d}</th>)}
                                {extraDays.map(d => (
                                    <th key={d} style={{ ...thStyle, color: '#fde68a' }}>
                                        {d}
                                    </th>
                                ))}
                                {isAdmin && <th style={{ ...thStyle, width: 70 }}>İŞLEM</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, idx) => {
                                const isEditing = editingId === row.id
                                const isEven = idx % 2 === 0
                                return (
                                    <tr key={row.id}
                                        style={{ background: isEven ? '#ffffff' : '#f8f9fa', transition: 'background 0.15s' }}
                                        onMouseEnter={e => (e.currentTarget.style.background = '#fef3c7')}
                                        onMouseLeave={e => (e.currentTarget.style.background = isEven ? '#ffffff' : '#f8f9fa')}
                                    >
                                        {/* Öğretmen Adı */}
                                        <td style={tdStyle}>
                                            {isEditing && editBuffer
                                                ? <input value={editBuffer.teacher} onChange={e => setEditBuffer({ ...editBuffer, teacher: e.target.value })} style={inputStyle} />
                                                : <span style={{ fontWeight: 600, color: '#1e293b' }}>{row.teacher}</span>}
                                        </td>
                                        {/* Branş */}
                                        <td style={tdStyle}>
                                            {isEditing && editBuffer
                                                ? <input value={editBuffer.branch} onChange={e => setEditBuffer({ ...editBuffer, branch: e.target.value })} style={inputStyle} />
                                                : <span style={{ color: '#475569' }}>{row.branch}</span>}
                                        </td>
                                        {/* Tüm Aktif Günler */}
                                        {activeDays.map(day => {
                                            const isWeekend = WEEKEND_OPTIONS.includes(day)
                                            return (
                                                <td key={day} style={{ ...tdStyle, textAlign: 'center', background: isWeekend ? (isEven ? '#fffbeb' : '#fef9ec') : undefined }}>
                                                    {isEditing && editBuffer ? (
                                                        <input
                                                            value={editBuffer.times[day] || ''}
                                                            onChange={e => setEditBuffer({ ...editBuffer, times: { ...editBuffer.times, [day]: e.target.value } })}
                                                            placeholder="ss:dd-ss:dd"
                                                            style={{ ...inputStyle, textAlign: 'center', width: '90px' }}
                                                        />
                                                    ) : (
                                                        row.times[day] ? (
                                                            <span style={{
                                                                display: 'inline-block',
                                                                background: isWeekend ? '#fde68a' : '#dbeafe',
                                                                color: isWeekend ? '#92400e' : '#1d4ed8',
                                                                padding: '2px 8px', borderRadius: '12px', fontWeight: 600, fontSize: '12px', whiteSpace: 'nowrap'
                                                            }}>
                                                                {row.times[day]}
                                                            </span>
                                                        ) : (
                                                            <span style={{ color: '#cbd5e1', fontSize: '16px' }}>—</span>
                                                        )
                                                    )}
                                                </td>
                                            )
                                        })}
                                        {/* Admin İşlemleri */}
                                        {isAdmin && (
                                            <td style={{ ...tdStyle, textAlign: 'center' }}>
                                                {isEditing ? (
                                                    <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                                                        <button onClick={handleSave} style={{ background: '#22c55e', color: 'white', border: 'none', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }} title="Kaydet">
                                                            <Save style={{ width: 13, height: 13 }} />
                                                        </button>
                                                        <button onClick={handleCancel} style={{ background: '#94a3b8', color: 'white', border: 'none', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }} title="İptal">
                                                            <X style={{ width: 13, height: 13 }} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                                                        <button onClick={() => handleEdit(row)} style={{ background: '#f59e0b', color: 'white', border: 'none', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }} title="Düzenle">
                                                            <Pencil style={{ width: 13, height: 13 }} />
                                                        </button>
                                                        <button onClick={() => { if (confirm('Bu satırı silmek istediğinize emin misiniz?')) handleDelete(row.id) }} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }} title="Sil">
                                                            <Trash2 style={{ width: 13, height: 13 }} />
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        )}
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {isAdmin && (
                    <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '8px', textAlign: 'right' }}>
                        ✏️ Kalem ile satır düzenle · Yeşil + butonu ile hafta sonu günü ekle · Sarı buton ile kaldır
                    </p>
                )}
            </div>
        </section>
    )
}

export default VeliGorusmeSaatleri
