import { actions, UsersOfSearchType, usersReducer, UsersStateType } from "./usersReducer"

let state: UsersStateType

beforeEach(() => {
  state = {
    users: [
      { id: 0, name: "Dimych", followed: false, status: "status ", photos: { small: "", large: "" } },
      { id: 1, name: "Valera", followed: true, status: "status 1", photos: { small: "", large: "" } },
      { id: 2, name: "Anna", followed: true, status: "status 2", photos: { small: "", large: "" } },
      { id: 3, name: "Maria", followed: false, status: "status 3", photos: { small: "", large: "" } },

    ] as UsersOfSearchType,
    pageSize: 25,
    totalUsersCount: 5,
    currentPage: 1,
    isFetching: false,
    followingInProgress: [] as Array<number>
  }
})

test('test follow success', () => {
  const newState = usersReducer(state, actions.followSuccess(3))
  expect(newState.users[0].followed).toBeFalsy
  expect(newState.users[3].followed).toBeTruthy
});

test('test unfollow success', () => {
  const newState = usersReducer(state, actions.unfollowSuccess(1))
  expect(newState.users[1].followed).toBeFalsy
  expect(newState.users[2].followed).toBeTruthy
});
