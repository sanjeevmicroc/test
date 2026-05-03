"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast, CustomDatePicker } from '@multi-zones-nextjs/ui';

interface Service {
  Id: string;
  Type: string;
  Req_Date: string;
  RefNo: number;
  ItemName: string;
  Serial_No: string;
  LocationName: string;
  Status: string;
  LocName: string;
  Due_Date: string;
  Status_Info: string;
  Unit_No: string;
  Flag: number;
  Requested_By: string;
  Fault_Details: string;
}

export default function PendingServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 10;
  const { showToast } = useToast();

  const filteredServices = services.filter(service =>
    service.Serial_No?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.ItemName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.Unit_No?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.LocName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.Type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.RefNo?.toString().includes(searchQuery)
  );

  const fetchServices = (date: Date | null) => {
    setLoading(true);
    const dateStr = date ? date.toISOString().split('T')[0] : '';
    fetch(`/api/sp_get_request_list?date=${dateStr}`)
      .then(res => res.json())
      .then(data => {
        console.log('API Response:', JSON.stringify(data));
        if (data.error) {
          console.error('API Error:', data.error);
          showToast("Error: " + data.error, "error");
          setLoading(false);
          return;
        }

        // Handle different response formats
        let rows = [];
        if (data.success && data.result) {
          // Format: [{ resultSetIndex: 0, rowCount: 2, rows: [...] }]
          if (data.result[0]?.rows) {
            rows = data.result[0].rows;
          }
          // Format: [{...}, {...}] - direct array
          else if (Array.isArray(data.result)) {
            rows = data.result;
          }
        }

        if (rows.length > 0) {
          console.log('Fetched services:', rows);
          const mappedServices: Service[] = data.result[0]?.map((row: any) => ({
            Id: row.Id || '',
            Type: row.Type || '',
            Req_Date: row.Req_Date || '',
            RefNo: row.RefNo || 0,
            ItemName: row.ItemName || '',
            Serial_No: row.Serial_No || '',
            LocationName: row.LocationName || '',
            Status: row.Status || '',
            LocName: row.LocationName || row.Room || '',
            Due_Date: row.Req_Date || '',
            Status_Info: row.Status || '',
            Unit_No: row.Serial_No || row.Room || '',
            Flag: row.Flag || 0,
            Requested_By: row.Requested_By || row.RequestedBy || '',
            Fault_Details: row.Fault_Details || row.FaultDetails || ''
          }));
          setServices(mappedServices);
        } else {
          showToast("Failed to load services", "error");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch services:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchServices(selectedDate);
  }, []);

  const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
  const paginatedServices = filteredServices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-1 mt-3">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.push('/dashboard')}
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2">Pending Request</h1>
        <div />
      </div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label htmlFor="date-filter" className="text-sm font-medium text-gray-700">Filter by Date: </label>
          <CustomDatePicker
            id="date-filter"
            selected={selectedDate}
            onChange={(date) => {
              setSelectedDate(date);
              setCurrentPage(1);
              fetchServices(date);
            }}
            dateFormat="dd/MM/YYYY"
            placeholderText="Select date"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="search-input" className="text-sm font-medium text-gray-700">Search: </label>
          <input
            id="search-input"
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading...</div>
      ) : services.length === 0 ? (
        <div className="text-center py-10 text-gray-500">{searchQuery ? 'No results found' : 'No pending services'}</div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-zinc-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Reference #</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Item Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Unit No</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Location</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                {/* <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Flag</th> */}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {paginatedServices.map((service) => (
                <tr
                  key={service.Id}
                  onDoubleClick={() => {
                    router.push(`/edit-pending-request?id=${service.Id}&ref_no=${service.RefNo}&type=${encodeURIComponent(service.Type || '')}&item_name=${encodeURIComponent(service.ItemName || '')}&location=${encodeURIComponent(service.LocationName || '')}&room=${encodeURIComponent(service.Serial_No || '')}&requested_by=${encodeURIComponent(service.Requested_By || '')}&fault_details=${encodeURIComponent(service.Fault_Details || '')}&status=${encodeURIComponent(service.Status || '')}&req_date=${service.Req_Date || ''}&flag=${service.Flag}`);
                  }}
                  className="hover:bg-gray-50 cursor-pointer"
                >
                  <td className="px-4 py-3 text-sm text-gray-600">{service.Type}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{service.Req_Date ? new Date(service.Req_Date).toLocaleDateString('en-GB') : '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{service.RefNo}</td>
                  <td className="px-4 py-3 text-sm text-gray-600" title={service.ItemName}>{service.ItemName?.length > 30 ? service.ItemName.substring(0, 30) + '...' : service.ItemName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{service.Serial_No || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{service.LocationName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">

                    {service.Status}
                  </td>
                  {/* <td className="px-4 py-3 text-sm text-gray-600">
                    {service.Flag}
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 bg-gray-50">
            <div className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredServices.length)} of {filteredServices.length} results
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}