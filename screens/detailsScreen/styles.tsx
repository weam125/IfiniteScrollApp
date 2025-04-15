import { StyleSheet } from 'react-native';



export default StyleSheet.create({

  detailContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  detailImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    borderRadius: 12,
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detailSection: {
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
    color: '#333',
  },
  detailText: {
    fontSize: 14,
    color: '#c49791',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  priceSmall: {
    fontSize: 14,
    fontWeight: 'normal',
  },
  toggleButton: {
   
    padding: 12,
    backgroundColor: '#c49791',
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  reviewsSection: {
    marginTop: 16,
    paddingHorizontal: 8,
  },
  
});
