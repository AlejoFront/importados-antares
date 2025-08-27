import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { IMenuGroup } from 'shared/db/model'

const initialStateMenu: IMenuGroup[] = []

const menuSlice = createSlice({
    name: 'Menu',
    initialState: initialStateMenu,
    reducers: {
        setMenu(state, action: PayloadAction<IMenuGroup[]>) {
            return action.payload;
        },
        addMenu(state, action: PayloadAction<IMenuGroup>) {
            state.push(action.payload);
        }
    }
});

export const {
    setMenu,
    addMenu
} = menuSlice.actions;

export const selectMenuInfo = (state: RootState) => state.Menu;
export default menuSlice.reducer;