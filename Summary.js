import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const Summary = ({navigation, route}) => {
    // Retrieve wardrobe data from Home.js
    let mydata = JSON.parse(route.params.datastr);
    // Variables for overall calculation
    let totalItems = 0;
    let totalPrice = 0;
    // Array for category spending
    let categorySpending = [];
    // Calculate wardrobe value
    for (let i = 0; i < mydata.length; i++) {
        let categoryTotal = 0;
        for (let j = 0; j < mydata[i].data.length; j++) {
            totalItems = totalItems + 1;
            totalPrice = totalPrice +
                mydata[i].data[j].price;
            categoryTotal = categoryTotal +
                mydata[i].data[j].price;
        }

        // Store each category's information
        categorySpending.push({
            title: mydata[i].title,
            total: categoryTotal,
            count: mydata[i].data.length,
            bgcolor: mydata[i].bgcolor,
            icon: mydata[i].icon
        });
    }

    // Display spending bar chart
    const renderBar = (item) => {
        let percentage = 0;
        if (totalPrice > 0) {
            percentage = (item.total / totalPrice) * 100;
        }
        return (
            <View
                key={item.title}
                style={styles.barContainer}
            >
                {/* Category information */}
                <View style={styles.categoryRow}>
                    <FontAwesome6
                        name={item.icon}
                        size={18}
                        color="#80674F"
                    />
                    <Text style={styles.categoryName}>{item.title}</Text>
                    <Text style={styles.categoryPrice}>S${item.total.toFixed(2)}</Text>
                </View>

                {/* Spending bar */}
                <View style={styles.barBackground}>
                    <View style={[
                        styles.bar,
                        {
                            width: percentage + '%',
                            backgroundColor: item.bgcolor
                        }
                    ]}/>
                </View>

                {/* Number of items and percentage */}
                <View style={styles.barDetails}>
                    <Text style={styles.description}>{item.count} item(s)</Text>
                    <Text style={styles.description}>{percentage.toFixed(1)}%</Text>
                </View>
            </View>
        );
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >
            <StatusBar style="dark"/>
            <Text style={styles.title}>Wardrobe Summary</Text>
            <Text style={styles.subtitle}>Understand your wardrobe spending</Text>

            {/* Total wardrobe value */}
            <View style={styles.totalBox}>
                <FontAwesome6 name="wallet" size={30} color="#80674F"/>
                <Text style={styles.totalLabel}>Total Wardrobe Value</Text>
                <Text style={styles.totalValue}>S${totalPrice.toFixed(2)}</Text>
            </View>

            {/* Total clothing items */}
            <View style={styles.itemBox}>
                <FontAwesome6 name="shirt" size={25} color="#80674F"/>
                <View style={styles.itemDetails}>
                    <Text style={styles.totalLabel}>Total Clothing Items</Text>
                    <Text style={styles.itemValue}>{totalItems}</Text>
                </View>
            </View>

            {/* Spending bar chart */}
            <View style={styles.chartBox}>
                <Text style={styles.chartTitle}>Spending by Category</Text>
                <Text style={styles.chartSubtitle}>Percentage of total wardrobe value</Text>
                {categorySpending.map(renderBar)}
            </View>

            {/* Back button */}
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => {
                    navigation.goBack();
                }}
            >
                <Text style={styles.buttonText}>
                    <FontAwesome6 name="arrow-left" size={16} color="white"/>
                    {' '}BACK TO HOME
                </Text>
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
        marginBottom: 25
    },
    totalBox: {
        backgroundColor: '#EDE3D6',
        borderRadius: 12,
        padding: 25,
        alignItems: 'center',
        marginBottom: 15
    },
    totalLabel: {
        fontSize: 15,
        color: '#80674F',
        marginTop: 8
    },
    totalValue: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#4F4035',
        marginTop: 8
    },
    itemBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#EDE3D6',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20
    },
    itemDetails: {
        marginLeft: 15
    },
    itemValue: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#4F4035',
        marginTop: 5
    },
    chartBox: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#EDE3D6',
        borderRadius: 12,
        padding: 20
    },
    chartTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#4F4035'
    },
    chartSubtitle: {
        fontSize: 12,
        color: '#998675',
        marginTop: 5,
        marginBottom: 20
    },
    barContainer: {
        marginBottom: 20
    },
    categoryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8
    },
    categoryName: {
        flex: 1,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4F4035',
        marginLeft: 10
    },
    categoryPrice: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#80674F'
    },
    barBackground: {
        height: 20,
        backgroundColor: '#F1ECE6',
        borderRadius: 6,
        overflow: 'hidden'
    },
    bar: {
        height: 20,
        borderRadius: 6
    },
    barDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 6
    },
    description: {
        fontSize: 12,
        color: '#998675'
    },
    backButton: {
        backgroundColor: '#80674F',
        borderRadius: 8,
        padding: 15,
        marginTop: 25
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center'
    }
});

export default Summary;