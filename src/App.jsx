import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const initialState = {
  fromName: 'Freelancer Name',
  fromAddress1: 'Address Line one,',
  fromAddress2: 'Address Line two,',
  fromPincode: 'City. PIN',
  fromMobile: '8888128888',
  fromEmail: 'freelancer_email@gmail.com',
  toName: 'Client Company Name',
  toAddress1: 'Address Line one,',
  toAddress2: 'Address Line two, ',
  toPincode: 'City, PIN',
  toMobile: '9999129999',
  toEmail: 'client_email@domain.com',
  invoiceNumber: 'INV0004',
  invoiceDate: '2025-08-01',
  dueDate: 'On Receipt',
  sowName: 'SOW-XYZ-ABC',
  sowCode: '2025-07-01',
  desc1: 'Requirement In Short with Reference to SOW',
  amount: 104000,
  bankDetails: 'Account Holder: Freelancer Name\nBank Name: Freelancer BANK Name\nAccount Number: 7675xx8676xx88\nIFSC Code: ABCD0001234\nAccount Type:Type of Account',
  notes: 'Thank you for your business.'
};

function formatINR(num) {
  num = Number(num) || 0;
  return '₹' + num.toLocaleString('en-IN', { minimumFractionDigits: 2 });
}

function formatBankDetails(details) {
  return details.split('\n').map(line => {
    const [title, value] = line.split(':').map(s => s.trim());
    return value ? `<div style="display: flex; align-items: flex-start; margin-bottom: 4px;">
      <div style="font-family: 'Roboto Light', sans-serif; font-weight: 300; width: 200px;">${title} :</div>
      <div style="flex: 1;"><strong>${value}</strong></div>
    </div>` : title;
  }).join('');
}

function App() {
  const [tab, setTab] = useState('edit');
  const [state, setState] = useState(initialState);

  const handleChange = (e) => {
    const { id, value } = e.target;
    const newValue = id === 'amount' ? parseFloat(value) || 0 : value;
    setState((prev) => ({ ...prev, [id]: newValue }));
  };

  const handlePrint = () => {
    setTab('preview');
    // Use a small timeout to ensure the preview is rendered before printing
    setTimeout(() => {
      const originalTitle = document.title;
      document.title = `Invoice-${state.invoiceNumber}`;
      window.print();
      document.title = originalTitle;
    }, 100);
  };

  return (
    <>
      {/* Screen version - hidden during print */}
      <div className="screen-only container py-4">
        <div className="button-bar">
          <div className="d-flex mb-3 align-items-center border-bottom pb-2">
            <div className="nav nav-tabs">
              <button className={`nav-link ${tab === 'edit' ? 'active' : ''}`} onClick={() => setTab('edit')}>Edit</button>
              <button className={`nav-link ${tab === 'preview' ? 'active' : ''}`} onClick={() => setTab('preview')}>Preview</button>
            </div>
            <button className="btn btn-outline-secondary ms-auto" style={{ borderRadius: 6 }} onClick={handlePrint}>Print</button>
          </div>
        </div>
      <div className="invoice-content">
        {tab === 'edit' && (
          <form className="mb-2">
            <div className="row mb-2">
              <div className="col-md-6">
                <h5 className="mb-2 border-bottom pb-1">From</h5>
                <div className="row">
                  <div className="col-12 mb-2">
                    <label className="form-label mb-1">Your Name</label>
                    <input className="form-control form-control-sm" id="fromName" value={state.fromName} onChange={handleChange} />
                  </div>
                  <div className="col-12 mb-2">
                    <label className="form-label mb-1">Address</label>
                    <input className="form-control form-control-sm mb-1" id="fromAddress1" value={state.fromAddress1} onChange={handleChange} />
                    <input className="form-control form-control-sm mb-1" id="fromAddress2" value={state.fromAddress2} onChange={handleChange} />
                    <input className="form-control form-control-sm" id="fromPincode" value={state.fromPincode} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label mb-1">Mobile</label>
                    <input className="form-control form-control-sm" id="fromMobile" value={state.fromMobile} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label mb-1">Email</label>
                    <input className="form-control form-control-sm" id="fromEmail" value={state.fromEmail} onChange={handleChange} />
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <h5 className="mb-2 border-bottom pb-1">Bill To</h5>
                <div className="row">
                  <div className="col-12 mb-2">
                    <label className="form-label mb-1">Client Name</label>
                    <input className="form-control form-control-sm" id="toName" value={state.toName} onChange={handleChange} />
                  </div>
                  <div className="col-12 mb-2">
                    <label className="form-label mb-1">Address</label>
                    <input className="form-control form-control-sm mb-1" id="toAddress1" value={state.toAddress1} onChange={handleChange} />
                    <input className="form-control form-control-sm mb-1" id="toAddress2" value={state.toAddress2} onChange={handleChange} />
                    <input className="form-control form-control-sm" id="toPincode" value={state.toPincode} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label mb-1">Mobile</label>
                    <input className="form-control form-control-sm" id="toMobile" value={state.toMobile} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label mb-1">Email</label>
                    <input className="form-control form-control-sm" id="toEmail" value={state.toEmail} onChange={handleChange} />
                  </div>
                </div>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-6">
                <h5 className="mb-2 border-bottom pb-1">Invoice Details</h5>
                <div className="row">
                  <div className="col-md-4 mb-2">
                    <label className="form-label mb-1">Invoice Number</label>
                    <input className="form-control form-control-sm" id="invoiceNumber" value={state.invoiceNumber} onChange={handleChange} />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="form-label mb-1">Invoice Date</label>
                    <input className="form-control form-control-sm" type="date" id="invoiceDate" value={state.invoiceDate} onChange={handleChange} />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="form-label mb-1">Due Date</label>
                    <input className="form-control form-control-sm" id="dueDate" value={state.dueDate} onChange={handleChange} />
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <h5 className="mb-2 border-bottom pb-1">Charges (INR)</h5>
                <div className="row">
                  <div className="col-md-6 mb-2">
                    <label className="form-label mb-1">Description</label>
                    <input className="form-control form-control-sm mb-1" id="desc1" value={state.desc1} onChange={handleChange} placeholder="Description" />
                    <label className="form-label mb-1">SOW Name/Code</label>
                    <input className="form-control form-control-sm" id="sowName" value={state.sowName} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label mb-1">SOW Date</label>
                    <input className="form-control form-control-sm mb-1" type="date" id="sowCode" value={state.sowCode} onChange={handleChange} />
                    <label className="form-label mb-1">Amount</label>
                    <input className="form-control form-control-sm" id="amount" value={state.amount} onChange={handleChange} type="number" />
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-8">
                <label className="form-label mb-1">Bank Details for Payment</label>
                <textarea className="form-control form-control-sm" id="bankDetails" rows={3} value={state.bankDetails} onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <label className="form-label mb-1">Notes</label>
                <textarea className="form-control form-control-sm" id="notes" rows={3} value={state.notes} onChange={handleChange} />
              </div>
            </div>
          </form>
        )}
        {tab === 'preview' && (
          <div className="bg-white p-4 rounded shadow-sm" id="invoice-preview-section">
            <div style={{ textAlign: 'center', fontSize: '20px', marginBottom: '24px' }}>INVOICE</div>
            <div className="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
              <div style={{ maxWidth: '60%' }}>
                <div className="fw-bold" style={{ fontSize: 18 }}>{state.fromName}</div>
                <div id="p_fromAddress" className="mb-1">{state.fromAddress1}<br />{state.fromAddress2}<br />{state.fromPincode}</div>
                <div className="mb-1"><span style={{ color: '#666' }}>Mobile : </span>{state.fromMobile}</div>
                <div className="mb-1"><span style={{ color: '#666' }}>Email : </span>{state.fromEmail}</div>
              </div>
              <div style={{ textAlign: 'right', minWidth: 220 }}>
                <div style={{ fontSize: 14, color: '#888' }}>Invoice Number</div>
                <div className="fw-bold" style={{ fontSize: 15, marginBottom: 10 }}>{state.invoiceNumber}</div>
                <div>
                  <div style={{ fontSize: 14, color: '#888' }}>Date</div>
                  <div className="mb-1">{state.invoiceDate ? new Date(state.invoiceDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-') : ''}</div>
                </div>
                <div>
                  <div style={{ fontSize: 14, color: '#888' }}>Due</div>
                  <div className="mb-1">{state.dueDate}</div>
                </div>
              </div>
            </div>
            <div className="border-bottom mb-3 pb-2">
              <div style={{ fontSize: 14, color: '#888', marginBottom: 2 }}>BILL TO</div>
              <div className="fw-bold" style={{ fontSize: 17 }}>{state.toName}</div>
              <div className="mb-1">{state.toAddress1}<br />{state.toAddress2}<br />{state.toPincode}</div>
              <div className="mb-1">
                <span style={{ color: '#666' }}>Mobile : </span>{state.toMobile}
              </div>
              <div className="mb-2"><span style={{ color: '#666' }}>Email : </span>{state.toEmail}</div>
            </div>
            <div className="preview-section" style={{ paddingTop: 18 }}>
              <div style={{ borderBottom: '2px solid #222', fontWeight: 'bold', display: 'flex', alignItems: 'flex-end', paddingBottom: 6, marginBottom: 0 }}>
                <div style={{ flex: 1, letterSpacing: '0.5px' }}>DESCRIPTION</div>
                <div style={{ minWidth: 120, textAlign: 'right' }}>AMOUNT</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', borderBottom: '1px solid #bbb', padding: '10px 0 6px 0' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, marginBottom: 2 }}>{state.desc1}</div>
                  <div style={{ color: '#444', fontSize: 15, marginBottom: 2 }}>
                    <span style={{ color: '#666' }}>SOW Code: </span><strong>{state.sowName}</strong>
                  </div>
                  <div style={{ color: '#444', fontSize: 15 }}>
                    <span style={{ color: '#666' }}>SOW Date: </span><strong>{state.sowCode ? new Date(state.sowCode).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-') : ''}</strong>
                  </div>
                </div>
                <div style={{ minWidth: 120, textAlign: 'right', fontSize: 15, fontWeight: 'bold' }}>{formatINR(state.amount)}</div>
              </div>
              <div style={{ display: 'flex', borderBottom: '1px solid #bbb', padding: '10px 0 6px 0' }}>
                <div style={{ flex: 1, textAlign: 'right', fontWeight: 'bold' }}>Total Balance Due</div>
                <div style={{ minWidth: 120, textAlign: 'right', fontWeight: 'bold' }}>{formatINR(state.amount)}</div>
              </div>
            </div>
            <div className="preview-section bank-details mt-4">
              <div className="fw-bold mb-2" style={{ fontSize: 16 }}>Bank Details for Payment</div>
              <div 
                style={{ 
                  background: '#f9f9f9', 
                  padding: 10, 
                  borderRadius: 4, 
                  fontSize: 16
                }}
                dangerouslySetInnerHTML={{ __html: formatBankDetails(state.bankDetails) }}
              />
            </div>
            <div className="preview-notes mt-4" style={{ fontStyle: 'italic', color: '#555', fontSize: 16 }}>{state.notes}</div>
          </div>
        )}
        </div>
      </div>
    </>
  );
}

export default App;