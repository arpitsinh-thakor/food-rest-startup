// components/pdf/InvoiceDocument.jsx
'use client';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet
} from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    fontSize: 11,
    padding: 30,
    backgroundColor: '#fff',
    color: '#333'
  },
  section: { marginBottom: 12 },
  heading: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
    color: '#1a202c',
    borderBottom: '1 solid #ccc',
    paddingBottom: 5
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4
  },
  label: { fontWeight: 'bold' },
  tableHeader: {
    flexDirection: 'row',
    borderBottom: '1 solid #ccc',
    paddingBottom: 4,
    marginBottom: 4
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2
  },
  footer: {
    marginTop: 20,
    borderTop: '1 solid #ccc',
    paddingTop: 10,
    fontSize: 10,
    textAlign: 'center',
    color: '#555'
  }
});

const InvoiceDocument = ({ order }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.heading}>Invoice</Text>
      <Text style={{ marginBottom: 20 }}>
        SwadVeda - Pure & Authentic Food Products
      </Text> 
      <Text style={{ marginBottom: 20 }}>
        Invoice Date: {new Date(order.orderDate).toLocaleDateString()}
      </Text>

      <View style={styles.section}>
        <Text style={styles.label}>Order Details</Text>
        <Text>Order ID: {order._id}</Text>
        <Text>Date: {new Date(order.orderDate).toLocaleDateString()}</Text>
        <Text>Status: {order.status}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Customer Info</Text>
        <Text>Name: {order.userId.firstName} {order.userId.lastName}</Text>
        <Text>Email: {order.email}</Text>
        <Text>Phone: {order.phoneNumber}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Shipping Address</Text>
        <Text>{order.shippingAddress.addressLine1}</Text>
        {order.shippingAddress.addressLine2 && <Text>{order.shippingAddress.addressLine2}</Text>}
        <Text>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</Text>
        <Text>{order.shippingAddress.country}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Items Ordered</Text>
        <View style={styles.tableHeader}>
          <Text style={{ width: '50%' }}>Product</Text>
          <Text style={{ width: '20%', textAlign: 'right' }}>Qty</Text>
          <Text style={{ width: '30%', textAlign: 'right' }}>Price (Rs.)</Text>
          <Text style={{ width: '30%', textAlign: 'right' }}>Qty x Price (Rs.)</Text>
        </View>
        {order.items.map((item, idx) => (
          <View key={idx} style={styles.tableRow}>
            <Text style={{ width: '50%' }}>{item.productName}</Text>
            <Text style={{ width: '20%', textAlign: 'right' }}>{item.quantity}</Text>
            <Text style={{ width: '30%', textAlign: 'right' }}>Rs. {item.price}</Text>
            <Text style={{ width: '30%', textAlign: 'right' }}>Rs. {item.quantity * item.price}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Payment Summary</Text>
        <View style={styles.row}><Text>Payment Method:</Text><Text>{order.paymentMethod}</Text></View>
        <View style={styles.row}><Text>Payment Status:</Text><Text>{order.paymentStatus}</Text></View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Summary</Text>
        <View style={styles.row}><Text>Original Price:</Text><Text>Rs. {order.originalPrice}</Text></View>
         <View style={styles.row}><Text>Discount Code:</Text><Text>{order.couponCode || 'N/A'}</Text></View>
        <View style={styles.row}><Text>Discount Amount:</Text><Text>Rs. {order.discountAmount}</Text></View>
        <View style={styles.row}><Text>Shipping:</Text><Text>Rs. {order.shippingAmount || 0}</Text></View>
        <View style={styles.row}><Text>Tax Amount:</Text><Text>Rs. {order.taxAmount}</Text></View>
        <View style={styles.row}><Text>Total:</Text><Text>Rs. {order.totalAmount}</Text></View>
      </View>

      <Text style={styles.footer}>Thank you for shopping with us! - SwadVeda</Text>
      <Text style={styles.footer}>
        For any queries, contact us at 
        <Text style={{ color: '#1a202c' }}>
          {' '}
      </Text>
        <Text style={{ color: '#1a202c' }}>support@swadveda.com</Text>
      </Text>
    </Page>
  </Document>
);

export default InvoiceDocument;