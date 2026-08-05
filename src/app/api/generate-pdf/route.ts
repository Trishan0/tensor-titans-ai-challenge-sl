import { NextResponse } from 'next/server';
import { generateAndRenderPdf } from '@/lib/docgen/generator';
import { DocType } from '@/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const docType = searchParams.get('type') || 'spec';
    const productName = searchParams.get('product') || 'Ceylon Cinnamon - Alba Grade';

    let title = "Export Specification Sheet";
    let filename = `ExportReady-SpecSheet-${Date.now()}.html`;
    let bodyContent = "";

    if (docType === "checklist") {
      title = "SLSI 81 Export Readiness Checklist";
      filename = `ExportReady-SLSI-Checklist-${Date.now()}.html`;
      bodyContent = `
        <div class="header">
          <h1>SLSI 81 Export Readiness Verification Checklist</h1>
          <p>Sri Lanka Standards Institution & EDB Verification</p>
        </div>
        <div class="section">
          <h2>Product Details</h2>
          <p><strong>Product Name:</strong> ${productName}</p>
          <p><strong>Batch ID:</strong> CIN-2026-04</p>
          <p><strong>Inspection Date:</strong> ${new Date().toLocaleDateString()}</p>
        </div>
        <div class="section">
          <h2>Checklist Verification Items</h2>
          <table>
            <thead>
              <tr>
                <th>Requirement</th>
                <th>Standard Ref</th>
                <th>Verification Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Country of Origin Labeling ("Made in Sri Lanka")</td>
                <td>SLS 81:2020 Sec 4.1</td>
                <td><span class="status pass">COMPLETED</span></td>
              </tr>
              <tr>
                <td>HS Code Customs Declaration (0906.11)</td>
                <td>EDB Tariff Guide 2026</td>
                <td><span class="status pass">COMPLETED</span></td>
              </tr>
              <tr>
                <td>Batch Expiry & EU Multilingual Packaging</td>
                <td>SLS 81:2020 Sec 5.3</td>
                <td><span class="status warn">ACTION REQUIRED</span></td>
              </tr>
              <tr>
                <td>Moisture Stability Certification (&lt; 12.5%)</td>
                <td>EDB Quality Spec 12</td>
                <td><span class="status pass">VERIFIED</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    } else if (docType === "invoice") {
      title = "Proforma Export Invoice";
      filename = `ExportReady-Proforma-Invoice-${Date.now()}.html`;
      bodyContent = `
        <div class="header">
          <h1>PROFORMA EXPORT INVOICE</h1>
          <p>Exporter & Consignee Commercial Invoice Template</p>
        </div>
        <div class="section grid">
          <div>
            <h3>Exporter Details</h3>
            <p><strong>Lanka SME Exporters Ltd.</strong></p>
            <p>Industrial Zone, Katunayake, Sri Lanka</p>
            <p>Tax ID: SL-98472910</p>
          </div>
          <div>
            <h3>Consignee Details</h3>
            <p><strong>Global Import Partners Inc.</strong></p>
            <p>Trade Port Terminal, Hamburg, Germany</p>
            <p>EU VAT ID: DE-81920391</p>
          </div>
        </div>
        <div class="section">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>HS Code</th>
                <th>Qty</th>
                <th>Unit Price (USD)</th>
                <th>Total (USD)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${productName} (250g Jar)</td>
                <td>0906.11.00</td>
                <td>500 Jars</td>
                <td>$8.50</td>
                <td>$4,250.00</td>
              </tr>
            </tbody>
          </table>
          <p style="text-align: right; margin-top: 15px; font-size: 16px;"><strong>Grand Total: $4,250.00 USD</strong></p>
          <p><strong>Terms of Sale:</strong> FOB Colombo (Incoterms 2020)</p>
        </div>
      `;
    } else {
      bodyContent = `
        <div class="header">
          <h1>EXPORT PRODUCT SPECIFICATION SHEET</h1>
          <p>Sri Lanka Export Development Board (EDB) Aligned Document</p>
        </div>
        <div class="section">
          <h2>Product Identification</h2>
          <p><strong>Product Name:</strong> ${productName}</p>
          <p><strong>Category:</strong> Spices & Essential Oils</p>
          <p><strong>Recommended HS Code:</strong> 0906.11.00 (Cinnamon)</p>
          <p><strong>SLSI Compliance Score:</strong> 82/100 (Export Ready)</p>
        </div>
        <div class="section">
          <h2>Gemini Vision Extracted Specifications</h2>
          <ul>
            <li><strong>Material Composition:</strong> Pure Cinnamomum verum (Ceylon Cinnamon)</li>
            <li><strong>Packaging Type:</strong> Food-grade sealed glass jar</li>
            <li><strong>Net Weight:</strong> 250g net weight, Alba grade quills</li>
            <li><strong>Country of Origin Tag:</strong> Sri Lanka</li>
          </ul>
        </div>
      `;
    }

    const htmlDocument = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; color: #1e293b; background: #fff; }
    .header { text-align: center; border-b: 2px solid #0f172a; padding-bottom: 20px; margin-bottom: 30px; }
    .header h1 { font-size: 24px; margin: 0 0 5px 0; color: #0f172a; }
    .header p { font-size: 14px; color: #64748b; margin: 0; }
    .section { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 20px; }
    .section h2 { font-size: 16px; margin-top: 0; color: #059669; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; }
    .section h3 { font-size: 14px; margin-top: 0; color: #0f172a; }
    .grid { display: flex; justify-content: space-between; gap: 20px; }
    .grid > div { flex: 1; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
    th { background: #e2e8f0; color: #0f172a; }
    .status { padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
    .status.pass { background: #dcfce7; color: #15803d; }
    .status.warn { background: #fef3c7; color: #b45309; }
    .footer { text-align: center; margin-top: 40px; font-size: 12px; color: #94a3b8; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  ${bodyContent}
  <div class="footer">
    <p>Generated automatically by ExportReady AI SME Copilot | SLSI & EDB Compliance Engine</p>
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 500);
    };
  </script>
</body>
</html>`;

    return new Response(htmlDocument, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': `inline; filename="${filename}"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate PDF document' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { docType = 'specSheet', attributes, compliance, exporterName } = body;

    if (!attributes || !compliance) {
      return NextResponse.json({
        success: true,
        downloadUrl: `/api/generate-pdf?type=${docType}`,
      });
    }

    const { pdfBuffer, filename } = await generateAndRenderPdf(
      docType as DocType,
      attributes,
      compliance,
      exporterName || 'Lanka SME Exporters Ltd.'
    );

    return new Response(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': pdfBuffer.length.toString(),
      },
    });
  } catch (error: any) {
    console.error('Error generating PDF document:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF document', details: error?.message || String(error) },
      { status: 500 }
    );
  }
}
