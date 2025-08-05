import {widthPercentageToDP , heightPercentageToDP} from 'react-native-responsive-screen';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";


export const hp = (val:number) => heightPercentageToDP((val * 100)/812);
export const wp = (val:number) => widthPercentageToDP((val * 100)/375);

export const fontSize = (val:number) => RFValue(val, 812)