"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast, CustomDatePicker } from '@multi-zones-nextjs/ui';

interface Service {
  id: number;
  Type: string;
  Equip_Type_Id: number;
  Location_id: number;
  Serial_No: string;
  Due_Date: string;
  Schedule_Type: string;
  Status_Type: string;
  Status_Info: string;
  LocName: string;
  ItemName: string;
  Last_Serv_Date: string;
  Unit_No: string;
  Model_no: string;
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
    service.Type?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fetchServices = (date: Date | null) => {
    setLoading(true);
    const dateStr = date ? date.toISOString().split('T')[0] : '';
    fetch(`/api/get-services-list?date=${dateStr}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setServices(data.services);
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
          onClick={() => router.back()}
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2">Pending Services</h1>
        <div />
      </div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Filter by Date: </label>
          <CustomDatePicker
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
          <label className="text-sm font-medium text-gray-700">Search: </label>
          <input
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Due Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Item Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Unit No</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Location</th>


                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {paginatedServices.map((service) => (
                <tr
                  key={service.id}
                  onClick={() => {
                    const deviceId = '1';
                    const userId = 'SUPER';
                    router.push(`/service-inspection?device_id=${deviceId}&user_id=${userId}&schedule_type=${service.Schedule_Type}&id=${service.id}&status_type=${service.Status_Type}&item_name=${encodeURIComponent(service.ItemName)}&model_no=${encodeURIComponent(service.Model_no)}&unit_no=${encodeURIComponent(service.Unit_No)}&location=${encodeURIComponent(service.LocName)}`);
                  }}
                  className="hover:bg-gray-50 cursor-pointer"
                >
                  <td className="px-4 py-3 text-sm text-gray-600">{service.Type}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{new Date(service.Due_Date).toLocaleDateString('en-GB')}</td>
                  <td className="px-4 py-3 text-sm text-gray-600" title={service.ItemName}>{service.ItemName.length > 30 ? service.ItemName.substring(0, 30) + '...' : service.ItemName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{service.Unit_No}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{service.LocName}</td>


                  <td className="px-4 py-3 text-sm text-gray-600">
                    {/* <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full"> */}
                    {service.Status_Info}
                    {/* </span> */}
                  </td>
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