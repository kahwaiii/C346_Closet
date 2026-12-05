import React, {useState} from 'react';
import {View, Text, TextInput, ScrollView, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Picker} from '@react-native-picker/picker';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {localImages} from './Data.js';

const Edit = ({navigation, route}) => {
    // Retrieve data from Home.js
    let mydata = JSON.parse(route.params.datastr);
    // Find original category
    let indexnum = mydata.findIndex(
        (section) => section.title === route.params.type
    );
    // Find clothing using its ID
    let itemIndex = mydata[indexnum].data.findIndex(
        (item) => item.id === route.params.id
    );
    // Retrieve selected clothing
    let item = mydata[indexnum].data[itemIndex];

    const [name, setName] = useState(item.key);
    const [brand, setBrand] = useState(item.brand);
    const [category, setCategory] = useState(route.params.type);
    const [colour, setColour] = useState(item.colour);
    const [price, setPrice] = useState(item.price.toString());
    const [image, setImage] = useState(item.image);
    const [saving, setSaving] = useState(false);

    // Save data to AsyncStorage
    const setData = async (value) => {
        setSaving(true);
        try {
            await AsyncStorage.setItem('closetdata', value);
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Unable to save changes.');
        } finally {
            setSaving(false);
        }
    };

    // Edit clothing
    const editClothing = () => {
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

        let updatedItem = {
            id: item.id,
            key: name.trim(),
            brand: brand.trim(),
            colour: colour,
            price: Number(price),
            favourite: item.favourite,
            image: image.trim()
        };

        let newIndex = mydata.findIndex(
            (section) => section.title === category
        );
        if (newIndex === -1) {
            Alert.alert('Error', 'Invalid clothing category.');
            return;
        }

        // Check whether category has changed
        if (indexnum === newIndex) {
            // Update clothing in the same category
            mydata[indexnum].data[itemIndex] = updatedItem;
        } else {

            // Remove clothing from original category
            mydata[indexnum].data.splice(itemIndex, 1);
            // Add clothing to new category
            mydata[newIndex].data.push(updatedItem);
        }

        // Save updated data
        let datastr = JSON.stringify(mydata);
        setData(datastr);
    };

    // Delete clothing
    const deleteClothing = () => {
        Alert.alert(
            'Delete Clothing',
            'Are you sure you want to delete this clothing?',
            [
                {
                    text: 'No',
                    style: 'cancel'
                },
                {
                    text: 'Yes',
                    style: 'destructive',
                    onPress: () => {
                        // Remove selected clothing
                        mydata[indexnum].data.splice(itemIndex, 1);
                        // Save updated data
                        let datastr = JSON.stringify(mydata);
                        setData(datastr);
                    }
                }
            ]
        );
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >
            <StatusBar style="dark"/>
            <Text style={styles.title}>Edit Clothing</Text>
            <Text style={styles.subtitle}>Update your clothing information</Text>
            <Text style={styles.label}>Clothing Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => {
                    setName(text);
                }}
            />

            <Text style={styles.label}>Brand:</Text>
            <TextInput
                style={styles.input}
                value={brand}
                onChangeText={(text) => {
                    setBrand(text);
                }}
            />

            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerBox}>
                <Picker
                    selectedValue={category}
                    onValueChange={(value) => {
                        setCategory(value);
                    }}
                >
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
                keyboardType="decimal-pad"
                value={price}
                onChangeText={(text) => {
                    setPrice(text);
                }}
            />

            <Text style={styles.label}>Image (Optional):</Text>
            <TextInput
                style={styles.input}
                value={image}
                placeholder="Enter image URL or local filename"
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(text) => {
                    setImage(text);
                }}
            />

            <Text style={styles.helperText}>Enter an online image URL or local filename.</Text>
            <TouchableOpacity
                style={[
                    styles.saveButton,
                    {opacity: saving ? 0.5 : 1}
                ]}
                onPress={editClothing}
                disabled={saving}
            >
                <Text style={styles.buttonText}>
                    <FontAwesome6
                        name="floppy-disk"
                        size={16}
                        color="white"
                    />
                    {saving ? ' SAVING...' : ' SAVE CHANGES'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={deleteClothing}
                disabled={saving}
            >
                <Text style={styles.buttonText}>
                    <FontAwesome6
                        name="trash"
                        size={16}
                        color="white"
                    />
                    {' '}DELETE CLOTHING
                </Text>
            </TouchableOpacity>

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
    saveButton: {
        backgroundColor: '#80674F',
        padding: 15,
        borderRadius: 8,
        marginTop: 25
    },
    deleteButton: {
        backgroundColor: '#C85C5C',
        padding: 15,
        borderRadius: 8,
        marginTop: 12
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

export default Edit;