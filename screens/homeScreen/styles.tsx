import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 10,
  },
  card: {
    top:15,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    width:350,
    alignSelf:'center'
  },
  thumbnail: {
    width: 70,
    height: 100,
    resizeMode: 'contain',
    borderRadius: 8,
    marginRight: 12,
    alignSelf:'center'
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 2,
    
  },
  description: {
    fontSize: 12,
    color: '#c49791',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  textHeader:{
    fontSize:30,
    fontWeight:"bold",
 
   marginTop:15
  
  },
  theme:{
    marginHorizontal: 5,
  },
 header:{
  flexDirection: 'row',
  justifyContent:'space-between',

 }

});
