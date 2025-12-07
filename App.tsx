/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { StyleSheet } from 'react-native'


function App() {

  const [theme, setTheme] = useState(false)


  const ThemeChanger = () => {
    if (theme) {
      setTheme(false)
    } else {
      setTheme(true)
    }
  }


//   const dynamicStyles = (theme) => ({
//   backgroundColor: theme ? 'black' : 'white',
//   color: theme ? 'white' : 'black',
// })

  
// eslint-disable-next-line no-lone-blocks
  {/* <View style={[styles.container, dynamicStyles(theme)]}> */ }  
  
// Ese bhi likh sakte hai in Future


  return (
    <>
      <View style={[styles.container, { backgroundColor: theme ? 'black' : 'white' }]}>
        <Text style={[styles.mainTitle, {color: theme ? 'white' : 'black'}]}>Toggle Theme</Text>

        {/* <Button onPress={ThemeChanger} color={theme ? "white" : 'black'} title={theme ? "Dark" : "Light"} /> */}
        
        <TouchableOpacity onPress={ThemeChanger}
          style={[styles.toggleButton, {backgroundColor: theme ? 'white' : 'black'}]}
        >
          <Text style={[styles.themeButton, { color: theme ? 'black' : 'white' }]}>{ theme ? 'Dark' : 'Light' }</Text>
        </TouchableOpacity>
      </View>
    </>
  )
}

export default App


const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  mainTitle: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 20
  },

  toggleButton: {
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 15,
  },

  themeButton: {
    fontWeight: '700',
    fontSize: 17
  }
})