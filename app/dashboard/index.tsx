// import { Ionicons } from "@expo/vector-icons";
// import { CameraView, useCameraPermissions } from "expo-camera";
// import { useRef, useState } from "react";

// import DateTimePicker from "@react-native-community/datetimepicker";
// import React from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Platform,
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const CopraDashboard = () => {
//   // All your existing state variables are preserved
//   const [supplierName, setSupplierName] = useState("");
//   const [island, setIsland] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [ffa, setFfa] = useState("");
//   const [moisture, setMoisture] = useState("");
//   const [deliveryType, setDeliveryType] = useState("");
//   const [courierName, setCourierName] = useState("");
//   const [bagLevel, setBagLevel] = useState("");
//   const [noOfBags, setNoOfBags] = useState("");
//   const [bags, setBags] = useState<
//     { id: number; bagNumber: string; weight: string }[]
//   >([]);
//   const [modeOfPayment, setModeOfPayment] = useState("");
//   const [warehouse, setWarehouse] = useState("");
//   const [bankAccount, setBankAccount] = useState("");
//   const [vessel, setVessel] = useState("");
//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [company, setCompany] = useState("");
//   const [purchaseInvoice, setPurchaseInvoice] = useState("");
//   const [freight, setFreight] = useState("");
//   const [gst, setGst] = useState("0");
//   const [collectionLocation, setCollectionLocation] = useState("");
//   const [grossWeight, setGrossWeight] = useState("");
//   const [rate, setRate] = useState("");
//   const [freightAmount, setFreightAmount] = useState("");
//   const [otherCharges, setOtherCharges] = useState("");
//   const [tareWeight, setTareWeight] = useState("");
//   const [seaFare, setSeaFare] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [province, setProvince] = useState("");
//   const [village, setVillage] = useState("");
//   const [documentName, setDocumentName] = useState<string | null>(null);
//   const [currentCompany, setCurrentCompany] = useState("AnantDv (Demo)");
//   const [popItems, setPopItems] = useState([
//     {
//       id: 1,
//       itemCode: "",
//       itemName: "",
//       qty: "",
//       uom: "",
//       rate: "",
//       showDelete: false,
//     },
//     {
//       id: 2,
//       itemCode: "",
//       itemName: "",
//       qty: "",
//       uom: "",
//       rate: "",
//       showDelete: false,
//     },
//   ]);

//   // --- Camera & Scanner Logic ---
//   const cameraRef = useRef<CameraView>(null);
//   const [showCamera, setShowCamera] = useState(false);
//   const [permission, requestPermission] = useCameraPermissions();
//   // 1. Add state to track if a barcode has been scanned
//   const [scanned, setScanned] = useState(false);

//   // 2. Update handleOpenCamera to reset the scanner state
//   const handleOpenCamera = async () => {
//     setScanned(false); // Reset scanner state every time camera opens
//     if (!permission) {
//       return;
//     }

//     if (!permission.granted) {
//       const { status } = await requestPermission();
//       if (status === "granted") {
//         setShowCamera(true);
//       } else {
//         Alert.alert(
//           "Permission Denied",
//           "Camera permission is required to use this feature."
//         );
//       }
//     } else {
//       setShowCamera(true);
//     }
//   };

//   // 3. Create the barcode scanned handler
//   const handleBarcodeScanned = ({
//     type,
//     data,
//   }: {
//     type: string;
//     data: string;
//   }) => {
//     setScanned(true); // Prevent further scanning
//     // You can use the scanned data here
//     Alert.alert(
//       "Barcode Scanned!",
//       `Data: ${data}\nType: ${type}`,
//       [{ text: "OK", onPress: () => setShowCamera(false) }] // Close camera after alert
//     );

//     // Example: Populate a field with the scanned data
//     setPurchaseInvoice(data);
//   };
//   // --- End of Camera & Scanner Logic ---

//   const onChangeBags = (value: string) => {
//     setNoOfBags(value);
//     const count = parseInt(value, 10);
//     if (!isNaN(count) && count > 0) {
//       const rows = Array.from({ length: count }, (_, i) => ({
//         id: i + 1,
//         bagNumber: "",
//         weight: "",
//       }));
//       setBags(rows);
//     } else {
//       setBags([]);
//     }
//   };

//   const updateBag = (
//     index: number,
//     key: "bagNumber" | "weight",
//     value: string
//   ) => {
//     const updated = [...bags];
//     updated[index][key] = value;
//     setBags(updated);
//   };

//   const updatePopItem = (
//     index: number,
//     key: "itemCode" | "itemName" | "qty" | "uom" | "rate",
//     value: string
//   ) => {
//     const updated = [...popItems];
//     updated[index][key] = value;
//     setPopItems(updated);
//   };

//   const calculateTotalAmount = (qty: string, rate: string) => {
//     const q = parseFloat(qty);
//     const r = parseFloat(rate);
//     return !isNaN(q) && !isNaN(r) ? (q * r).toFixed(2) : "";
//   };

//   const calculateGrandTotal = () => {
//     const total = popItems.reduce(
//       (acc, item) => acc + (parseFloat(item.qty) * parseFloat(item.rate) || 0),
//       0
//     );
//     const gstRate = parseFloat(gst) || 0;
//     const gstAmount = (total * gstRate) / 100;
//     return (total + gstAmount).toFixed(2);
//   };

//   const validateForm = () => {
//     const requiredFields = [
//       { field: supplierName, name: "Supplier Name" },
//       { field: island, name: "Island" },
//       { field: phoneNumber, name: "Phone Number" },
//       { field: province, name: "Province" },
//       { field: village, name: "Village" },
//       { field: warehouse, name: "Default Accepted Warehouse" },
//       { field: modeOfPayment, name: "Mode of Payment" },
//       { field: company, name: "Company" },
//     ];

//     for (const { field, name } of requiredFields) {
//       if (!field || field.trim() === "") {
//         Alert.alert("Validation Error", `${name} is required`);
//         return false;
//       }
//     }

//     if (bags.length > 0) {
//       for (let i = 0; i < bags.length; i++) {
//         if (!bags[i].bagNumber || !bags[i].weight) {
//           Alert.alert(
//             "Validation Error",
//             `Bag ${i + 1} details are incomplete`
//           );
//           return false;
//         }
//       }
//     }
//     return true;
//   };

//   const prepareSaveData = () => {
//     const netQty = popItems.reduce(
//       (acc, item) => acc + (parseFloat(item.qty) || 0),
//       0
//     );
//     const totalAmount = popItems.reduce(
//       (acc, item) => acc + (parseFloat(item.qty) * parseFloat(item.rate) || 0),
//       0
//     );
//     const gstAmount = (totalAmount * parseFloat(gst)) / 100;
//     const grandTotal = totalAmount + gstAmount;

//     return {
//       supplier_name: supplierName,
//       island: island,
//       phone_number: phoneNumber,
//       province: province,
//       village: village,
//       ffa: parseFloat(ffa) || 0,
//       moisture: parseFloat(moisture) || 0,
//       delivery_type: deliveryType,
//       courier_name: courierName,
//       copra_bag_level: bagLevel,
//       number_of_bags: parseInt(noOfBags) || 0,
//       gross_weight: parseFloat(grossWeight) || 0,
//       rate: parseFloat(rate) || 0,
//       bag_details: bags.map((bag, index) => ({
//         bag_number: bag.bagNumber,
//         weight: parseFloat(bag.weight) || 0,
//         serial_no: index + 1,
//       })),
//       mode_of_payment: modeOfPayment,
//       default_accepted_warehouse: warehouse,
//       bank_account: bankAccount,
//       vessel: vessel,
//       date: date.toISOString().split("T")[0],
//       company: "AnantDv (Demo)",
//       purchase_invoice: purchaseInvoice,
//       freight_amount: parseFloat(freightAmount) || 0,
//       other_charges: parseFloat(otherCharges) || 0,
//       tare_weight: parseFloat(tareWeight) || 0,
//       sea_fare: parseFloat(seaFare) || 0,
//       pop_items: popItems
//         .filter((item) => item.itemCode || item.itemName)
//         .map((item) => ({
//           item_code: item.itemCode,
//           item_name: item.itemName,
//           quantity: parseFloat(item.qty) || 0,
//           uom: item.uom,
//           rate: parseFloat(item.rate) || 0,
//           total_amount: parseFloat(item.qty) * parseFloat(item.rate) || 0,
//         })),
//       net_quantity: netQty,
//       total_amount: totalAmount,
//       gst_percentage: parseFloat(gst) || 0,
//       gst_amount: gstAmount,
//       grand_total: grandTotal,
//       created_at: new Date().toISOString(),
//       status: "draft",
//     };
//   };

//   const handleSave = async () => {
//     if (!validateForm()) return;

//     setIsLoading(true);

//     try {
//       const saveData = prepareSaveData();
//       const erpnextUrl = "http://192.168.101.185";
//       const doctype = "Supplier POP";
//       const apiKey = "c8c3b6ea5095b98";
//       const apiSecret = "beb5e9ca31b5b9d";

//       const response = await fetch(
//         `http://192.168.101.185/api/resource/Supplier POP`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `token ${apiKey}:${apiSecret}`,
//           },
//           body: JSON.stringify(saveData),
//         }
//       );

//       const result = await response.json();

//       // Check if there's a valid `data` key indicating success
//       if (response.ok && result.data) {
//         Alert.alert("Success", "Record saved to ERPNext!");
//         console.log("ERP Result:", result);
//       } else {
//         console.error("ERP Error:", result);
//         Alert.alert(
//           "Error",
//           result.message || result._error_message || "Save failed."
//         );
//       }
//     } catch (err) {
//       console.error("Save failed:", err);
//       Alert.alert("Error", "Something went wrong while saving.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Copra Buying</Text>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* --- Camera Section Updated for Scanning --- */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Attachments</Text>
//           {showCamera && permission?.granted ? (
//             <View>
//               {/* 4. Configure CameraView for barcode scanning */}
//               <CameraView
//                 ref={cameraRef}
//                 style={styles.cameraPreview}
//                 facing="back"
//                 onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
//                 barcodeScannerSettings={{
//                   barcodeTypes: ["qr", "pdf417", "ean13", "code128"],
//                 }}
//               />
//               {/* 5. Add a close button */}
//               <TouchableOpacity
//                 style={styles.closeButton}
//                 onPress={() => setShowCamera(false)}
//               >
//                 <Ionicons name="close-circle" size={32} color="white" />
//               </TouchableOpacity>
//             </View>
//           ) : (
//             <TouchableOpacity
//               style={styles.cameraButton}
//               onPress={handleOpenCamera}
//             >
//               <Ionicons name="camera" size={32} color="#006D5B" />
//               <Text style={{ color: "#006D5B", marginTop: 8 }}>
//                 Scan Barcode / QR Code
//               </Text>
//             </TouchableOpacity>
//           )}
//         </View>

//         {/* Location Section */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Location</Text>
//           <Text style={styles.label}>Collection Location</Text>
//           <TextInput
//             style={styles.input}
//             value={collectionLocation}
//             onChangeText={setCollectionLocation}
//             placeholder="Enter collection location"
//           />
//         </View>

//         {/* Supplier Details */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Supplier Details</Text>
//           <Text style={styles.label}>Supplier Name</Text>
//           <TextInput
//             style={styles.input}
//             value={supplierName}
//             onChangeText={setSupplierName}
//             placeholder="Enter supplier name"
//           />
//           <Text style={styles.label}>Island</Text>
//           <TextInput
//             style={styles.input}
//             value={island}
//             onChangeText={setIsland}
//             placeholder="Enter island name"
//           />
//           <Text style={styles.label}>Province</Text>
//           <TextInput
//             style={styles.input}
//             value={province}
//             onChangeText={setProvince}
//             placeholder="Enter province"
//           />
//           <Text style={styles.label}>Village</Text>
//           <TextInput
//             style={styles.input}
//             value={village}
//             onChangeText={setVillage}
//             placeholder="Enter village"
//           />
//           <Text style={styles.label}>Phone/Mobile No.</Text>
//           <TextInput
//             style={styles.input}
//             value={phoneNumber}
//             onChangeText={setPhoneNumber}
//             keyboardType="phone-pad"
//             placeholder="Enter phone number"
//           />
//         </View>

//         {/* Delivery Details */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Delivery & Quality Info</Text>
//           <Text style={styles.label}>FFA</Text>
//           <TextInput
//             style={styles.input}
//             value={ffa}
//             onChangeText={setFfa}
//             keyboardType="numeric"
//             placeholder="Enter FFA value"
//           />
//           <Text style={styles.label}>Moisture</Text>
//           <TextInput
//             style={styles.input}
//             value={moisture}
//             onChangeText={setMoisture}
//             keyboardType="numeric"
//             placeholder="Enter moisture value"
//           />
//           <Text style={styles.label}>Delivery Type</Text>
//           <TextInput
//             style={styles.input}
//             value={deliveryType}
//             onChangeText={setDeliveryType}
//             placeholder="Enter delivery type"
//           />
//           <Text style={styles.label}>Courier Name</Text>
//           <TextInput
//             style={styles.input}
//             value={courierName}
//             onChangeText={setCourierName}
//             placeholder="Enter courier name"
//           />
//           <Text style={styles.label}>Copra Bag Level</Text>
//           <TextInput
//             style={styles.input}
//             value={bagLevel}
//             onChangeText={setBagLevel}
//             placeholder="Enter bag level"
//           />
//           <Text style={styles.label}>No of Bags</Text>
//           <TextInput
//             style={styles.input}
//             value={noOfBags}
//             onChangeText={onChangeBags}
//             keyboardType="numeric"
//             placeholder="Enter number of bags"
//           />
//         </View>

//         {/* Bag Table */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Total Bag</Text>
//           <View style={styles.tableHeader}>
//             <Text style={styles.tableHeaderCell}>No.</Text>
//             <Text style={styles.tableHeaderCell}>Bag Number</Text>
//             <Text style={styles.tableHeaderCell}>Weight</Text>
//           </View>
//           {bags.map((row, index) => (
//             <View key={row.id} style={styles.tableRow}>
//               <Text style={styles.tableCell}>{index + 1}</Text>
//               <TextInput
//                 style={[styles.tableCell, styles.inputCell]}
//                 value={row.bagNumber}
//                 onChangeText={(text) => updateBag(index, "bagNumber", text)}
//                 placeholder="Bag number"
//               />
//               <TextInput
//                 style={[styles.tableCell, styles.inputCell]}
//                 value={row.weight}
//                 onChangeText={(text) => updateBag(index, "weight", text)}
//                 keyboardType="numeric"
//                 placeholder="Weight"
//               />
//             </View>
//           ))}
//         </View>

//         {/* Gross Weight & Rate Section */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Weight & Pricing</Text>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Gross Weight</Text>
//               <TextInput
//                 style={styles.input}
//                 value={grossWeight}
//                 onChangeText={setGrossWeight}
//                 keyboardType="numeric"
//                 placeholder="Enter gross weight"
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Rate</Text>
//               <TextInput
//                 style={styles.input}
//                 value={rate}
//                 onChangeText={setRate}
//                 keyboardType="numeric"
//                 placeholder="Enter rate"
//               />
//             </View>
//           </View>
//         </View>

//         {/* Additional Info */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Additional Details</Text>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Mode of Payment</Text>
//               <TextInput
//                 style={styles.input}
//                 value={modeOfPayment}
//                 onChangeText={setModeOfPayment}
//                 placeholder="Payment mode"
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Default Accepted Warehouse</Text>
//               <TextInput
//                 style={styles.input}
//                 value={warehouse}
//                 onChangeText={setWarehouse}
//                 placeholder="Warehouse"
//               />
//             </View>
//           </View>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Cash/Bank Account</Text>
//               <TextInput
//                 style={styles.input}
//                 value={bankAccount}
//                 onChangeText={setBankAccount}
//                 placeholder="Account details"
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Vessel</Text>
//               <TextInput
//                 style={styles.input}
//                 value={vessel}
//                 onChangeText={setVessel}
//                 placeholder="Vessel name"
//               />
//             </View>
//           </View>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Date</Text>
//               <TouchableOpacity
//                 onPress={() => setShowDatePicker(true)}
//                 style={styles.input}
//               >
//                 <Text>{date.toDateString()}</Text>
//               </TouchableOpacity>
//               {showDatePicker && (
//                 <DateTimePicker
//                   value={date}
//                   mode="date"
//                   display="default"
//                   onChange={(event, selectedDate) => {
//                     setShowDatePicker(false);
//                     if (selectedDate) setDate(selectedDate);
//                   }}
//                 />
//               )}
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Company</Text>
//               <TextInput
//                 style={styles.input}
//                 value={company}
//                 onChangeText={setCompany}
//                 placeholder="Company name"
//               />
//             </View>
//           </View>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Purchase Invoice</Text>
//               <TextInput
//                 style={styles.input}
//                 value={purchaseInvoice}
//                 onChangeText={setPurchaseInvoice}
//                 placeholder="Invoice number"
//               />
//             </View>
//           </View>
//         </View>

//         {/* Extra Charges Section */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Extra Charges</Text>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Freight Amount</Text>
//               <TextInput
//                 style={styles.input}
//                 value={freightAmount}
//                 onChangeText={setFreightAmount}
//                 keyboardType="numeric"
//                 placeholder="Freight amount"
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Others</Text>
//               <TextInput
//                 style={styles.input}
//                 value={otherCharges}
//                 onChangeText={setOtherCharges}
//                 keyboardType="numeric"
//                 placeholder="Other charges"
//               />
//             </View>
//           </View>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Tare @ 1.5Kgs/Bag</Text>
//               <TextInput
//                 style={styles.input}
//                 value={tareWeight}
//                 onChangeText={setTareWeight}
//                 keyboardType="numeric"
//                 placeholder="Tare weight"
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Sea Fare</Text>
//               <TextInput
//                 style={styles.input}
//                 value={seaFare}
//                 onChangeText={setSeaFare}
//                 keyboardType="numeric"
//                 placeholder="Sea fare"
//               />
//             </View>
//           </View>
//         </View>

//         {/* Supplier POP Item */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Supplier POP Item</Text>
//           <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//             <View>
//               {/* Header Row */}
//               <View style={styles.tableHeaderRow}>
//                 <Text style={[styles.headerCell, { width: 40 }]}>No.</Text>
//                 <Text style={[styles.headerCell, { width: 100 }]}>
//                   Item Code
//                 </Text>
//                 <Text style={[styles.headerCell, { width: 120 }]}>
//                   Item Name
//                 </Text>
//                 <Text style={[styles.headerCell, { width: 70 }]}>Qty</Text>
//                 <Text style={[styles.headerCell, { width: 70 }]}>UOM</Text>
//                 <Text style={[styles.headerCell, { width: 80 }]}>Rate</Text>
//                 <Text style={[styles.headerCell, { width: 90 }]}>Total</Text>
//               </View>

//               {/* Data Rows */}
//               {popItems.map((item, index) => (
//                 <View key={item.id} style={styles.tableDataRow}>
//                   <Text style={[styles.dataCell, { width: 40 }]}>
//                     {index + 1}
//                   </Text>
//                   <TextInput
//                     style={[styles.dataCellInput, { width: 100 }]}
//                     value={item.itemCode}
//                     onChangeText={(text) =>
//                       updatePopItem(index, "itemCode", text)
//                     }
//                     placeholder="Code"
//                   />
//                   <TextInput
//                     style={[styles.dataCellInput, { width: 120 }]}
//                     value={item.itemName}
//                     onChangeText={(text) =>
//                       updatePopItem(index, "itemName", text)
//                     }
//                     placeholder="Item name"
//                   />
//                   <TextInput
//                     style={[styles.dataCellInput, { width: 70 }]}
//                     value={item.qty}
//                     onChangeText={(text) => updatePopItem(index, "qty", text)}
//                     keyboardType="numeric"
//                     placeholder="Qty"
//                   />
//                   <TextInput
//                     style={[styles.dataCellInput, { width: 70 }]}
//                     value={item.uom}
//                     onChangeText={(text) => updatePopItem(index, "uom", text)}
//                     placeholder="UOM"
//                   />
//                   <TextInput
//                     style={[styles.dataCellInput, { width: 80 }]}
//                     value={item.rate}
//                     onChangeText={(text) => updatePopItem(index, "rate", text)}
//                     keyboardType="numeric"
//                     placeholder="Rate"
//                   />
//                   <Text style={[styles.dataCell, { width: 90 }]}>
//                     {calculateTotalAmount(item.qty, item.rate)}
//                   </Text>
//                 </View>
//               ))}
//             </View>
//           </ScrollView>
//         </View>

//         {/* Summary */}
//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>Summary</Text>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>Net Qty</Text>
//               <TextInput
//                 style={styles.input}
//                 value={popItems
//                   .reduce((acc, item) => acc + (parseFloat(item.qty) || 0), 0)
//                   .toString()}
//                 editable={false}
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Total Amount</Text>
//               <TextInput
//                 style={styles.input}
//                 value={popItems
//                   .reduce(
//                     (acc, item) =>
//                       acc + (parseFloat(item.qty) * parseFloat(item.rate) || 0),
//                     0
//                   )
//                   .toFixed(2)}
//                 editable={false}
//               />
//             </View>
//           </View>
//           <View style={styles.row}>
//             <View style={styles.column}>
//               <Text style={styles.label}>GST (%)</Text>
//               <TextInput
//                 style={styles.input}
//                 keyboardType="numeric"
//                 value={gst}
//                 onChangeText={setGst}
//                 placeholder="GST percentage"
//               />
//             </View>
//             <View style={styles.column}>
//               <Text style={styles.label}>Grand Total</Text>
//               <TextInput
//                 style={styles.input}
//                 editable={false}
//                 value={calculateGrandTotal()}
//               />
//             </View>
//           </View>
//         </View>

//         {/* Save Button */}
//         <TouchableOpacity
//           style={[styles.button, isLoading && styles.buttonDisabled]}
//           onPress={handleSave}
//           disabled={isLoading}
//         >
//           {isLoading ? (
//             <ActivityIndicator color="#fff" size="small" />
//           ) : (
//             <Text style={styles.buttonText}>Save</Text>
//           )}
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// // All your original styles are preserved
// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#FFF9E5",
//   },
//   header: {
//     paddingTop:
//       Platform.OS === "android" ? (StatusBar.currentHeight || 30) + 15 : 15,
//     paddingBottom: 20,
//     backgroundColor: "#006D5B",
//     alignItems: "center",
//     justifyContent: "center",
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     elevation: 3,
//   },
//   headerTitle: {
//     color: "#FFFFFF",
//     fontSize: 24,
//     fontWeight: "bold",
//     letterSpacing: 1,
//   },
//   scrollContainer: {
//     padding: 20,
//   },
//   card: {
//     backgroundColor: "#FFFFFF",
//     padding: 18,
//     borderRadius: 14,
//     marginBottom: 30,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowOffset: { width: 0, height: 3 },
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     marginBottom: 16,
//     color: "#006D5B",
//   },
//   label: {
//     fontSize: 15,
//     marginTop: 10,
//     marginBottom: 4,
//     color: "#444",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#A5D6A7",
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     backgroundColor: "#F1F8E9",
//     color: "#000",
//   },
//   tableHeader: {
//     flexDirection: "row",
//     backgroundColor: "#F0F0F0",
//     paddingVertical: 8,
//     paddingHorizontal: 10,
//     borderRadius: 6,
//     marginBottom: 8,
//   },
//   tableHeaderCell: {
//     flex: 1,
//     fontWeight: "600",
//     color: "#555",
//     fontSize: 14,
//   },
//   tableRow: {
//     flexDirection: "row",
//     marginBottom: 8,
//     paddingHorizontal: 10,
//     alignItems: "center",
//     flexWrap: "wrap",
//   },
//   tableCell: {
//     flex: 1,
//     fontSize: 14,
//     color: "#000",
//   },
//   inputCell: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     paddingHorizontal: 8,
//     paddingVertical: 6,
//     backgroundColor: "#F9F9F9",
//   },
//   popInput: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     paddingHorizontal: 8,
//     paddingVertical: 6,
//     backgroundColor: "#F9F9F9",
//     fontSize: 14,
//     marginRight: 4,
//   },
//   totalAmountCell: {
//     flex: 1,
//     fontSize: 14,
//     color: "#000",
//     paddingLeft: 4,
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     gap: 12,
//     marginBottom: 10,
//   },
//   column: {
//     flex: 1,
//   },
//   button: {
//     backgroundColor: "#388E3C",
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: "center",
//     marginTop: 12,
//   },
//   buttonDisabled: {
//     backgroundColor: "#A5D6A7",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   tableHeaderRow: {
//     flexDirection: "row",
//     backgroundColor: "#F0F0F0",
//     paddingVertical: 10,
//     borderTopLeftRadius: 6,
//     borderTopRightRadius: 6,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ccc",
//   },
//   tableDataRow: {
//     flexDirection: "row",
//     paddingVertical: 8,
//     borderBottomWidth: 0.5,
//     borderBottomColor: "#ddd",
//   },
//   headerCell: {
//     fontWeight: "bold",
//     fontSize: 13,
//     color: "#333",
//     paddingHorizontal: 6,
//   },
//   dataCell: {
//     fontSize: 13,
//     color: "#222",
//     paddingHorizontal: 6,
//     paddingVertical: 6,
//   },
//   dataCellInput: {
//     fontSize: 13,
//     paddingVertical: 4,
//     paddingHorizontal: 6,
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     backgroundColor: "#F9F9F9",
//     color: "#000",
//     marginRight: 4,
//   },
//   cameraButton: {
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 30,
//     borderWidth: 1,
//     borderColor: "#DDD",
//     borderRadius: 10,
//     backgroundColor: "#FAFAFA",
//   },
//   cameraPreview: {
//     width: "100%",
//     height: 300, // Increased height for better scanning view
//     borderRadius: 12,
//     overflow: "hidden",
//   },
//   closeButton: {
//     position: "absolute",
//     top: 10,
//     right: 10,
//     backgroundColor: "rgba(0,0,0,0.4)",
//     borderRadius: 20,
//     padding: 4,
//   },
// });

// export default CopraDashboard;






import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useRef, useState, } from 'react';

import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
// import React from 'react';

import {
  ActivityIndicator,
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';


const CopraDashboard = () => {
  // All your existing state variables are preserved
  const [supplierName, setSupplierName] = useState('');
  const [itemcodeName, setItemcodeName] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState();
  const [island, setIsland] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [ffa, setFfa] = useState('');
  const [moisture, setMoisture] = useState('');
  const [deliveryType, setDeliveryType] = useState('');
  const [courierName, setCourierName] = useState('');
  const [bagLevel, setBagLevel] = useState('');
  const [noOfBags, setNoOfBags] = useState('');
  const [bags, setBags] = useState<
    { id: number; bagNumber: string; weight: string }[]
  >([]);
  // The state for the dropdown. Initialized to "" to show the placeholder.
  const [modeOfPayment, setModeOfPayment] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [vessel, setVessel] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [company, setCompany] = useState('');
  const [purchaseInvoice, setPurchaseInvoice] = useState('');
  const [gst, setGst] = useState('0');
  const [collectionLocation, setCollectionLocation] = useState('');
  const [grossWeight, setGrossWeight] = useState('');
  const [rate, setRate] = useState('');
  const [freightAmount, setFreightAmount] = useState('');
  const [otherCharges, setOtherCharges] = useState('');
  const [tareWeight, setTareWeight] = useState('');
  const [seaFare, setSeaFare] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [province, setProvince] = useState('');
  const [village, setVillage] = useState('');
  const [documentName, setDocumentName] = useState<string | null>(null);
  const [currentCompany, setCurrentCompany] = useState('');
  const [popItems, setPopItems] = useState([
    {
      id: 1,
      itemCode: '',
      itemName: '',
      qty: '',
      uom: '',
      rate: '',
      showDelete: false,
    },
    {
      id: 2,
      itemCode: '',
      itemName: '',
      qty: '',
      uom: '',
      rate: '',
      showDelete: false,
    },
  ]);

const [selectedItemRow, setSelectedItemRow] = useState<number | null>(null);
const [itemModalVisible, setItemModalVisible] = useState(false);
   
const [itemCode, setItemCode] = useState<{ name: string, item_code: string}[]>([]);

const fetchitemCode = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    const response = await fetch(
      'http://192.168.101.185/api/resource/Item?fields=["name","item_code"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      console.warn(result.data);
      setItemCode(result.data);
    } else {
      console.error("Failed to fetch Item Code:", result);
    }
  } catch (err) {
    console.error("Error fetching Item Code:", err);
    Alert.alert("Error", "Could not load Item Code from ERP.");
  }
};
useEffect(() => {
  fetchitemCode();
}, []);



  // New state to hold the list of suppliers from the ERP
const [suppliers, setSuppliers] = useState<{ name: string; supplier_name: string }[]>([]);

// Function to fetch suppliers from ERPNext
const fetchSuppliers = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    // Fetch only the 'name' (ID) and 'supplier_name' (Display Name) for efficiency
    const response = await fetch(
      'http://192.168.101.185/api/resource/Supplier?fields=["name","supplier_name"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      setSuppliers(result.data); // Store the fetched suppliers in state
    } else {
      console.error("Failed to fetch suppliers:", result);
    }
  } catch (err) {
    console.error("Error fetching suppliers:", err);
    Alert.alert("Error", "Could not load suppliers from ERP.");
  }
};

// useEffect hook to call fetchSuppliers when the component mounts
useEffect(() => {
  fetchSuppliers();
}, []);


const [warehouses, setWarehouses] = useState<{ name: string}[]>([]);

const fetchWarehouse = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    const response = await fetch(
      'http://192.168.101.185/api/resource/Warehouse?fields=["name","name"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      setWarehouses(result.data);
    } else {
      console.error("Failed to fetch warehouse:", result);
    }
  } catch (err) {
    console.error("Error fetching warehouse:", err);
    Alert.alert("Error", "Could not load warehouse from ERP.");
  }
};
useEffect(() => {
  fetchWarehouse();
}, []);


const [modeOfPayments, setModeOfPayments] = useState<{ name: string}[]>([]);

const fetchModeOfPayment = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    const response = await fetch(
      'http://192.168.101.185/api/resource/Mode of Payment?fields=["name","name"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      setModeOfPayments(result.data);
    } else {
      console.error("Failed to fetch mode of payment:", result);
    }
  } catch (err) {
    console.error("Error fetching mode of payment:", err);
    Alert.alert("Error", "Could not load mode of payment from ERP.");
  }
};
useEffect(() => {
  fetchModeOfPayment();
}, []);



const [Company, setcompany] = useState<{ name: string}[]>([]);

const fetchCompany = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    const response = await fetch(
      'http://192.168.101.185/api/resource/Company?fields=["name","name"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      setcompany(result.data);
    } else {
      console.error("Failed to fetch company:", result);
    }
  } catch (err) {
    console.error("Error fetching company:", err);
    Alert.alert("Error", "Could not load company from ERP.");
  }
};
useEffect(() => {
  fetchCompany();
}, []);



const [BankAccount, setbankAccount] = useState<{ name: string}[]>([]);

const fetchbankAccount = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    const response = await fetch(
      'http://192.168.101.185/api/resource/Account?fields=["name","name"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      setbankAccount(result.data);
    } else {
      console.error("Failed to fetch bank:", result);
    }
  } catch (err) {
    console.error("Error fetching bank:", err);
    Alert.alert("Error", "Could not load bank from ERP.");
  }
};
useEffect(() => {
  fetchbankAccount();
}, []);




const [Vessel, setvessel] = useState<{ name: string}[]>([]);

const fetchvessel = async () => {
  const apiKey = 'c8c3b6ea5095b98';
  const apiSecret = 'beb5e9ca31b5b9d';

  try {
    const response = await fetch(
      'http://192.168.101.185/api/resource/Vesel?fields=["name","name"]&limit_page_length=500',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `token ${apiKey}:${apiSecret}`,
        },
      }
    );
    const result = await response.json();
    if (result.data) {
      setvessel(result.data);
    } else {
      console.error("Failed to fetch bank:", result);
    }
  } catch (err) {
    console.error("Error fetching bank:", err);
    Alert.alert("Error", "Could not load bank from ERP.");
  }
};
useEffect(() => {
  fetchvessel();
}, []);





  // --- Camera & Scanner Logic ---
  const cameraRef = useRef<CameraView>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  const handleOpenCamera = async () => {
    setScanned(false); // Reset scanner state every time camera opens
    if (!permission) {
      return;
    }

    if (!permission.granted) {
      const { status } = await requestPermission();
      if (status === 'granted') {
        setShowCamera(true);
      } else {
        Alert.alert(
          'Permission Denied',
          'Camera permission is required to use this feature.'
        );
      }
    } else {
      setShowCamera(true);
    }
  };

 
   
  const handleBarcodeScanned = ({
    type,
    data,
  }: {
    type: string;
    data: string;
  }) => {
    setScanned(true); // Prevent further scanning
    setShowCamera(false); // Close the camera immediately

    try {
      const formData = JSON.parse(data);

      // --- Start populating form fields from parsed JSON ---
      setSupplierName(formData.supplierName ?? '');
      setIsland(formData.island ?? '');
      setProvince(formData.province ?? '');
      setVillage(formData.village ?? '');
      setPhoneNumber(formData.phoneNumber ?? '');
      setCollectionLocation(formData.collectionLocation ?? '');
      setDeliveryType(formData.deliveryType ?? '');
      setCourierName(formData.courierName ?? '');
      setWarehouse(formData.warehouse ?? '');
      setModeOfPayment(formData.modeOfPayment ?? '');
      setCompany(formData.company ?? ''); // Default company
      setPurchaseInvoice(formData.purchaseInvoice ?? '');

      // Handle the bags array safely
      if (Array.isArray(formData.bags)) {
        const formattedBags = formData.bags.map((bag: any, index: number) => ({
          id: bag.id ?? index + 1,
          bagNumber: String(bag.bagNumber ?? ''),
          weight: String(bag.weight ?? ''),
        }));

        setBags(formattedBags);
        setNoOfBags(String(formattedBags.length));
      } else {
        setBags([]);
        setNoOfBags('0');
      }

      Alert.alert('Success', 'Form has been populated with the QR code data.');
    } catch (error) {
      console.error('Scanned QR code is not valid JSON:', error);
      setPurchaseInvoice(data);
      Alert.alert(
        'Scan Complete',
        "The QR code data was not in the expected format and has been placed in the 'Purchase Invoice' field."
      );
    }
  };

  const onChangeBags = (value: string) => {
    setNoOfBags(value);
    const count = parseInt(value, 10);
    if (!isNaN(count) && count > 0) {
      const rows = Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        bagNumber: '',
        weight: '',
      }));
      setBags(rows);
    } else {
      setBags([]);
    }
  };

  const updateBag = (
    index: number,
    key: 'bagNumber' | 'weight',
    value: string
  ) => {
    const updated = [...bags];
    updated[index][key] = value;
    setBags(updated);
  };

  const updatePopItem = (
    index: number,
    key: 'itemCode' | 'itemName' | 'qty' | 'uom' | 'rate',
    value: string
  ) => {
    const updated = [...popItems];
    updated[index][key] = value;
    setPopItems(updated);
  };

  const calculateTotalAmount = (qty: string, rate: string) => {
    const q = parseFloat(qty);
    const r = parseFloat(rate);
    return !isNaN(q) && !isNaN(r) ? (q * r).toFixed(2) : '';
  };

  const calculateGrandTotal = () => {
    const total = popItems.reduce(
      (acc, item) => acc + (parseFloat(item.qty) * parseFloat(item.rate) || 0),
      0
    );
    const gstRate = parseFloat(gst) || 0;
    const gstAmount = (total * gstRate) / 100;
    return (total + gstAmount).toFixed(2);
  };

  const validateForm = () => {
    const requiredFields = [
      { field: supplierName, name: 'Supplier Name' },
      { field: island, name: 'Island' },
      { field: phoneNumber, name: 'Phone Number' },
      { field: province, name: 'Province' },
      { field: village, name: 'Village' },
      { field: warehouse, name: 'Default Accepted Warehouse' },
      { field: modeOfPayment, name: 'Mode of Payment' },
      { field: company, name: 'Company' },
    ];

    for (const { field, name } of requiredFields) {
      if (!field || field.trim() === '') {
        Alert.alert('Validation Error', `${name} is required`);
        return false;
      }
    }

    if (bags.length > 0) {
      for (let i = 0; i < bags.length; i++) {
        if (!bags[i].bagNumber || !bags[i].weight) {
          Alert.alert(
            'Validation Error',
            `Bag ${i + 1} details are incomplete`
          );
          return false;
        }
      }
    }
    return true;
  };

  const prepareSaveData = () => {
    const netQty = popItems.reduce(
      (acc, item) => acc + (parseFloat(item.qty) || 0),
      0
    );
    const totalAmount = popItems.reduce(
      (acc, item) => acc + (parseFloat(item.qty) * parseFloat(item.rate) || 0),
      0
    );
    const gstAmount = (totalAmount * parseFloat(gst)) / 100;
    const grandTotal = totalAmount + gstAmount;

    return {
      supplier_name: supplierName,
      island: island,
      phone_number: phoneNumber,
      province: province,
      village: village,
      ffa: parseFloat(ffa) || 0,
      moisture: parseFloat(moisture) || 0,
      delivery_type: deliveryType,
      courier_name: courierName,
      collection_location: collectionLocation,
      copra_bag_level: bagLevel,
      no_of_bag: parseInt(noOfBags) || 0,
      gross_weight: parseFloat(grossWeight) || 0,
      rate: parseFloat(rate) || 0,
      total_bag: bags.map((bag, index) => ({
        bag_number: bag.bagNumber,
        weight: parseFloat(bag.weight) || 0,
        serial_no: index + 1,
      })),
      mode_of_payment: modeOfPayment,
      default_accepted_warehouse: warehouse,
      bank_account: bankAccount,
      vessel: vessel,
      date: date.toISOString().split('T')[0],
      company: company,
      purchase_invoice: purchaseInvoice,
      freight: parseFloat(freightAmount) || 0,
      others: parseFloat(otherCharges) || 0,
      tare15kgsbag: parseFloat(tareWeight) || 0,
      sea_fare: parseFloat(seaFare) || 0,
      supplier_pop_item: popItems
        .filter((item) => item.itemCode || item.itemName)
        .map((item) => ({
          item_code: item.itemCode,
          item_name: item.itemName,
          qty: parseFloat(item.qty) || 0,
          uom: item.uom,
          rate: parseFloat(item.rate) || 0,
          total_amount: parseFloat(item.qty) * parseFloat(item.rate) || 0,
        })),
      net_qty: netQty,
      total_amount: totalAmount,
      gst_percentage: parseFloat(gst) || 0,
      gst_amount: gstAmount,
      grand_total: grandTotal,
      created_at: new Date().toISOString(),
      status: 'Submit',
    };
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const saveData = prepareSaveData();
      const apiKey = 'c8c3b6ea5095b98';
      const apiSecret = 'beb5e9ca31b5b9d';

      const response = await fetch(
        `http://192.168.101.185/api/resource/Supplier POP`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `token ${apiKey}:${apiSecret}`,
          },
          body: JSON.stringify(saveData),
        }
      );

      const result = await response.json();

      if (response.ok && result.data) {
        Alert.alert('Success', 'Record saved to ERPNext!');
        console.log('ERP Result:', result);
      } else {
        console.error('ERP Error:', result);
        Alert.alert(
          'Error',
          result.message || result._error_message || 'Save failed.'
        );
      }
    } catch (err) {
      console.error('Save failed:', err);
      Alert.alert('Error', 'Something went wrong while saving.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Copra Buying</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* --- Camera Section Updated for Scanning --- */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Attachments</Text>
          {showCamera && permission?.granted ? (
            <View>
              <CameraView
                ref={cameraRef}
                style={styles.cameraPreview}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                barcodeScannerSettings={{
                  barcodeTypes: ['qr', 'pdf417', 'ean13', 'code128'],
                }}
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowCamera(false)}
              >
                <Ionicons name="close-circle" size={32} color="white" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={handleOpenCamera}
            >
              <Ionicons name="camera" size={32} color="#006D5B" />
              <Text style={{ color: '#006D5B', marginTop: 8 }}>
                Scan Barcode / QR Code
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Location Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Location</Text>
          <Text style={styles.label}>Collection Location</Text>
          <TextInput
            style={styles.input}
            value={collectionLocation}
            onChangeText={setCollectionLocation}
            placeholder="Enter collection location"
          />
        </View>

        {/* Supplier Details */}
        <View style={styles.card}>
           <Text style={styles.sectionTitle}>Supplier Details</Text>
  <Text style={styles.label}>Supplier Name</Text>
    <View style={styles.input}>
    
    <Picker
  selectedValue={supplierName}
  onValueChange={(itemValue, itemIndex) =>
    setSupplierName(itemValue)
  }>
  {suppliers.map((supplier, idx) => (
    <Picker.Item key={idx} label={supplier.supplier_name} value={supplier.supplier_name} />
  ))}
  
</Picker>
  </View>



         
          <Text style={styles.label}>Island</Text>
          <TextInput
            style={styles.input}
            value={island}
            onChangeText={setIsland}
            placeholder="Enter island name"
          />
          <Text style={styles.label}>Province</Text>
          <TextInput
            style={styles.input}
            value={province}
            onChangeText={setProvince}
            placeholder="Enter province"
          />
          <Text style={styles.label}>Village</Text>
          <TextInput
            style={styles.input}
            value={village}
            onChangeText={setVillage}
            placeholder="Enter village"
          />
          <Text style={styles.label}>Phone/Mobile No.</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            placeholder="Enter phone number"
          />
        </View>

        {/* Delivery Details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery & Quality Info</Text>
          <Text style={styles.label}>FFA</Text>
          <TextInput
            style={styles.input}
            value={ffa}
            onChangeText={setFfa}
            keyboardType="numeric"
            placeholder="Enter FFA value"
          />
          <Text style={styles.label}>Moisture</Text>
          <TextInput
            style={styles.input}
            value={moisture}
            onChangeText={setMoisture}
            keyboardType="numeric"
            placeholder="Enter moisture value"
          />
          <Text style={styles.label}>Delivery Type</Text>
          <TextInput
            style={styles.input}
            value={deliveryType}
            onChangeText={setDeliveryType}
            placeholder="Enter delivery type"
          />
          <Text style={styles.label}>Courier Name</Text>
          <TextInput
            style={styles.input}
            value={courierName}
            onChangeText={setCourierName}
            placeholder="Enter courier name"
          />
          <Text style={styles.label}>Copra Bag Level</Text>
          <TextInput
            style={styles.input}
            value={bagLevel}
            onChangeText={setBagLevel}
            placeholder="Enter bag level"
          />
          <Text style={styles.label}>No of Bags</Text>
          <TextInput
            style={styles.input}
            value={noOfBags}
            onChangeText={onChangeBags}
            keyboardType="numeric"
            placeholder="Enter number of bags"
          />
        </View>

        {/* Bag Table */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Total Bag</Text>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderCell}>No.</Text>
            <Text style={styles.tableHeaderCell}>Bag Number</Text>
            <Text style={styles.tableHeaderCell}>Weight</Text>
          </View>
          {bags.map((row, index) => (
            <View key={row.id} style={styles.tableRow}>
              <Text style={styles.tableCell}>{index + 1}</Text>
              <TextInput
                style={[styles.tableCell, styles.inputCell]}
                value={row.bagNumber}
                onChangeText={(text) => updateBag(index, 'bagNumber', text)}
                placeholder="Bag number"
              />
              <TextInput
                style={[styles.tableCell, styles.inputCell]}
                value={row.weight}
                onChangeText={(text) => updateBag(index, 'weight', text)}
                keyboardType="numeric"
                placeholder="Weight"
              />
            </View>
          ))}
        </View>

        {/* Gross Weight & Rate Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Weight & Pricing</Text>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Gross Weight</Text>
              <TextInput
                style={styles.input}
                value={grossWeight}
                onChangeText={setGrossWeight}
                keyboardType="numeric"
                placeholder="Enter gross weight"
              />
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Rate</Text>
              <TextInput
                style={styles.input}
                value={rate}
                onChangeText={setRate}
                keyboardType="numeric"
                placeholder="Enter rate"
              />
            </View>
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Additional Details</Text>
          <View style={styles.row}>
            {/* --- THIS IS THE UPDATED DROPDOWN --- */}
            <View style={styles.column}>
               <Text style={styles.label}>Mode of Payment</Text>
    <View style={styles.input}>

    <Picker
  selectedValue={modeOfPayment}
  onValueChange={(itemValue, itemIndex) =>
    setModeOfPayment(itemValue)
  }>
  {modeOfPayments.map((modeOfPayment, idx) => (
    <Picker.Item key={idx} label={modeOfPayment.name} value={modeOfPayment.name} />
  ))}
  
</Picker>
</View>
  </View>

            <View style={styles.column}>
             
              <Text style={styles.label}>Default Accepted Warehouse</Text>
    <View style={styles.input}>

    <Picker
  selectedValue={warehouse}
  onValueChange={(itemValue, itemIndex) =>
    setWarehouse(itemValue)
  }>
  {warehouses.map((warehouse, idx) => (
    <Picker.Item key={idx} label={warehouse.name} value={warehouse.name} />
  ))}
  
</Picker>
  </View>




            </View>
          </View>
       
          <View style={styles.column}></View>
          <Text style={styles.label}>Cash/Bank Account</Text>
    <View style={styles.input}>

    <Picker
  selectedValue={bankAccount}
  onValueChange={(itemValue, itemIndex) =>
    setBankAccount(itemValue)
  }>
  {BankAccount.map((bankAccount, idx) => (
    <Picker.Item key={idx} label={bankAccount.name} value={bankAccount.name} />
  ))}
  
</Picker>
  </View>
  
            <View style={styles.column}></View>
          <Text style={styles.label}>Vessel</Text>
    <View style={styles.input}>

    <Picker
  selectedValue={vessel}
  onValueChange={(itemValue, itemIndex) =>
    setVessel(itemValue)
  }>
  {Vessel.map((vessel, idx) => (
    <Picker.Item key={idx} label={vessel.name} value={vessel.name} />
  ))}
  
</Picker>
  </View>


          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Date</Text>
              <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                style={styles.input}
              >
                <Text>{date.toDateString()}</Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowDatePicker(false);
                    if (selectedDate) setDate(selectedDate);
                  }}
                />
              )}
            </View>
           
            <View style={styles.column}>
               <Text style={styles.label}>Company</Text>
    <View style={styles.input}>
      
    <Picker
  selectedValue={company}
  onValueChange={(itemValue, itemIndex) =>
    setCompany(itemValue)
  }>
  {Company.map((company, idx) => (
    <Picker.Item key={idx} label={company.name} value={company.name} />
  ))}
  
</Picker>
    </View>

</View>


          </View>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Purchase Invoice</Text>
              <TextInput
                style={styles.input}
                value={purchaseInvoice}
                onChangeText={setPurchaseInvoice}
                placeholder="Invoice number"
              />
            </View>
          </View>
        </View>

        {/* Extra Charges Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Extra Charges</Text>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Freight Amount</Text>
              <TextInput
                style={styles.input}
                value={freightAmount}
                onChangeText={setFreightAmount}
                keyboardType="numeric"
                placeholder="Freight amount"
              />
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Others</Text>
              <TextInput
                style={styles.input}
                value={otherCharges}
                onChangeText={setOtherCharges}
                keyboardType="numeric"
                placeholder="Other charges"
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Tare @ 1.5Kgs/Bag</Text>
              <TextInput
                style={styles.input}
                value={tareWeight}
                onChangeText={setTareWeight}
                keyboardType="numeric"
                placeholder="Tare weight"
              />
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Sea Fare</Text>
              <TextInput
                style={styles.input}
                value={seaFare}
                onChangeText={setSeaFare}
                keyboardType="numeric"
                placeholder="Sea fare"
              />
            </View>
          </View>
        </View>

        {/* Supplier POP Item */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Supplier POP Item</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View>
              {/* Header Row */}
              <View style={styles.tableHeaderRow}>
                <Text style={[styles.headerCell, { width: 40 }]}>No.</Text>
                <Text style={[styles.headerCell, { width: 100 }]}>
                  Item Code
                </Text>
                <Text style={[styles.headerCell, { width: 120 }]}>
                  Item Name
                </Text>
                <Text style={[styles.headerCell, { width: 70 }]}>Qty</Text>
                <Text style={[styles.headerCell, { width: 70 }]}>UOM</Text>
                <Text style={[styles.headerCell, { width: 80 }]}>Rate</Text>
                <Text style={[styles.headerCell, { width: 90 }]}>Total</Text>
              </View>

              {/* Data Rows */}
              {popItems.map((item, index) => (
                <View key={item.id} style={styles.tableDataRow}>
                  <Text style={[styles.dataCell, { width: 40 }]}>
                    {index + 1}
                  </Text>


                  <TouchableOpacity
  style={[styles.dataCell, { width: 200 }]}
  // onPress={() => {
  //   setSelectedItemRow(index);
  //   setItemModalVisible(true);
  // }}
>
  <Text>Select Item</Text>
  <Picker
  selectedValue={itemcodeName}
  onValueChange={(itemValue, itemIndex) =>
    setItemcodeName(itemValue)
  }>
  {itemCode.map((item, idx) => (
    // <Picker.Item key={idx} label={item.supplier_name} value={item.supplier_name} />
    <Picker.Item key={idx} label={item.item_code} value={item.item_code} />
  ))}
  
</Picker>
</TouchableOpacity>

                  {/* <TextInput
                    style={[styles.dataCellInput, { width: 100 }]}
                    value={item.itemCode}
                    onChangeText={(text) =>
                      updatePopItem(index, 'itemCode', text)
                    }
                    placeholder="Code"
                  /> */}
                  <TextInput
                    style={[styles.dataCellInput, { width: 120 }]}
                    value={item.itemName}
                    onChangeText={(text) =>
                      updatePopItem(index, 'itemName', text)
                    }
                    placeholder="Item name"
                  />
                  <TextInput
                    style={[styles.dataCellInput, { width: 70 }]}
                    value={item.qty}
                    onChangeText={(text) => updatePopItem(index, 'qty', text)}
                    keyboardType="numeric"
                    placeholder="Qty"
                  />
                  <TextInput
                    style={[styles.dataCellInput, { width: 70 }]}
                    value={item.uom}
                    onChangeText={(text) => updatePopItem(index, 'uom', text)}
                    placeholder="UOM"
                  />
                  <TextInput
                    style={[styles.dataCellInput, { width: 80 }]}
                    value={item.rate}
                    onChangeText={(text) => updatePopItem(index, 'rate', text)}
                    keyboardType="numeric"
                    placeholder="Rate"
                  />
                  <Text style={[styles.dataCell, { width: 90 }]}>
                    {calculateTotalAmount(item.qty, item.rate)}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Summary */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Net Qty</Text>
              <TextInput
                style={styles.input}
                value={popItems
                  .reduce((acc, item) => acc + (parseFloat(item.qty) || 0), 0)
                  .toString()}
                editable={false}
              />
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Total Amount</Text>
              <TextInput
                style={styles.input}
                value={popItems
                  .reduce(
                    (acc, item) =>
                      acc + (parseFloat(item.qty) * parseFloat(item.rate) || 0),
                    0
                  )
                  .toFixed(2)}
                editable={false}
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>GST (%)</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={gst}
                onChangeText={setGst}
                placeholder="GST percentage"
              />
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Grand Total</Text>
              <TextInput
                style={styles.input}
                editable={false}
                value={calculateGrandTotal()}
              />
            </View>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Save</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9E5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: '#006D5B',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 3,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  scrollContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    color: '#006D5B',
  },
  label: {
    fontSize: 15,
    marginTop: 10,
    marginBottom: 4,
    color: '#444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#A5D6A7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#F1F8E9',
    color: '#000',
    height: 50,
    justifyContent: 'center',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  column: {
    flex: 1,
  },
  button: {
    backgroundColor: '#388E3C',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDisabled: {
    backgroundColor: '#A5D6A7',
  },
  cameraButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    backgroundColor: '#FAFAFA',
  },
  cameraPreview: {
    height: 200,
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 4,
  },
  // Table styles
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 8,
  },
  tableHeaderCell: {
    flex: 1,
    fontWeight: '600',
    color: '#555',
    fontSize: 14,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    flexWrap: 'wrap',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  tableCell: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
    paddingVertical: 8,
  },
  inputCell: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#F9F9F9',
  },
  headerCell: {
    fontWeight: 'bold',
    fontSize: 13,
    color: '#333',
    paddingHorizontal: 6,
  },
  dataCell: {
    fontSize: 13,
    color: '#222',
    paddingHorizontal: 6,
    paddingVertical: 6,
  },
  dataCellInput: {
    fontSize: 13,
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#F9F9F9',
    color: '#000',
    marginRight: 4,
  },
  // Picker styles
  picker: {
    fontSize: 16,
    color: '#000',
    height: '100%',
    width: '100%',
    marginTop: Platform.OS === 'android' ? -6 : 0,
  },

  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    paddingVertical: 10,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },

  tableDataRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
});





export default CopraDashboard;

