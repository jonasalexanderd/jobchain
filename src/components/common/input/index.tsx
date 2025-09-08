import React, { FC, useMemo, useState } from 'react';
import { Text, View, TextInput, TouchableOpacity } from 'react-native';
import { inputStyle } from './style.ts';
import {X} from 'lucide-react-native'

type InputProps = {
  label: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
};

const Input: FC<InputProps> = ({label, placeholder, value, onChangeText}) => {
  const [focus, setFocus] = useState<boolean>(false);


  const ButtonClear = useMemo(() => {
    return (
      <View style={inputStyle.buttonClearContainer}>
        <TouchableOpacity onPress={() => onChangeText && onChangeText('')} style={inputStyle.touchableClear}>
          <X color="#ffffff" width={12} height={12} />
        </TouchableOpacity>
      </View>
    )
  }, [onChangeText]);
  return (
    <View style={[focus ? inputStyle.inputFocus : inputStyle.inputContainerNotFocus]}>
      <View style={[inputStyle.inputContainer, !focus && !value ? inputStyle.inputContainerUnFocused : inputStyle.inputFocus]}>
        {(focus || !!value) && (
          <View style={inputStyle.labelContainerStyle}>
            <Text style={inputStyle.labelStyle}>{label}</Text>
          </View>
        )}
        <TextInput
          style={inputStyle.inputStyle}
          placeholderTextColor={inputStyle.placeholderStyle.color}
          placeholder={placeholder}
          onChangeText={onChangeText}
          autoCapitalize="none"
          value={value}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        />
        {(focus || value) && ButtonClear}
      </View>
    </View>
  );
};

export {Input};
