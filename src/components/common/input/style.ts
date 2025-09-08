import {StyleSheet} from 'react-native';

const inputStyle = StyleSheet.create({
  inputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 15,
    backgroundColor: '#141534',
    width: '100%',
    height: 60,
    position: 'relative',
    justifyContent: 'flex-end',
    borderWidth: 2,
    borderColor: '#7871FF',
  },
  inputContainerNotFocus: {
    borderWidth: 2,
    borderRadius: 15,
    borderColor: 'transparent',
    width: '100%',
  },
  inputFocus: {
    borderWidth: 2,
    borderColor: '#7D77FF33',
    borderRadius: 15,
    width: '100%',
  },
  inputContainerUnFocused: {
    justifyContent: 'center',
    borderWidth: 0,
    shadowColor: 'transparent',
  },
  inputStyle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    paddingRight: 35,
  },
  placeholderStyle: {
    color: '#7876B1',
  },
  labelStyle: {
    color: '#7D77FF',
    fontSize: 10,
    fontWeight: '600',
  },
  labelContainerStyle: {
    position: 'absolute',
    top: 10,
    left: 20
  },
  buttonClearContainer: {
    position: 'absolute',
    right: 20,
    height: 60,
    justifyContent: 'center',
  },
  touchableClear: {
    backgroundColor: 'rgba(125,119,255,0.36)',
    borderRadius: 100,
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center'
  }
});

export {inputStyle}
