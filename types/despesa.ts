import { Double } from "react-native/Libraries/Types/CodegenTypes";

export type Despesa = {
    id: string;
    titulo: string;
    data: string;
    hora: string;
    valor: Double;
    categoria: string;
}