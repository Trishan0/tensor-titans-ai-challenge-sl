import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ExportReadinessChecklist } from '@/types';

const styles = StyleSheet.create({
  page: {
    padding: 35,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: '#1e293b',
    backgroundColor: '#ffffff',
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: '#2563eb',
    paddingBottom: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: '#1e40af',
  },
  subtitle: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 4,
  },
  productIdBox: {
    backgroundColor: '#eff6ff',
    padding: 8,
    borderRadius: 4,
    marginBottom: 20,
    flexDirection: 'row',
    justify: 'space-between',
    alignItems: 'center',
  },
  productIdText: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#1d4ed8',
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 4,
    overflow: 'hidden',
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
  colChecklist: {
    width: '35%',
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
  },
  colStatus: {
    width: '25%',
  },
  colNotes: {
    width: '40%',
    fontSize: 8,
    color: '#475569',
    lineHeight: 1.3,
  },
  statusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 3,
    alignSelf: 'flex-start',
  },
  statusCompleted: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
  },
  statusPending: {
    backgroundColor: '#fef3c7',
    color: '#b45309',
  },
  statusActionRequired: {
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
  },
  statusText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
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

export function ChecklistPdfDocument({ data }: { data: ExportReadinessChecklist }) {
  return (
    <Document title={`Export Readiness Checklist - ${data.productId}`}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>EXPORT READINESS CHECKLIST</Text>
          <Text style={styles.subtitle}>SLSI & EDB Mandatory Export Compliance Verification</Text>
        </View>

        {/* Product ID Tag */}
        <View style={styles.productIdBox}>
          <Text style={styles.productIdText}>Product Reference: {data.productId}</Text>
          <Text style={{ fontSize: 9, color: '#64748b' }}>Total Checklist Items: {data.items.length}</Text>
        </View>

        {/* Table */}
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={styles.colChecklist}>Requirement / Item</Text>
            <Text style={styles.colStatus}>Verification Status</Text>
            <Text style={styles.colNotes}>Remediation & Compliance Notes</Text>
          </View>

          {data.items.map((item, index) => {
            let badgeStyle = styles.statusActionRequired;
            if (item.status === 'Completed') badgeStyle = styles.statusCompleted;
            else if (item.status === 'Pending') badgeStyle = styles.statusPending;

            return (
              <View key={index} style={styles.tableRow}>
                <Text style={styles.colChecklist}>{item.checklistItem}</Text>
                <View style={styles.colStatus}>
                  <View style={[styles.statusBadge, badgeStyle]}>
                    <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
                  </View>
                </View>
                <Text style={styles.colNotes}>{item.notes}</Text>
              </View>
            );
          })}
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text>ExportReady AI Copilot — Sri Lanka SME Compliance Engine</Text>
          <Text>Page 1 of 1</Text>
        </View>
      </Page>
    </Document>
  );
}
