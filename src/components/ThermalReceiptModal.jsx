import React from 'react';
import { Printer, Download, X } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function ThermalReceiptModal({ order, onClose }) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF({
      unit: 'mm',
      format: [80, 180]
    });

    let y = 10;
    const left = 5;
    const right = 75;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('ARF FLAVORS', 40, y, { align: 'center' });

    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Authentic Pakistani Kitchen', 40, y, { align: 'center' });
    y += 4;
    doc.text('Plot 14-B, F-7 Markaz, Islamabad', 40, y, { align: 'center' });
    y += 4;
    doc.text('Tel: +92 (51) 265-4890', 40, y, { align: 'center' });

    y += 4;
    doc.line(left, y, right, y);
    y += 5;

    doc.setFontSize(8);
    doc.text(`Order #: ${order.orderNumber}`, left, y);
    y += 4;
    doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`, left, y);
    y += 4;
    doc.text(
      `Type: ${order.orderType}${order.tableName ? ` (${order.tableName})` : ''}`,
      left,
      y
    );
    y += 4;
    doc.text(`Payment: ${order.paymentMethod} (${order.paymentStatus})`, left, y);

    y += 4;
    doc.line(left, y, right, y);
    y += 5;

    doc.setFont('helvetica', 'bold');
    doc.text('ITEMS', left, y);
    y += 4;

    (order.items || []).forEach((item) => {
      doc.setFont('helvetica', 'bold');
      const lineTotal = `PKR ${(item.unitPrice * item.qty).toLocaleString()}`;
      doc.text(`${item.qty}x ${item.name}`, left, y);
      doc.text(lineTotal, right, y, { align: 'right' });
      y += 3.8;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      const subMeta = `${item.variant || 'Regular'}${
        item.addons?.length ? ` + ${item.addons.join(', ')}` : ''
      }`;
      doc.text(subMeta, left + 2, y);
      y += 3.8;

      if (item.notes) {
        doc.text(`Note: ${item.notes}`, left + 2, y);
        y += 3.8;
      }
      doc.setFontSize(8);
    });

    y += 1;
    doc.line(left, y, right, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.text('Subtotal:', left, y);
    doc.text(`PKR ${(order.subtotal || 0).toLocaleString()}`, right, y, { align: 'right' });
    y += 4;

    if (order.discount > 0) {
      doc.text(`Discount (${order.promoCode || 'PROMO'}):`, left, y);
      doc.text(`- PKR ${order.discount.toLocaleString()}`, right, y, { align: 'right' });
      y += 4;
    }

    doc.text('GST (15%):', left, y);
    doc.text(`PKR ${(order.tax || 0).toLocaleString()}`, right, y, { align: 'right' });
    y += 4.5;

    doc.line(left, y, right, y);
    y += 5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('GRAND TOTAL:', left, y);
    doc.text(`PKR ${(order.total || 0).toLocaleString()}`, right, y, { align: 'right' });

    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Thank you for dining with ARF Flavors!', 40, y, { align: 'center' });
    y += 4;
    doc.text('F-7 Markaz, Islamabad, Pakistan', 40, y, { align: 'center' });

    doc.save(`${order.orderNumber || 'Receipt'}-ARF-Flavors.pdf`);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-stone-900 border border-stone-700 rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between text-white no-print">
          <span className="font-bold text-sm">Customer Thermal Receipt</span>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable 80mm Thermal Invoice */}
        <div
          id="thermal-receipt-area"
          className="bg-white text-black rounded-xl p-5 font-mono text-xs leading-relaxed shadow-inner"
        >
          <div className="text-center border-b border-dashed border-black pb-3 mb-3">
            <div className="font-extrabold text-base tracking-wide">ARF FLAVORS</div>
            <div className="text-[11px]">Authentic Pakistani Kitchen</div>
            <div className="text-[10px]">Plot 14-B, F-7 Markaz, Islamabad</div>
            <div className="text-[10px]">Tel: +92 (51) 265-4890</div>
          </div>

          <div className="space-y-0.5 text-[11px] border-b border-dashed border-black pb-2.5 mb-2.5">
            <div className="flex justify-between">
              <span>Order #:</span>
              <span className="font-bold">{order.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Date:</span>
              <span>{new Date(order.createdAt).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Type:</span>
              <span className="font-bold">
                {order.orderType} {order.tableName ? `(${order.tableName})` : ''}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Payment:</span>
              <span>
                {order.paymentMethod} ({order.paymentStatus})
              </span>
            </div>
          </div>

          {/* Itemized List */}
          <div className="space-y-2 border-b border-dashed border-black pb-3 mb-3">
            {(order.items || []).map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between font-bold">
                  <span>
                    {item.qty}x {item.name}
                  </span>
                  <span>{(item.unitPrice * item.qty).toLocaleString()}</span>
                </div>
                <div className="text-[10px] text-stone-700 pl-3">
                  {item.variant}
                  {item.addons?.length ? ` + ${item.addons.join(', ')}` : ''}
                </div>
                {item.notes && (
                  <div className="text-[10px] italic text-stone-600 pl-3">
                    Note: {item.notes}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-1 text-[11px] border-b border-dashed border-black pb-3 mb-3">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>PKR {(order.subtotal || 0).toLocaleString()}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <span>Discount ({order.promoCode}):</span>
                <span>- PKR {order.discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>GST (15%):</span>
              <span>PKR {(order.tax || 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm pt-1 border-t border-black">
              <span>GRAND TOTAL:</span>
              <span>PKR {(order.total || 0).toLocaleString()}</span>
            </div>
          </div>

          <div className="text-center text-[10px] space-y-0.5">
            <div className="font-bold">Thank you for dining with ARF Flavors!</div>
            <div>Powered by Smart POS &amp; KDS</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 no-print">
          <button
            type="button"
            onClick={handlePrint}
            className="py-3 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="py-3 px-3 rounded-xl bg-[#f96316] hover:bg-[#ff7329] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-orange-600/20 transition"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
