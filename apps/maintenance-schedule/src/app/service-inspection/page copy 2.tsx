'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@multi-zones-nextjs/ui';
export default function InspectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  // Get URL params
  const deviceId = searchParams.get('device_id') || '1';
  const userId = searchParams.get('user_id') || 'SUPER';
  const scheduleType = searchParams.get('schedule_type') || 'H';
  const id = searchParams.get('id') || '0';
  const statusType = searchParams.get('status_type') || '0';

  const [inspectionData, setInspectionData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState<{ [key: number]: string }>({});
  const [results, setResults] = useState<{ [key: number]: string }>({});
  const [saving, setSaving] = useState<number | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [completing, setCompleting] = useState(false);

  // Get item info from URL params
  const itemName = searchParams.get('item_name') || '';
  const modelNo = searchParams.get('model_no') || '';

  const RESULT_OPTIONS = [
    { value: '0', label: '' },
    { value: '1', label: 'OK' },
    { value: '2', label: 'Not Ok' },
    { value: '3', label: 'Correction' },
  ];

  // Call sp_get_service_edit API
  useEffect(() => {
    const fetchInspectionData = async () => {
      setLoading(true);
      const url = `/api/get-service-edit?device_id=${deviceId}&user_id=${userId}&schedule_type=${scheduleType}&id=${id}&status_type=${statusType}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setInspectionData({
          master: data.master?.[0] || null,
          children: data.children || []
        });
        // Initialize comments from existing data
        const initialComments: { [key: number]: string } = {};
        const initialResults: { [key: number]: string } = {};
        data.children?.forEach((item: any) => {
          if (item.Action) {
            initialComments[item.SerNo] = item.Action;
          }
          if (item.Result) {
            initialResults[item.SerNo] = item.Result;
          }
        });
        setComments(initialComments);
        setResults(initialResults);
      }
      setLoading(false);
    };

    if (id && id !== '0') {
      fetchInspectionData();
    } else {
      setLoading(false);
    }
  }, [deviceId, userId, scheduleType, id, statusType]);

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  // Group children by section
  const groupedItems = React.useMemo(() => {
    if (!inspectionData?.children) return [];
    const groups: { section: string; items: any[] }[] = [];
    let currentSection = '';
    let currentItems: any[] = [];

    inspectionData.children.forEach((child: any) => {
      if (child.Line2 === null && child.Line1) {
        if (currentSection && currentItems.length > 0) {
          groups.push({ section: currentSection, items: currentItems });
        }
        currentSection = child.Line1;
        currentItems = [];
      } else if (child.Line1 && child.Line2) {
        currentItems.push(child);
      }
    });

    if (currentSection && currentItems.length > 0) {
      groups.push({ section: currentSection, items: currentItems });
    }
    return groups;
  }, [inspectionData]);

  const getHeaderCaption = (type: string) => {
    return type === 'Q'
      ? 'Visual Performance and Quarterly Inspection'
      : 'Full Service Half Yearly and all Parts Inspection';
  };

  const getResultLabel = (result: string | null) => {
    if (!result || result === '0') return 'Pending';
    if (result === '1') return 'OK';
    if (result === '2') return 'Not Ok';
    if (result === '3') return 'Correction';
    return 'Pending';
  };

  // Handle comment change
  const handleCommentChange = (serNo: number, value: string) => {
    setComments(prev => ({ ...prev, [serNo]: value }));
  };

  // Save comment to API
  const saveComment = async (item: any, serNo: number) => {
    const comment = comments[serNo] || '';
    if (!inspectionData?.master) return;

    setSaving(serNo);
    try {
      const res = await fetch('/api/update-inspection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parent_id: inspectionData.master.Id,
          activity_id: item.Activity_id,
          serial_no: inspectionData.master.Serial_No,
          ser_no: serNo,
          result: item.Result || '0',
          action: comment,
        }),
      });
      const data = await res.json();
      if (data.success) {
        // Update local data
        setInspectionData((prev: any) => ({
          ...prev,
          children: prev.children.map((c: any) =>
            c.SerNo === serNo ? { ...c, Action: comment } : c
          ),
        }));
      }
    } catch (error) {
      console.error('Failed to save comment:', error);
    }
    setSaving(null);
  };

  // Handle result change
  const handleResultChange = async (item: any, serNo: number, newResult: string) => {
    setResults(prev => ({ ...prev, [serNo]: newResult }));
    if (!inspectionData?.master) return;

    setSaving(serNo);
    try {
      const res = await fetch('/api/update-inspection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parent_id: inspectionData.master.Id,
          activity_id: item.Activity_id,
          serial_no: inspectionData.master.Serial_No,
          ser_no: serNo,
          result: newResult,
          action: comments[serNo] || item.Action || '',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setInspectionData((prev: any) => ({
          ...prev,
          children: prev.children.map((c: any) =>
            c.SerNo === serNo ? { ...c, Result: newResult } : c
          ),
        }));
      }
    } catch (error) {
      console.error('Failed to save result:', error);
    }
    setSaving(null);
  };

  // Save all data before complete
  const saveAllData = async () => {
    if (!inspectionData?.master) return;

    for (const child of inspectionData.children) {
      const serNo = child.SerNo;
      const result = results[serNo] ?? child.Result;
      const comment = comments[serNo] ?? child.Action ?? '';

      if (result && result !== '0') {
        await fetch('/api/update-inspection', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            parent_id: inspectionData.master.Id,
            activity_id: child.Activity_id,
            serial_no: inspectionData.master.Serial_No,
            ser_no: serNo,
            result: result,
            action: comment,
          }),
        });
      }
    }
  };

  // Check if all rows have results entered
  const allResultsEntered = React.useMemo(() => {
    if (!inspectionData?.children) return false;
    return inspectionData.children.every((child: any) => {
      const result = results[child.SerNo] ?? child.Result;
      return result && result !== '0';
    });
  }, [inspectionData, results]);

  // Validate - check if correction has comment
  const validateAndComplete = () => {
    if (!inspectionData?.children) return;

    // Check if any correction without comment
    const hasCorrectionWithoutComment = inspectionData.children.some((child: any) => {
      const result = results[child.SerNo] ?? child.Result;
      const comment = comments[child.SerNo] ?? child.Action;
      return result === '3' && (!comment || comment.trim() === '');
    });

    if (hasCorrectionWithoutComment) {
      showToast("Please enter action details for all items marked as Correction.", "error");
      return;

    }

    setShowConfirmDialog(true);
  };

  // Complete service
  const confirmComplete = async () => {
    if (!inspectionData?.master) return;

    setCompleting(true);
    try {
      // Save all data first
      await saveAllData();

      const res = await fetch('/api/post-service-edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          device_id: deviceId,
          user_id: userId,
          schedule_id: inspectionData.master.Equip_Id,
          approval: 'N',
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Service completed successfully!');
        window.location.href = '/pending-services';
      } else {
        alert(data.error || 'Failed to complete service');
      }
    } catch (error) {
      console.error('Failed to complete service:', error);
    }
    setCompleting(false);
    setShowConfirmDialog(false);
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="">
      <div className="bg-white  rounded  overflow-hidden mt-3">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2">{getHeaderCaption(scheduleType)}</h1>
          <div />
        </div>


        {/* Meta Information */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-4 text-sm border-b bg-gray-50">
          <div>
            <span className="font-semibold">Item Name:</span>
            <p>{itemName || '-'}</p>
          </div>
          <div>
            <span className="font-semibold">Serial No:</span>
            <p>{inspectionData?.master?.Serial_No || '-'}</p>
          </div>
          <div>
            <span className="font-semibold">Due Date:</span>
            <p>{formatDate(inspectionData?.master?.Due_Date)}</p>
          </div>
          <div>
            <span className="font-semibold">Model Number:</span>
            <p>{modelNo || '-'}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-4 text-sm border-b bg-gray-50">
          <div>
            <span className="font-semibold">Item Name:</span>
            <p>{itemName || '-'}</p>
          </div>
          <div>
            <span className="font-semibold">Serial No:</span>
            <p>{inspectionData?.master?.Serial_No || '-'}</p>
          </div>
          <div>
            <span className="font-semibold">Due Date:</span>
            <p>{formatDate(inspectionData?.master?.Due_Date)}</p>
          </div>
          <div>
            <span className="font-semibold">Model Number:</span>
            <p>{modelNo || '-'}</p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-cyan-500 text-white">
                <th className="border px-4 py-1 text-left w-[20%]"> </th>
                <th className="border px-4 py-1 text-left w-[45%]">
                  Inspection Method
                </th>
                <th className="border px-4 py-1 text-left w-[15%]">
                  Result
                </th>
                <th className="border px-4 py-1 text-left w-[20%]">
                  Action / Comment
                </th>
              </tr>
            </thead>

            <tbody>
              {groupedItems.map((group, groupIndex) => (
                <React.Fragment key={groupIndex}>
                  <tr className="bg-gray-300">
                    <td colSpan={4} className="px-4 py-1 font-bold text-gray-800">
                      {group.section}
                    </td>
                  </tr>

                  {group.items.map((item: any, itemIndex: number) => (
                    <tr key={itemIndex} className="hover:bg-blue-50 transition">
                      <td className="border px-4 py-1 font-medium">
                        {item.Line1}
                      </td>
                      <td className="border px-4 py-1">
                        {item.Line2}
                      </td>
                      <td className="border px-4 py-1">
                        <select
                          value={results[item.SerNo] ?? item.Result ?? '0'}
                          onChange={(e) => handleResultChange(item, item.SerNo, e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        >
                          {RESULT_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="border px-4 py-1">
                        <input
                          type="text"
                          value={comments[item.SerNo] ?? item.Action ?? ''}
                          onChange={(e) => handleCommentChange(item.SerNo, e.target.value)}
                          onBlur={() => saveComment(item, item.SerNo)}
                          placeholder="Enter comment..."
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        //disabled={!(results[item.SerNo] ?? item.Result) || (results[item.SerNo] ?? item.Result) === '0'}
                        />
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end px-6 py-4 border-t bg-gray-50">
          <button
            onClick={validateAndComplete}
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          // disabled={!allResultsEntered || completing}
          // className={`px-6 py-2 rounded ${allResultsEntered
          //   ? 'bg-green-600 text-white hover:bg-green-700'
          //   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          //   }`}
          >
            {completing ? 'Processing...' : 'Service Completed'}
          </button>
        </div>

        {/* Confirmation Dialog */}
        {showConfirmDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md">
              <h3 className="text-lg font-semibold mb-4">Confirm Service Completion</h3>
              <p className="text-gray-600 mb-6">Do you want to Complete this Service now?</p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setShowConfirmDialog(false)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  disabled={completing}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmComplete}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                  disabled={completing}
                >
                  {completing ? 'Processing...' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}