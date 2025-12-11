import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import "../../global.css"
const demoAssets = [
  {
    imei: '356891520087703',
    soc: 62.0,
    voltage: 52.68,
    current: 0.0,
    cycles: 366,
    rcc: 61.9,
    lastUpdate: '08/12/2025, 16:51:07',
    vehicleNumber: 'Vehicle-JT-2024-25-2630',
    iccid: '8991020266807447960',
    batteryPackId: 'Speed Battery House',
    company: 'Speed Battery House',
    category: 'Position Tracker (Advanced)',
    model: 'X Position Tracker (Advanced)',
    odometer: 32986.3,
    address: 'India',
    gpsTime: '08/12/2025, 16:46:42',
    ignition: true,
    movement: 'Stationary',
    satellites: 13,
    cellVoltages: null,
    cellTemperatures: null,
    criticalTemp: 40,
    chargingMosfet: true,
    dischargingMosfet: true,
  },
  {
    imei: '123456789012345',
    soc: 80.5,
    voltage: 54.12,
    current: 1.2,
    cycles: 120,
    rcc: 75.3,
    lastUpdate: '08/12/2025, 15:30:00',
    vehicleNumber: 'Vehicle-AB-2025-12-1234',
    iccid: '8991020266807447999',
    batteryPackId: 'Power Battery House',
    company: 'Power Battery House',
    category: 'Position Tracker',
    model: 'Y Position Tracker',
    odometer: 15000.0,
    address: 'Delhi',
    gpsTime: '08/12/2025, 15:29:00',
    ignition: false,
    movement: 'Moving',
    satellites: 10,
    cellVoltages: null,
    cellTemperatures: null,
    criticalTemp: 40,
    chargingMosfet: false,
    dischargingMosfet: true,
  },
  // Add more demo assets as needed
];

export default function Index() {
  const [searchImei, setSearchImei] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<typeof demoAssets[0] | null>(demoAssets[0]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const imeiList = demoAssets.map(asset => asset.imei);
  const filteredImeis = searchImei.length === 0
    ? imeiList
    : imeiList.filter(imei => imei.includes(searchImei.trim()));

  const handleSearch = (imei?: string) => {
    const value = imei ?? searchImei.trim();
    const found = demoAssets.find(asset => asset.imei === value);
    if (found) setSelectedAsset(found);
    else setSelectedAsset(null);
    setSearchImei(value);
    setShowSuggestions(false);
  };

  return (
    <View className="flex-1 bg-gray-100">
      {/* Search Bar with Autosuggest Dropdown */}
      <View className="flex-row items-center mb-4 px-4 pt-4">
        <View className="flex-1 relative">
          <TextInput
            className="border border-gray-300 rounded-lg p-2 bg-white mr-2"
            placeholder="Search by IMEI"
            value={searchImei}
            onChangeText={text => {
              setSearchImei(text);
              setShowSuggestions(true);
            }}
            keyboardType="numeric"
            onFocus={() => setShowSuggestions(true)}
          />
          {showSuggestions && filteredImeis.length > 0 && (
            <View className="absolute top-12 left-0 right-0 bg-white border border-gray-300 rounded-lg z-10 max-h-40">
              {filteredImeis.map(item => (
                <TouchableOpacity
                  key={item}
                  className="px-3 py-2 border-b border-gray-100"
                  onPress={() => handleSearch(item)}
                  activeOpacity={0.7}
                >
                  <Text className="text-base text-gray-800">{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
        <TouchableOpacity className="bg-blue-600 py-2 px-4 rounded-lg" onPress={() => handleSearch()}>
          <Text className="text-white font-bold">Search</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 24 }}>
        {selectedAsset ? (
          <>
            {/* Header */}
            <View className="mb-4 p-4 bg-white rounded-xl shadow">
              <Text className="text-xl font-bold text-blue-900">Asset Telemetry Dashboard</Text>
              <Text className="text-sm text-gray-500">
                IMEI: <Text className="text-blue-600 font-bold">{selectedAsset.imei}</Text>
              </Text>
              <Text className="text-xs text-orange-500 mt-1">Last Update: {selectedAsset.lastUpdate}</Text>
            </View>

            {/* State of Charge */}
            <View className="bg-white rounded-xl p-4 mb-4 shadow">
              <Text className="text-lg font-bold text-gray-800 mb-2">State of Charge (SoC)</Text>
              <Text className="text-3xl font-bold text-yellow-600 mb-2">{selectedAsset.soc}%</Text>
              <View className="h-2 bg-gray-200 rounded-full mb-2 overflow-hidden">
                <View style={{ width: `${selectedAsset.soc}%` }} className="h-2 bg-yellow-500 rounded-full" />
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-gray-700 mr-2">Voltage:</Text>
                <Text className="font-bold text-blue-600 mr-4">{selectedAsset.voltage} V</Text>
                <Text className="text-sm text-gray-700 mr-2">Current:</Text>
                <Text className="font-bold text-blue-600">{selectedAsset.current} A</Text>
              </View>
            </View>

            {/* Cycles & Capacity */}
            <View className="flex-row mb-4">
              <View className="flex-1 bg-blue-50 rounded-lg p-3 m-1 items-center">
                <Text className="text-xs text-gray-500 mb-1">Count of Cycles (CoC)</Text>
                <Text className="text-lg font-bold text-gray-800">{selectedAsset.cycles}</Text>
              </View>
              <View className="flex-1 bg-blue-50 rounded-lg p-3 m-1 items-center">
                <Text className="text-xs text-gray-500 mb-1">Remaining Capacity (RCC)</Text>
                <Text className="text-lg font-bold text-gray-800">{selectedAsset.rcc}Ah</Text>
              </View>
            </View>

            {/* MOSFET Status */}
            <View className="flex-row mb-4">
              <View className="flex-1 bg-blue-50 rounded-lg p-3 m-1 items-center">
                <Text className="text-xs text-gray-500 mb-1">Charging MOSFET</Text>
                <Text className={`text-lg font-bold ${selectedAsset.chargingMosfet ? "text-green-600" : "text-red-500"}`}>
                  {selectedAsset.chargingMosfet ? 'On' : 'Off'}
                </Text>
              </View>
              <View className="flex-1 bg-blue-50 rounded-lg p-3 m-1 items-center">
                <Text className="text-xs text-gray-500 mb-1">Discharging MOSFET</Text>
                <Text className={`text-lg font-bold ${selectedAsset.dischargingMosfet ? "text-green-600" : "text-red-500"}`}>
                  {selectedAsset.dischargingMosfet ? 'On' : 'Off'}
                </Text>
              </View>
            </View>

            {/* General Information */}
            <View className="bg-white rounded-xl p-4 mb-4 shadow">
              <Text className="text-lg font-bold text-gray-800 mb-2">General Information</Text>
              <Text className="text-sm text-gray-700">Vehicle Number: <Text className="font-bold text-blue-600">{selectedAsset.vehicleNumber}</Text></Text>
              <Text className="text-sm text-gray-700">IMEI: <Text className="font-bold text-blue-600">{selectedAsset.imei}</Text></Text>
              <Text className="text-sm text-gray-700">ICCID (SIM ID): <Text className="font-bold text-blue-600">{selectedAsset.iccid}</Text></Text>
              <Text className="text-sm text-gray-700">Battery Pack ID: <Text className="font-bold text-blue-600">{selectedAsset.batteryPackId}</Text></Text>
              <Text className="text-sm text-gray-700">Company: <Text className="font-bold text-blue-600">{selectedAsset.company}</Text></Text>
              <Text className="text-sm text-gray-700">Category: <Text className="font-bold text-blue-600">{selectedAsset.category}</Text></Text>
              <Text className="text-sm text-gray-700">Model: <Text className="font-bold text-blue-600">{selectedAsset.model}</Text></Text>
            </View>

            {/* Asset Status */}
            <View className="bg-white rounded-xl p-4 mb-4 shadow">
              <Text className="text-lg font-bold text-gray-800 mb-2">Asset Status</Text>
              <Text className="text-sm text-gray-700">Odometer: <Text className="font-bold text-blue-600">{selectedAsset.odometer} km</Text></Text>
              <Text className="text-sm text-gray-700">Address: <Text className="font-bold text-blue-600">{selectedAsset.address}</Text></Text>
              <Text className="text-sm text-gray-700">GPS: <Text className="font-bold text-blue-600">{selectedAsset.gpsTime}</Text></Text>
              <Text className="text-sm text-gray-700">Ignition: <Text className="font-bold text-blue-600">{selectedAsset.ignition ? 'ON' : 'OFF'}</Text></Text>
              <Text className="text-sm text-gray-700">Movement: <Text className="font-bold text-blue-600">{selectedAsset.movement}</Text></Text>
              <Text className="text-sm text-gray-700">Satellites: <Text className="font-bold text-blue-600">{selectedAsset.satellites}</Text></Text>
              <View className="h-28 bg-blue-100 rounded-lg items-center justify-center mt-2">
                <Text className="text-gray-500 text-base">Map Placeholder</Text>
              </View>
            </View>

            {/* Individual Cell Health */}
            <View className="bg-white rounded-xl p-4 mb-4 shadow">
              <Text className="text-lg font-bold text-gray-800 mb-2">Individual Cell Health</Text>
              <View className="flex-row">
                <View className="flex-1 bg-blue-50 rounded-lg p-3 m-1 items-center">
                  <Text className="text-xs text-gray-500 mb-1">Cell Voltages</Text>
                  <Text className="text-sm text-gray-700 text-center">No cell data available for Voltages.</Text>
                </View>
                <View className="flex-1 bg-blue-50 rounded-lg p-3 m-1 items-center">
                  <Text className="text-xs text-gray-500 mb-1">Cell Temperatures</Text>
                  <Text className="text-sm text-gray-700 text-center">No cell data available for Temperatures.</Text>
                  <Text className="text-xs text-orange-500 mt-1">Critical Threshold: {selectedAsset.criticalTemp}°C</Text>
                  <Text className="text-xs text-orange-500 mt-1">Above {selectedAsset.criticalTemp}°C is highlighted orange.</Text>
                </View>
              </View>
            </View>
          </>
        ) : (
          <View className="bg-white rounded-xl p-4 mb-4 shadow">
            <Text className="text-lg font-bold text-gray-800">No asset found for IMEI: {searchImei}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

