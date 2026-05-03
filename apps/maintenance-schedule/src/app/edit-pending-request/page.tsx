'use client';

import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast, CustomDatePicker } from '@multi-zones-nextjs/ui';

export default function PendingRequestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  // Get data from URL params
  const requestId = searchParams.get('id') || '';
  const refNo = searchParams.get('ref_no') || '';
  const type = searchParams.get('type') || '';
  const itemName = searchParams.get('item_name') || '';
  const location = searchParams.get('location') || '';
  const room = searchParams.get('room') || '';
  const requestedBy = searchParams.get('requested_by') || '';
  const faultDetails = searchParams.get('fault_details') || '';
  const status = searchParams.get('status') || '';
  const reqDate = searchParams.get('req_date') || '';
  const flag = parseInt(searchParams.get('flag') || '0', 10);

  const [formData, setFormData] = useState({
    attendedOn: null as Date | null,
    completedOn: null as Date | null,
    completedBy: '',
    repairedDetails: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleDateChange = (name: string, date: Date | null) => {
    setFormData(prev => ({ ...prev, [name]: date }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  const handleUnderRepair = async () => {
    setError('');

    // Validate attended date is mandatory
    if (!formData.attendedOn) {
      setError('Attended date is mandatory');
      showToast('Attended date is mandatory', 'error');
      return;
    }

    setSaving(true);
    try {
      // Format date as YYYY-MM-DD for API
      const formatDateString = (date: Date | null) => {
        if (!date) return '';
        return date.toISOString().split('T')[0];
      };

      const res = await fetch('/api/update-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: requestId,
          action: 'under_repair',
          attended_on: formatDateString(formData.attendedOn),
          repaired_details: formData.repairedDetails,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Request marked as Under Repair', 'success');
        router.push('/pending-request');
      } else {
        showToast(data.error || 'Failed to update request', 'error');
      }
    } catch (error) {
      console.error('Failed to save:', error);
      showToast('Error connecting to server', 'error');
    }
    setSaving(false);
  };

  const handleCompleted = async () => {
    setError('');

    // Validate all required fields
    if (!formData.attendedOn) {
      setError('Attended date is mandatory');
      showToast('Attended date is mandatory', 'error');
      return;
    }
    if (!formData.completedOn) {
      setError('Completed date is mandatory');
      showToast('Completed date is mandatory', 'error');
      return;
    }
    if (!formData.completedBy) {
      setError('Completed by is mandatory');
      showToast('Completed by is mandatory', 'error');
      return;
    }
    if (!formData.repairedDetails) {
      setError('Comments (Repaired Details) is mandatory');
      showToast('Comments (Repaired Details) is mandatory', 'error');
      return;
    }

    setSaving(true);
    try {
      // Format date as YYYY-MM-DD for API
      const formatDateString = (date: Date | null) => {
        if (!date) return '';
        return date.toISOString().split('T')[0];
      };

      const res = await fetch('/api/update-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: requestId,
          action: 'completed',
          attended_on: formatDateString(formData.attendedOn),
          completed_on: formatDateString(formData.completedOn),
          completed_by: formData.completedBy,
          repaired_details: formData.repairedDetails,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Request marked as Completed', 'success');
        router.push('/pending-request');
      } else {
        showToast(data.error || 'Failed to update request', 'error');
      }
    } catch (error) {
      console.error('Failed to save:', error);
      showToast('Error connecting to server', 'error');
    }
    setSaving(false);
  };

  const handleCancel = () => {
    router.push('/pending-request');
  };

  // Determine if buttons should be shown based on flag
  const showUnderRepairButton = flag === 0;
  const showCompletedButton = flag === 0 || flag === 1;

  return (
    <div className="p-1 datepicker-wrapper">
      <div className="bg-white rounded overflow-hidden mt-3">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2">Pending Request</h1>
          <div />
        </div>

        {/* Request Details */}
        <div className="">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-6 py-4 text-sm border-b bg-gray-50">
            <div>
              <span className="font-semibold text-gray-600">Reference#:</span>
              <p className="text-gray-800">{refNo}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Type:</span>
              <p className="text-gray-800">{type}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Date:</span>
              <p className="text-gray-800">{formatDate(reqDate)}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Status:</span>
              <p className="text-gray-800">{status}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Item Name:</span>
              <p className="text-gray-800">{itemName}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Location:</span>
              <p className="text-gray-800">{location}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Room:</span>
              <p className="text-gray-800">{room || '-'}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Requested By:</span>
              <p className="text-gray-800">{requestedBy}</p>
            </div>
            <div className="mb-6">
              <span className="font-semibold text-gray-600">Fault Details:</span>
              <p className="text-gray-800 ">{faultDetails || '-'}</p>
            </div>
          </div>

          {/* Fault Details */}


          {/* Edit Form */}
          <div className="border-t bg-gray-50 px-6 py-4">
            <h2 className="text-lg font-semibold mb-4">Update Request</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm">
                {error}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Attended On
                </label>
                <CustomDatePicker
                  selected={formData.attendedOn}
                  onChange={(date) => handleDateChange('attendedOn', date)}
                  disabled={flag === 1}
                  dateFormat='dd/MM/YYYY'
                  placeholderText="Select attended date"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Completed On
                </label>
                <CustomDatePicker
                  selected={formData.completedOn}
                  dateFormat='dd/MM/YYYY'
                  onChange={(date) => handleDateChange('completedOn', date)}
                  placeholderText="Select completed date"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Completed By
                </label>
                <input
                  type="text"
                  name="completedBy"
                  value={formData.completedBy}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="Enter completed by"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Comments (Repaired Details)
                </label>
                <input
                  type="text"
                  name="repairedDetails"
                  value={formData.repairedDetails}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="Enter repair details"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end px-6 py-4 border-t bg-gray-50 gap-2">
          <button
            onClick={handleCancel}
            className="px-4 py-2 mr-2 text-sm bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          {showUnderRepairButton && (
            <button
              onClick={handleUnderRepair}
              disabled={saving}
              className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Under Repair'}
            </button>
          )}
          {showCompletedButton && (
            <button
              onClick={handleCompleted}
              disabled={saving}
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Completed'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}