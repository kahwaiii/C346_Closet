import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, SectionList, TouchableOpacity, Image, Alert, StyleSheet} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {localImages, savedOutfits} from './Data.js';

const SavedOutfits = ({navigation, route}) => {
    let mydata = JSON.parse(route.params.datastr);
    const [outfitName, setOutfitName] = useState('');
    const [selectedItems, setSelectedItems] = useState([]);
    const [outfits, setOutfits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loadError, setLoadError] = useState(false);

    const getData = async () => {
        try {
            let datastr = await AsyncStorage.getItem('closetoutfits');

            if (datastr !== null) {
                let jsondata = JSON.parse(datastr);
                setOutfits(jsondata);
            } else {
                setOutfits(savedOutfits);
            }
        } catch (error) {
            setLoadError(true); // NEW LINE
            Alert.alert('Error', 'Unable to load saved outfits.');
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        getData();
    }, []);

    // Save outfits to AsyncStorage
    const setData = async (value) => {
        setSaving(true);
        try {
            await AsyncStorage.setItem(
                'closetoutfits',
                JSON.stringify(value)
            );
            setOutfits(value);
            return true;
        } catch (error) {
            Alert.alert('Error', 'Unable to save outfits.');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const selectClothing = (id) => {
        setSelectedItems((previousItems) => {
            if (previousItems.includes(id)) {
                return previousItems.filter(
                    (item) => item !== id
                );
            } else {
                return [...previousItems, id];
            }
        });
    };

    // Create and save a new outfit
    const saveOutfit = async () => {
        if (outfitName.trim() === '') {
            Alert.alert('Error', 'Please enter an outfit name.');
            return;
        }

        if (selectedItems.length === 0) {
            Alert.alert('Error', 'Please select at least one clothing item.');
            return;
        }

        let newOutfit = {
            id: Date.now().toString(),
            name: outfitName.trim(),
            items: [...selectedItems]
        };

        let newOutfits = [...outfits, newOutfit];
        // Save updated outfits
        let success = await setData(newOutfits);
        if (success) {
            // Clear input and selection
            setOutfitName('');
            setSelectedItems([]);
            Alert.alert('Success', 'Outfit saved successfully.');
        }
    };

    // Find clothing using its ID
    const findClothing = (id) => {
        for (let i = 0; i < mydata.length; i++) {
            for (let j = 0; j < mydata[i].data.length; j++) {
                if (mydata[i].data[j].id === id) {
                    return mydata[i].data[j];
                }
            }
        }
        return null;
    };

    // Delete saved outfit
    const deleteOutfit = (id) => {
        Alert.alert(
            'Delete Outfit',
            'Are you sure you want to delete this outfit?',
            [
                {
                    text: 'No',
                    style: 'cancel'
                },
                {
                    text: 'Yes',
                    style: 'destructive',
                    onPress: () => {
                        let newOutfits = outfits.filter(
                            (outfit) => outfit.id !== id
                        );
                        setData(newOutfits);
                    }
                }
            ]
        );
    };

    const renderImage = (item) => {
        if (item.image) {
            return (
                <Image
                    source={
                        typeof item.image === 'number'
                            ? item.image
                            : localImages[item.image] || {uri: item.image}
                    }
                    style={styles.image}
                />
            );
        } else {
            return (
                <View style={styles.imagePlaceholder}>
                    <FontAwesome6
                        name="shirt"
                        size={25}
                        color="#998675"
                    />
                </View>
            );
        }
    };

    const renderItem = ({item}) => {
        let isSelected = selectedItems.includes(item.id);
        return (
            <TouchableOpacity
                style={[
                    styles.clothingRow,
                    isSelected && styles.selectedRow
                ]}
                onPress={() => {
                    selectClothing(item.id);
                }}
                disabled={saving || loading}
            >
                {renderImage(item)}
                <View style={styles.clothingDetails}>
                    <Text style={styles.clothingName}>{item.key}</Text>
                    <Text style={styles.description}>{item.brand}</Text>
                    <Text style={styles.description}>{item.colour}</Text>
                </View>
                <FontAwesome6
                    name={isSelected ? 'square-check' : 'square'}
                    size={24}
                    color="#80674F"
                    solid={isSelected}
                />
            </TouchableOpacity>
        );
    };

    const renderSectionHeader = ({section}) => {
        return (
            <View style={[
                styles.sectionHeader,
                {backgroundColor: section.bgcolor}
            ]}>
                <FontAwesome6
                    name={section.icon}
                    size={18}
                    color="#4F4035"
                />
                <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
        );
    };

    const renderSavedClothing = (id) => {
        let item = findClothing(id);
        if (item === null) {
            return (
                <View key={id} style={styles.missingRow}>
                    <FontAwesome6
                        name="circle-exclamation"
                        size={18}
                        color="#C85C5C"
                    />
                    <Text style={styles.missingText}>Clothing no longer available</Text>
                </View>
            );
        }

        return (
            <View key={id} style={styles.outfitItem}>
                {item.image ? (
                    <Image
                        source={
                            typeof item.image === 'number'
                                ? item.image
                                : localImages[item.image] || {uri: item.image}
                        }
                        style={styles.outfitImage}
                    />
                ) : (
                    <View style={styles.outfitPlaceholder}>
                        <FontAwesome6
                            name="shirt"
                            size={40}
                            color="#998675"
                        />
                    </View>
                )}
                <Text style={styles.outfitItemName}>{item.key}</Text>
            </View>
        );
    };

    const renderOutfitLayout = (outfit) => {
        return (
            <View style={styles.outfitLayout}>
                {mydata.map((section) => {
                    let categoryItems = section.data.filter(
                        (item) => outfit.items.includes(item.id)
                    );
                    if (categoryItems.length === 0) {
                        return null;
                    }

                    return (
                        <View
                            key={section.title}
                            style={styles.outfitCategory}
                        >
                            {categoryItems.map(
                                (item) => renderSavedClothing(item.id)
                            )}
                        </View>
                    );
                })}
                {/* Display deleted clothing warnings */}
                {outfit.items.filter(
                    (id) => findClothing(id) === null
                ).map(renderSavedClothing)}
            </View>
        );
    };

    // Display each saved outfit
    const renderOutfit = (outfit) => {
        return (
            <View
                key={outfit.id}
                style={styles.outfitCard}
            >
                <View style={styles.outfitHeader}>
                    <View style={styles.clothingDetails}>
                        <Text style={styles.outfitTitle}>{outfit.name}</Text>
                        <Text style={styles.description}>{outfit.items.length} saved item(s)</Text>
                    </View>

                    <TouchableOpacity
                        onPress={() => {
                            deleteOutfit(outfit.id);
                        }}
                        disabled={saving}
                    >
                        <FontAwesome6
                            name="trash"
                            size={20}
                            color="#C85C5C"
                        />
                    </TouchableOpacity>
                </View>
                {renderOutfitLayout(outfit)}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark"/>
            <SectionList
                sections={mydata}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                extraData={{
                    selectedItems,
                    outfits,
                    saving,
                    loading
                }}
                stickySectionHeadersEnabled={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.content}
                ListHeaderComponent={
                    <View>
                        <Text style={styles.title}>Saved Outfits</Text>
                        <Text style={styles.subtitle}>Create your favourite clothing combinations</Text>
                        <Text style={styles.heading}>Create New Outfit</Text>
                        <Text style={styles.label}>Outfit Name:</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter outfit name"
                            value={outfitName}
                            onChangeText={(text) => {
                                setOutfitName(text);
                            }}
                            editable={!saving && !loading}
                        />
                        <Text style={styles.heading}>Select Clothing</Text>
                        <Text style={styles.description}>Select any clothing from your wardrobe.</Text>
                        <Text style={styles.selectedCount}>{selectedItems.length} item(s) selected</Text>
                    </View>
                }
                ListFooterComponent={
                    <View>
                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                {
                                    opacity: saving || loading || loadError ? 0.5 : 1
                                }
                            ]}
                            onPress={saveOutfit}
                            disabled={saving || loading || loadError}
                        >
                            <Text style={styles.buttonText}>
                                <FontAwesome6
                                    name="floppy-disk"
                                    size={16}
                                    color="white"
                                />
                                {saving ? ' SAVING...' : ' SAVE OUTFIT'}
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.heading}>My Saved Outfits</Text>
                        {loading ? (
                            <Text style={styles.emptyText}>Loading outfits...</Text>
                        ) : outfits.length === 0 ? (
                            <Text style={styles.emptyText}>No saved outfits yet.</Text>
                        ) : (
                            outfits.map(renderOutfit)
                        )}

                        <TouchableOpacity
                            style={styles.backButton}
                            disabled={saving}
                            onPress={() => {
                                navigation.goBack();
                            }}
                        >
                            <Text style={styles.backText}>
                                <FontAwesome6
                                    name="arrow-left"
                                    size={16}
                                    color="#80674F"
                                />
                                {' '}BACK TO HOME
                            </Text>
                        </TouchableOpacity>
                    </View>
                }
            />
        </View>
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
    heading: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#4F4035',
        marginTop: 20,
        marginBottom: 12
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4F4035',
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
    selectedCount: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#80674F',
        marginTop: 10,
        marginBottom: 15
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 8,
        marginTop: 10,
        marginBottom: 8
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4F4035',
        marginLeft: 10
    },
    clothingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#EDE3D6',
        borderRadius: 8,
        padding: 10,
        marginBottom: 8
    },
    selectedRow: {
        backgroundColor: '#EDE3D6',
        borderColor: '#80674F'
    },
    image: {
        width: 65,
        height: 75,
        borderRadius: 6,
        resizeMode: 'contain',
        backgroundColor: '#F1ECE6'
    },
    imagePlaceholder: {
        width: 65,
        height: 75,
        borderRadius: 6,
        backgroundColor: '#F1ECE6',
        justifyContent: 'center',
        alignItems: 'center'
    },
    clothingDetails: {
        flex: 1,
        marginLeft: 12,
        marginRight: 8
    },
    clothingName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#4F4035'
    },
    description: {
        fontSize: 13,
        color: '#998675',
        marginTop: 4
    },
    saveButton: {
        backgroundColor: '#80674F',
        padding: 15,
        borderRadius: 8,
        marginTop: 20
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center'
    },
    outfitCard: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#D8CABB',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15
    },
    outfitHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#EDE3D6',
        paddingBottom: 12,
        marginBottom: 10
    },
    outfitTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#80674F'
    },
    missingRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        marginBottom: 8,
        backgroundColor: '#FCECEC',
        borderRadius: 6
    },
    missingText: {
        flex: 1,
        fontSize: 13,
        color: '#C85C5C',
        marginLeft: 10
    },
    emptyText: {
        fontSize: 14,
        color: '#998675',
        textAlign: 'center',
        padding: 20
    },
    backButton: {
        backgroundColor: '#EDE3D6',
        borderWidth: 1,
        borderColor: '#80674F',
        borderRadius: 8,
        padding: 15,
        marginTop: 20
    },
    backText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#80674F',
        textAlign: 'center'
    },
    outfitLayout: {
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%'
    },
    outfitCategory: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'flex-start',
        width: '100%'
    },
    outfitItem: {
        width: '45%',
        alignItems: 'center',
        marginHorizontal: 5,
        marginBottom: 5
    },
    outfitImage: {
        width: '100%',
        height: 180,
        resizeMode: 'contain'
    },
    outfitPlaceholder: {
        width: '100%',
        height: 180,
        backgroundColor: '#F1ECE6',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8
    },
    outfitItemName: {
        fontSize: 12,
        color: '#4F4035',
        textAlign: 'center',
        marginTop: 5
    },
});
export default SavedOutfits;