
import { usersAPI } from '../api/users-api'
import { APIResponseType, ResultCodeENum } from '../api/api'
import { actions, followThunkCreator, unFollowThunkCreator } from './usersReducer';

jest.mock('../api/users-api')
const userAPIMock = usersAPI as jest.Mocked<typeof usersAPI>;

const dispatchMock = jest.fn();
const getStateMock = jest.fn();

beforeEach(() => {
  dispatchMock.mockClear();
  getStateMock.mockClear();
  userAPIMock.getFollow.mockClear();
  userAPIMock.getUnFollow.mockClear();
})


const result: APIResponseType = {
  resultCode: ResultCodeENum.Success,
  messages: [],
  data: {}
}
//@ts-ignore
userAPIMock.getFollow.mockReturnValue(Promise.resolve(result));
//@ts-ignore
userAPIMock.getUnFollow.mockReturnValue(Promise.resolve(result));



test('success follow thunk', async () => {
  const thunk = followThunkCreator(1)

  await thunk(dispatchMock, getStateMock, {})
  //проверяем что диспатч внутри санки вызван 3 раза

  expect(dispatchMock).toBeCalledTimes(3)
  //проверяем что определенный вызов был с определенным обьектом
  expect(dispatchMock).toHaveBeenNthCalledWith(1, actions.toggleIsFollowingProgress(true, 1))
  expect(dispatchMock).toHaveBeenNthCalledWith(2, actions.followSuccess(1))
  expect(dispatchMock).toHaveBeenNthCalledWith(3, actions.toggleIsFollowingProgress(false, 1))
})

test('success unfollow thunk', async () => {
  const thunk = unFollowThunkCreator(1)

  await thunk(dispatchMock, getStateMock, {})

  expect(dispatchMock).toBeCalledTimes(3)
  expect(dispatchMock).toHaveBeenNthCalledWith(1, actions.toggleIsFollowingProgress(true, 1))
  expect(dispatchMock).toHaveBeenNthCalledWith(2, actions.unfollowSuccess(1))
  expect(dispatchMock).toHaveBeenNthCalledWith(3, actions.toggleIsFollowingProgress(false, 1))
})
