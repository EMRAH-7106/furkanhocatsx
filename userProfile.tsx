import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type UserProfileProps = {
  username?: string;
  age?: number;
  year?: number;
};

const UserProfile: React.FC<UserProfileProps> = (props) => {
  const {
    username = 'Misafir Kullanıcı',
    age = 0,
    year = new Date().getFullYear(),
  } = props;

  return (
    <View style={styles.container}>
      <Text style={styles.usernameText}>Kullanıcı adı: {username}</Text>
      <Text style={styles.detailText}>Yaş: {age}</Text>
      <Text style={styles.detailText}>Başlangıç yılı: {year}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  usernameText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  detailText: {
    fontSize: 16,
    color: '#555',
  },
});

export default UserProfile;
