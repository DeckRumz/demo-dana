import React, {useState, useEffect} from 'react';
import { StyleSheet, View, Text, TextInput, Button, Image, Alert, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import axios from 'axios';

export default function App() {
  const [mode, setMode] = useState('login'); // login | register | home
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [balance, setBalance] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // demo initial user
    setBalance(150000);
  }, []);

  function doRegister() {
    if(!name || !phone || !pass) { Alert.alert('Isi semua field'); return; }
    Alert.alert('Registered (demo)', `User ${name} registered. Now login.`);
    setMode('login');
  }

  function doLogin() {
    if(!phone || !pass) { Alert.alert('Isi semua field'); return; }
    // demo login success
    setUser({name: 'User Demo', phone});
    setMode('home');
  }

  function doTopUp() {
    setBalance(balance + 100000);
    Alert.alert('TopUp', 'Saldo ditambah Rp100.000 (simulated)');
  }

  function doSend() {
    Alert.prompt('Kirim ke (nomor)', 'Masukkan nomor penerima', (to) => {
      if(!to) return;
      Alert.prompt('Jumlah', 'Masukkan jumlah (contoh 25000)', (amt) => {
        const a = Number(amt) || 0;
        if(a <= 0) { Alert.alert('Jumlah tidak valid'); return; }
        if(a > balance) { Alert.alert('Saldo tidak cukup'); return; }
        setBalance(balance - a);
        Alert.alert('Transfer', `Berhasil kirim Rp${a.toLocaleString('id-ID')} ke ${to}`);
      });
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('./assets/screenshot.png')} style={styles.logo}/>
      <Text style={styles.title}>DompetKu — Demo</Text>

      {mode === 'login' && (
        <View style={styles.card}>
          <TextInput placeholder="Nomor HP (0812...)" style={styles.input} value={phone} onChangeText={setPhone}/>
          <TextInput placeholder="Password" secureTextEntry style={styles.input} value={pass} onChangeText={setPass}/>
          <Button title="Login" onPress={doLogin}/>
          <View style={{height:8}}/>
          <Button title="Daftar" onPress={()=>setMode('register')}/>
        </View>
      )}

      {mode === 'register' && (
        <View style={styles.card}>
          <TextInput placeholder="Nama lengkap" style={styles.input} value={name} onChangeText={setName}/>
          <TextInput placeholder="Nomor HP" style={styles.input} value={phone} onChangeText={setPhone}/>
          <TextInput placeholder="Password" secureTextEntry style={styles.input} value={pass} onChangeText={setPass}/>
          <Button title="Register (demo)" onPress={doRegister}/>
          <View style={{height:8}}/>
          <Button title="Kembali ke Login" onPress={()=>setMode('login')}/>
        </View>
      )}

      {mode === 'home' && user && (
        <View style={styles.card}>
          <Text style={styles.h4}>Halo, {user.name}</Text>
          <Text>Phone: {user.phone}</Text>
          <Text style={styles.balance}>Saldo: Rp {balance.toLocaleString('id-ID')}</Text>
          <View style={{height:8}}/>
          <Button title="+ Top Up Rp100.000" onPress={doTopUp}/>
          <View style={{height:8}}/>
          <Button title="Kirim" onPress={doSend}/>
          <View style={{height:8}}/>
          <Button title="Logout" onPress={() => { setUser(null); setMode('login'); }}/>
        </View>
      )}

      <View style={{height:40}}/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight + 10,
    alignItems: 'center',
    padding: 20
  },
  logo: { width: 220, height: 120, resizeMode: 'contain', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  card: { width: '100%', backgroundColor: '#fff', padding: 12, borderRadius: 12, shadowColor:'#000', shadowOpacity:0.06, elevation:2 },
  input: { borderWidth:1, borderColor:'#ddd', padding:8, borderRadius:8, marginBottom:8 },
  h4: { fontSize:16, fontWeight:'700' },
  balance: { fontSize:18, fontWeight:'700', marginTop:8 }
});
