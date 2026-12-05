import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, SectionList, TouchableOpacity, Image, StyleSheet, Alert} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Picker} from '@react-native-picker/picker';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused} from '@react-navigation/native';
import {datasource, localImages} from './Data.js';

const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [colour, setColour] = useState('All');
    const [sort, setSort] = useState('Default');
    const [favouriteOnly, setFavouriteOnly] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const isFocused = useIsFocused();

    const getData = async () => {
        setLoading(true);

        try {
            let datastr = await AsyncStorage.getItem('closetdata');
            if (datastr !== null) {
                let jsondata = JSON.parse(datastr);
                console.log(JSON.stringify(jsondata, null, 2));
                setMydata(jsondata);
            } else {
                setMydata(datasource);
            }

        } catch (error) {
            setMydata([]);
            Alert.alert('Error', 'Unable to load wardrobe data.');
        } finally {
            setLoading(false);
        }
    };

    // Reload data when returning to Home
    useEffect(() => {
        if (isFocused) {
            getData();
        }
    }, [isFocused]);


    const setData = async (value) => {
        setSaving(true);
        try {
            await AsyncStorage.setItem(
                'closetdata',
                JSON.stringify(value)
            );
            setMydata(value);
        } catch (error) {
            Alert.alert('Error', 'Unable to save wardrobe data.');
        } finally {
            setSaving(false);
        }
    };

    // Change favourite status
    const toggleFavourite = (id) => {
        let newdata = JSON.parse(JSON.stringify(mydata));
        for (let i = 0; i < newdata.length; i++) {
            for (let j = 0; j < newdata[i].data.length; j++) {
                if (newdata[i].data[j].id === id) {
                    newdata[i].data[j].favourite =
                        !newdata[i].data[j].favourite;
                }
            }
        }
        setData(newdata);
    };

    let totalItems = 0;
    let totalPrice = 0;
    for (let i = 0; i < mydata.length; i++) {
        for (let j = 0; j < mydata[i].data.length; j++) {
            totalItems = totalItems + 1;
            totalPrice = totalPrice +
                mydata[i].data[j].price;
        }
    }

    const filteredData = mydata.map((section) => {
        let items = section.data.filter((item) => {
            let matchSearch =
                item.key.toLowerCase().includes(
                    search.toLowerCase()
                ) ||
                item.brand.toLowerCase().includes(
                    search.toLowerCase()
                );

            let matchColour =
                colour === 'All' ||
                item.colour === colour;

            let matchFavourite =
                favouriteOnly === false ||
                item.favourite === true;

            return matchSearch &&
                matchColour &&
                matchFavourite;
        });

        if (sort === 'Low') {
            items.sort((a, b) => a.price - b.price);
        }
        if (sort === 'High') {
            items.sort((a, b) => b.price - a.price);
        }
        return {
            ...section,
            data: items
        };

    }).filter((section) => {
        return (
            category === 'All' ||
            section.title === category
        ) && section.data.length > 0;
    });

    // Display each clothing item
    const renderItem = ({item, section}) => {
        return (
            <View style={styles.card}>
                <TouchableOpacity
                    style={styles.clothingRow}
                    disabled={saving}
                    onPress={() => {
                        navigation.navigate('Edit', {
                            id: item.id,
                            type: section.title,
                            datastr: JSON.stringify(mydata)
                        });
                    }}
                >
                    {item.image ? (
                        <Image
                            source={
                                typeof item.image === 'number'
                                    ? item.image
                                    : localImages[item.image] || {uri: item.image}
                            }
                            style={styles.image}
                        />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <FontAwesome6
                                name={section.icon}
                                size={35}
                                color="#80674F"
                            />
                        </View>
                    )}
                    <View style={styles.details}>
                        <Text style={styles.clothingName}>{item.key}</Text>
                        <Text style={styles.description}>Brand: {item.brand}</Text>
                        <Text style={styles.description}>Colour: {item.colour}</Text>
                        <Text style={styles.price}>S${item.price.toFixed(2)}</Text>
                        <Text style={styles.editText}>Tap to edit</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.heartButton}
                    disabled={saving}
                    onPress={() => {
                        toggleFavourite(item.id);
                    }}
                >
                    <FontAwesome6
                        name="heart"
                        size={23}
                        solid={item.favourite}
                        color={
                            item.favourite
                                ? '#D65A65'
                                : '#B8A99A'
                        }
                    />
                </TouchableOpacity>

            </View>
        );
    };

    // Display category header
    const renderSectionHeader = ({section}) => {
        return (
            <View style={[
                styles.sectionHeader,
                {backgroundColor: section.bgcolor}
            ]}>
                <FontAwesome6
                    name={section.icon}
                    size={20}
                    color="#4F4035"
                />
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Text style={styles.sectionCount}>({section.data.length})</Text>
            </View>
        );
    };
    // Display main screen
    return (
        <View style={styles.container}>
            <StatusBar style="dark"/>
            {loading ? (
                <Text style={styles.emptyText}>Loading wardrobe...</Text>
            ) : (
                <SectionList
                    sections={filteredData}
                    renderItem={renderItem}
                    renderSectionHeader={renderSectionHeader}
                    keyExtractor={(item) => item.id}
                    stickySectionHeadersEnabled={false}
                    ListHeaderComponent={

                        <View>
                            <Text style={styles.title}>Closet</Text>
                            <Text style={styles.subtitle}>My Digital Wardrobe</Text>
                            {/* Wardrobe overview */}
                            <View style={styles.summaryRow}>
                                <View style={styles.summaryBox}>
                                    <Text style={styles.summaryLabel}>Total Items</Text>
                                    <Text style={styles.summaryValue}>{totalItems}</Text>
                                </View>
                                <View style={styles.summaryBox}>
                                    <Text style={styles.summaryLabel}>Wardrobe Value</Text>
                                    <Text style={styles.summaryValue}>S${totalPrice.toFixed(2)}</Text>
                                </View>
                            </View>

                            {/* Add clothing button */}
                            <TouchableOpacity
                                style={styles.mainButton}
                                disabled={saving}
                                onPress={() => {
                                    navigation.navigate('Add', {
                                        datastr: JSON.stringify(mydata)
                                    });
                                }}
                            >
                                <Text style={styles.buttonText}>
                                    <FontAwesome6
                                        name="plus"
                                        size={16}
                                    />
                                    {' '}ADD CLOTHING
                                </Text>
                            </TouchableOpacity>

                            {/* Summary button */}
                            <TouchableOpacity
                                style={styles.secondaryButton}
                                disabled={saving}
                                onPress={() => {
                                    navigation.navigate('Summary', {
                                        datastr: JSON.stringify(mydata)
                                    });
                                }}
                            >
                                <Text style={styles.secondaryText}>
                                    <FontAwesome6
                                        name="calculator"
                                        size={16}
                                    />
                                    {' '}CALCULATE WARDROBE VALUE
                                </Text>
                            </TouchableOpacity>

                            {/* Saved outfits button */}
                            <TouchableOpacity
                                style={styles.secondaryButton}
                                disabled={saving}
                                onPress={() => {
                                    navigation.navigate('SavedOutfits', {
                                        datastr: JSON.stringify(mydata)
                                    });
                                }}
                            >
                                <Text style={styles.secondaryText}>
                                    <FontAwesome6 name="shirt" size={16}/>
                                    {' '}SAVED OUTFITS
                                </Text>
                            </TouchableOpacity>

                            {/* Search clothing */}
                            <Text style={styles.label}>Search Clothing</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Search name or brand"
                                value={search}
                                onChangeText={(text) => {
                                    setSearch(text);
                                }}
                            />

                            {/* Category filter */}
                            <Text style={styles.label}>Category</Text>
                            <View style={styles.pickerBox}>
                                <Picker
                                    selectedValue={category}
                                    onValueChange={(value) => {
                                        setCategory(value);
                                    }}
                                >
                                    <Picker.Item label="All Categories" value="All"/>
                                    <Picker.Item label="Tops" value="Tops"/>
                                    <Picker.Item label="Bottoms" value="Bottoms"/>
                                    <Picker.Item label="Dresses" value="Dresses"/>
                                    <Picker.Item label="Shoes" value="Shoes"/>
                                </Picker>
                            </View>

                            {/* Colour filter */}
                            <Text style={styles.label}>Colour</Text>
                            <View style={styles.pickerBox}>
                                <Picker
                                    selectedValue={colour}
                                    onValueChange={(value) => {
                                        setColour(value);
                                    }}
                                >
                                    <Picker.Item label="All Colours" value="All"/>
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

                            {/* Price sorting */}
                            <Text style={styles.label}>Sort by Price</Text>
                            <View style={styles.pickerBox}>
                                <Picker
                                    selectedValue={sort}
                                    onValueChange={(value) => {
                                        setSort(value);
                                    }}
                                >
                                    <Picker.Item label="Default" value="Default"/>
                                    <Picker.Item label="Price: Low to High" value="Low"/>
                                    <Picker.Item label="Price: High to Low" value="High"/>
                                </Picker>
                            </View>

                            {/* Favourite filter */}
                            <TouchableOpacity
                                style={[
                                    styles.favouriteFilter,
                                    {
                                        backgroundColor: favouriteOnly
                                            ? '#E8C5C9'
                                            : '#FFFFFF'
                                    }
                                ]}
                                onPress={() => {
                                    setFavouriteOnly(!favouriteOnly);
                                }}
                            >
                                <FontAwesome6
                                    name="heart"
                                    size={18}
                                    solid={favouriteOnly}
                                    color="#D65A65"
                                />

                                <Text style={styles.filterText}>
                                    {favouriteOnly
                                        ? 'Showing Favourites'
                                        : 'Show Favourites Only'}
                                </Text>
                            </TouchableOpacity>

                            {/* Reset filters */}
                            <TouchableOpacity
                                style={styles.resetButton}
                                onPress={() => {
                                    setSearch('');
                                    setCategory('All');
                                    setColour('All');
                                    setSort('Default');
                                    setFavouriteOnly(false);
                                }}
                            >
                                <Text style={styles.resetText}>Reset Filters</Text>
                            </TouchableOpacity>
                        </View>
                    }

                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No clothing found.</Text>
                    }

                />

            )}

        </View>
    );
};

// Stylesheet
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FAF7F2',
        paddingTop: 40,
        paddingHorizontal: 15
    },

    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#80674F',
        textAlign: 'center'
    },

    subtitle: {
        fontSize: 15,
        color: '#998675',
        textAlign: 'center',
        marginBottom: 20
    },

    summaryRow: {
        flexDirection: 'row',
        marginBottom: 15
    },

    summaryBox: {
        flex: 1,
        backgroundColor: '#EDE3D6',
        borderRadius: 10,
        padding: 15,
        marginHorizontal: 4,
        alignItems: 'center'
    },

    summaryLabel: {
        fontSize: 13,
        color: '#80674F',
        marginBottom: 5
    },

    summaryValue: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#4F4035'
    },

    mainButton: {
        backgroundColor: '#80674F',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10
    },

    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center'
    },

    secondaryButton: {
        backgroundColor: '#EDE3D6',
        borderWidth: 1,
        borderColor: '#80674F',
        padding: 13,
        borderRadius: 8,
        marginBottom: 10
    },

    secondaryText: {
        color: '#80674F',
        fontWeight: 'bold',
        textAlign: 'center'
    },

    label: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#4F4035',
        marginTop: 10,
        marginBottom: 5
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

    favouriteFilter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#D8CABB',
        padding: 12,
        borderRadius: 8,
        marginTop: 15
    },

    filterText: {
        marginLeft: 8,
        fontWeight: 'bold',
        color: '#80674F'
    },

    resetButton: {
        alignItems: 'center',
        padding: 12,
        marginBottom: 10
    },

    resetText: {
        color: '#80674F',
        textDecorationLine: 'underline'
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

    sectionCount: {
        color: '#4F4035',
        marginLeft: 5
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#EDE3D6'
    },

    clothingRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center'
    },

    image: {
        width: 100,
        height: 120,
        resizeMode: 'contain',
        borderRadius: 8,
        backgroundColor: '#FAF7F2'
    },

    imagePlaceholder: {
        width: 100,
        height: 120,
        backgroundColor: '#EDE3D6',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },

    details: {
        flex: 1,
        marginLeft: 12
    },

    clothingName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4F4035',
        marginBottom: 6
    },

    description: {
        fontSize: 13,
        color: '#777777',
        marginBottom: 3
    },

    price: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#80674F',
        marginTop: 5
    },

    editText: {
        fontSize: 11,
        color: '#998675',
        marginTop: 5
    },

    heartButton: {
        padding: 8
    },

    emptyText: {
        textAlign: 'center',
        color: '#998675',
        fontSize: 16,
        padding: 25
    }

});

export default Home;