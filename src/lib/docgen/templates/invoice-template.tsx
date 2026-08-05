import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { InvoiceTemplate } from '@/types';

const styles = StyleSheet.create({
  page: {
    padding: 35,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: '#1e293b',
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justify: 'space-between',
    borderBottomWidth: 2,
    borderBottomColor: '#4f46e5',
    paddingBottom: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: '#3730a3',
  },
  invoiceNo: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#4f46e5',
    textAlign: 'right',
  },
  partiesContainer: {
    flexDirection: 'row',
    justify: 'space-between',
    marginBottom: 20,
  },
  partyBox: {
    width: '48%',
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  partyTitle: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  partyName: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    marginBottom: 2,
  },
  partyAddress: {
    fontSize: 9,
    color: '#475569',
    lineHeight: 1.3,
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 4,
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    padding: 8,
    alignItems: 'center',
  },
  tableHeader: {
    backgroundColor: '#f1f5f9',
    fontFamily: 'Helvetica-Bold',
  },
  colDesc: {
    width: '40%',
    fontSize: 9,
  },
  colHs: {
    width: '20%',
    fontSize: 9,
    textAlign: 'center',
  },
  colQty: {
    width: '12%',
    fontSize: 9,
    textAlign: 'center',
  },
  colPrice: {
    width: '14%',
    fontSize: 9,
    textAlign: 'right',
  },
  colTotal: {
    width: '14%',
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    textAlign: 'right',
  },
  totalSection: {
    alignSelf: 'flex-end',
    width: '40%',
    backgroundColor: '#eef2ff',
    padding: 10,
    borderRadius: 4,
    marginBottom: 20,
  },
  totalRow: {
    flexDirection: 'row',
    justify: 'space-between',
    marginBottom: 4,
  },
  grandTotal: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: '#312e81',
    borderTopWidth: 1,
    borderTopColor: '#c7d2fe',
    paddingTop: 4,
    marginTop: 4,
  },
  termsBox: {
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  termsTitle: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#475569',
    marginBottom: 4,
  },
  termsText: {
    fontSize: 8,
    color: '#64748b',
    lineHeight: 1.3,
  },
  footer: {
    position: 'absolute',
    bottom: 25,
    left: 35,
    right: 35,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 8,
    flexDirection: 'row',
    justify: 'space-between',
    fontSize: 8,
    color: '#94a3b8',
  },
});

export function InvoicePdfDocument({ data }: { data: InvoiceTemplate }) {
  const subtotal = data.productDetails.reduce((sum, item) => sum + item.totalUSD, 0);

  return (
    <Document title={`Proforma Invoice - ${data.invoiceNumber}`}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>PROFORMA INVOICE</Text>
            <Text style={{ fontSize: 9, color: '#64748b', marginTop: 2 }}>Export Commercial Documentation</Text>
          </View>
          <View>
            <Text style={styles.invoiceNo}>{data.invoiceNumber}</Text>
            <Text style={{ fontSize: 8, color: '#64748b', textAlign: 'right', marginTop: 2 }}>
              Date: {new Date().toISOString().split('T')[0]}
            </Text>
          </View>
        </View>

        {/* Exporter & Consignee Details */}
        <View style={styles.partiesContainer}>
          <View style={styles.partyBox}>
            <Text style={styles.partyTitle}>Exporter / Beneficiary</Text>
            <Text style={styles.partyName}>{data.exporterDetails.companyName}</Text>
            <Text style={styles.partyAddress}>{data.exporterDetails.address}</Text>
            <Text style={[styles.partyAddress, { fontFamily: 'Helvetica-Bold', marginTop: 2 }]}>
              {data.exporterDetails.country}
            </Text>
          </View>

          <View style={styles.partyBox}>
            <Text style={styles.partyTitle}>Consignee / Buyer</Text>
            <Text style={styles.partyName}>{data.consigneeDetails.companyName}</Text>
            <Text style={styles.partyAddress}>{data.consigneeDetails.address}</Text>
            <Text style={[styles.partyAddress, { fontFamily: 'Helvetica-Bold', marginTop: 2 }]}>
              {data.consigneeDetails.country}
            </Text>
          </View>
        </View>

        {/* Product Items Table */}
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={styles.colDesc}>Item Description</Text>
            <Text style={styles.colHs}>HS Code</Text>
            <Text style={styles.colQty}>Qty</Text>
            <Text style={styles.colPrice}>Unit (USD)</Text>
            <Text style={styles.colTotal}>Total (USD)</Text>
          </View>

          {data.productDetails.map((item, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.colDesc}>{item.description}</Text>
              <Text style={styles.colHs}>{item.hsCode || 'N/A'}</Text>
              <Text style={styles.colQty}>{item.quantity}</Text>
              <Text style={styles.colPrice}>${item.unitPriceUSD.toFixed(2)}</Text>
              <Text style={styles.colTotal}>${item.totalUSD.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* Total Summary */}
        <View style={styles.totalSection}>
          <View style={styles.totalRow}>
            <Text style={{ fontSize: 9, color: '#475569' }}>Subtotal:</Text>
            <Text style={{ fontSize: 9, fontFamily: 'Helvetica-Bold' }}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={[styles.totalRow, styles.grandTotal]}>
            <Text style={{ fontSize: 10, color: '#312e81' }}>Grand Total (USD):</Text>
            <Text style={{ fontSize: 10, color: '#312e81' }}>${subtotal.toFixed(2)}</Text>
          </View>
        </View>

        {/* Terms of Sale */}
        <View style={styles.termsBox}>
          <Text style={styles.termsTitle}>Terms of Sale & Delivery</Text>
          <Text style={styles.termsText}>{data.termsOfSale}</Text>
          <Text style={[styles.termsText, { marginTop: 4 }]}>
            Declaration: We hereby declare that this proforma invoice shows the actual price of the goods described and that all particulars are true and correct.
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text>ExportReady AI Copilot — Proforma Invoice Engine</Text>
          <Text>Page 1 of 1</Text>
        </View>
      </Page>
    </Document>
  );
}
