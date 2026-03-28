import React, { useState, useEffect } from 'react';
import DataTable from 'react-data-table-component';
import axios from 'axios';
import { urlcall } from '../config';
import Swal from 'sweetalert2';
export default function UpstatusErpPage() {
    const [rows, setRows] = useState([]);
    const [columns, setColumns] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(urlcall.user_erp + `getOnlineJournal`);
            const dataRows = response.data?.listall ?? response.data ?? [];
            if (Array.isArray(dataRows) && dataRows.length > 0) {
                const autoColumns = Object.keys(dataRows[0]).map((key) => ({
                    name: key.charAt(0).toUpperCase() + key.slice(1),
                    selector: row => row[key],
                    sortable: true,
                    wrap: true,
                    minWidth: '120px',
                }));
                const actionColumn = {
                    name: 'Action',
                    cell: row => (
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                                console.log('Close Up clicked', row);
                                iSupdateStatusERP(row.SALESONLINEID)
                                // เพิ่มฟังก์ชันจริงที่นี่ (เช่น open modal, update status)
                            }}
                        >
                            Close Up
                        </button>
                    ),
                    ignoreRowClick: true,
                    allowOverflow: true,
                    button: true,
                    width: '120px',
                };
                setColumns([...autoColumns, actionColumn]);
            }
            setRows(dataRows);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    async function iSupdateStatusERP(jourId) {

        Swal.fire({
            title: "แจ้งเตือน",
            text: "คุณแน่ใจหรือที่จะ ปิดงาน ERP?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Close ERP it!"
        }).then((result) => {
            if (result.isConfirmed) {
                // Swal.fire({
                //     title: "Close Status ERP!",
                //     text: "คุณได้ทำการปิดงานในระบบ ERP เรียบร้อยแล้ว.",
                //     icon: "success"
                // });
                isUpERP_StatusClose(jourId)
            }
        });
    }

    async function isUpERP_StatusClose(jourId) {
        const response = await axios.get(urlcall.user_erp + `updateStatusErp/${jourId}`)
        if (response.data) {
            Swal.fire({
                title: "Close Status ERP!",
                text: "คุณได้ทำการปิดงานในระบบ ERP เรียบร้อยแล้ว.",
                icon: "success"
            });
            window.location.reload();
            setTimeout(() => {
                window.location.reload();
            }, 500);
        }
    }


    const customStyles = {
        header: {
            style: {
                minHeight: '56px',
            },
        },
        headRow: {
            style: {
                backgroundColor: '#f8f9fa',
                borderBottom: '1px solid #dee2e6',
            },
        },
        headCells: {
            style: {
                color: '#495057',
                fontSize: '14px',
                fontWeight: 'bold',
            },
        },
        rows: {
            highlightOnHoverStyle: {
                backgroundColor: '#e9ecef',
                borderBottomColor: '#dee2e6',
                borderRadius: '4px',
                outline: '1px solid #f8f9fa',
            },
        },
        cells: {
            style: {
                padding: '10px 12px',
            },
        },
    };

    return (
        <div style={{ height: 400, width: '100%' }}>
            <div style={{
                padding: '10px 12px', borderRadius: '4px',
                color: '#495057',
                fontSize: '18px',
                fontWeight: 'bold',

            }}>ข้อมูล upload from ERP</div>
            <div style={{
                padding: '10px 12px', borderRadius: '4px',
                color: '#495057',
                fontSize: '14px',
                fontWeight: 'bold',

            }}>จำนวนรายการ  ( {rows.length} )</div>
            <DataTable
                columns={columns}
                data={rows}
                progressPending={loading}
                pagination
                highlightOnHover
                responsive
                customStyles={customStyles}
                className="table table-striped table-bordered"
                noDataComponent={<div className="p-3 text-center">ไม่พบข้อมูล</div>}
            />
        </div>
    );
}