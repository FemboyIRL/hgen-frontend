import reservationsActions from "./actions";
import initialState from "./constants";

const reducer = (state = initialState, action: { payload: any; type: any }) => {
    const { type, payload } = action;
    switch (type) {
        case reservationsActions.LOADED_RESERVATION_LIST:
            return {
                ...state,
                loading: false,
                reservations: payload
            };

        case reservationsActions.LOADED_ROOMS_LIST:
            return {
                ...state,
                rooms: payload
            }

        case reservationsActions.CHANGE_VALUE:
            return {
                ...state,
                [payload.prop]: payload.data
            };

        case reservationsActions.CHANGE_VALUE_FORM:
            return {
                ...state,
                formData: {
                    ...state.formData,
                    [payload.prop]: payload.data
                }
            };

        case reservationsActions.RESET_FORM:
            return {
                ...state,
                formData: initialState.formData,
                currentReservation: null
            };

        case reservationsActions.RELOAD_LIST:
            return {
                ...state,
                loading: !state.loading
            }

        case reservationsActions.CHANGE_ALL_VALUE_FORM:
            return {
                ...state,
                formData: payload
            }

        default:
            return state;
    }
}

export { reducer, initialState, reservationsActions }