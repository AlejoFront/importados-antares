import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { MenuGroup } from 'core/domain/entities';

const initialStateMenu: MenuGroup[] = []

const menuSlice = createSlice({
    name: 'Menu',
    initialState: initialStateMenu,
    reducers: {
        setMenu(state, action: PayloadAction<MenuGroup[]>) {
            return action.payload;
        },
        addMenu(state, action: PayloadAction<MenuGroup>) {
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