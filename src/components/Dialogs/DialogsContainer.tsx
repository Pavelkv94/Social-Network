import { actions, UserMessageType, UserType } from '../../redux/dialogsReducer';
import { ReduxStateType } from '../../redux/redux-store';
import { Dialogs } from './Dialogs';
import { connect } from 'react-redux';
import { withAuthRedirect } from '../../hoc/withAuthRedirect';
import { compose, Dispatch } from 'redux';

type MapStateToPropsType = {
    dialogsData: Array<UserType>
    messagesData: Array<UserMessageType>
}

let mapStateToProps = (state: ReduxStateType): MapStateToPropsType => {
    return {
        dialogsData: state.dialogsPage.dialogsData,
        messagesData: state.dialogsPage.messagesData,
    }
}

export default compose<React.ComponentType>(
    connect(mapStateToProps, { ...actions }),
    withAuthRedirect
)(Dialogs)