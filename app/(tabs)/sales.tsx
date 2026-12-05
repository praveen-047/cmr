import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import React, { useState, useEffect } from "react";
import { commonStyles } from "@/styles/common";

import Octicons from "react-native-vector-icons/Octicons";
import Foundation from "react-native-vector-icons/Foundation";
import Ionicons from "react-native-vector-icons/Ionicons";

import DateTimePicker from "@react-native-community/datetimepicker";
const Sales = () => {
  const [weeklySales, setWeeklySales] = useState(0);
  const [upi, setUpi] = useState(0);
  const [cash, setCash] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [newEntry, setNewEntry] = useState({
    date: "",
    note: "",
    upi: "",
    cash: "",
  });

  const [weeklySalesData, setWeeklySalesData] = useState([
    {
      id: 1,
      day: "Mon",
      date: "Mon, 8 Jun",
      note: "Sunday rush",
      sales: 21000,
      upi: 14500,
      cash: 6500,
    },
    {
      id: 2,
      day: "Tue",
      date: "Tue, 9 Jun",
      note: "",
      sales: 15200,
      upi: 9800,
      cash: 5400,
    },
    {
      id: 3,
      day: "Wed",
      date: "Wed, 10 Jun",
      note: "Good day",
      sales: 18500,
      upi: 12000,
      cash: 6500,
    },
    {
      id: 4,
      day: "Thu",
      date: "Thu, 11 Jun",
      note: "",
      sales: 19200,
      upi: 13500,
      cash: 5700,
    },
    {
      id: 5,
      day: "Fri",
      date: "Fri, 12 Jun",
      note: "Weekend starts",
      sales: 22000,
      upi: 15800,
      cash: 6200,
    },
    {
      id: 6,
      day: "Sat",
      date: "Sat, 13 Jun",
      note: "Busy day",
      sales: 28500,
      upi: 19200,
      cash: 9300,
    },
    {
      id: 7,
      day: "Sun",
      date: "Sun, 14 Jun",
      note: "Holiday",
      sales: 21000,
      upi: 14500,
      cash: 6500,
    },
  ]);

  useEffect(() => {
    const totalSales = weeklySalesData.reduce(
      (sum, item) => sum + item.sales,
      0
    );

    const totalUpi = weeklySalesData.reduce((sum, item) => sum + item.upi, 0);

    const totalCash = weeklySalesData.reduce((sum, item) => sum + item.cash, 0);

    setWeeklySales(totalSales);
    setUpi(totalUpi);
    setCash(totalCash);
  }, [weeklySalesData]);

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);

    if (selectedDate) {
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const dayName = days[selectedDate.getDay()];
      const date = selectedDate.getDate();
      const month = months[selectedDate.getMonth()];

      const formattedDate = `${dayName}, ${date} ${month}`;

      setNewEntry({
        ...newEntry,
        date: formattedDate,
      });
    }
  };

  const saveEntry = () => {
    if (!newEntry.upi || !newEntry.cash || !newEntry.date) {
      alert("Please fill all required fields");
      return;
    }

    const sales = Number(newEntry.upi) + Number(newEntry.cash);

    const item = {
      id: Date.now(),
      day: newEntry.date.split("-")[0],
      date: newEntry.date,
      note: newEntry.note,
      sales,
      upi: Number(newEntry.upi),
      cash: Number(newEntry.cash),
    };

    setWeeklySalesData((prev) => [item, ...prev]);

    setShowForm(false);

    setNewEntry({
      date: "",
      note: "",
      upi: "",
      cash: "",
    });
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 0 }}
      keyboardShouldPersistTaps="handled"
      enableOnAndroid
      extraScrollHeight={38}
    >
      <View style={commonStyles.container}>
        {/* heading */}
        <View style={commonStyles.flexRow}>
          <Octicons name="graph" color={"#19b119"} size={20} />
          <Text style={commonStyles.heading}>Sales</Text>
        </View>

        {/* sales data */}
        <View style={[commonStyles.flexRow, { marginVertical: 10, flex: 1 }]}>
          <View
            style={[
              commonStyles.box,
              {
                flex: 1,
                gap: 2,
                borderColor: "#bedbff",
                backgroundColor: "#eff6ff",
              },
            ]}
          >
            <Octicons name="graph" color={"#1447e6"} size={18} />
            <Text style={{ color: "#1447e6", fontWeight: "600", fontSize: 18 }}>
              ₹{weeklySales}
            </Text>
            <Text style={{ color: "#1447e6" }}>Week Sales</Text>
          </View>
          <View
            style={[
              commonStyles.box,
              {
                flex: 1,
                gap: 2,
                borderColor: "#e9d4ff",
                backgroundColor: "#eff6ff",
              },
            ]}
          >
            <Foundation name="mobile-signal" color={"#8200db"} size={25} />
            <Text style={{ color: "#8200db", fontWeight: "600", fontSize: 18 }}>
              ₹{upi}
            </Text>
            <Text style={{ color: "#8200db" }}>Week Sales</Text>
          </View>
          <View
            style={[
              commonStyles.box,
              {
                flex: 1,
                gap: 2,
                borderColor: "#b9f8cf",
                backgroundColor: "#eff6ff",
              },
            ]}
          >
            <Ionicons name="wallet-outline" color={"#008236"} size={25} />
            <Text style={{ color: "#008236", fontWeight: "600", fontSize: 18 }}>
              ₹{cash}
            </Text>
            <Text style={{ color: "#008236" }}>Week Sales</Text>
          </View>
        </View>

        {/* daily data */}

        <View style={{ gap: 5 }}>
          {weeklySalesData.map((item) => (
            <View
              key={item.id}
              style={{
                backgroundColor: "#fff",
                borderRadius: 18,
                padding: 18,
                borderWidth: 1,
                borderColor: "#d9efe1",
              }}
            >
              {/* Top Row */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <View>
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "700",
                    }}
                  >
                    {item.date}
                  </Text>

                  {item.note !== "" && (
                    <Text
                      style={{
                        color: "#666",
                        marginTop: 3,
                      }}
                    >
                      {item.note}
                    </Text>
                  )}
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text
                    style={{
                      fontWeight: "700",
                      fontSize: 22,
                    }}
                  >
                    ₹{item.sales.toLocaleString()}
                  </Text>
                </View>
              </View>

              {/* Bottom Row */}
              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  marginTop: 5,
                }}
              >
                {/* UPI */}
                <View
                  style={{
                    flex: 1,
                    backgroundColor: "#f4efff",
                    borderRadius: 12,
                    padding: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "#8b3dff",
                      fontWeight: "600",
                    }}
                  >
                    📱 UPI
                  </Text>

                  <Text
                    style={{
                      color: "#8b3dff",
                      fontSize: 20,
                      fontWeight: "700",
                      marginTop: 5,
                    }}
                  >
                    ₹{item.upi.toLocaleString()}
                  </Text>
                </View>

                {/* Cash */}
                <View
                  style={{
                    flex: 1,
                    backgroundColor: "#edf9f1",
                    borderRadius: 12,
                    padding: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "#16a34a",
                      fontWeight: "600",
                    }}
                  >
                    💵 Cash
                  </Text>

                  <Text
                    style={{
                      color: "#16a34a",
                      fontSize: 20,
                      fontWeight: "700",
                      marginTop: 5,
                    }}
                  >
                    ₹{item.cash.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Add daily entry */}
        <TouchableOpacity
          onPress={() => setShowForm(!showForm)}
          style={{
            borderWidth: 2,
            borderStyle: "dashed",
            borderColor: "#7bcf8d",
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: "center",
            marginVertical: 5,
          }}
        >
          <Text
            style={{
              color: "#147d35",
              fontWeight: "600",
              fontSize: 16,
            }}
          >
            + Add Stock
          </Text>
        </TouchableOpacity>

        {showForm && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 18,
              padding: 16,
              marginTop: 15,
              borderWidth: 1,
              borderColor: "#d9efe1",
            }}
          >
            {/* Date */}
            <Text style={styles.label}>Date</Text>

            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <View style={styles.inputContainer}>
                <TextInput
                  value={newEntry.date}
                  editable={false}
                  placeholder="31-07-2026"
                  style={styles.input}
                />

                <Ionicons name="calendar-outline" size={20} color="#bdbdbd" />
              </View>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={new Date()}
                mode="date"
                display="default"
                onChange={onDateChange}
              />
            )}

            {/* UPI */}

            <Text style={styles.label}>UPI Settlement (₹)</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.rupee}>₹</Text>

              <TextInput
                keyboardType="numeric"
                placeholder="0"
                value={newEntry.upi}
                onChangeText={(text) => setNewEntry({ ...newEntry, upi: text })}
                style={styles.amountInput}
              />
            </View>

            {/* Cash */}

            <Text style={styles.label}>Cash in Hand (₹)</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.rupee}>₹</Text>

              <TextInput
                keyboardType="numeric"
                placeholder="0"
                value={newEntry.cash}
                onChangeText={(text) =>
                  setNewEntry({ ...newEntry, cash: text })
                }
                style={styles.amountInput}
              />
            </View>

            {/* Notes */}

            <Text style={styles.label}>Notes (optional)</Text>

            <TextInput
              placeholder="e.g. Festival day, Extra sales..."
              value={newEntry.note}
              onChangeText={(text) => setNewEntry({ ...newEntry, note: text })}
              style={styles.input}
            />

            {/* Save Button */}

            <TouchableOpacity style={styles.saveBtn} onPress={saveEntry}>
              <Text style={styles.saveBtnText}>Save Entry</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAwareScrollView>
  );
};

export default Sales;

const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    color: "#444",
    marginBottom: 6,
    marginTop: 12,
    fontWeight: "500",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2fbf5",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#cde8d3",
    paddingHorizontal: 12,
    height: 52,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#222",
  },

  rupee: {
    fontSize: 18,
    color: "#666",
    marginRight: 8,
  },

  amountInput: {
    flex: 1,
    fontSize: 16,
    color: "#222",
  },

  saveBtn: {
    backgroundColor: "#15803d",
    marginTop: 22,
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  saveBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
  },
});
