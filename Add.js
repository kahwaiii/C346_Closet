import React, {useState} from 'react';
import {View, Text, TextInput, ScrollView, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Picker} from '@react-native-picker/picker';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {localImages} from './Data.js';

const Add = ({navigation, route}) => {
    const [name, setName] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [colour, setColour] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');
    const [saving, setSaving] = useState(false);

    // Save data to AsyncStorage
    const setData = async (value) => {
        setSaving(true);
        try {
            await AsyncStorage.setItem('closetdata', value);
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Unable to save clothing.');
        } finally {
            setSaving(false);
        }
    };

    // Add new clothing
    const addClothing = () => {
        if (
            name.trim() === '' ||
            brand.trim() === '' ||
            category === '' ||
            colour === '' ||
            price.trim() === ''
        ) {
            Alert.alert(
                'Error',
                'Please complete all required fields.'
            );
            return;
        }

        // Validate price
        if (
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            Alert.alert(
                'Error',
                'Please enter a valid clothing price.'
            );
            return;
        }

        // Validate image
        if (
            image.trim() !== '' &&
            !localImages[image.trim()] &&
            !image.trim().startsWith('https://') &&
            !image.trim().startsWith('http://')
        ) {
            Alert.alert(
                'Error',
                'Please enter an image URL or valid local filename.'
            );
            return;
        }

        // Convert string into an array
        let mydata = JSON.parse(route.params.datastr);

        // Find the selected category
        let indexnum = -1;
        for (let i = 0; i < mydata.length; i++) {
            if (mydata[i].title === category) {
                indexnum = i;
                break;
            }
        }

        // Check whether category exists
        if (indexnum === -1) {
            Alert.alert('Error', 'Invalid clothing category.');
            return;
        }

        // Create new clothing object
        let item = {
            id: Date.now().toString(),
            key: name.trim(),
            brand: brand.trim(),
            colour: colour,
            price: Number(price),
            favourite: false,
            image: image.trim()
        };

        // Add clothing into selected category
        mydata[indexnum].data.push(item);

        // Convert array into string and save
        let datastr = JSON.stringify(mydata);
        setData(datastr);
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >
            <StatusBar style="dark"/>
            <Text style={styles.title}>Add Clothing</Text>
            <Text style={styles.subtitle}>Add a new item to your wardrobe</Text>
            <Text style={styles.label}>Clothing Name:</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter clothing name"
                value={name}
                onChangeText={(text) => {
                    setName(text);
                }}
            />

            <Text style={styles.label}>Brand:</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter clothing brand"
                value={brand}
                onChangeText={(text) => {
                    setBrand(text);
                }}
            />

            {/* Category */}
            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerBox}>
                <Picker
                    selectedValue={category}
                    onValueChange={(value) => {
                        setCategory(value);
                    }}
                >
                    <Picker.Item label="Select Category" value=""/>
                    <Picker.Item label="Tops" value="Tops"/>
                    <Picker.Item label="Bottoms" value="Bottoms"/>
                    <Picker.Item label="Dresses" value="Dresses"/>
                    <Picker.Item label="Shoes" value="Shoes"/>
                </Picker>
            </View>

            <Text style={styles.label}>Colour:</Text>
            <View style={styles.pickerBox}>
                <Picker
                    selectedValue={colour}
                    onValueChange={(value) => {
                        setColour(value);
                    }}
                >
                    <Picker.Item label="Select Colour" value=""/>
                    <Picker.Item label="White" value="White"/>
                    <Picker.Item label="Black" value="Black"/>
                    <Picker.Item label="Cream" value="Cream"/>
                    <Picker.Item label="Beige" value="Beige"/>
                    <Picker.Item label="Brown" value="Brown"/>
                    <Picker.Item label="Grey" value="Grey"/>
                    <Picker.Item label="Blue" value="Blue"/>
                    <Picker.Item label="Pink" value="Pink"/>
                    <Picker.Item label="Red" value="Red"/>
                    <Picker.Item label="Green" value="Green"/>
                    <Picker.Item label="Purple" value="Purple"/>
                    <Picker.Item label="Yellow" value="Yellow"/>
                    <Picker.Item label="Orange" value="Orange"/>
                    <Picker.Item label="Multicolour" value="Multicolour"/>
                    <Picker.Item label="Others" value="Others"/>
                </Picker>
            </View>

            <Text style={styles.label}>Price (S$):</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter clothing price"
                keyboardType="decimal-pad"
                value={price}
                onChangeText={(text) => {
                    setPrice(text);
                }}
            />

            <Text style={styles.label}>Image (Optional):</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter image URL or local filename"
                value={image}
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(text) => {
                    setImage(text);
                }}
            />

            <Text style={styles.helperText}>
                Example: https://example.com/shirt.jpg
                or dress1.jpg
            </Text>

            {/* Add button */}
            <TouchableOpacity
                style={[
                    styles.addButton,
                    {opacity: saving ? 0.5 : 1}
                ]}
                onPress={addClothing}
                disabled={saving}
            >
                <Text style={styles.buttonText}>
                    <FontAwesome6
                        name="plus"
                        size={16}
                        color="white"
                    />
                    {saving ? ' SAVING...' : ' ADD CLOTHING'}
                </Text>
            </TouchableOpacity>

            {/* Cancel button */}
            <TouchableOpacity
                style={styles.cancelButton}
                disabled={saving}
                onPress={() => {
                    navigation.goBack();
                }}
            >
                <Text style={styles.cancelText}>CANCEL</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

// Stylesheet
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF7F2'
    },
    content: {
        paddingTop: 40,
        paddingHorizontal: 20,
        paddingBottom: 30
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#80674F',
        textAlign: 'center'
    },
    subtitle: {
        fontSize: 14,
        color: '#998675',
        textAlign: 'center',
        marginBottom: 20
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4F4035',
        marginTop: 12,
        marginBottom: 6
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#D8CABB',
        borderRadius: 8,
        padding: 12,
        fontSize: 15
    },
    pickerBox: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#D8CABB',
        borderRadius: 8
    },
    helperText: {
        fontSize: 12,
        color: '#998675',
        marginTop: 6
    },
    addButton: {
        backgroundColor: '#80674F',
        padding: 15,
        borderRadius: 8,
        marginTop: 25
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center'
    },
    cancelButton: {
        backgroundColor: '#EDE3D6',
        borderWidth: 1,
        borderColor: '#80674F',
        borderRadius: 8,
        padding: 15,
        marginTop: 12
    },
    cancelText: {
        color: '#80674F',
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center'
    }
});

export default Add;