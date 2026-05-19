"use client";

import { useState, useRef, useEffect } from "react";

export default function InvoiceGenerator() {
  const [isClient, setIsClient] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const now = new Date();
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonthName = prevMonth.toLocaleString("en-US", { month: "long" }).toUpperCase();
  const prevMonthNum = String(prevMonth.getMonth() + 1).padStart(2, "0");
  const prevYear = prevMonth.getFullYear();

  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: `${prevMonthNum}-${prevYear}`,
    date: now.toISOString().split("T")[0],
    currency: "USD",
    sender: {
      type: "Proprietor",
      name: "Satyam Singh",
      address:
        "ARAZI NO.250, RAJ NAGAR, CHAKERI, Kanpur Nagar, Uttar Pradesh - 208008",
      taxNumber: "09GVMPS6846D1ZU",
      iban: "",
      accountNumber: "417801500209",
      bankName: "ICICI Bank Limited",
      swift: "ICICINBBNRI",
      ifsc: "ICIC0004178",
      bankAddress: "Kidwai Nagar Branch, Kanpur, UP, India, 208011",
      phone: "+91-8174901463",
      email: "thakursatyam9415@gmail.com",
    },
    billTo: {
      name: "TEST PRO CO IL LTD",
      companyNumber: "513558528",
      address: "25 Bat Hen, Haifa, 3299028, Israel",
      phone: "0723425723",
    },
    payer: {
      name: "OKOORA TRADE FLOW LTD",
      address: "30 Sheshet Hayamim BNEI BRAK, 5120261 Israel",
    },
    amount: 5273.0,
    contractDate: `01.${prevMonthNum}.${prevYear}`,
    selectedMonth: prevMonthName,
    vatRate: 0,
    sendTo: "invoices.il@allstarsit.com",
  });

  const invoiceRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    if (!invoiceRef.current) return;
    setIsDownloading(true);

    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const element = invoiceRef.current;

      // Standardize the viewport/scrolling before capture
      window.scrollTo(0, 0);

      const opt: any = {
        margin: 0,
        filename: `Invoice_${invoiceData.invoiceNumber}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          scrollX: 0,
          scrollY: 0,
          windowWidth: 1200,
          height: 1120, // Force the capture height to match the CSS
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
          compress: true,
        },
        pagebreak: { mode: ["avoid-all"] },
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("Failed to generate PDF", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: invoiceData.currency,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  if (!isClient) return null;

  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <main className="main-content">
        {/* Left Side: Form Controls */}
        <section className="controls-panel glassmorphism">
          <div className="controls-header">
            <h2>Invoice Configuration</h2>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Invoice #</label>
              <input
                type="text"
                value={invoiceData.invoiceNumber}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    invoiceNumber: e.target.value,
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={invoiceData.date}
                onChange={(e) =>
                  setInvoiceData({ ...invoiceData, date: e.target.value })
                }
              />
            </div>
          </div>

          <div className="divider"></div>

          <div className="form-grid">
            <div className="form-group">
              <label>Amount ($)</label>
              <input
                type="number"
                value={invoiceData.amount}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    amount: parseFloat(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Month</label>
              <select
                value={invoiceData.selectedMonth}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    selectedMonth: e.target.value,
                  })
                }
              >
                {[
                  "JANUARY",
                  "FEBRUARY",
                  "MARCH",
                  "APRIL",
                  "MAY",
                  "JUNE",
                  "JULY",
                  "AUGUST",
                  "SEPTEMBER",
                  "OCTOBER",
                  "NOVEMBER",
                  "DECEMBER",
                ].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Contract Date</label>
            <input
              type="text"
              placeholder="dd.mm.yyyy"
              value={invoiceData.contractDate}
              onChange={(e) =>
                setInvoiceData({ ...invoiceData, contractDate: e.target.value })
              }
            />
          </div>

          <button
            className={`btn-download ${isDownloading ? "loading" : ""}`}
            onClick={handleDownloadPdf}
            disabled={isDownloading}
          >
            {isDownloading ? (
              <span className="loader"></span>
            ) : (
              "Generate & Download PDF"
            )}
          </button>

          <p className="form-note">
            Bank details are fixed as per company requirements.
          </p>
        </section>

        {/* Right Side: Invoice Preview */}
        <section className="preview-panel">
          <div className="invoice-wrapper" ref={invoiceRef}>
            <div className="invoice-paper company-template">
              {/* Header Section */}
              <div className="template-header">
                <div className="header-left">
                  <h1 className="main-title">INVOICE</h1>
                  <p className="entity-type">{invoiceData.sender.type}</p>
                  <p className="entity-name">{invoiceData.sender.name}</p>
                  <p className="entity-address">
                    Address: {invoiceData.sender.address}
                  </p>
                </div>
                <div className="header-right">
                  <p>Date: {invoiceData.date}</p>
                  <p>Invoice #{invoiceData.invoiceNumber}</p>
                </div>
              </div>

              {/* Bank Details */}
              <div className="bank-details-grid">
                <div className="details-col">
                  <div className="detail-row">
                    <span className="label">Tax number:</span>
                    <span className="value">
                      {invoiceData.sender.taxNumber}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Account number:</span>
                    <span className="value">
                      {invoiceData.sender.accountNumber}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">IFSC Code:</span>
                    <span className="value">{invoiceData.sender.ifsc}</span>
                  </div>
                </div>
                <div className="details-col">
                  <div className="detail-row">
                    <span className="label">Bank name:</span>
                    <span className="value">{invoiceData.sender.bankName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">SWIFT:</span>
                    <span className="value">{invoiceData.sender.swift}</span>
                  </div>
                  <div className="detail-row bank-address-row">
                    <span className="label">Bank address:</span>
                    <span className="value">
                      {invoiceData.sender.bankAddress}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sender-contact">
                <span>{invoiceData.sender.phone}</span>
                <span>{invoiceData.sender.email}</span>
              </div>

              {/* Bill To Section */}
              <div className="billing-section">
                <div className="bill-to-info">
                  <h3 className="section-label">BILL TO</h3>
                  <div className="info-content">
                    <p>
                      <strong>{invoiceData.billTo.name}</strong>
                    </p>
                    <p>Company Number {invoiceData.billTo.companyNumber}</p>
                    <p>{invoiceData.billTo.address}</p>
                    <p>Tel: {invoiceData.billTo.phone}</p>
                  </div>
                </div>

                <div className="payer-info">
                  <h3 className="section-label">PAYER</h3>
                  <div className="info-content">
                    <p>
                      <strong>{invoiceData.payer.name}</strong>
                    </p>
                    <p>{invoiceData.payer.address}</p>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <table className="template-table">
                <thead>
                  <tr>
                    <th className="text-left" style={{ width: "60%" }}>
                      Description
                    </th>
                    <th className="text-center">Qty</th>
                    <th className="text-right">Unit Price</th>
                    <th className="text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-left">
                      Software development services for{" "}
                      {invoiceData.selectedMonth} according to the contract
                      dated {invoiceData.contractDate}
                    </td>
                    <td className="text-center">1</td>
                    <td className="text-right">
                      {formatCurrency(invoiceData.amount)}
                    </td>
                    <td className="text-right">
                      {formatCurrency(invoiceData.amount)}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Totals Section */}
              <div className="totals-container">
                <div className="totals-row subtotal">
                  <span className="label">Subtotal</span>
                  <span className="value">
                    {formatCurrency(invoiceData.amount)}
                  </span>
                </div>
                <div className="totals-row total">
                  <span className="label">Total</span>
                  <span className="value">
                    {formatCurrency(invoiceData.amount)}
                  </span>
                </div>
                <div className="vat-disclaimer">
                  VAT -{invoiceData.vatRate} % (without VAT)
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
